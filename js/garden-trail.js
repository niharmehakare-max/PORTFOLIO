// Build a one-metre grid only when a visitor requests a walk. Flooding from the
// destination lets a detour pick up the trail again without another search.
class GardenTrail {
  constructor(world) {
    this.world = world;
    this.hud = document.querySelector('.walk-guide');
    this.label = this.hud.querySelector('span');
    this.arrow = this.hud.querySelector('svg');
    this.line = document.getElementById('active-trail');
    this.hud.querySelector('button').onclick = () => this.stop();
  }

  buildGrid() {
    // One blocked border cell surrounds x [-51,51] and z [-92,25].
    const stride = this.stride = 105;
    const blocked = this.blocked = new Uint8Array(stride * 120).fill(1);
    for (let z = -92; z <= 25; z++) {
      for (let x = -51; x <= 51; x++) {
        const river = z <= -44 && z >= -56 && Math.abs(x) > 1 && Math.abs(x) < 25;
        const sea = z < -77 && Math.abs(x) > (z <= -86 ? 3 : 1);
        if (!river && !sea) blocked[this.index(x, z)] = 0;
      }
    }
    const margin = this.world.playerRadius + .12;
    for (const c of this.world.staticColliders) {
      const rx = (c.radius ?? c.hx) + margin;
      const rz = (c.radius ?? c.hz) + margin;
      for (let z = Math.max(-92, Math.ceil(c.z - rz)); z <= Math.min(25, c.z + rz); z++) {
        for (let x = Math.max(-51, Math.ceil(c.x - rx)); x <= Math.min(51, c.x + rx); x++) {
          if (c.type === 'circle' && (x - c.x) ** 2 + (z - c.z) ** 2 > rx ** 2) continue;
          const y = this.world.getWalkableHeightAt(x, z, 1.5);
          if (c.minY < y + 1.82 && c.maxY > y + .44) blocked[this.index(x, z)] = 1;
        }
      }
    }
    this.next = new Int16Array(blocked.length);
    this.queue = new Int16Array(blocked.length);
    this.steps = [1, -1, stride, -stride, stride + 1, stride - 1, -stride + 1, -stride - 1];
  }

  index(x, z) { return (z + 93) * this.stride + x + 52; }

  nearest(pos, reachable, radius = 2) {
    let nearest = -1, best = Infinity;
    for (let z = Math.round(pos.z) - radius; z <= Math.round(pos.z) + radius; z++) {
      for (let x = Math.round(pos.x) - radius; x <= Math.round(pos.x) + radius; x++) {
        if (Math.abs(x) > 51 || z < -92 || z > 25) continue;
        const i = this.index(x, z);
        const d = (pos.x - x) ** 2 + (pos.z - z) ** 2;
        if (d < best && !this.blocked[i] && (!reachable || this.next[i] >= 0)) {
          nearest = i;
          best = d;
        }
      }
    }
    return nearest;
  }

  start(id, name, goal = this.world.destination(id).pos) {
    if (!this.blocked) this.buildGrid();
    this.stop();
    this.id = id;
    this.name = name;
    this.goal = goal;
    const { next, queue, blocked, stride } = this;
    // The gate is the only moving obstacle on the paths.
    for (let x = -2; x <= 2; x++) blocked[this.index(x, 0)] = this.world.doorsOpen ? 0 : 1;
    next.fill(-1);
    const end = this.nearest(this.goal, false);
    if (end >= 0) {
      next[end] = end;
      queue[0] = end;
      let tail = 1;
      for (let head = 0; head < tail; head++) {
        const from = queue[head];
        for (const step of this.steps) {
          const to = from + step;
          if (blocked[to] || next[to] >= 0) continue;
          if (Math.abs(step) > 1 && Math.abs(step) !== stride) {
            const vertical = Math.sign(step) * stride;
            if (blocked[from + vertical] || blocked[to - vertical]) continue;
          }
          next[to] = from;
          queue[tail++] = to;
        }
      }
    }
    if (!this.markers) this.createMarkers();
    this.hud.hidden = false;
    this.update();
  }

  createMarkers() {
    // One draw call for the nearby trail. The far section appears only on the map.
    const shape = new THREE.Shape();
    shape.moveTo(0, .29);
    shape.lineTo(.34, -.19);
    shape.lineTo(0, -.04);
    shape.lineTo(-.34, -.19);
    shape.closePath();
    const geometry = new THREE.ShapeGeometry(shape);
    geometry.rotateX(-Math.PI / 2);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffdc86, side: THREE.DoubleSide, toneMapped: false
    });
    this.markers = new THREE.InstancedMesh(geometry, material, 9);
    this.markers.frustumCulled = false;
    this.transform = new THREE.Object3D();
    this.world.scene.add(this.markers);
  }

  update() {
    if (!this.id) return;
    const pos = this.world.playerPos;
    const meters = Math.hypot(this.goal.x - pos.x, this.goal.z - pos.z);
    if (meters <= 2) return this.stop();
    let start = this.nearest(pos, true);
    // A visitor can wade beyond the dry grid. Search as far as the shore
    // from the outer world boundary only when the local search misses.
    if (start < 0) start = this.nearest(pos, true, 18);
    const entry = { x: start % this.stride - 52, z: Math.floor(start / this.stride) - 93 };
    const gap = Math.hypot(entry.x - pos.x, entry.z - pos.z);
    const recovery = start >= 0 && gap > 1.5 ? Math.round(gap) : 0;
    if (this.cell === start && this.recovery === recovery) return;
    this.cell = start;
    this.recovery = recovery;
    this.aim = this.goal;
    let path = '', count = 0, length = 0;
    for (let i = start, n = 0; i >= 0; i = this.next[i], n++) {
      const x = i % this.stride - 52, z = Math.floor(i / this.stride) - 93;
      path += (n ? 'L' : 'M') + x + ' ' + z;
      if (n === 2) this.aim = { x, z };
      const step = this.next[i] - i;
      if (!step) break;
      const dz = Math.round(step / this.stride);
      const dx = step - dz * this.stride;
      const size = Math.hypot(dx, dz);
      length += size;
      if (n % 2 === 0 || n > 11) continue;
      // The avatar covers the middle of the path in the close follow view.
      for (const offset of n <= 5 ? [-1, 1] : [0]) {
        const mx = x + offset * dz / size;
        const mz = z - offset * dx / size;
        const t = this.transform;
        t.position.set(mx, this.world.getWalkableHeightAt(mx, mz, 1.5) + .12, mz);
        t.rotation.y = Math.atan2(-dx, -dz);
        t.updateMatrix();
        this.markers.setMatrixAt(count++, t.matrix);
      }
    }
    this.markers.count = count;
    this.markers.instanceMatrix.needsUpdate = true;
    this.markers.visible = count > 0;
    if (recovery) {
      this.aim = entry;
      this.label.textContent = 'Back to path · ' + recovery + ' m';
    } else {
      this.label.textContent = this.name + ' · ' + Math.round(length || meters) + ' m';
    }
    this.line.setAttribute('d', path);
  }

  pointCamera(forward) {
    const pos = this.world.playerPos;
    const angle = Math.atan2(this.aim.x - pos.x, pos.z - this.aim.z) - Math.atan2(forward.x, -forward.z);
    const degrees = Math.round(angle * 180 / Math.PI);
    if (degrees === this.bearing) return;
    this.bearing = degrees;
    this.arrow.style.transform = 'rotate(' + degrees + 'deg)';
  }

  stop() {
    this.id = this.cell = null;
    this.hud.hidden = true;
    this.line.removeAttribute('d');
    if (this.markers) this.markers.visible = false;
  }
}

// Folded paper at the four lookouts. Only the collection bitmask is stored.
class GardenPlanes {
  constructor(world) {
    this.world = world;
    this.key = 'garden-planes-v1';
    this.places = world.elevatedTerraces;
    this.all = (1 << this.places.length) - 1;
    this.found = 0;
    try { this.found = Number(localStorage.getItem(this.key)) & this.all; } catch { /* Session only. */ }
    this.find = document.getElementById('find-plane');
    this.notice = document.querySelector('.plane-notice');
    this.group = new THREE.Group();
    this.group.visible = world.isFull3DMode;
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    world.scene.add(this.group);

    const geometry = new THREE.BufferGeometry();
    const tip = [0, .08, -.68], left = [-.53, .12, .45], right = [.53, .12, .45];
    const a = [-.07, .03, .29], b = [.07, .03, .29], keel = [0, -.22, .31];
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      ...tip, ...left, ...a, ...tip, ...a, ...keel, ...tip, ...keel, ...b, ...tip, ...b, ...right
    ], 3));
    const colors = [0xfff1ce, 0xb54220, 0xea7642, 0xffd898].flatMap(hex => {
      const c = new THREE.Color(hex).toArray();
      return [...c, ...c, ...c];
    });
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false });
    this.items = this.places.map((place, i) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(place.x, place.y + 1.75, place.z);
      mesh.rotation.set(.18, i * 1.2 + .6, .35);
      this.group.add(mesh);
      const icon = this.find.querySelector('svg').cloneNode(true);
      icon.classList.add('map-plane');
      document.querySelector('.garden-chart').append(icon);
      return { place, mesh, icon, bit: 1 << i };
    });
    this.find.onclick = () => this.guide();
    this.refresh();
  }

  refresh() {
    let count = 0;
    for (const { mesh, icon, bit } of this.items) {
      const collected = Boolean(this.found & bit);
      mesh.visible = !collected;
      icon.style.display = collected ? 'none' : '';
      if (collected) count++;
    }
    this.find.querySelector('span').textContent = this.found === this.all ? 'Play again' : 'Find planes';
    this.find.querySelector('small').textContent = count + '/' + this.items.length;
    return count;
  }

  save() {
    try { localStorage.setItem(this.key, String(this.found)); } catch { /* Session only. */ }
    return this.refresh();
  }

  guide() {
    const w = this.world;
    const distance = p => Math.hypot(p.x - w.playerPos.x, p.z - w.playerPos.z);
    if (this.found === this.all) {
      this.found = 0;
      this.replayOrigin = this.places.find(p => distance(p) <= 2);
      this.notice.textContent = '';
      this.save();
    }
    const next = this.items.filter(item => !(this.found & item.bit))
      .sort((a, b) => distance(a.place) - distance(b.place));
    const { place } = next.find(item => distance(item.place) > 3) || next[0];
    if (w.autoTourActive) w.toggleAutoTour();
    w.trail.start('plane', place.label, place);
    w.hideMinimap();
    w.setDockOpen(false);
  }

  drawMap(placeIcon) {
    for (const { icon, place } of this.items) placeIcon(icon, place.x, place.z);
  }

  checkLocation(x, z) {
    for (const { bit, place } of this.items) {
      const distance = Math.hypot(place.x - x, place.z - z);
      if (place === this.replayOrigin) {
        if (distance <= 2) return place.label;
        this.replayOrigin = null;
      }
      if (distance > place.r) continue;
      if (!(this.found & bit) && distance <= 2 && this.world.isFull3DMode) {
        this.found |= bit;
        const count = this.save();
        this.notice.textContent = this.found === this.all ? 'All four paper planes found!' :
          place.label + ' · Paper plane ' + count + ' of ' + this.items.length;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => { this.notice.textContent = ''; }, 3000);
      }
      return place.label;
    }
    return null;
  }

  animate(time) {
    if (this.found === this.all) return;
    for (const { place, mesh, bit } of this.items) {
      if (this.found & bit) continue;
      if (!this.reducedMotion.matches) {
        mesh.position.y = place.y + 1.75 + .12 * Math.sin(time * 1.6 + bit);
        mesh.rotation.y = time * .65 + bit;
      }
      const distance = this.world.camera.position.distanceTo(mesh.position);
      mesh.visible = distance > .85;
      mesh.scale.setScalar(THREE.MathUtils.smoothstep(distance, .85, 2.25));
    }
  }
}
