// Each CRT holds a 16 × 12 palette-indexed drawing. Only repaint its texture on save.
class PixelStudio {
  static palette = [
    ['Ink', '#101728'], ['Indigo', '#5353ab'], ['Sky', '#53c5ff'], ['Mint', '#54edaf'],
    ['Gold', '#ffd068'], ['Coral', '#ff625f'], ['Pink', '#ff9ad9'], ['Ivory', '#fff6df']
  ];

  static presets = [
    [
      '0000000000000000', '0000000000000700', '0006660000666000', '0067756006555600',
      '0657555665555560', '0655555555555560', '0065555555555100', '0006555555551000',
      '0700655555510000', '0000065555100000', '0000006551000000', '0000000110000000'
    ],
    [
      '1000000000000001', '1111000700000111', '1111111111111111', '1611114444111161',
      '6666644444466666', '5555444774445555', '5555447777445555', '1111000000001111',
      '2222111441112222', '1111114444111111', '0001111411111000', '0000004440000000'
    ],
    [
      '0000000000000000', '0007000000333300', '0000000003333300', '0000000033322000',
      '0033330032200000', '0023333030000700', '0000222330000000', '0000000030000000',
      '0000444444440000', '0000055555500000', '0000057557500000', '0000005555000000'
    ]
  ];

  static monitor(index) {
    const original = this.presets[index].join('');
    const key = 'portfolio.crt.v1.' + index;
    let saved;
    try { saved = localStorage.getItem(key); } catch { /* Private browsing */ }
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    const screen = {
      index, key, original, texture, name: ['left', 'center', 'right'][index],
      pixels: /^[0-7]{192}$/.test(saved) ? saved : original
    };
    this.render(screen.pixels, canvas);
    return screen;
  }

  static render(pixels, canvas, grid = false) {
    const ctx = canvas.getContext('2d');
    const size = canvas.width / 16;
    for (let i = 0; i < pixels.length; i++) {
      ctx.fillStyle = this.palette[pixels[i]][1];
      ctx.fillRect((i % 16) * size, Math.floor(i / 16) * size, size, size);
    }
    ctx.fillStyle = grid ? '#ffffff35' : '#07112840';
    for (let y = 0; y < canvas.height; y += grid ? size : 4) ctx.fillRect(0, y, canvas.width, 1);
    if (grid) {
      for (let x = 0; x < canvas.width; x += size) ctx.fillRect(x, 0, 1, canvas.height);
    }
  }

  constructor(editor) {
    const canvas = this.canvas = editor.querySelector('canvas');
    const palette = editor.querySelector('.crt-palette');
    PixelStudio.palette.forEach(([name, color], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = name;
      button.setAttribute('aria-label', name);
      button.style.setProperty('--swatch', color);
      button.setAttribute('aria-pressed', i === 4);
      button.onclick = () => {
        this.color = i;
        for (const item of palette.children) item.setAttribute('aria-pressed', item === button);
      };
      palette.append(button);
    });
    this.color = 4;
    this.undo = editor.querySelector('[data-tool="undo"]');
    this.undo.onclick = () => this.replace(this.history.pop(), false);
    editor.querySelector('[data-tool="clear"]').onclick = () => this.replace('0'.repeat(192));
    editor.querySelector('[data-tool="reset"]').onclick = () => this.replace(this.screen.original);

    const stroke = event => {
      if (this.pointer !== event.pointerId) return;
      const rect = canvas.getBoundingClientRect();
      const x = Math.min(15, Math.max(0, Math.floor(16 * (event.clientX - rect.left) / rect.width)));
      const y = Math.min(11, Math.max(0, Math.floor(12 * (event.clientY - rect.top) / rect.height)));
      // Interpolate over missed cells on fast swipes. Undo removes the whole stroke.
      const dx = x - this.x, dy = y - this.y;
      const steps = Math.max(1, Math.abs(dx), Math.abs(dy));
      const next = this.pixels.split('');
      for (let i = 1; i <= steps; i++) {
        next[Math.round(x - dx * (1 - i / steps)) + 16 * Math.round(y - dy * (1 - i / steps))] = this.color;
      }
      this.x = x;
      this.y = y;
      const pixels = next.join('');
      if (pixels !== this.pixels) {
        this.replace(pixels, !this.drawing);
        this.drawing = true;
      }
    };
    canvas.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      this.pointer = event.pointerId;
      this.drawing = false;
      stroke(event);
    };
    canvas.onpointermove = stroke;
    canvas.onlostpointercapture = () => { this.pointer = null; };
    canvas.onfocus = canvas.onblur = () => this.draw();
    canvas.onkeydown = event => {
      switch (event.code) {
        case 'ArrowLeft': this.x = Math.max(0, this.x - 1); break;
        case 'ArrowRight': this.x = Math.min(15, this.x + 1); break;
        case 'ArrowUp': this.y = Math.max(0, this.y - 1); break;
        case 'ArrowDown': this.y = Math.min(11, this.y + 1); break;
        case 'Space': {
          const i = this.y * 16 + this.x;
          this.replace(this.pixels.slice(0, i) + this.color + this.pixels.slice(i + 1));
          break;
        }
        default: return;
      }
      event.preventDefault();
      this.draw();
    };
  }

  open(screen) {
    this.screen = screen;
    this.x = this.y = 0;
    this.pointer = null;
    this.history = [];
    this.replace(screen.pixels, false);
  }

  replace(pixels, remember = true) {
    if (remember && this.pixels === pixels) return;
    if (remember) this.history.push(this.pixels);
    if (this.history.length > 50) this.history.shift();
    this.pixels = pixels;
    this.undo.disabled = !this.history.length;
    this.draw();
  }

  draw() {
    PixelStudio.render(this.pixels, this.canvas, true);
    if (this.canvas.matches(':focus-visible')) {
      const ctx = this.canvas.getContext('2d');
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 3;
      ctx.strokeRect(this.x * 32 + 2, this.y * 32 + 2, 28, 28);
      ctx.strokeStyle = 'black';
      ctx.lineWidth = 1;
      ctx.strokeRect(this.x * 32 + 2, this.y * 32 + 2, 28, 28);
    }
  }

  save() {
    const { texture, key } = this.screen;
    this.screen.pixels = this.pixels;
    PixelStudio.render(this.pixels, texture.image);
    texture.needsUpdate = true;
    try { localStorage.setItem(key, this.pixels); } catch { /* Keep the in-session drawing. */ }
  }
}
