import * as THREE from 'three';

export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = opts.aniso ?? 4;
  if (opts.repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  t.needsUpdate = true;
  return t;
}

function speckle(g, w, h, count, colors, minS = 1, maxS = 3, seed = 3) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    g.fillStyle = colors[Math.floor(r() * colors.length)];
    const s = minS + r() * (maxS - minS);
    g.beginPath();
    g.arc(r() * w, r() * h, s, 0, Math.PI * 2);
    g.fill();
  }
}

export function marbleTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rng(11);
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#aeb7c6');
    bg.addColorStop(0.5, '#9aa5b7');
    bg.addColorStop(1, '#b6bfcc');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      g.strokeStyle = i % 3 === 0 ? 'rgba(244,247,255,0.34)' : 'rgba(52,64,88,0.2)';
      g.lineWidth = 0.6 + r() * 2.4;
      g.beginPath();
      let x = r() * w, y = r() * h;
      g.moveTo(x, y);
      for (let k = 0; k < 5; k++) {
        const nx = x + (r() - 0.3) * 130, ny = y + (r() - 0.4) * 90;
        g.quadraticCurveTo(x + (r() - 0.5) * 80, y + (r() - 0.5) * 80, nx, ny);
        x = nx; y = ny;
      }
      g.stroke();
    }
    // large tile joints (texture tiles 4 x 4 across the floor repeat)
    g.strokeStyle = 'rgba(20,26,40,0.45)';
    g.lineWidth = 4;
    for (let i = 0; i <= 2; i++) {
      g.beginPath(); g.moveTo(i * w / 2, 0); g.lineTo(i * w / 2, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * h / 2); g.lineTo(w, i * h / 2); g.stroke();
    }
    g.strokeStyle = 'rgba(230,236,250,0.22)';
    g.lineWidth = 1.5;
    for (let i = 0; i <= 2; i++) {
      g.beginPath(); g.moveTo(i * w / 2 + 3, 0); g.lineTo(i * w / 2 + 3, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * h / 2 + 3); g.lineTo(w, i * h / 2 + 3); g.stroke();
    }
  }, { repeat: [7, 5.5] });
}

export function woodTexture(base = '#6e4b33', dark = '#3f2819', repeat = [5, 5]) {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rng(21);
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    const planks = 8, pw = w / planks;
    for (let i = 0; i < planks; i++) {
      const tone = r();
      g.fillStyle = `rgba(${tone > 0.5 ? 255 : 0},${tone > 0.5 ? 220 : 0},${tone > 0.5 ? 170 : 0},${0.04 + r() * 0.06})`;
      g.fillRect(i * pw, 0, pw, h);
      g.strokeStyle = dark;
      g.globalAlpha = 0.55;
      g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(i * pw, 0); g.lineTo(i * pw, h); g.stroke();
      g.globalAlpha = 1;
      for (let k = 0; k < 9; k++) {
        g.strokeStyle = `rgba(30,16,8,${0.04 + r() * 0.08})`;
        g.lineWidth = 1 + r();
        g.beginPath();
        const x = i * pw + 4 + r() * (pw - 8);
        g.moveTo(x, 0);
        g.bezierCurveTo(x + (r() - 0.5) * 14, h * 0.33, x + (r() - 0.5) * 14, h * 0.66, x + (r() - 0.5) * 8, h);
        g.stroke();
      }
      // staggered plank ends
      const off = ((i * 197) % 400) / 400 * h;
      g.strokeStyle = 'rgba(20,10,6,0.4)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(i * pw, off); g.lineTo((i + 1) * pw, off); g.stroke();
    }
  }, { repeat });
}

export function carpetTexture(base = '#56101e', accent = '#d9a85a', repeat = [6, 6]) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = accent;
    g.globalAlpha = 0.32;
    g.lineWidth = 3;
    for (let i = -1; i < 5; i++) {
      g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 128, 128); g.lineTo(i * 64, 256); g.stroke();
      g.beginPath(); g.moveTo(i * 64 + 128, 0); g.lineTo(i * 64 + 64, 128); g.lineTo(i * 64 + 128, 256); g.stroke();
    }
    g.globalAlpha = 0.2;
    g.fillStyle = accent;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      g.save(); g.translate(x * 64 + 32, y * 64 + 32); g.rotate(Math.PI / 4); g.fillRect(-5, -5, 10, 10); g.restore();
    }
    g.globalAlpha = 1;
    speckle(g, w, h, 900, ['rgba(0,0,0,0.12)', 'rgba(255,220,180,0.05)'], 0.5, 1.4, 8);
  }, { repeat });
}

export function terrazzoTexture(repeat = [5, 3]) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#c9bfb0';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 520, ['#8d3d33', '#2f5d62', '#d8a24b', '#eee6da', '#5a6474', '#b76c86', '#3c4a3a'], 2, 7, 31);
    speckle(g, w, h, 900, ['rgba(255,255,255,0.5)', 'rgba(40,35,30,0.28)'], 0.8, 2.2, 32);
    g.strokeStyle = 'rgba(60,50,40,0.35)';
    g.lineWidth = 3;
    g.strokeRect(0, 0, w, h);
    g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
    g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  }, { repeat });
}

export function checkerTexture(a = '#e9e5dc', b = '#1f4a3e', repeat = [5, 4], n = 4) {
  return canvasTex(256, 256, (g, w, h) => {
    const s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      g.fillStyle = (x + y) % 2 ? b : a;
      g.fillRect(x * s, y * s, s, s);
    }
    g.strokeStyle = 'rgba(0,0,0,0.16)';
    g.lineWidth = 2;
    for (let i = 0; i <= n; i++) {
      g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke();
    }
    speckle(g, w, h, 260, ['rgba(255,255,255,0.14)', 'rgba(0,0,0,0.08)'], 0.5, 2, 44);
  }, { repeat });
}

export function concreteTexture(repeat = [4, 4], base = '#7b7f86') {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rng(51);
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${0.025 + r() * 0.05})`;
      const s = 4 + r() * 40;
      g.fillRect(r() * w, r() * h, s, s);
    }
    g.strokeStyle = 'rgba(20,22,28,0.35)';
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(w * 0.5, 0); g.lineTo(w * 0.5, h); g.stroke();
    g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke();
    g.strokeStyle = 'rgba(15,15,20,0.25)';
    g.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      let x = r() * w, y = r() * h; g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 90; y += (r() - 0.5) * 70; g.lineTo(x, y); }
      g.stroke();
    }
  }, { repeat });
}

export function shutterTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#5e6672'); grad.addColorStop(0.45, '#9aa3af'); grad.addColorStop(1, '#4d5560');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      g.fillStyle = 'rgba(10,14,20,0.55)'; g.fillRect(0, y, w, 4);
      g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(0, y + 4, w, 2);
      g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(0, y + 11, w, 3);
    }
  }, { repeat: [3, 1] });
}

export function glowTexture() {
  return canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.25, 'rgba(255,255,255,0.65)');
    gr.addColorStop(0.6, 'rgba(255,255,255,0.18)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

export function poolTexture() {
  return canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)');
    gr.addColorStop(0.4, 'rgba(255,255,255,0.4)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

export function noiseTexture(seed = 7, tint = '#a9c4bb') {
  return canvasTex(128, 96, (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = '#05090a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1200; i++) {
      const v = Math.floor(r() * 190 + 30);
      g.fillStyle = `rgb(${v * 0.55},${v},${v * 0.86})`;
      g.fillRect(r() * w, r() * h, 1 + r() * 2.2, 1);
    }
    g.fillStyle = 'rgba(0,0,0,0.28)';
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2);
    g.fillStyle = tint; g.font = '700 11px "Manrope Variable", sans-serif'; g.textAlign = 'center';
    g.fillText('CAM FEED OFFLINE', w / 2, h - 8);
  });
}

/* ---------------- Neon signage ---------------- */

function fitText(g, text, maxW, size, weight, family, italic) {
  let s = size;
  do {
    g.font = `${italic ? 'italic ' : ''}${weight} ${s}px ${family}`;
    if (g.measureText(text).width <= maxW) break;
    s -= 4;
  } while (s > 18);
  return s;
}

export function signTexture({
  text, sub = '', w = 1024, h = 256, color = '#ffd27a', core = '#fff6e0', glowColor = color,
  family = 'display', weight = 700, italic = false, size = 150, bg = null, border = 0, borderColor = color,
  letterSpacing = 0, subColor = '#f6e9d2', coreAlpha = 1, glowSize = 1, small = null, subSize = 34, align = 'center',
}) {
  return canvasTex(w, h, (g) => {
    if (bg) {
      g.fillStyle = bg;
      if (border) {
        g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, Math.min(28, h * 0.14)); g.fill();
      } else g.fillRect(0, 0, w, h);
    }
    if (border) {
      g.strokeStyle = borderColor; g.lineWidth = border; g.globalAlpha = 0.85;
      g.beginPath(); g.roundRect(border, border, w - border * 2, h - border * 2, Math.min(26, h * 0.12)); g.stroke();
      g.globalAlpha = 1;
    }
    const fam = family === 'display' ? '"Bodoni Moda", Georgia, serif' : '"Manrope Variable", "Segoe UI", sans-serif';
    const cx = w / 2;
    const subH = (sub || small) ? Math.round(h * 0.24) : 0;
    const mainY = h / 2 + (subH ? -subH * 0.24 : 0);
    const mainH = h - subH;

    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = glowColor; g.shadowBlur = Math.min(60, mainH * 0.28 * glowSize);
    const mainSize = fitText(g, text, w * 0.88, size, weight, fam, italic);
    if ('letterSpacing' in g) g.letterSpacing = `${letterSpacing}px`;
    for (let pass = 0; pass < 2; pass++) {
      g.fillStyle = color;
      g.fillText(text, cx, mainY);
    }
    g.shadowBlur = 8 * glowSize;
    g.globalAlpha = coreAlpha;
    g.fillStyle = core;
    g.fillText(text, cx, mainY);
    g.globalAlpha = 1;
    g.shadowBlur = 0;
    if ('letterSpacing' in g) g.letterSpacing = '0px';

    if (sub) {
      g.font = `700 ${subSize}px "Manrope Variable", sans-serif`;
      if ('letterSpacing' in g) g.letterSpacing = `${Math.max(2, subSize * 0.22)}px`;
      g.fillStyle = subColor;
      g.shadowColor = glowColor; g.shadowBlur = 10 * glowSize;
      const sy = h - subH * 0.55 - 4;
      g.fillText(sub, cx, sy);
      g.shadowBlur = 0;
      if ('letterSpacing' in g) g.letterSpacing = '0px';
    }
    if (small) {
      g.font = `700 ${subSize * 0.85}px "Manrope Variable", sans-serif`;
      g.fillStyle = subColor; g.globalAlpha = 0.85;
      g.fillText(small, cx, h - subH * 0.55 - 4);
      g.globalAlpha = 1;
    }
    if (align !== 'center') { /* reserved */ }
  });
}

export function plainTextTexture({
  text, w = 512, h = 128, color = '#f5efe4', family = 'ui', weight = 800, size = 48, bg = 'rgba(8,12,20,0.9)', letterSpacing = 2,
}) {
  return canvasTex(w, h, (g) => {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
    const fam = family === 'display' ? '"Bodoni Moda", Georgia, serif' : '"Manrope Variable", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = color;
    if ('letterSpacing' in g) g.letterSpacing = `${letterSpacing}px`;
    fitText(g, text, w * 0.9, size, weight, fam, false);
    g.fillText(text, w / 2, h / 2 + 1);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  });
}

export function menuBoardTexture(title, items, accent = '#ffb347', bg = '#10131c') {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, accent + '44'); gr.addColorStop(1, 'transparent');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = accent; g.fillRect(0, 0, w, 52);
    g.fillStyle = '#16110b'; g.font = '800 30px "Manrope Variable", sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left';
    if ('letterSpacing' in g) g.letterSpacing = '3px';
    g.fillText(title, 22, 28);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.font = '700 21px "Manrope Variable", sans-serif';
    items.forEach((it, i) => {
      g.fillStyle = '#f6ecdc'; g.textAlign = 'left'; g.fillText(it[0], 26, 86 + i * 38);
      g.fillStyle = accent; g.textAlign = 'right'; g.fillText(it[1], w - 26, 86 + i * 38);
    });
  });
}

/* ---------------- Posters, windows, parking floor ---------------- */

const POSTERS = [
  { title: 'MIDNIGHT RUN', sub: 'THE CITY NEVER SLEEPS', a: '#ff4d7d', b: '#2b0a2e', c: '#ffd166', seed: 5 },
  { title: 'THE GLASS HOUR', sub: 'ONE NIGHT. ONE CHANCE.', a: '#57e6ff', b: '#081a3a', c: '#f2d6a2', seed: 9 },
  { title: 'NEON TIDE', sub: 'DIVE IN', a: '#5cf2b8', b: '#061f2b', c: '#ff8a5c', seed: 13 },
  { title: 'LAST PROJECTION', sub: 'A FILM BY N. VOSS', a: '#f2c879', b: '#2a0d16', c: '#f5ecd9', seed: 17 },
];

export function posterTexture(i) {
  const p = POSTERS[i % POSTERS.length];
  return canvasTex(512, 768, (g, w, h) => {
    const r = rng(p.seed * 77);
    const bg = g.createLinearGradient(0, 0, w * 0.4, h);
    bg.addColorStop(0, p.b); bg.addColorStop(0.6, '#0a0c16'); bg.addColorStop(1, p.b);
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // soft light halo
    let halo = g.createRadialGradient(w * 0.52, h * 0.4, 10, w * 0.52, h * 0.4, 260);
    halo.addColorStop(0, p.a + 'cc'); halo.addColorStop(0.45, p.a + '33'); halo.addColorStop(1, 'transparent');
    g.fillStyle = halo; g.fillRect(0, 0, w, h * 0.72);
    // art: circle + skyline or figure
    g.save(); g.translate(w * 0.52, h * 0.4);
    g.fillStyle = p.c; g.beginPath(); g.arc(0, 0, 86, 0, Math.PI * 2); g.fill();
    g.fillStyle = p.b; g.beginPath(); g.arc(24, -18, 82, 0, Math.PI * 2); g.fill();
    g.restore();
    g.fillStyle = '#060810';
    for (let k = 0; k < 14; k++) {
      const bw = 22 + r() * 34, bh = 50 + r() * 200, x = k * 38 - 8, y = h * 0.7 - bh;
      g.fillRect(x, y, bw, bh + 120);
    }
    g.fillStyle = p.a;
    for (let k = 0; k < 80; k++) {
      if (r() > 0.45) g.fillRect(4 + Math.floor(r() * 26) * 19, h * 0.55 + r() * 150, 4, 5);
    }
    // bottom gradient
    let bot = g.createLinearGradient(0, h * 0.6, 0, h);
    bot.addColorStop(0, 'transparent'); bot.addColorStop(1, 'rgba(4,6,12,0.96)');
    g.fillStyle = bot; g.fillRect(0, h * 0.55, w, h * 0.45);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fff8ec'; g.shadowColor = p.a; g.shadowBlur = 22;
    fitText(g, p.title, w * 0.86, 76, 900, '"Bodoni Moda", serif', false);
    g.fillText(p.title, w / 2, h - 128);
    g.shadowBlur = 0;
    g.fillStyle = p.c; g.font = '700 17px "Manrope Variable", sans-serif';
    if ('letterSpacing' in g) g.letterSpacing = '5px';
    g.fillText(p.sub, w / 2, h - 74);
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.font = '600 12px "Manrope Variable", sans-serif';
    g.fillText('NORTHGATE PICTURE HOUSE · NOW SHOWING', w / 2, h - 34);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.strokeStyle = p.a + 'aa'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
  });
}

export function cityWindowTexture() {
  return canvasTex(1024, 384, (g, w, h) => {
    const r = rng(88);
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#040814'); sky.addColorStop(0.55, '#0b1a36'); sky.addColorStop(1, '#1c2c4a');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(220,235,255,${0.2 + r() * 0.7})`;
      g.fillRect(r() * w, r() * h * 0.6, 1 + r() * 1.6, 1 + r() * 1.6);
    }
    const mx = w * 0.78, my = h * 0.22;
    let mg = g.createRadialGradient(mx, my, 4, mx, my, 95);
    mg.addColorStop(0, 'rgba(225,238,255,0.95)'); mg.addColorStop(0.2, 'rgba(170,200,255,0.4)'); mg.addColorStop(1, 'transparent');
    g.fillStyle = mg; g.fillRect(mx - 100, my - 100, 200, 200);
    g.fillStyle = '#e8f1ff'; g.beginPath(); g.arc(mx, my, 24, 0, Math.PI * 2); g.fill();
    // far skyline
    for (let layer = 0; layer < 2; layer++) {
      let x = -20;
      while (x < w + 30) {
        const bw = 30 + r() * 70, bh = (layer ? 70 : 110) + r() * (layer ? 120 : 170);
        g.fillStyle = layer ? '#050a14' : '#0a1324';
        g.fillRect(x, h - bh, bw, bh);
        const cols = Math.floor(bw / 13), rows = Math.floor(bh / 17);
        for (let c = 0; c < cols; c++) for (let q = 0; q < rows; q++) {
          if (r() > 0.62) {
            g.fillStyle = r() > 0.25 ? 'rgba(255,206,120,0.85)' : 'rgba(110,220,255,0.8)';
            g.fillRect(x + 5 + c * 12, h - bh + 8 + q * 16, 5, 7);
          }
        }
        x += bw + 3 + r() * 14;
      }
    }
    g.fillStyle = 'rgba(90,150,220,0.06)'; g.fillRect(0, 0, w, h);
  });
}

export function parkingFloorTexture() {
  return canvasTex(1024, 704, (g, w, h) => {
    const r = rng(101);
    g.fillStyle = '#4f545c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${0.02 + r() * 0.05})`;
      g.fillRect(r() * w, r() * h, 2 + r() * 26, 2 + r() * 26);
    }
    // dark oil stains
    for (let i = 0; i < 14; i++) {
      g.fillStyle = 'rgba(10,12,16,0.14)';
      g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 50, 10 + r() * 26, r() * 3, 0, Math.PI * 2); g.fill();
    }
    // lane
    g.strokeStyle = 'rgba(240,200,70,0.82)'; g.lineWidth = 8; g.setLineDash([34, 24]);
    g.beginPath(); g.moveTo(70, h * 0.36); g.lineTo(w - 60, h * 0.36); g.stroke();
    g.setLineDash([]);
    // bays bottom right
    g.strokeStyle = 'rgba(240,200,70,0.82)'; g.lineWidth = 7;
    for (let i = 0; i < 4; i++) {
      const x = 620 + i * 100;
      g.beginPath(); g.moveTo(x, h * 0.56); g.lineTo(x, h - 34); g.stroke();
    }
    g.beginPath(); g.moveTo(620, h * 0.56); g.lineTo(920, h * 0.56); g.stroke();
    // stencils
    g.save(); g.translate(w * 0.2, h * 0.7); g.rotate(-0.05);
    g.fillStyle = 'rgba(240,208,110,0.55)'; g.font = '900 150px "Manrope Variable", sans-serif'; g.textAlign = 'center';
    g.fillText('P2', 0, 0);
    g.font = '800 26px "Manrope Variable", sans-serif'; g.fillText('NORTHGATE PARKING', 0, 44);
    g.restore();
    // no parking hatch
    g.strokeStyle = 'rgba(220,70,70,0.5)'; g.lineWidth = 8;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(120 + i * 34, h * 0.86); g.lineTo(150 + i * 34, h * 0.8); g.stroke(); }
  });
}

export function paintPosterTexture() {
  return posterTexture(1);
}

/* ---------------- Animated screens ---------------- */

export function liveScreen(kind = 'voltA') {
  let w = 512, h = 288;
  if (kind === 'cinema') { w = 640; h = 288; }
  if (kind === 'kiosk') { w = 384; h = 512; }
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;

  const drawVolt = (t, variant) => {
    const palettes = [
      ['#031326', '#0b7dff', '#53f2ff', '#ff3fa4'],
      ['#180a2c', '#7a2cff', '#ff4fd8', '#ffd166'],
      ['#04150f', '#00c48c', '#9cff6b', '#f4ff8a'],
    ];
    const p = palettes[variant % palettes.length];
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, p[0]); bg.addColorStop(1, '#02040a');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let halo = g.createRadialGradient(w * 0.72, h * 0.35, 10, w * 0.72, h * 0.35, 230);
    halo.addColorStop(0, p[1] + 'cc'); halo.addColorStop(1, 'transparent');
    g.fillStyle = halo; g.fillRect(0, 0, w, h);
    // sweeping diagonal light
    g.save(); g.translate(w * 0.5, h * 0.5); g.rotate(-0.4);
    g.fillStyle = p[2] + '26';
    for (let i = -3; i < 4; i++) g.fillRect(i * 120 + ((t * 40) % 120), -260, 26, 520);
    g.restore();
    if ((variant % 3) === 0) {
      // equaliser
      for (let i = 0; i < 26; i++) {
        const bh = 24 + Math.abs(Math.sin(t * (1.4 + i * 0.19) + i * 0.7)) * 120 + Math.abs(Math.sin(t * 2.7 + i)) * 30;
        const gr = g.createLinearGradient(0, h, 0, h - bh);
        gr.addColorStop(0, p[1]); gr.addColorStop(1, p[2]);
        g.fillStyle = gr; g.fillRect(36 + i * 17.4, h - 44 - bh, 11, bh);
      }
      g.fillStyle = '#f4fbff'; g.font = '900 68px "Manrope Variable", sans-serif'; g.textAlign = 'left';
      g.fillText('VOLT', 34, 86);
      g.fillStyle = p[2]; g.font = '700 17px "Manrope Variable", sans-serif';
      g.fillText('SOUND · VISION · PLAY', 38, 112);
    } else if ((variant % 3) === 1) {
      g.save(); g.translate(w * 0.5, h * 0.5);
      const s = 1 + Math.sin(t * 1.6) * 0.04;
      g.scale(s, s);
      g.fillStyle = '#f6f7ff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '900 150px "Manrope Variable", sans-serif'; g.fillText('8K', 0, -8);
      g.fillStyle = p[2]; g.font = '800 22px "Manrope Variable", sans-serif';
      if ('letterSpacing' in g) g.letterSpacing = '8px';
      g.fillText('QUANTUM VISION', 0, 88);
      if ('letterSpacing' in g) g.letterSpacing = '0px';
      g.restore();
      g.fillStyle = p[3]; g.beginPath(); g.arc(w - 54, 46, 12, 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = p[2]; g.font = '900 64px "Manrope Variable", sans-serif'; g.textAlign = 'left';
      g.fillText('GAME ON.', 34, 96);
      g.fillStyle = '#ffffff'; g.font = '700 20px "Manrope Variable", sans-serif';
      g.fillText('CONSOLES · HEADSETS · MONITORS', 38, 128);
      const cols = ['#ff4d7d', '#ffd166', '#5cf2b8', '#57e6ff', '#b388ff'];
      for (let i = 0; i < 5; i++) {
        const y = 170 + i * 21;
        g.fillStyle = cols[i]; g.fillRect(38, y, 60 + Math.abs(Math.sin(t * 0.7 + i)) * 330, 10);
      }
    }
    g.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
  };

  const drawKiosk = () => {
    g.fillStyle = '#071018'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f2c879'; g.font = 'italic 900 44px "Bodoni Moda", serif'; g.textAlign = 'center';
    g.fillText('Northgate', w / 2, 64);
    g.fillStyle = 'rgba(242,200,121,0.6)'; g.fillRect(46, 82, w - 92, 2);
    g.fillStyle = '#d8e7f2'; g.font = '800 15px "Manrope Variable", sans-serif';
    if ('letterSpacing' in g) g.letterSpacing = '4px';
    g.fillText('MALL DIRECTORY · LEVEL 1', w / 2, 112);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.strokeStyle = '#69e6ff'; g.lineWidth = 3; g.strokeRect(42, 138, w - 84, 250);
    g.fillStyle = 'rgba(60,150,190,0.18)'; g.fillRect(42, 138, w - 84, 250);
    g.fillStyle = 'rgba(105,230,255,0.5)';
    g.fillRect(62, 160, 84, 46); g.fillRect(160, 160, 66, 46); g.fillRect(240, 160, 88, 46);
    g.fillStyle = 'rgba(242,200,121,0.55)'; g.fillRect(62, 220, 266, 24);
    g.fillStyle = 'rgba(105,230,255,0.45)'; g.fillRect(62, 258, 130, 104); g.fillRect(206, 258, 122, 48);
    g.fillStyle = '#ff4d7d'; g.beginPath(); g.arc(190, 338, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.font = '800 13px "Manrope Variable", sans-serif'; g.textAlign = 'left';
    g.fillText('YOU ARE HERE', 204, 343);
    const rows = [['L1', 'SKY DECK · CINEMA · SECURITY'], ['L0', 'SHOPS · SKY COURT · P2 PARKING']];
    g.textAlign = 'center';
    rows.forEach((r, i) => {
      g.fillStyle = '#f2c879'; g.font = '800 16px "Manrope Variable", sans-serif';
      g.fillText(r[0], 74, 420 + i * 32);
      g.fillStyle = '#cfe3ef'; g.font = '700 14px "Manrope Variable", sans-serif'; g.textAlign = 'left';
      g.fillText(r[1], 104, 420 + i * 32); g.textAlign = 'center';
    });
  };

  const drawCinema = (t) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#020416'); bg.addColorStop(0.55, '#071a38'); bg.addColorStop(1, '#0d2b36');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const r = rng(9);
    for (let i = 0; i < 130; i++) {
      g.fillStyle = `rgba(235,242,255,${0.25 + 0.6 * Math.abs(Math.sin(t * 0.6 + i))})`;
      g.fillRect(r() * w, r() * h * 0.6, 1.5, 1.5);
    }
    // moon
    let halo = g.createRadialGradient(w * 0.8, h * 0.2, 2, w * 0.8, h * 0.2, 80);
    halo.addColorStop(0, 'rgba(225,240,255,0.9)'); halo.addColorStop(0.25, 'rgba(140,200,255,0.35)'); halo.addColorStop(1, 'transparent');
    g.fillStyle = halo; g.fillRect(w * 0.8 - 90, h * 0.2 - 90, 180, 180);
    g.fillStyle = '#e8f2ff'; g.beginPath(); g.arc(w * 0.8, h * 0.2, 18, 0, Math.PI * 2); g.fill();
    // aurora curtains
    const bands = [['#4dffb8', 0.0, 52, 0.9], ['#42c7ff', 1.3, 38, 0.8], ['#c07cff', 2.4, 30, 0.65], ['#62ffd0', 3.4, 22, 0.55]];
    bands.forEach(([col, ph, amp, spd], bi) => {
      for (let layer = 0; layer < 5; layer++) {
        g.beginPath();
        for (let x = 0; x <= w; x += 16) {
          const k = x / w;
          const env = Math.sin(Math.PI * k) ** 0.8;
          const y = h * 0.26 + Math.sin(k * 6.0 + t * spd * 0.5 + ph + layer * 0.22) * amp * (0.45 + env) + (k - 0.5) * 40;
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 16) {
          const k = x / w;
          const y = h * 0.26 + Math.sin(k * 6.0 + t * spd * 0.5 + ph + layer * 0.22) * amp * (0.45 + Math.sin(Math.PI * k) ** 0.8) + (k - 0.5) * 40 + 90;
          g.lineTo(x, y);
        }
        g.closePath();
        g.fillStyle = col; g.globalAlpha = (0.055 + layer * 0.012) * (0.7 + 0.3 * Math.sin(t * 0.7 + bi));
        g.fill();
      }
    });
    g.globalAlpha = 1;
    // mountains
    g.fillStyle = '#040b14';
    g.beginPath(); g.moveTo(0, h);
    const peaks = [[0, h * 0.72], [80, h * 0.58], [150, h * 0.68], [240, h * 0.48], [330, h * 0.66], [430, h * 0.52], [520, h * 0.66], [w, h * 0.55], [w, h]];
    peaks.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill();
    // lake highlight
    const lake = g.createLinearGradient(0, h * 0.78, 0, h);
    lake.addColorStop(0, 'rgba(70,220,190,0.26)'); lake.addColorStop(1, 'rgba(10,30,40,0.05)');
    g.fillStyle = lake; g.fillRect(0, h * 0.78, w, h * 0.22);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = 'rgba(140,255,220,0.16)';
      g.fillRect(w * 0.24 + Math.sin(t * 0.3 + i) * 26, h * 0.81 + i * 6, 180 - i * 14, 2);
    }
    g.fillStyle = 'rgba(255,248,235,0.92)'; g.textAlign = 'center';
    g.font = '900 34px "Bodoni Moda", serif';
    if ('letterSpacing' in g) g.letterSpacing = '10px';
    g.fillStyle = 'rgba(255,248,235,0.55)';
    g.fillText('AURORA', w / 2, h - 22);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  };

  const draw = (t) => {
    if (kind === 'cinema') drawCinema(t);
    else if (kind === 'kiosk') drawKiosk();
    else drawVolt(t, kind === 'voltB' ? 1 : kind === 'voltC' ? 2 : 0);
    tex.needsUpdate = true;
  };
  draw(0);
  return { texture: tex, draw };
}

export function posterCanvas(i) { return posterTexture(i); }
