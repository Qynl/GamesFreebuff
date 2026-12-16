import '@fontsource/big-shoulders-display/latin-600';
import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/ibm-plex-mono/latin-400';
import '@fontsource/ibm-plex-mono/latin-500';
import '@fontsource/ibm-plex-mono/latin-600';
import './styles.css';
import { Game } from './game/game';

/**
 * Procedural fallback for the jumpscare portrait. The normal path uses ./scare.jpg when present;
 * if that asset is missing, this canvas-painted face is generated locally at boot.
 */
function makeScareDataUrl(): string {
  const w = 1280;
  const h = 720;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  let g = ctx.createRadialGradient(640, 360, 40, 640, 360, 760);
  g.addColorStop(0, '#0e282e');
  g.addColorStop(0.45, '#051014');
  g.addColorStop(1, '#010203');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  let s = 4177;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  ctx.save();
  ctx.translate(640, 345);
  ctx.rotate(-0.045);

  // Shoulders.
  ctx.fillStyle = '#030809';
  ctx.beginPath();
  ctx.ellipse(0, 500, 560, 270, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cranium and gaunt face.
  const headGrad = ctx.createLinearGradient(-230, -340, 210, 350);
  headGrad.addColorStop(0, '#c4dfe1');
  headGrad.addColorStop(0.26, '#65888e');
  headGrad.addColorStop(0.6, '#1a2d31');
  headGrad.addColorStop(1, '#061013');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(0, -20, 236, 340, 0, 0, Math.PI * 2);
  ctx.fill();

  // Skin mottling and vertical decay streaks.
  for (let i = 0; i < 3200; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = Math.sqrt(rnd());
    const x = Math.cos(a) * 236 * rr;
    const y = -20 + Math.sin(a) * 340 * rr;
    const dark = rnd() < 0.56;
    ctx.fillStyle = dark ? `rgba(4,14,16,${0.08 + rnd() * 0.36})` : `rgba(202,234,236,${0.04 + rnd() * 0.2})`;
    const rw = 2 + rnd() * 14;
    const rh = 8 + rnd() * 56;
    ctx.fillRect(x - rw / 2, y - rh / 2, rw, rh);
  }
  // Hollow cheeks and temple shadow.
  for (const sx of [-1, 1]) {
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(sx * 148, 86, 64, 156, sx * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(sx * 190, -130, 46, 150, sx * -0.18, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brow ridge.
  ctx.fillStyle = 'rgba(3,8,9,0.55)';
  ctx.beginPath();
  ctx.ellipse(0, -128, 196, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  // Heavy, asymmetric brows pressing down toward the bridge.
  ctx.strokeStyle = 'rgba(4, 10, 11, 0.78)';
  ctx.lineCap = 'round';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(-150, -116);
  ctx.lineTo(-46, -84);
  ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(146, -104);
  ctx.lineTo(48, -82);
  ctx.stroke();

  // Deep sockets with wet, human-sized eyes and cold pinprick pupils.
  const drawEye = (ex: number, ey: number, rx: number, ry: number, rot: number) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(rot);
    // Sunken socket shadow.
    const socket = ctx.createRadialGradient(0, 0, 2, 0, 0, rx + 16);
    socket.addColorStop(0, 'rgba(0,0,0,0.98)');
    socket.addColorStop(0.62, 'rgba(0,0,0,0.82)');
    socket.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = socket;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx + 16, ry + 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // Sclera, bloodshot and wet.
    const sclera = ctx.createRadialGradient(-rx * 0.2, -ry * 0.25, 1, 0, 0, rx);
    sclera.addColorStop(0, '#d9d2c2');
    sclera.addColorStop(0.55, '#9b9a8c');
    sclera.addColorStop(1, '#3a3d38');
    ctx.fillStyle = sclera;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Iris and pupil.
    ctx.fillStyle = '#1b2a2b';
    ctx.beginPath();
    ctx.arc(0, 1, Math.min(rx, ry) * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#010202';
    ctx.beginPath();
    ctx.arc(0, 1, Math.min(rx, ry) * 0.3, 0, Math.PI * 2);
    ctx.fill();
    const pg = ctx.createRadialGradient(-2, -2, 0, 0, 0, 12);
    pg.addColorStop(0, 'rgba(235,255,255,0.98)');
    pg.addColorStop(0.35, 'rgba(140,243,255,0.75)');
    pg.addColorStop(1, 'rgba(40,140,165,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(-2, -2, 12, 0, Math.PI * 2);
    ctx.fill();
    // Heavy upper lid cuts the eye into a suspicious slit.
    ctx.fillStyle = 'rgba(5, 11, 12, 0.94)';
    ctx.beginPath();
    ctx.ellipse(0, -ry * 0.98, rx + 10, ry * 0.86, rot * -0.6, 0, Math.PI * 2);
    ctx.fill();
    // Eyelids and wet rim.
    ctx.strokeStyle = 'rgba(8,14,15,0.9)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx + 1, ry + 1, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(220,240,238,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx - 1, ry - 1, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.restore();
  };
  drawEye(-88, -62, 32, 17, 0.16);
  drawEye(92, -50, 35, 21, -0.1);

  // Nose bridge, nostrils and wet highlight.
  ctx.strokeStyle = 'rgba(190,225,228,0.2)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-8, -28);
  ctx.lineTo(-14, 86);
  ctx.stroke();
  ctx.fillStyle = '#020505';
  ctx.beginPath();
  ctx.ellipse(-18, 98, 9, 16, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(20, 100, 10, 17, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(220,240,238,0.16)';
  ctx.beginPath();
  ctx.ellipse(-6, 58, 7, 26, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Open mouth with lips, teeth and a dark throat.
  const mouth = ctx.createLinearGradient(0, 150, 0, 300);
  mouth.addColorStop(0, '#050303');
  mouth.addColorStop(0.55, '#0b0505');
  mouth.addColorStop(1, '#240b0b');
  ctx.fillStyle = mouth;
  ctx.beginPath();
  ctx.ellipse(5, 214, 34, 74, 0.02, 0, Math.PI * 2);
  ctx.fill();
  // Lips.
  ctx.strokeStyle = 'rgba(150,160,150,0.42)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(5, 214, 36, 76, 0.02, 0, Math.PI * 2);
  ctx.stroke();
  // Upper and lower teeth, irregular.
  ctx.fillStyle = 'rgba(168,170,150,0.6)';
  for (let i = 0; i < 5; i++) {
    const tx = -16 + i * 8 + (rnd() - 0.5) * 3;
    ctx.fillRect(tx, 147 + rnd() * 6, 4, 7 + rnd() * 11);
    ctx.fillRect(tx + 1, 272 - rnd() * 9, 4, 6 + rnd() * 9);
  }
  ctx.fillStyle = 'rgba(70,18,18,0.7)';
  ctx.beginPath();
  ctx.ellipse(5, 236, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wet specular highlights on bone.
  ctx.fillStyle = 'rgba(225,245,242,0.16)';
  ctx.beginPath();
  ctx.ellipse(-72, -150, 34, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(118, 24, 16, 46, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-4, 322, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vein and crack lines.
  ctx.strokeStyle = 'rgba(8,18,20,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    let vx = -190 + rnd() * 380;
    let vy = -250 + rnd() * 150;
    ctx.moveTo(vx, vy);
    for (let j = 0; j < 6; j++) {
      vx += (rnd() - 0.5) * 42;
      vy += 18 + rnd() * 26;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Scanlines, tears and RGB slip.
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(140,243,255,${0.015 + rnd() * 0.05})`;
    ctx.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 260, 1);
  }
  for (let i = 0; i < 14; i++) {
    const y = rnd() * h;
    const hh = 2 + rnd() * 20;
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(140,243,255,0.12)' : 'rgba(255,90,70,0.1)';
    ctx.fillRect(0, y, w, hh);
  }
  const cy = ctx.createLinearGradient(0, 0, 0, h);
  cy.addColorStop(0, 'rgba(4,14,17,0.6)');
  cy.addColorStop(0.35, 'rgba(4,14,17,0)');
  cy.addColorStop(0.72, 'rgba(4,14,17,0)');
  cy.addColorStop(1, 'rgba(2,6,7,0.88)');
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = cy;
  ctx.fillRect(0, 0, w, h);

  return c.toDataURL('image/jpeg', 0.86);
}

const scareImg = document.querySelector<HTMLImageElement>('#js-img');
if (scareImg) {
  scareImg.src = makeScareDataUrl();
}

const game = new Game();
game.boot().catch((err: unknown) => {
  console.error(err);
  const status = document.querySelector('#boot-status');
  const pct = document.querySelector('#boot-pct');
  if (status) status.textContent = `SURVEY FAILED TO START · ${String((err as Error)?.message ?? err)}`;
  if (pct) pct.textContent = '!';
});
