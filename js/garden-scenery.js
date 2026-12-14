// Fixed scenery beyond the walking boundary. All ridge layers share one draw.
class GardenScenery {
  constructor(world, ground) {
    this.world = world;
    this.ridges = this.buildRidges();
    world.scene.add(this.ridges);
    const landscape = this.createLandscapeBuilder();
    this.buildHeadlands(landscape);
    this.buildLighthouse(landscape);
    this.cranes = this.buildCranes();
    this.groundHeight = this.terrainSampler(ground);
    this.buildWoodlands(landscape);
    this.meadows = this.buildMeadows();
    this.fly(0);
    this.fish = this.buildKoi();
    this.plants = this.buildRiverPlants();
    this.swim(0);
  }

  // Bake each stretch of distant scenery into one independently culled mesh.
  createLandscapeBuilder() {
    const source = new THREE.Group();
    const palette = new Map();
    const material = new THREE.MeshLambertMaterial({ vertexColors: true });
    const place = (geometry, color, x, y, z, sx = 1, sy = 1, sz = 1, yaw = 0) => {
      if (!palette.has(color)) palette.set(color, new THREE.MeshBasicMaterial({ color }));
      const part = new THREE.Mesh(geometry, palette.get(color));
      source.add(part);
      part.position.set(x, y, z);
      part.scale.set(sx, sy, sz);
      part.rotation.y = yaw;
    };
    const rock = new THREE.IcosahedronGeometry(1);
    const cliff = (x, y, z, width, height, depth, color) =>
      place(rock, color, x, y, z, width, height, depth, x * 7);
    // A broken lower edge keeps the branches from forming a straight skirt.
    const cone = new THREE.ConeGeometry(1, 1, 8, 1, true);
    const branches = cone.attributes.position;
    for (let i = 0; i < branches.count; i++) {
      if (branches.getY(i) > 0) continue;
      const k = i % 9;
      const length = k % 2 ? .6 : 1 + .12 * Math.sin(k * Math.PI * .25);
      branches.setXYZ(i, branches.getX(i) * length, -.17 - .31 * length, branches.getZ(i) * length);
    }
    cone.computeVertexNormals();
    const pine = (x, y, z, h) => {
      const tint = Math.sin(x * 8 + z * 2);
      place(cone, tint > 0 ? 0x132e24 : 0x102524, x, y + h * .36, z, h * .31, h * .72, h * .3, x);
      place(cone, tint > 0 ? 0x1e412c : 0x16302b, x, y + h * .54, z, h * .26, h * .65, h * .26, z);
      place(cone, tint > 0 ? 0x284631 : 0x1a3930, x, y + h * .73, z, h * .18, h * .54, h * .19, x + 1);
    };
    return (name, build) => {
      build({ place, cliff, pine });
      source.updateMatrixWorld(true);
      // The merger detaches its inputs, leaving the staging group empty.
      const batch = this.world.mergeStationaryMeshes(source.children.slice(), this.world.scene, material);
      batch.name = name;
    };
  }

  buildWoodlands(landscape) {
    let seed = 3067;
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const trunk = new THREE.CylinderGeometry(.075, .14, 1, 3, 1, true);
    const crown = new THREE.IcosahedronGeometry(1);
    // Each stand grows on the actual hill triangles, outside the walking limits.
    const stands = [
      [[-59,-69], [-65,-58], [-57,-51], [-66,-36], [-58,-29]],
      [[-62,-16], [-58,-5], [-61,7], [-55,18]],
      [[-45,28], [-35,35], [-20,32], [-11,39], [2,42]],
      [[12,34], [23,38], [32,32], [43,29]],
      [[57,17], [63,5], [57,-3], [61,-15]],
      [[58,-24], [67,-32], [58,-47], [62,-57], [57,-68]]
    ];
    stands.forEach((stand, sector) => {
      landscape('Valley grove ' + sector, ({ place, cliff, pine }) => {
        for (const [cx, cz] of stand) {
          for (let i = 0; i < 20; i++) {
            const a = i * 2.4, r = Math.sqrt(random());
            const x = cx + Math.cos(a) * 10 * r, z = cz + Math.sin(a) * 9 * r;
            if ((Math.abs(x) < 56 && z < 30) || Math.hypot(x, z + 26) > 74) continue;
            const y = this.groundHeight(x, z);
            const h = (3.5 + random() * 5) * (1 - r * .48);
            if (i % 5 === 0 || z < -70) {
              cliff(x, y, z, h * .42, h * .2, h * .33, i % 2 ? 0x232f28 : 0x323829);
              continue;
            }
            place(trunk, 0x34241b, x, y + h * .16, z, 1, h * .52, 1);
            if (i % 9 === 0) {
              place(crown, 0x622514, x, y + h * .53, z, h * .36, h * .24, h * .32, a);
              place(crown, 0x88361b, x + h * .12, y + h * .71, z, h * .29, h * .19, h * .28, a);
              place(crown, 0x783421, x - h * .21, y + h * .62, z, h * .24, h * .17, h * .24, a);
            } else {
              pine(x, y + h * .23, z, h * .85);
            }
          }
        }
      });
    });
  }

  buildHeadlands(landscape) {
    const fir = new THREE.ConeGeometry(1, 1, 5, 1, true);
    landscape('Wooded headlands', ({ cliff, place }) => {
      for (const [cx, cz, span, rise] of [[-29,-146,22,6], [23,-143,24,5], [-7,-140,18,2.3], [40,-148,13,3]]) {
        for (let i = -8; i <= 8; i++) {
          const x = cx + i * span / 8, z = cz + Math.sin(x) * 1.6;
          const h = (.86 + .18 * Math.cos(x * .62)) * rise * (1 - i * i / 80);
          cliff(x, 0, z, 4.3, h, 4.8, 0x26383b);
          cliff(x, h * .46, z, 3.9, h * .65, 4.2, 0x294739);
          if (i % 2 === 0) cliff(x, .1, z + 3.7, 2.6, .47 + h * .18, 1.9, 0x35434a);
          for (let j = -1; j <= 1; j++) {
            const height = .9 + (.55 + .4 * Math.sin(x * 3 + j)) * Math.min(3, h);
            place(fir, j ? 0x173329 : 0x21463a, x + j * .94, h * .79 + height / 2, z + j * .31,
              height * .26, height, height * .23, x);
          }
        }
      }
    });
  }

  buildLighthouse(landscape) {
    const x = -31, z = -128;
    landscape('West light', ({ place, cliff, pine }) => {
      cliff(x, .6, z, 7.4, 3.1, 5.6, 0x34404a);
      cliff(x, 1.9, z, 6.9, 2, 5.1, 0x445940);
      for (let i = 0; i < 22; i++) {
        const a = i * 2.4, spread = 6 + 2.5 * Math.sin(i * 5);
        const h = 1.3 + .8 * Math.sin(i * 1.9);
        cliff(x + spread * Math.cos(a), .1, z + spread * .63 * Math.sin(a), 2.5, h, 2, 0x39404a);
      }
      for (const [dx, dz, h] of [[-5,1,4], [-3,-.5,5.5], [-4,0,4.6], [3,-2,3.2], [5,0,3.6]]) {
        pine(x + dx, 2, z + dz, h);
      }

      const chalk = 0xffebc6, red = 0xa51f14, iron = 0x162333;
      const drum = (base, top, bottomRadius, topRadius, color) =>
        place(new THREE.CylinderGeometry(topRadius, bottomRadius, top - base, 16), color, x, (base + top) / 2, z);
      drum(2.9, 4.2, 2.1, 1.9, iron);
      drum(4.2, 7, 1.72, 1.53, chalk);
      drum(7, 9.4, 1.53, 1.37, red);
      drum(9.4, 12.4, 1.37, 1.16, chalk);
      drum(12.4, 12.95, 1.16, 1.84, iron);
      drum(12.95, 13.12, 1.84, 1.84, red);
      drum(13.12, 13.67, 1.06, 1.06, iron);
      drum(15, 15.18, 1.39, 1.39, iron);
      drum(15.18, 16.12, 1.39, .21, red);
      drum(16.12, 16.96, .12, .04, iron);
      const rail = new THREE.TorusGeometry(1.72, .055, 4, 16);
      rail.rotateX(Math.PI / 2);
      place(rail, iron, x, 13.9, z);
      const beam = new THREE.BoxGeometry(1, 1, 1);
      for (let i = 0; i < 12; i++) {
        const a = Math.PI * i / 6, dx = Math.sin(a), dz = Math.cos(a);
        const upright = (r, y, width, h) => place(beam, iron, x + r * dx, y, z + r * dz, width, h, .13, a);
        upright(1.72, 13.5, .07, .83);
        if (i % 2 === 0) upright(.96, 14.3, .11, 1.46);
        if (i % 3 === 0) {
          upright(1.62, 5.6, .52, 1.14);
          upright(1.26, 10.86, .43, .92);
        }
      }
    });
    this.beacon = new THREE.Mesh(new THREE.CylinderGeometry(.94, .94, 1.36, 12),
      new THREE.MeshBasicMaterial({ color: 0xffdf89, toneMapped: false }));
    this.beacon.position.set(x, 14.34, z);
    const halo = this.world.createGlowHalo(0xffb74d, 7, .27);
    halo.position.copy(this.beacon.position);
    this.world.scene.add(this.beacon, halo);
  }

  buildRidges() {
    const positions = [], colors = [], indices = [];
    function vertex(x, y, z, color, light) {
      colors.push(color.r * light, color.g * light, color.b * light);
      return positions.push(x, y, z) / 3 - 1;
    }
    // Separate profiles allow the hills to shift against one another as you walk.
    const layers = [
      [174, 30, 0x7186a0, 0xc6ced2],
      [121, 16, 0x536e80, 0xa7b9bb],
      [80, 8, 0x294941, 0x829274]
    ];
    layers.forEach(([radius, height, rock, haze], layer) => {
      const crest = new THREE.Color(rock), foot = new THREE.Color(haze);
      const count = 384;
      let last;
      for (let i = 0; i <= count; i++) {
        const t = i / count * Math.PI * 2, phase = layer * 3;
        const s = Math.sin(t), c = Math.cos(t);
        const wave = n => Math.sin(t * n + phase + n);
        const detail = .12 * wave(29) + .06 * wave(73) + .034 * wave(157);
        const profile = 1 + .29 * wave(5) + .23 * wave(9) + .17 * wave(16) + detail;
        const r = radius + 3 * wave(4) + 2 * wave(13) + 4 * detail;
        // Lower the near ridge into the bay and leave an opening for the snow peak.
        const inlet = THREE.MathUtils.smoothstep(c, .43 + .095 * wave(7), .82);
        const bay = THREE.MathUtils.smoothstep(c, .70, .88);
        const y = height * profile * (1 - inlet * [.79, .83, 1][layer])
          - (layer === 2 ? 4 * inlet : layer === 1 ? 7 * bay : 0);
        const x = r * s, z = -26 - r * c;
        const shade = 1 + detail * .58 + .06 * wave(8);
        const top = vertex(x, y, z, crest, shade);
        vertex(x * .94, y * .51, -26 - r * c * .94, crest, shade * 1.14);
        vertex(x * .9, -3, -26 - r * c * .9, foot, 1);
        // Aerial cameras can look into the valley from behind the ridges.
        // Overlap the next slope and dip below the water across the inlet.
        const back = radius + (layer === 0 ? 36 : 47);
        const valley = layer === 0 ? -4 : 1.65 + wave(19) - 6 * inlet;
        vertex(back * s, valley, -26 - back * c, foot, .86);
        if (i) {
          indices.push(last, top, top+1, last, top+1, last+1,
            last+1, top+1, top+2, last+1, top+2, last+2,
            last, last+3, top+3, last, top+3, top);
        }
        last = top;
        if (layer !== 2 || y < 1 || i === count) continue;
        // Irregular stepped evergreen silhouettes, rooted in the crest.
        const h = 1.6 + 1.1 * wave(127) + 1.5 * (1 + wave(19));
        for (let k = 0; k < 3; k++) {
          const base = y - .85 + k * h * .31, width = (1.1 - .22 * k) * (h * .16 + .27);
          const tip = vertex(x, base + h * .46 + .35, z, crest, .84 * shade);
          vertex(x - width * c, base, z - width * s, crest, .68 * shade);
          vertex(x + width * c, base, z + width * s, crest, .92 * shade);
          indices.push(tip, tip+1, tip+2);
        }
      }
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    const material = new THREE.MeshBasicMaterial({
      vertexColors: true, side: THREE.DoubleSide, toneMapped: false
    });
    return new THREE.Mesh(geometry, material);
  }

  terrainSampler(ground) {
    // Share the exact triangle interpolation between wildflower roots and wading.
    const { width, height, widthSegments: sx, heightSegments: sz } = ground.geometry.parameters;
    const vertices = ground.geometry.attributes.position;
    function surface(x, z) {
      const u = (x / width + .5) * sx, v = ((z - ground.position.z) / height + .5) * sz;
      const a = Math.floor(u), b = Math.floor(v), i = a + b * (sx + 1);
      const dx = u - a, dz = v - b;
      const left = vertices.getY(i + sx + 1), right = vertices.getY(i + 1);
      const y = dx + dz <= 1
        ? vertices.getY(i) * (1 - dx - dz) + dx * right + dz * left
        : vertices.getY(i + sx + 2) * (dx + dz - 1) + (1 - dx) * left + (1 - dz) * right;
      return y + ground.position.y;
    }
    return surface;
  }

  buildMeadows() {
    const surface = this.groundHeight;
    let seed = 723;
    const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const material = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true });
    material.customProgramCacheKey = () => 'meadow-breeze';
    material.onBeforeCompile = shader => {
      shader.uniforms.breeze = this.flightTime;
      shader.vertexShader = 'attribute float bend; uniform float breeze;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float phase = dot(position.xz, vec2(.85,.34)) - breeze * 1.45;
        transformed.x += bend * (.085 * sin(phase) + .043 * sin(phase * 1.7));
      `);
    };
    return this.world.elevatedTerraces.map(({x: cx, z: cz}) => {
      const positions = [], colors = [], indices = [], bend = [];
      const point = (x, y, z, weight, paint) => {
        colors.push((paint >> 16) / 255, ((paint >> 8) & 255) / 255, (paint & 255) / 255);
        bend.push(weight);
        return positions.push(x, y, z) / 3 - 1;
      };
      const side = Math.sign(cx);
      const patches = [[-4, 2],[-5, -1],[-7, 3],[2,4],[5,2],[5,-2],[1,-5],[9,3]];
      if (cz > 0) patches.push([7,6],[12,3],[16,7],[14,-3],[21,4],[25,7]);
      for (const [px,pz] of patches) {
        const hue = [0xffdda1,0xff541f,0xf99133,0xffefd6,0xff8c81][Math.floor(rand()*5)];
        const spread = 1.65 + rand() * 1.5;
        for (let i = 0; i < 52; i++) {
          const r = spread * Math.sqrt(rand()), angle = rand() * Math.PI * 2;
          const x = cx + side * px + Math.cos(angle) * r;
          const z = cz + pz + Math.sin(angle) * r * .66;
          if (Math.hypot(x-cx,z-cz) < 3 || Math.abs(x) < 6.3 || z < -70 || z > 23 ||
              this.world.steppingStonePads.some(p => (p.x-x)**2 + (p.z-z)**2 < 1.18)) continue;
          const y = surface(x,z), h = .2 + rand() * .32;
          const dx = Math.cos(angle), dz = Math.sin(angle);
          for (let k = -1; k <= 1; k++) {
            const width = k ? .035 : .014;
            const stalk = point(x - dz*width,y-.065,z + dx*width,0,0x263609);
            point(x + dz*width,y-.065,z - dx*width,0,0x3f5318);
            point(x + dx*.19*k,y + h*(k ? .51 : 1),z + dz*.19*k,h, k ? 0x9fb438 : 0x778a31);
            indices.push(stalk, stalk+1, stalk+2);
          }
          if (rand() > .44) continue;
          const size = .05 + .061 * rand(), tilt = .3 + .5 * rand();
          const center = point(x,y+h,z,h,0xfaa608);
          const paint = rand() < .74 ? hue : 0xfff3d0;
          for (let k = 0; k <= 12; k++) {
            const a = k * Math.PI / 6;
            const w = size * (k % 2 ? .68 : 1);
            const rim = point(x + Math.cos(a)*w, y+h+w*(.26 + tilt*Math.sin(a+angle)),
              z + Math.sin(a)*w,h,paint);
            if (k) indices.push(center,rim,rim-1);
          }
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('bend', new THREE.Float32BufferAttribute(bend, 1));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
      const meadow = new THREE.Mesh(geometry, material);
      this.world.scene.add(meadow);
      return meadow;
    });
  }

  buildRiverPlants() {
    const positions = [], colors = [], indices = [];
    function point(x, y, z, color) {
      colors.push((color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255);
      return positions.push(x, y, z) / 3 - 1;
    }
    const tau = Math.PI * 2;
    // Bend each blade outward, from a dark base to a sunlit tip.
    function rushes(x, z, height) {
      for (let i = 0; i < 32; i++) {
        const a = 2.4 * i + z;
        const dx = Math.cos(a), dz = Math.sin(a);
        const reach = .12 + (i % 9) * .066, width = .023 + .015 * Math.sin(i);
        const h = height * (.65 + .24 * Math.cos(i * 13 + x) + .2 * Math.sin(i));
        const root = point(x + dx * reach, -.08, z + dz * reach, 0x192b0c);
        point(x + dx * reach * 1.24 - dz * width, h * .53, z + dz * reach * 1.24 + dx * width, 0x385113);
        point(x + dx * reach * 1.24 + dz * width, h * .53, z + dz * reach * 1.24 - dx * width, 0x627d23);
        point(x + dx * reach * 1.55 + .12, h, z + dz * reach * 1.55, i % 3 ? 0xb5be42 : 0x989234);
        indices.push(root, root+1, root+2, root+2, root+1, root+3);
      }
    }
    function lily(x, z, size, flower) {
      // A small gap between the first and last edge leaves a notch.
      const center = point(x, .058, z, 0x132e12);
      for (let i = 0; i <= 12; i++) {
        const a = x + i * (tau - .43) / 12;
        const rim = point(x + size * Math.cos(a), .065 + .012 * Math.sin(3*a),
          z + .8 * size * Math.sin(a), i % 2 ? 0x528235 : 0x385c20);
        if (i) indices.push(center, rim-1, rim);
      }
      if (!flower) return;
      for (let i = 0; i < 16; i++) {
        const a = i * tau / 8 + (i >= 8 ? .38 : 0);
        const dx = Math.cos(a) * size, dz = Math.sin(a) * size;
        const reach = i < 8 ? .65 : .39;
        const petal = point(x, .08, z, 0xdc2244);
        point(x + dx * .21 - dz * .18, .08 + size * .18, z + dz * .21 + dx * .18, 0xff8f99);
        point(x + dx * .21 + dz * .18, .08 + size * .18, z + dz * .21 - dx * .18, 0xf95d87);
        point(x + dx * reach, .08 + size * (.99 - reach), z + dz * reach, 0xffefd7);
        indices.push(petal, petal+1, petal+2, petal+2, petal+1, petal+3);
      }
      const pollen = point(x, .08 + size * .63, z, 0xffb700);
      for (let i = 0; i <= 6; i++) {
        const a = i * tau / 6;
        const edge = point(x + .15 * size * Math.cos(a), .13, z + .15 * size * Math.sin(a), 0xff8300);
        if (i) indices.push(pollen, edge-1, edge);
      }
    }
    for (const side of [-1, 1]) {
      for (const [x, z] of [[5,-56],[10,-55.5],[15,-56],[20,-55],[22,-50],[21,-45],
        [15,-44],[10,-44],[8,-45.6],[6,-44]]) {
        for (let i = 0; i < 4; i++) {
          rushes(side * x + Math.cos(i * 4 + z), z + .48 * Math.sin(x + i), .64 + .32 * Math.sin(x + i * 2));
        }
      }
      for (const [x, z] of [[4.6,-54.3],[10,-54.8],[14,-45.7],[19,-51],[7,-46.4]]) {
        for (let i = 0; i < 9; i++) {
          const a = i * 2.4 + x * side;
          const r = Math.sqrt(i) * .46;
          lily(side * x + r * Math.cos(a), z + r * .74 * Math.sin(a),
            i % 4 === 0 ? .38 : .19 + .094 * Math.cos(i + z), i % 4 === 0);
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const bank = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
      side: THREE.DoubleSide, vertexColors: true
    }));
    this.world.scene.add(bank);
    return bank;
  }

  // One shared model for the flock. Forward is +Z, wings span the X axis.
  buildCranes() {
    const positions = [], colors = [], indices = [];
    const ivory = 0xfff9e6, gray = 0x83898c, black = 0x191e24;
    function point(x, y, z, color) {
      colors.push((color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255);
      return positions.push(x, y, z) / 3 - 1;
    }
    // Tapered cross sections for the torso, outstretched neck, head and beak.
    function loft(cx, sections) {
      sections.forEach(([z, y, width, height, paint], row) => {
        for (let i = 0; i < 10; i++) {
          const angle = i * Math.PI / 5;
          const v = point(cx + width * Math.sin(angle), y + height * Math.cos(angle), z, paint);
          const next = i === 9 ? v - 9 : v + 1;
          if (row) indices.push(v-10, v, next, v-10, next, next-10);
        }
      });
    }
    loft(0, [
      [-.76,.035,.006,.005,black],[-.54,.025,.13,.047,black],[-.38,0,.1,.09,gray],
      [-.22,0,.15,.13,ivory],[.04,0,.16,.15,ivory],[.23,.02,.115,.106,ivory],
      [.36,.037,.062,.062,ivory],[.54,.058,.042,.048,black],[.88,.09,.038,.046,black],
      [.95,.11,.082,.077,black],[1.04,.116,.078,.069,ivory],[1.09,.107,.042,.032,black],
      [1.39,.085,.002,.001,0xb67938]
    ]);
    loft(0, [[.93,.164,0,0,0x951b19],[1,.178,.061,.022,0xe22011],[1.08,.154,0,0,0xbf2510]]);
    for (const side of [-1, 1]) {
      loft(side * .051, [[-1.21,-.098,.003,.004,black],[-1.07,-.091,.018,.017,black],
        [-.59,-.067,.017,.016,black],[-.17,-.04,.024,.024,gray]]);
      // A cambered inner wing and overlapping primary feathers.
      const wing = (x, y, z, paint) => point(side * x, y, z, paint);
      const span = [[.09,.04,.25,-.39],[.36,.1,.28,-.51],[.78,.135,.21,-.48],
        [1.1,.12,.24,-.4],[1.36,.07,.17,-.3],[1.58,.03,.03,-.13]];
      span.forEach(([x, y, front, back], i) => {
        const v = wing(x,y,front,ivory);
        wing(x,y+.062,front*.52+back*.48,ivory);
        wing(x,y-.04,back, i > 2 ? black : gray);
        if (i) indices.push(v-3,v,v+1,v-3,v+1,v-2,v-2,v+1,v+2,v-2,v+2,v-1);
      });
      for (let i = 0; i < 10; i++) {
        const u = i / 9, x = .54 + .97 * u, z = -.2 + .21 * u, y = .13 - .08 * u;
        const sweep = .09 + .3 * u;
        const v = wing(x, y, z, gray);
        wing(x+.13,y,z+.022,ivory);
        wing(x+sweep+.11,y-.054,z-.24,black);
        wing(x+sweep+.065,y-.12,z-.39 + .19*u,black);
        wing(x+sweep-.025,y-.067,z-.25,black);
        indices.push(v,v+1,v+2,v,v+2,v+4,v+2,v+3,v+4);
      }
    }
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    shape.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    shape.setIndex(indices);
    shape.computeVertexNormals();
    const feathers = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    this.flightTime = { value: 0 };
    feathers.customProgramCacheKey = () => 'crane-flight';
    feathers.onBeforeCompile = shader => {
      shader.uniforms.flight = this.flightTime;
      shader.vertexShader = 'uniform float flight;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float reach = max(abs(position.x) - .15, 0.);
        float phase = flight + modelMatrix[3].y * .47;
        float stroke = smoothstep(-.62, .16, cos(phase * .74));
        float angle = .09 + stroke * .56 * sin(phase * 4.8 - reach * .54);
        transformed.x += sign(position.x) * reach * (cos(angle) - 1.);
        transformed.y += reach * sin(angle);
      `);
    };
    return [0, -1, 1].map(side => {
      const bird = new THREE.Mesh(shape, feathers);
      bird.scale.setScalar(side ? .87 : 1);
      this.world.scene.add(bird);
      return bird;
    });
  }

  fly(time) {
    this.flightTime.value = time;
    const angle = time * .145;
    const x = 34 * Math.sin(angle), z = 25 * Math.cos(angle);
    const yaw = Math.atan2(34 * Math.cos(angle), -25 * Math.sin(angle));
    const dx = Math.sin(yaw), dz = Math.cos(yaw);
    this.cranes.forEach((bird, i) => {
      const offset = i === 0 ? 0 : i === 1 ? -4.7 : 4.7;
      const trail = i ? 4.2 + .65 * Math.cos(time * .57 + i) : 0;
      bird.position.set(x + dz * offset - dx * trail, 14 + i * 1.2 + 1.5 * Math.sin(angle * 2 + i),
        -74 + z - dx * offset - dz * trail);
      bird.rotation.set(0, yaw, -.14 - .12 * Math.sin(angle) ** 2, 'YXZ');
    });
  }

  buildKoi() {
    const material = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    material.customProgramCacheKey = () => 'swimming-koi';
    material.onBeforeCompile = shader => {
      shader.uniforms.uWaterTime = this.world.waterTimeUniform;
      shader.vertexShader = 'uniform float uWaterTime;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float beat = uWaterTime * 5.2 + modelMatrix[3].x * .6;
        float flex = smoothstep(.0, .95, .3 - position.z);
        transformed.x += .16 * flex * sin(beat + position.z * 4.);
        transformed.y += abs(position.x) * .15 * sin(beat - 1.);
      `);
    };
    // Rings from nose to tail. Each color pattern follows the curved back.
    const rings = [[.46,.025],[.40,.09],[.28,.14],[.19,.154],[.04,.145],
      [-.09,.119],[-.2,.081],[-.32,.045],[-.4,.027]];
    const patterns = [[0xfff7da,0xf41102],[0xff7902,0xffd64c],[0x15161c,0xff2604]];
    const fish = [];
    for (let i = 0; i < 6; i++) {
      const positions = [], colors = [], indices = [];
      const [body, patch] = patterns[i % 3].map(hex => new THREE.Color(hex));
      const pearl = new THREE.Color(0xffeed2);
      function point(x, y, z, color) {
        colors.push(color.r, color.g, color.b);
        return positions.push(x, y, z) / 3 - 1;
      }
      rings.forEach(([z, r], j) => {
        for (let k = 0; k < 12; k++) {
          const a = k * Math.PI / 6;
          const spot = Math.cos(a + i * .34 + j) * .4 + Math.sin(j * 2.4 + i);
          const color = Math.cos(a) < -.35 ? pearl : spot > .18 ? patch : body;
          const v = point(r * Math.sin(a), r * .78 * Math.cos(a), z, color);
          const next = k === 11 ? v - 11 : v + 1;
          if (j) indices.push(v-12, next-12, v, next-12, next, v);
        }
      });
      for (const side of [-1, 1]) {
        const fin = point(.08 * side, 0, .22, body);
        point(.28 * side, -.05, .045, pearl);
        point(.21 * side, -.025, -.04, patch);
        point(.1 * side, 0, .06, body);
        indices.push(fin, fin+1, fin+2, fin, fin+2, fin+3);
        const tail = point(0, .02 * side, -.35, body);
        point(.10 * side, .13 * side, -.65, pearl);
        point(0, 0, -.57, patch);
        point(0, 0, -.35, body);
        indices.push(tail, tail+1, tail+2, tail, tail+2, tail+3);
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.scale.setScalar(1.06 - .1 * (i % 3));
      this.world.scene.add(mesh);
      fish.push(mesh);
    }
    return fish;
  }

  updateVisibility(eye, full = false) {
    for (const meadow of this.meadows) {
      const { center, radius } = meadow.geometry.boundingSphere;
      meadow.visible = full || eye.distanceToSquared(center) < (radius + 39) ** 2;
    }
    this.plants.visible = full || (Math.abs(eye.z + 50) < 40 && Math.abs(eye.x) < 58);
    this.riverVisible = full || (Math.abs(eye.z + 50) < 28 && Math.abs(eye.x) < 38);
    for (const mesh of this.fish) mesh.visible = this.riverVisible;
  }

  swim(time) {
    // Two shoals on opposite sides of the footbridge, turning along the tangent.
    this.fish.forEach((mesh, i) => {
      const side = i < 3 ? -1 : 1;
      const lane = i % 3;
      const a = time * (.22 + .035 * lane) + lane * 1.84 + side * .78;
      const rx = 2.65 + lane * 1.4, rz = 1.65 + lane * .82;
      mesh.position.set(side * (8 + rx * Math.cos(a)), -.16 + .037 * Math.sin(a * 3), -50 + rz * Math.sin(a));
      mesh.rotation.y = Math.atan2(-side * rx * Math.sin(a), rz * Math.cos(a));
    });
  }

  setLight(mode) {
    this.world.bayLight.value.setHex(mode === 'night' ? 0x243969 : mode === 'dusk' ? 0xffbaa7 : 0xffffff);
    this.ridges.material.color.setHex(mode === 'night' ? 0x273456 : mode === 'dusk' ? 0xf3b9a7 : 0xffffff);
  }
}

// A tiny repeatable noise tile. Mipmaps smooth the ripples at grazing angles.
function gardenRippleTexture() {
  const data = new Uint8Array(64 * 64 * 4);
  let seed = 417;
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    data[i] = seed >>> 24;
  }
  const texture = new THREE.DataTexture(data, 64, 64, THREE.RGBAFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = texture.needsUpdate = true;
  return texture;
}

// Project the silhouettes onto the ripples from the viewer's eye. No second scene render.
const gardenBayReflection = `
  vec2 ray = waterPosition - cameraPosition.xz;
  float eyeHeight = max(cameraPosition.y - .25, .08);
  float travel = length(ray);
  // Let the distant water dissolve into the sky beneath the photo horizon.
  gl_FragColor.a *= 1. - smoothstep(180., 340., travel);
  float facing = travel / max(.01, travel + eyeHeight);
  float deep = smoothstep(0., 18., -78. - waterPosition.y + wave.x * 2.);
  vec3 tint = mix(vec3(.24,.61,.56), vec3(.12,.36,.46), deep) * uBayLight;
  vec3 sea = mix(tint, gl_FragColor.rgb, .14 + .52 * facing * facing);
  sea *= 1. + .12 * wave.x + .08 * wave.y;
  if (ray.y < -.01) {
    vec2 slope = vec2(ray.x, eyeHeight) / -ray.y + wave * vec2(.045, .13);
    // Project the lantern at (-31, 14.34, -128) onto the same ripples as the gate.
    vec2 light = vec2(waterPosition.x + 31., -14.09) + slope * (128. + waterPosition.y);
    float lantern = 1. - smoothstep(.46, 2.4, length(light * vec2(1., .45)));
    sea += vec3(1.,.62,.22) * lantern * (.62 + wave.y * .48) * (1. - .84 * uBayLight.r);
    vec2 peak = vec2(waterPosition.x, 0.) + slope * (169. + waterPosition.y);
    float ridge = 26. * (1. - pow(min(1., abs(peak.x) / 42.), .75));
    float shadow = (1. - smoothstep(ridge - 2., ridge + 2., peak.y))
      * (1. - smoothstep(31., 44., abs(peak.x))) * step(-169., waterPosition.y);
    sea = mix(sea, mix(vec3(.26,.34,.43), vec3(.84,.86,.91),
      smoothstep(15., 24., peak.y)) * uBayLight, shadow * .57);
    vec2 gate = vec2(waterPosition.x, 0.) + slope * (126. + waterPosition.y);
    float post = max(abs(abs(gate.x) - 4.2) - .42, gate.y - 8.);
    float beam = max(abs(gate.y - 7.7) - .61, abs(gate.x) - 6.6);
    sea = mix(sea, vec3(.32,.16,.12) * uBayLight, .8 * step(-126., waterPosition.y)
      * (1. - smoothstep(-.12, .28, min(post, beam))));
  }
  float glint = smoothstep(.42, .87, wave.y + wave.x * .4);
  sea += vec3(1.,.95,.76) * uBayLight * glint * .39;
  for (int i = 0; i < BAY_LIGHTS; i++) {
    vec2 lamp = uLanterns[i] - cameraPosition.xz;
    float distanceToLamp = max(.01, length(lamp));
    vec2 dir = lamp / distanceToLamp;
    float along = distanceToLamp - dot(ray, dir);
    float across = dot(ray, vec2(-dir.y, dir.x)) + wave.x * .25;
    float size = clamp(distanceToLamp * .68 / eyeHeight, .42, 4.);
    float bloom = max(0., 1. - abs(along - size * .34) / (.4 + .66 * size));
    sea += vec3(1.,.63,.24) * bloom * (.23 + smoothstep(-.24, .56, wave.y))
      * (1. - smoothstep(.02,.36,abs(across))) * (1.15 - uBayLight.r * .76);
  }
  gl_FragColor.rgb = sea;
`;

