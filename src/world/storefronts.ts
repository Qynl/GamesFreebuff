import * as THREE from 'three';
import type { BuildingData } from './types';
import { classifyBuilding } from './classify';
import type { DoorAnchor, SignKind } from './doors';
import { appendShopHall, hallDepthFor, hallHeightFor, LitAccum } from './shopHalls';

/**
 * Street-level storefronts for every footprint.
 *
 * The facade shader draws windows above the ground floor; this module builds
 * the real street wall in front of it: glazed shop bays with lit interiors,
 * painted sign bands, fabric awnings, pilasters, stall risers and a stone
 * cornice. Everything is merged into four world-space meshes (frames, awnings,
 * shop glass, signs), placed on the same edge as the building's street door so
 * the door sits in the middle of its own shopfront.
 *
 * Local frame per building (matches DoorAnchor.yaw): +X runs along the wall,
 * +Y is up, +Z points out to the street. z = 0 is the facade plane.
 */

export interface StorefrontSystem {
  group: THREE.Group;
  stats: { buildings: number; bays: number; awnings: number; triangles: number; meshes: number; shop3d: { active: number; triangles: number; halls: number; rooms: number; screens: number; rebuilds: number } };
  /** Per building index: shop bay openings in the door-anchor frame (for interior shells). */
  shellBays: ShopBayOpening[][];
  /** Theatre and cinema frontages (marquee, blade sign, poster cases). */
  places: Array<{ index: number; kind: 1 | 2; edge: number; x: number; z: number; nx: number; nz: number }>;
  /** Box each streamed shop hall occupies in the door-anchor frame (for interior shells). */
  hallBoxes: HallBox[];
  /** Hall boxes of the halls that are built right now (shell shader carves them out). */
  activeHallBoxes: HallBox[];
  update(nightGlow: number, viewerX?: number, viewerZ?: number): void;
  dispose(): void;
}

type Style = 'modern' | 'classic' | 'shop' | 'residential';

export interface HallBox {
  index: number;
  ax: number;
  az: number;
  c: number;
  s: number;
  half: number;
  depth: number;
  height: number;
  /** Hall theme 0..12 (see shopHalls.ts); the walk-in room is built from the same theme. */
  theme: number;
}

interface SignDef {
  label: string;
  sub?: string;
  bg: string;
  ink: string;
  accent: string;
  serif?: boolean;
  display: number;
}

/** 64 sign bands, 4 columns x 16 rows in the sign atlas. */
const SIGNS: SignDef[] = [
  { label: 'CAFE', sub: 'ESPRESSO · PASTRIES', bg: '#1b2a22', ink: '#f6e3b8', accent: '#c9a25a', serif: true, display: 0 },
  { label: 'COFFEE', sub: 'ROASTED DAILY', bg: '#2a1c12', ink: '#ffe6bd', accent: '#d79a55', display: 0 },
  { label: 'DELI & GROCERY', sub: 'OPEN 24 HOURS', bg: '#14261a', ink: '#f3efc8', accent: '#e0b64e', display: 1 },
  { label: 'PIZZA', sub: 'BRICK OVEN · SLICES', bg: '#2b1512', ink: '#ffe1c2', accent: '#d9553f', display: 4 },
  { label: 'BOOKS', sub: 'NEW · USED · RARE', bg: '#141c2a', ink: '#f3dfb2', accent: '#b99152', serif: true, display: 2 },
  { label: 'FLOWERS', sub: 'FRESH CUT DAILY', bg: '#16261b', ink: '#f5f1d4', accent: '#d98aa4', serif: true, display: 7 },
  { label: 'MARKET', sub: 'FRUIT · VEG · ORGANIC', bg: '#1a2a16', ink: '#eef5cc', accent: '#9bc25d', display: 8 },
  { label: 'BAKERY', sub: 'BREAD · CAKES · TARTS', bg: '#2b2116', ink: '#ffe9c4', accent: '#d9a45f', serif: true, display: 6 },
  { label: 'BAR & GRILL', sub: 'COCKTAILS · LATE KITCHEN', bg: '#1c1114', ink: '#ffd7c4', accent: '#d9584d', display: 5 },
  { label: 'TAILOR', sub: 'ALTERATIONS · SINCE 1954', bg: '#171a24', ink: '#e9eef5', accent: '#8fa8c4', serif: true, display: 3 },
  { label: 'PHARMACY', sub: 'PRESCRIPTIONS · GIFTS', bg: '#10261f', ink: '#e2fbf1', accent: '#54b89a', display: 1 },
  { label: 'HARDWARE', sub: 'KEYS · PAINT · TOOLS', bg: '#2a1f12', ink: '#ffe9bd', accent: '#d4893c', display: 8 },
  { label: 'WINE & LIQUOR', sub: 'FINE WINES · SPIRITS', bg: '#1d1222', ink: '#f0dcc0', accent: '#a678c9', serif: true, display: 5 },
  { label: 'JEWELRY', sub: 'WATCHES · REPAIRS', bg: '#101820', ink: '#ffe9b8', accent: '#d9b463', serif: true, display: 3 },
  { label: 'SHOES', sub: 'LEATHER · SNEAKERS', bg: '#181a1e', ink: '#f2efe8', accent: '#b8b0a2', display: 3 },
  { label: 'OPTICAL', sub: 'EYES · LENSES · FRAMES', bg: '#101c26', ink: '#e3f3ff', accent: '#6aa7d6', display: 3 },
  { label: 'GALLERY', sub: 'CONTEMPORARY ART', bg: '#1b1a18', ink: '#f4ecd9', accent: '#c9b28c', serif: true, display: 3 },
  { label: 'HOTEL', sub: 'ENTRANCE · CHECK IN', bg: '#141a1c', ink: '#f6e6bd', accent: '#cfa75c', serif: true, display: 10 },
  { label: 'THEATRE', sub: 'BOX OFFICE · TONIGHT 8 PM', bg: '#240f14', ink: '#ffe2c2', accent: '#e0a04e', serif: true, display: 10 },
  { label: 'LOBBY', sub: 'ELEVATORS · DIRECTORY', bg: '#161d24', ink: '#ffe3b3', accent: '#c7a466', serif: true, display: 9 },
  { label: 'RESIDENCES', sub: 'NO. 1 · INTERCOMS', bg: '#1d1916', ink: '#f0e2c6', accent: '#b99a6a', serif: true, display: 11 },
  { label: 'STUDIO', sub: 'CLASSES · WORKSHOPS', bg: '#131b20', ink: '#e8f2f4', accent: '#89b8c4', display: 10 },
  { label: 'NOODLES', sub: 'HAND PULLED · SOUP', bg: '#2a1710', ink: '#ffe3bd', accent: '#e0793e', display: 0 },
  { label: 'SUSHI', sub: 'ROLLS · RAMEN · BENTO', bg: '#121c22', ink: '#eef6f4', accent: '#d9645a', display: 8 },
  { label: 'BAGELS', sub: 'BAKED ON PREMISES', bg: '#2a2114', ink: '#ffedc8', accent: '#d9a452', display: 6 },
  { label: 'GIFTS', sub: 'CARDS · SOUVENIRS · TOYS', bg: '#1c1630', ink: '#f4e8ff', accent: '#b58ce0', display: 3 },
  { label: 'MUSIC', sub: 'RECORDS · INSTRUMENTS', bg: '#1a1414', ink: '#ffe2b8', accent: '#e0853c', display: 11 },
  { label: 'ANTIQUES', sub: 'EST. 1968 · APPRAISALS', bg: '#1e1a14', ink: '#f4e5c2', accent: '#b99b62', serif: true, display: 2 },
  { label: 'BARBER', sub: 'CUTS · SHAVES · WALK INS', bg: '#14181f', ink: '#f2f0e8', accent: '#d9504a', display: 3 },
  { label: 'CLEANERS', sub: 'WASH · FOLD · PRESS', bg: '#12202a', ink: '#e4f2ff', accent: '#66a8d9', display: 1 },
  { label: 'TEA HOUSE', sub: 'LOOSE LEAF · BOBA', bg: '#182316', ink: '#f4f0d2', accent: '#9cc27a', serif: true, display: 0 },
  { label: 'NEWS', sub: 'MAGAZINES · LOTTO · ATM', bg: '#231a12', ink: '#ffe6bd', accent: '#d69b4e', display: 1 },
  { label: 'GROCERY', sub: 'FRESH PRODUCE · DAILY', bg: '#1a2a16', ink: '#f2f6d8', accent: '#9bc25d', display: 8 },
  { label: 'COFFEE SHOP', sub: 'BREAKFAST · LUNCH', bg: '#2a1c12', ink: '#ffe6bd', accent: '#d79a55', display: 0 },
  { label: 'DINER', sub: 'OPEN LATE · 24 HRS', bg: '#231a14', ink: '#ffe9c8', accent: '#d9584d', display: 5 },
  { label: 'SNEAKERS', sub: 'NEW RELEASES · CONSIGNMENT', bg: '#181a1e', ink: '#f4f1ea', accent: '#e0743a', display: 3 },
  { label: 'VINTAGE', sub: 'CLOTHING · VINYL · DECOR', bg: '#221817', ink: '#f6e3c4', accent: '#c98f5a', serif: true, display: 3 },
  { label: 'DRUGSTORE', sub: 'PHARMACY · COSMETICS', bg: '#10261f', ink: '#e2fbf1', accent: '#54b89a', display: 1 },
  { label: 'CONVENIENCE', sub: 'SNACKS · DRINKS · ATM', bg: '#1b2430', ink: '#eaf3ff', accent: '#e0b64e', display: 1 },
  { label: 'RAMEN', sub: 'TONKOTSU · GYOZA', bg: '#2a1710', ink: '#ffe3bd', accent: '#e0793e', display: 0 },
  { label: 'TACOS', sub: 'BURRITOS · BOWLS', bg: '#24180f', ink: '#fff0cc', accent: '#7fbf4a', display: 0 },
  { label: 'BURGERS', sub: 'SHAKES · FRIES', bg: '#2b1912', ink: '#ffe7c2', accent: '#e0a03c', display: 0 },
  { label: 'FRIED CHICKEN', sub: 'WINGS · BISCUITS · SIDES', bg: '#2b1512', ink: '#ffe9c9', accent: '#e08a3a', display: 0 },
  { label: 'COCKTAILS', sub: 'HAPPY HOUR · 4 TO 7', bg: '#1c1114', ink: '#ffd7c4', accent: '#c05a8a', display: 5 },
  { label: 'SPORTS BAR', sub: 'GAMES ON BIG SCREENS', bg: '#141a22', ink: '#f2f5f8', accent: '#e0b64e', display: 5 },
  { label: 'CINEMA', sub: 'SHOWTIMES · TONIGHT', bg: '#240f14', ink: '#ffe2c2', accent: '#e0a04e', serif: true, display: 10 },
  { label: 'COMEDY CLUB', sub: 'LIVE STAND-UP · NIGHTLY', bg: '#241228', ink: '#ffe3f2', accent: '#e07ab0', display: 10 },
  { label: 'ART SUPPLY', sub: 'PAINT · PAPER · CANVAS', bg: '#1b1a18', ink: '#f4ecd9', accent: '#e0743a', display: 3 },
  { label: 'STATIONERY', sub: 'CARDS · PRINTING · POST', bg: '#151d2a', ink: '#eef3fb', accent: '#8fa8c4', serif: true, display: 3 },
  { label: 'TOYS', sub: 'GAMES · GIFTS · PUZZLES', bg: '#1c1630', ink: '#f4e8ff', accent: '#e0b64e', display: 3 },
  { label: 'CHOCOLATE', sub: 'TRUFFLES · SWEETS', bg: '#2a1f16', ink: '#ffecd0', accent: '#d9a45f', serif: true, display: 6 },
  { label: 'ICE CREAM', sub: 'SCOOPS · SHAKES · SUNDAES', bg: '#241c2a', ink: '#fff0f6', accent: '#e88aa8', display: 6 },
  { label: 'SANDWICH', sub: 'SUBS · SALADS · SOUP', bg: '#1a2a16', ink: '#f2f6d8', accent: '#d9a45f', display: 0 },
  { label: 'SALAD', sub: 'BOWLS · WRAPS · JUICE', bg: '#16261b', ink: '#f5f1d4', accent: '#9bc25d', display: 8 },
  { label: 'PHONE REPAIR', sub: 'UNLOCKED · ACCESSORIES', bg: '#101c26', ink: '#e3f3ff', accent: '#6aa7d6', display: 3 },
  { label: 'LUGGAGE', sub: 'TRAVEL BAGS · SUITCASES', bg: '#171a24', ink: '#e9eef5', accent: '#b99152', display: 3 },
  { label: 'WATCHES', sub: 'SALES · SERVICE', bg: '#101820', ink: '#ffe9b8', accent: '#d9b463', serif: true, display: 3 },
  { label: 'FABRIC', sub: 'TEXTILES · TRIMMINGS', bg: '#221a24', ink: '#f4e6f2', accent: '#b58ce0', display: 3 },
  { label: 'CAMERA', sub: 'FILM · REPAIRS · RENTALS', bg: '#181a1e', ink: '#f2efe8', accent: '#b8b0a2', display: 3 },
  { label: 'TOBACCO', sub: 'CIGARS · PAPERS · LOTTO', bg: '#231a12', ink: '#ffe6bd', accent: '#d69b4e', display: 1 },
  { label: 'LAUNDROMAT', sub: 'WASH · DRY · FOLD', bg: '#12202a', ink: '#e4f2ff', accent: '#66a8d9', display: 1 },
  { label: 'ITALIAN DELI', sub: 'COLD CUTS · PANINI', bg: '#14261a', ink: '#f3efc8', accent: '#d9553f', display: 0 },
  { label: 'MUSEUM SHOP', sub: 'ART BOOKS · PRINTS', bg: '#1b1a18', ink: '#f4ecd9', accent: '#c9b28c', serif: true, display: 3 },
  { label: 'MUSIC HALL', sub: 'LIVE BANDS · TONIGHT', bg: '#2a1015', ink: '#ffe2c2', accent: '#e0a04e', serif: true, display: 10 },
];

const SHOP_SIGN_IDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
/** Ground-floor sign mixes: lobbies keep their identity, other bays are real shops. */
const MODERN_SIGN_IDS = [19, 19, 19, 21, 16, 17, 18, 1, 35, 34, 10, 31, 43, 54, 33, 32];
const CLASSIC_SIGN_IDS = [19, 19, 17, 18, 21, 16, 9, 13, 4, 28, 14, 15, 44, 56, 2, 8, 7, 30, 61, 50];
const SIGN_ID_LOBBY = 19;
const SIGN_ID_STUDIO = 21;
const SIGN_ID_RESIDENCES = 20;

const DISPLAY_COLS = 4;
const DISPLAY_ROWS = 3;
const SIGN_COLS = 4;
const SIGN_ROWS = 16;

/* -------------------------------------------------------------------------- */
/* Deterministic helpers                                                      */
/* -------------------------------------------------------------------------- */

function hash01(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function rngFrom(seed: number): () => number {
  let a = (Math.floor(seed * 1_000_000) ^ 0x9e3779b9) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/* -------------------------------------------------------------------------- */
/* Canvas art: shop window displays                                           */
/* -------------------------------------------------------------------------- */

function ell(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string): void {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function pendant(ctx: CanvasRenderingContext2D, x: number, len: number, r: number, glow: string): void {
  rect(ctx, x - 0.8, 0, 1.6, len, 'rgba(22,18,14,0.9)');
  ell(ctx, x, len + r, r * 2.6, r * 2.6, 'rgba(255,214,150,0.16)');
  ctx.fillStyle = '#2a2118';
  ctx.beginPath();
  ctx.moveTo(x - r, len + r);
  ctx.lineTo(x + r, len + r);
  ctx.lineTo(x + r * 0.3, len);
  ctx.lineTo(x - r * 0.3, len);
  ctx.closePath();
  ctx.fill();
  ell(ctx, x, len + r + 2, r * 0.75, r * 0.55, glow);
}

function personSilhouette(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string): void {
  // Head + shoulders standing at floor level y.
  ell(ctx, x, y - 27 * s, 6.5 * s, 7.5 * s, color);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.quadraticCurveTo(x - 11 * s, y - 22 * s, x, y - 21 * s);
  ctx.quadraticCurveTo(x + 11 * s, y - 22 * s, x + 11 * s, y);
  ctx.closePath();
  ctx.fill();
}

function drawDisplayCell(ctx: CanvasRenderingContext2D, theme: number, w: number, h: number, rng: () => number): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  const floorY = h * 0.9;

  if (theme === 0) {
    // Café: warm room, counter, pendants, tables and guests.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2b1c12');
    g.addColorStop(0.55, '#6e4527');
    g.addColorStop(1, '#3a2416');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#2a1a10');
    // Back counter and shelves.
    rect(ctx, 12, h * 0.5, w - 24, 7, '#c9a067');
    rect(ctx, 12, h * 0.5 + 7, w - 24, 22, '#5a3822');
    for (let i = 0; i < 16; i++) {
      const cx = 18 + i * 14 + rng() * 4;
      rect(ctx, cx, h * 0.5 - 13, 6 + rng() * 4, 12, ['#e8d6b4', '#c96a45', '#8cae6a', '#e0b24e', '#7d96b8'][Math.floor(rng() * 5)]);
    }
    rect(ctx, 8, h * 0.34, w - 16, 6, '#3a2516');
    for (let i = 0; i < 10; i++) {
      ell(ctx, 22 + i * 23 + rng() * 6, h * 0.34 - 5, 5, 5, ['#e9dcc2', '#caa36a', '#d67b52'][Math.floor(rng() * 3)]);
    }
    // Menu board.
    rect(ctx, w * 0.58, 12, w * 0.34, 38, '#16120f');
    for (let i = 0; i < 5; i++) rect(ctx, w * 0.6, 17 + i * 6, w * (0.2 + rng() * 0.1), 2, 'rgba(245,225,185,0.75)');
    // Pendants and guests / tables.
    pendant(ctx, w * 0.18, 22, 9, '#ffe2ac');
    pendant(ctx, w * 0.46, 26, 9, '#ffe2ac');
    pendant(ctx, w * 0.82, 20, 8, '#ffe2ac');
    for (const [tx, ty] of [[w * 0.27, h * 0.8], [w * 0.68, h * 0.82]]) {
      rect(ctx, tx - 2, ty, 4, 22, '#1e1610');
      ell(ctx, tx, ty, 27, 5.5, '#d6b98c');
      rect(ctx, tx - 14, ty - 8, 8, 8, '#f1e4cc');
      personSilhouette(ctx, tx - 34, ty + 24, 1.05, '#2a1a14');
      personSilhouette(ctx, tx + 36, ty + 24, 1.0, '#402821');
    }
  } else if (theme === 1) {
    // Deli / grocery: shelves of goods and a glowing fridge.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1d2a1c');
    g.addColorStop(0.6, '#5e6a3c');
    g.addColorStop(1, '#2b2f1d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#3b3526');
    rect(ctx, 0, 10, w, 14, '#f2e6b8');
    for (let c = 0; c < 8; c++) rect(ctx, 6 + c * 32, 12, 16, 10, ['#c9463a', '#e6b74a', '#3d8c58'][c % 3]);
    // Shelving rows.
    const colors = ['#d64c3c', '#e8b84a', '#4d9c5a', '#3f79a8', '#e07a3e', '#efe2c4', '#8e5aa8', '#c44a7a'];
    for (let row = 0; row < 4; row++) {
      const sy = 40 + row * 30;
      rect(ctx, 8, sy, w * 0.66, 4, '#2a241a');
      for (let i = 0; i < 22; i++) {
        const bw = 5 + rng() * 5;
        const bh = 12 + rng() * 11;
        rect(ctx, 12 + i * 7.6, sy - bh, bw, bh, colors[Math.floor(rng() * colors.length)]);
      }
    }
    // Glass-door fridge.
    rect(ctx, w * 0.72, 26, w * 0.25, h * 0.66, '#10232a');
    const fg = ctx.createLinearGradient(0, 26, 0, 26 + h * 0.66);
    fg.addColorStop(0, '#bdeeff');
    fg.addColorStop(1, '#3d7d96');
    ctx.fillStyle = fg;
    ctx.fillRect(w * 0.73, 30, w * 0.105, h * 0.6);
    ctx.fillRect(w * 0.845, 30, w * 0.105, h * 0.6);
    for (let row = 0; row < 4; row++) {
      for (let c = 0; c < 4; c++) {
        rect(ctx, w * 0.735 + c * 7 + (c > 1 ? w * 0.115 : 0), 38 + row * 24, 5, 17, colors[Math.floor(rng() * colors.length)]);
      }
    }
    // Hanging produce baskets + shopper.
    for (let i = 0; i < 6; i++) ell(ctx, 20 + i * 13, 30, 6, 5, ['#e8a03a', '#c9483a', '#7aac4a'][i % 3]);
    personSilhouette(ctx, w * 0.57, floorY + 4, 1.2, '#201812');
  } else if (theme === 2) {
    // Bookshop: tall shelves, warm lamps, reading chair.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2a1d12');
    g.addColorStop(0.6, '#6a4a2c');
    g.addColorStop(1, '#33241a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#3a2a1c');
    const bookCols = ['#a83a32', '#d0a03e', '#2f5e7a', '#3f7a54', '#e4d6b8', '#7a4a8c', '#c46a3a', '#25334f'];
    for (let sx = 0; sx < 4; sx++) {
      const bx = 6 + sx * w * 0.245;
      rect(ctx, bx, 16, w * 0.225, floorY - 10, '#3a2516');
      for (let shelf = 0; shelf < 5; shelf++) {
        const sy = 24 + shelf * (floorY - 36) / 5;
        rect(ctx, bx + 3, sy + (floorY - 36) / 5 - 4, w * 0.225 - 6, 3, '#23160d');
        let x = bx + 5;
        while (x < bx + w * 0.225 - 12) {
          const bw = 3.5 + rng() * 4;
          const bh = (floorY - 36) / 5 - 8 - rng() * 9;
          rect(ctx, x, sy + (floorY - 36) / 5 - 7 - bh, bw, bh, bookCols[Math.floor(rng() * bookCols.length)]);
          x += bw + 1.2;
        }
      }
    }
    for (let i = 0; i < 3; i++) pendant(ctx, w * (0.25 + i * 0.25), 10, 8, '#ffe0a4');
    // Table stack in the middle.
    rect(ctx, w * 0.42, floorY - 26, w * 0.16, 5, '#5a3a22');
    for (let i = 0; i < 4; i++) rect(ctx, w * 0.43 + i * 1.5, floorY - 31 - i * 5, w * 0.14 - i * 3, 4, bookCols[(i * 3 + 1) % bookCols.length]);
    personSilhouette(ctx, w * 0.34, floorY + 2, 1.12, '#1c1512');
  } else if (theme === 3) {
    // Boutique / studio / gallery: mannequins, track lights, bright wall.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#d8d2c8');
    g.addColorStop(0.55, '#b7ada0');
    g.addColorStop(1, '#5c544c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#6b5c4c');
    for (let i = 0; i < 5; i++) rect(ctx, 14 + i * (w - 28) / 5, 0, 1.6, 14, '#22201d');
    for (let i = 0; i < 5; i++) ell(ctx, 20 + i * (w - 40) / 4, 16, 13, 5, 'rgba(255,238,196,0.55)');
    const outfits = ['#b53a44', '#2f536f', '#d9b45c', '#3d6a52', '#e4ded2', '#6a3f6e'];
    for (let m = 0; m < 4; m++) {
      const mx = w * (0.16 + m * 0.22);
      const c = outfits[(m + Math.floor(rng() * 3)) % outfits.length];
      rect(ctx, mx - 1, floorY - 10, 2, 12, '#2a2622');
      ell(ctx, mx, floorY - 22, 10, 5, '#3a332c');
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(mx - 9, floorY - 88);
      ctx.lineTo(mx + 9, floorY - 88);
      ctx.quadraticCurveTo(mx + 15, floorY - 60, mx + 11, floorY - 38);
      ctx.lineTo(mx - 11, floorY - 38);
      ctx.quadraticCurveTo(mx - 15, floorY - 60, mx - 9, floorY - 88);
      ctx.closePath();
      ctx.fill();
      rect(ctx, mx - 2.5, floorY - 112, 5, 8, '#b8ab98');
      ell(ctx, mx, floorY - 116, 6.5, 7.5, '#d8cfc0');
    }
    // Framed pieces on the right.
    for (let k = 0; k < 2; k++) {
      const fx = w * (0.76 + k * 0.11);
      rect(ctx, fx, 44, w * 0.09, 44, '#26221e');
      rect(ctx, fx + 3, 47, w * 0.09 - 6, 38, ['#c96a4a', '#3d7a96', '#d9b24e'][k + 1]);
    }
  } else if (theme === 4) {
    // Pizzeria: oven glow, counter, stacked boxes.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a1a12');
    g.addColorStop(0.6, '#8a4426');
    g.addColorStop(1, '#3f1f14');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#301812');
    // Checker band on the counter front.
    for (let i = 0; i < 26; i++) rect(ctx, i * 10, floorY - 34, 10, 9, i % 2 ? '#e8e0d0' : '#b8322a');
    for (let i = 0; i < 26; i++) rect(ctx, i * 10, floorY - 25, 10, 9, i % 2 ? '#b8322a' : '#e8e0d0');
    rect(ctx, 0, floorY - 46, w, 12, '#d9c9a8');
    // Oven mouth.
    const og = ctx.createRadialGradient(w * 0.24, floorY - 64, 4, w * 0.24, floorY - 64, 52);
    og.addColorStop(0, '#ffe9a8');
    og.addColorStop(0.35, '#ff9a3e');
    og.addColorStop(1, 'rgba(120,40,16,0)');
    ctx.fillStyle = og;
    ctx.fillRect(w * 0.06, 20, w * 0.38, floorY - 20);
    ctx.fillStyle = '#1d120d';
    ctx.beginPath();
    ctx.arc(w * 0.24, floorY - 64, 24, Math.PI, 0);
    ctx.lineTo(w * 0.24 + 24, floorY - 44);
    ctx.lineTo(w * 0.24 - 24, floorY - 44);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.24, floorY - 58, 13, 8, '#ffb24e');
    // Stacked boxes and a server.
    for (let i = 0; i < 4; i++) rect(ctx, w * 0.56 + (i % 2) * 4, floorY - 58 - i * 8, 46, 8, i % 2 ? '#e9dcc2' : '#d6c39f');
    rect(ctx, w * 0.56, floorY - 54, 46, 6, '#b8322a');
    pendant(ctx, w * 0.47, 16, 8, '#ffe0a4');
    pendant(ctx, w * 0.83, 18, 8, '#ffe0a4');
    personSilhouette(ctx, w * 0.76, floorY + 2, 1.15, '#241611');
  } else if (theme === 5) {
    // Bar: backlit bottle shelves, neon, counter and stools.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#140d17');
    g.addColorStop(0.6, '#3c2038');
    g.addColorStop(1, '#1a1016');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#1a1114');
    // Backlit bottle wall.
    rect(ctx, 10, 20, w * 0.62, floorY - 42, '#241522');
    const glow = ctx.createLinearGradient(0, 20, 0, floorY - 22);
    glow.addColorStop(0, 'rgba(255,150,90,0.42)');
    glow.addColorStop(1, 'rgba(90,40,110,0.38)');
    ctx.fillStyle = glow;
    ctx.fillRect(12, 22, w * 0.62 - 4, floorY - 46);
    for (let row = 0; row < 4; row++) {
      const sy = 34 + row * ((floorY - 64) / 4);
      rect(ctx, 10, sy, w * 0.62, 3, '#0f0a10');
      for (let i = 0; i < 18; i++) {
        const bx = 16 + i * (w * 0.62 - 12) / 18;
        const bc = ['#e0a24a', '#a8423a', '#4a8a5a', '#d6e4ea', '#c47a3a', '#7a4a9c'][Math.floor(rng() * 6)];
        rect(ctx, bx, sy - 20, 5, 20, bc);
        rect(ctx, bx + 1.5, sy - 26, 2, 6, bc);
      }
    }
    // Neon sign.
    ctx.strokeStyle = '#ff6a8a';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff4a7a';
    ctx.shadowBlur = 12;
    ctx.strokeRect(w * 0.7, 26, w * 0.22, 30);
    ctx.shadowBlur = 0;
    rect(ctx, w * 0.72, 34, w * 0.18, 4, '#ffb6c8');
    rect(ctx, w * 0.72, 43, w * 0.12, 4, '#ffb6c8');
    // Bar counter and stools.
    rect(ctx, 0, floorY - 38, w, 9, '#c9965a');
    rect(ctx, 0, floorY - 29, w, 29, '#2c1a16');
    for (let i = 0; i < 4; i++) {
      const sx = w * (0.14 + i * 0.24);
      rect(ctx, sx - 1.5, floorY - 26, 3, 26, '#8a7a66');
      ell(ctx, sx, floorY - 28, 12, 4.5, '#b53a3a');
    }
    pendant(ctx, w * 0.5, 10, 9, '#ffcf8a');
    pendant(ctx, w * 0.9, 14, 8, '#ffcf8a');
  } else if (theme === 6) {
    // Bakery: golden breads in a glass case.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3d2a18');
    g.addColorStop(0.55, '#a87840');
    g.addColorStop(1, '#4a3018');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#3a2716');
    rect(ctx, 8, 24, w - 16, floorY - 44, '#5a3c20');
    const caseG = ctx.createLinearGradient(0, 28, 0, floorY - 24);
    caseG.addColorStop(0, 'rgba(255,226,170,0.34)');
    caseG.addColorStop(1, 'rgba(255,190,110,0.1)');
    ctx.fillStyle = caseG;
    ctx.fillRect(12, 28, w - 24, floorY - 52);
    for (let row = 0; row < 3; row++) {
      const sy = 64 + row * ((floorY - 76) / 3);
      rect(ctx, 10, sy, w - 20, 4, '#e6d6b8');
      for (let i = 0; i < 12; i++) {
        const bx = 24 + i * (w - 48) / 11;
        const kind = Math.floor(rng() * 3);
        if (kind === 0) ell(ctx, bx, sy - 8, 13, 7.5, '#d9963e');
        else if (kind === 1) {
          ell(ctx, bx, sy - 6, 9, 5.5, '#c47a30');
          ell(ctx, bx, sy - 10, 6, 4, '#e8b262');
        } else ell(ctx, bx, sy - 7, 10, 6, '#edc37a');
      }
    }
    rect(ctx, 0, floorY - 40, w, 8, '#d9b98a');
    rect(ctx, 0, floorY - 32, w, 32, '#4a2f18');
    pendant(ctx, w * 0.22, 20, 9, '#ffe2ac');
    pendant(ctx, w * 0.52, 24, 9, '#ffe2ac');
    pendant(ctx, w * 0.82, 20, 9, '#ffe2ac');
    personSilhouette(ctx, w * 0.5, floorY + 6, 1.05, '#2c1a12');
  } else if (theme === 7) {
    // Florist: buckets of flowers, hanging plants, green wall.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1c3324');
    g.addColorStop(0.55, '#5c7c4e');
    g.addColorStop(1, '#25341f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#33301f');
    rect(ctx, 0, 0, w, 12, '#e8e2c8');
    for (let i = 0; i < 9; i++) ell(ctx, 14 + i * 28, 22 + (i % 2) * 10, 13, 11, ['#2f6a3c', '#3d7a46', '#4c8a4a'][i % 3]);
    const petal = ['#e05a6a', '#f2b84a', '#e88aa8', '#f4f0d8', '#c96ad6', '#e8753a', '#5a8ae0'];
    for (let b = 0; b < 7; b++) {
      const bx = w * (0.09 + b * 0.135);
      const bh = 22 + (b % 3) * 6;
      rect(ctx, bx - 10, floorY - bh, 20, bh, ['#8a8f8c', '#4a6a8a', '#a8a49a'][b % 3]);
      for (let k = 0; k < 9; k++) {
        const fx = bx - 16 + (k % 3) * 15 + rng() * 6;
        const fy = floorY - bh - 8 - Math.floor(k / 3) * 13 - rng() * 8;
        rect(ctx, bx - 1 + (k % 3 - 1) * 5, fy, 1.6, 16, '#2f6a3c');
        ell(ctx, fx, fy, 7.5, 6.5, petal[(b + k) % petal.length]);
        ell(ctx, fx, fy, 2.6, 2.4, '#ffe9a8');
      }
    }
    pendant(ctx, w * 0.2, 14, 8, '#ffe2ac');
    pendant(ctx, w * 0.5, 18, 8, '#ffe2ac');
    pendant(ctx, w * 0.8, 14, 8, '#ffe2ac');
  } else if (theme === 8) {
    // Produce market: crates of fruit under a striped canopy.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2a3320');
    g.addColorStop(0.55, '#7a8250');
    g.addColorStop(1, '#2f3220');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#3a3524');
    for (let i = 0; i < 16; i++) rect(ctx, i * 16, 0, 16, 16, i % 2 ? '#e9dfc2' : '#3f6a46');
    const fruit = ['#e8933a', '#d6483a', '#86b64a', '#f0cf4a', '#7a3f8c', '#3f7ab5', '#e05a7a'];
    for (let row = 0; row < 2; row++) {
      for (let c = 0; c < 5; c++) {
        const cx = 10 + c * (w - 20) / 5;
        const cy = 52 + row * 52;
        const cw = (w - 20) / 5 - 6;
        rect(ctx, cx, cy, cw, 40, '#7a5a34');
        rect(ctx, cx, cy, cw, 5, '#9a7644');
        const fc = fruit[(c + row * 3) % fruit.length];
        for (let k = 0; k < 14; k++) {
          ell(ctx, cx + 8 + (k % 5) * (cw - 16) / 4 + rng() * 3, cy + 12 + Math.floor(k / 5) * 11, 6.5, 6, fc);
        }
      }
    }
    pendant(ctx, w * 0.25, 26, 8, '#ffe2ac');
    pendant(ctx, w * 0.75, 26, 8, '#ffe2ac');
    // Awning scallop.
    for (let i = 0; i < 12; i++) ell(ctx, 10 + i * (w - 20) / 11, 18, 12, 10, i % 2 ? '#e9dfc2' : '#3f6a46');
  } else if (theme === 9) {
    // Lobby: marble wall, brass elevators, chandelier, plant.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#e4d8c2');
    g.addColorStop(0.5, '#a8906c');
    g.addColorStop(1, '#5a4632');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#8a7254');
    for (let i = 0; i < 4; i++) rect(ctx, 12 + i * (w - 24) / 4, 10, 2, floorY - 14, 'rgba(60,42,26,0.35)');
    // Elevator doors.
    for (let e = 0; e < 2; e++) {
      const ex = w * (0.46 + e * 0.25);
      rect(ctx, ex - 3, 34, w * 0.21, floorY - 36, '#3a2c1e');
      const eg = ctx.createLinearGradient(ex, 0, ex + w * 0.18, 0);
      eg.addColorStop(0, '#b98f4e');
      eg.addColorStop(0.5, '#f0cf88');
      eg.addColorStop(1, '#8a6836');
      ctx.fillStyle = eg;
      ctx.fillRect(ex, 38, w * 0.09, floorY - 44);
      ctx.fillRect(ex + w * 0.095, 38, w * 0.09, floorY - 44);
      rect(ctx, ex - 3, 28, w * 0.21, 8, '#d9b46a');
      ell(ctx, ex + w * 0.092, 22, 10, 6, 'rgba(255,225,160,0.7)');
    }
    // Chandelier and plant.
    ell(ctx, w * 0.27, 34, 26, 20, 'rgba(255,235,180,0.42)');
    for (let i = 0; i < 5; i++) ell(ctx, w * 0.27 - 18 + i * 9, 36 + (i % 2) * 6, 4, 6, '#ffe9b0');
    rect(ctx, w * 0.13, 56, 34, 26, '#3a2a1e');
    rect(ctx, w * 0.135, 60, 30, 18, '#e8dcc2');
    rect(ctx, w * 0.08, floorY - 34, 22, 36, '#8a5a3a');
    for (let i = 0; i < 7; i++) ell(ctx, w * 0.075 + (i % 4) * 7 + rng() * 6, floorY - 40 - Math.floor(i / 4) * 18 - rng() * 8, 11, 9, ['#2f6a3c', '#3f7a46'][i % 2]);
    personSilhouette(ctx, w * 0.68, floorY + 6, 1.15, '#2a2018');
  } else if (theme === 10) {
    // Hotel / theatre foyer: velvet drapes, chandelier, gold trim, poster.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2a1418');
    g.addColorStop(0.6, '#701e28');
    g.addColorStop(1, '#2c1512');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#3d2418');
    // Velvet drape folds.
    for (let i = 0; i < 14; i++) {
      rect(ctx, i * 20, 18, 12, floorY - 20, 'rgba(40,10,14,0.38)');
      rect(ctx, i * 20 + 12, 18, 3, floorY - 20, 'rgba(255,170,140,0.12)');
    }
    // Gold columns, chandelier and sign.
    for (const cx of [w * 0.1, w * 0.9]) {
      const cg = ctx.createLinearGradient(cx - 8, 0, cx + 8, 0);
      cg.addColorStop(0, '#8a6a36');
      cg.addColorStop(0.5, '#f0d28c');
      cg.addColorStop(1, '#7a5a2a');
      ctx.fillStyle = cg;
      ctx.fillRect(cx - 8, 20, 16, floorY - 22);
      rect(ctx, cx - 12, 16, 24, 8, '#d9b46a');
    }
    ell(ctx, w * 0.5, 34, 34, 22, 'rgba(255,230,170,0.45)');
    for (let i = 0; i < 7; i++) ell(ctx, w * 0.5 - 24 + i * 8, 34 + (i % 2) * 7, 4, 6.5, '#ffeab2');
    rect(ctx, w * 0.4, 62, w * 0.2, 26, '#1c1410');
    rect(ctx, w * 0.41, 65, w * 0.18, 20, '#e0b86a');
    rect(ctx, 0, floorY - 10, w, 10, '#b98f4e');
    personSilhouette(ctx, w * 0.3, floorY + 4, 1.15, '#1c1210');
    personSilhouette(ctx, w * 0.74, floorY + 4, 1.05, '#241614');
  } else {
    // Residential ground-floor window: curtains, lamp, sofa, pictures.
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4a3528');
    g.addColorStop(0.55, '#a07a54');
    g.addColorStop(1, '#3d2a1e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    rect(ctx, 0, floorY, w, h - floorY, '#33231a');
    // Curtains.
    for (let i = 0; i < 6; i++) {
      rect(ctx, i * 12, 0, 9, floorY - 14, 'rgba(232,214,180,0.72)');
      rect(ctx, w - 12 - i * 12, 0, 9, floorY - 14, 'rgba(232,214,180,0.72)');
    }
    rect(ctx, 0, 0, w, 8, '#2a1c14');
    // Sofa, lamp, pictures.
    rect(ctx, w * 0.3, floorY - 34, w * 0.36, 34, '#5a3f4a');
    rect(ctx, w * 0.28, floorY - 50, 12, 44, '#4a3340');
    rect(ctx, w * 0.68, floorY - 50, 12, 44, '#4a3340');
    rect(ctx, w * 0.36, floorY - 52, 22, 20, '#d9b98a');
    rect(ctx, w * 0.54, floorY - 52, 22, 20, '#c9855a');
    rect(ctx, w * 0.78, floorY - 74, 3, 74, '#b9904e');
    rect(ctx, w * 0.74, floorY - 96, 30, 24, '#f0d6a0');
    ell(ctx, w * 0.78, 36, 13, 13, '#2a1e16');
    rect(ctx, w * 0.77, 36, 3, 40, '#2a1e16');
    for (const fx of [w * 0.12, w * 0.2]) {
      rect(ctx, fx, 34, w * 0.07, 30, '#2a1e16');
      rect(ctx, fx + 2, 36, w * 0.07 - 4, 26, '#c9855a');
    }
    ell(ctx, w * 0.9, floorY - 30, 18, 26, '#2f5a3a');
    ell(ctx, w * 0.88, floorY - 26, 12, 20, '#3d7048');
  }

  // Glass reflections and vignette so each window reads as glazing.
  const sheen = ctx.createLinearGradient(0, 0, w, h);
  sheen.addColorStop(0, 'rgba(190,215,240,0.18)');
  sheen.addColorStop(0.28, 'rgba(190,215,240,0.02)');
  sheen.addColorStop(0.62, 'rgba(190,215,240,0.0)');
  sheen.addColorStop(0.8, 'rgba(190,215,240,0.08)');
  sheen.addColorStop(1, 'rgba(190,215,240,0.0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);
  const vg = ctx.createLinearGradient(0, 0, 0, h);
  vg.addColorStop(0, 'rgba(8,6,4,0.42)');
  vg.addColorStop(0.16, 'rgba(8,6,4,0)');
  vg.addColorStop(0.86, 'rgba(8,6,4,0)');
  vg.addColorStop(1, 'rgba(8,6,4,0.36)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function makeDisplayAtlas(): THREE.CanvasTexture {
  const cw = 256;
  const ch = 172;
  const canvas = document.createElement('canvas');
  canvas.width = cw * DISPLAY_COLS;
  canvas.height = ch * DISPLAY_ROWS;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for storefront displays.');
  for (let i = 0; i < DISPLAY_COLS * DISPLAY_ROWS; i++) {
    const col = i % DISPLAY_COLS;
    const row = Math.floor(i / DISPLAY_COLS);
    ctx.save();
    ctx.translate(col * cw, row * ch);
    ctx.beginPath();
    ctx.rect(0, 0, cw, ch);
    ctx.clip();
    drawDisplayCell(ctx, i, cw, ch, rngFrom(1201 + i * 37.7));
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_ShopDisplays';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* -------------------------------------------------------------------------- */
/* Canvas art: painted sign bands                                             */
/* -------------------------------------------------------------------------- */

function makeSignAtlas(): THREE.CanvasTexture {
  const cw = 256;
  const ch = 48;
  const canvas = document.createElement('canvas');
  canvas.width = cw * SIGN_COLS;
  canvas.height = ch * SIGN_ROWS;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for storefront signs.');
  for (let i = 0; i < SIGNS.length; i++) {
    const def = SIGNS[i];
    const col = i % SIGN_COLS;
    const row = Math.floor(i / SIGN_COLS);
    ctx.save();
    ctx.translate(col * cw, row * ch);
    ctx.beginPath();
    ctx.rect(0, 0, cw, ch);
    ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, ch);
    g.addColorStop(0, def.bg);
    g.addColorStop(1, '#06070a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);
    // Paint wear streaks.
    const rg = rngFrom(700 + i * 13.3);
    for (let k = 0; k < 10; k++) {
      ctx.fillStyle = `rgba(255,240,210,${0.015 + rg() * 0.03})`;
      ctx.fillRect(rg() * cw, 0, 2 + rg() * 14, ch);
    }
    // Border and accent rules.
    ctx.strokeStyle = def.accent;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 2;
    ctx.strokeRect(3.5, 3.5, cw - 7, ch - 7);
    ctx.globalAlpha = 1;
    ctx.fillStyle = def.accent;
    ctx.fillRect(10, ch - 9, cw - 20, 1.4);
    // Main label, shrunk to fit.
    let size = 27;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const font = (s: number) => `${def.serif ? '700' : '800'} ${s}px ${def.serif ? "'Playfair Display', Georgia, 'Times New Roman', serif" : "'Barlow Condensed', 'Arial Narrow', 'Trebuchet MS', Arial, sans-serif"}`;
    ctx.font = font(size);
    const maxW = cw - 34;
    let tw = ctx.measureText(def.label).width;
    if (tw > maxW) {
      size = Math.max(13, Math.floor(size * maxW / tw));
      ctx.font = font(size);
      tw = ctx.measureText(def.label).width;
    }
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1.4;
    ctx.fillStyle = def.ink;
    ctx.fillText(def.label, cw / 2, def.sub ? 20 : 24);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    if (def.sub) {
      ctx.font = "600 8.5px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";
      ctx.fillStyle = def.accent;
      ctx.fillText(def.sub, cw / 2, 37);
    }
    // End caps: little lamps / diamond marks.
    ctx.fillStyle = def.accent;
    for (const ex of [12, cw - 12]) {
      ctx.beginPath();
      ctx.moveTo(ex, 13);
      ctx.lineTo(ex + 4, 17);
      ctx.lineTo(ex, 21);
      ctx.lineTo(ex - 4, 17);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_ShopSigns';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* -------------------------------------------------------------------------- */
/* Geometry accumulator                                                       */
/* -------------------------------------------------------------------------- */

class Accum {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly uv: number[] = [];
  readonly col: number[] = [];
  readonly idx: number[] = [];
  private count = 0;

  /** p = [bottom-left, bottom-right, top-right, top-left] as seen from the front. */
  quad(
    p: Array<[number, number, number]>,
    uv: Array<[number, number]>,
    color: THREE.Color | null,
  ): void {
    const [a, b, c, d] = p;
    const e1x = b[0] - a[0];
    const e1y = b[1] - a[1];
    const e1z = b[2] - a[2];
    const e2x = d[0] - a[0];
    const e2y = d[1] - a[1];
    const e2z = d[2] - a[2];
    let nx = e1y * e2z - e1z * e2y;
    let ny = e1z * e2x - e1x * e2z;
    let nz = e1x * e2y - e1y * e2x;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    for (let k = 0; k < 4; k++) {
      this.pos.push(p[k][0], p[k][1], p[k][2]);
      this.nor.push(nx, ny, nz);
      this.uv.push(uv[k][0], uv[k][1]);
      this.col.push(color ? color.r : 1, color ? color.g : 1, color ? color.b : 1);
    }
    const base = this.count;
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    this.count += 4;
  }

  /** Triangle with automatic winding; uv optional. */
  tri(p: Array<[number, number, number]>, uv: Array<[number, number]>, color: THREE.Color | null): void {
    const [a, b, c] = p;
    const e1x = b[0] - a[0];
    const e1y = b[1] - a[1];
    const e1z = b[2] - a[2];
    const e2x = c[0] - a[0];
    const e2y = c[1] - a[1];
    const e2z = c[2] - a[2];
    let nx = e1y * e2z - e1z * e2y;
    let ny = e1z * e2x - e1x * e2z;
    let nz = e1x * e2y - e1y * e2x;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    for (let k = 0; k < 3; k++) {
      this.pos.push(p[k][0], p[k][1], p[k][2]);
      this.nor.push(nx, ny, nz);
      this.uv.push(uv[k][0], uv[k][1]);
      this.col.push(color ? color.r : 1, color ? color.g : 1, color ? color.b : 1);
    }
    const base = this.count;
    this.idx.push(base, base + 1, base + 2);
    this.count += 3;
  }

  get triangles(): number {
    return this.idx.length / 3;
  }

  toMesh(material: THREE.Material, name: string): THREE.Mesh | null {
    if (this.count === 0) return null;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.nor), 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.uv), 2));
    geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.col), 3));
    geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(this.idx), 1));
    geometry.computeBoundingSphere();
    geometry.computeBoundingBox();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    return mesh;
  }
}

/* -------------------------------------------------------------------------- */
/* Style tables                                                               */
/* -------------------------------------------------------------------------- */

const FRAME_COLORS: Record<Style, string[]> = {
  modern: ['#1b2026', '#20262d', '#161b21', '#2a2622'],
  classic: ['#2c2620', '#33291f', '#26221d', '#3a342a'],
  shop: ['#1e3a2c', '#4a2020', '#1c2c44', '#221f1c', '#443121', '#2a3a2e', '#3a2230'],
  residential: ['#2b2520', '#332a22', '#242220'],
};

const PILASTER_COLORS: Record<Style, string[]> = {
  modern: ['#2b3138', '#333a42', '#252b31'],
  classic: ['#b3a894', '#a89c86', '#bfb5a2', '#9c9484'],
  shop: ['#3a332c', '#42382e', '#2e2a26', '#4a3f34'],
  residential: ['#6e5340', '#7a6450', '#63524a', '#7d6c5a'],
};

const BAND_COLORS: Record<Style, string[]> = {
  modern: ['#31373e', '#3b4249', '#282e34', '#444b52'],
  classic: ['#b8ad9a', '#ada08a', '#c4baa6', '#9e9585'],
  shop: ['#6e5a48', '#7c6a56', '#5a4c40', '#84725c'],
  residential: ['#6f5544', '#7b6652', '#5f4e44', '#85725e'],
};

const AWNING_COLORS: Array<[string, string]> = [
  ['#1f4a35', '#e9dfc2'],
  ['#7a2026', '#efe3c8'],
  ['#1e3557', '#ece2cc'],
  ['#b8862b', '#3a2a1c'],
  ['#2b2b2e', '#d9cfb8'],
  ['#8a4a22', '#f0e6cf'],
  ['#274a5a', '#e6dcc4'],
];

const SHOP_SIGNS_BY_KIND: Record<SignKind, number[]> = {
  LOBBY: [SIGN_ID_LOBBY],
  RESIDENCES: [SIGN_ID_RESIDENCES],
  STUDIO: [SIGN_ID_STUDIO],
  GALLERY: [16, 62, 47],
  CAFE: [0, 1, 30, 24, 33, 7, 50, 51],
  MARKET: [6, 2, 10, 32, 37, 38, 61],
  BOOKS: [4, 27, 26, 25, 48, 49, 62],
  BAR: [8, 12, 5, 43, 44, 45, 46, 63],
  DELI: [2, 10, 31, 52, 53, 34, 39, 40, 41, 42, 61, 22],
  FLORIST: [5, 25, 13, 47],
  PIZZA: [3, 22, 23, 39, 40, 41, 42, 34],
  BAKERY: [7, 24, 1, 30, 50, 51],
};

/* -------------------------------------------------------------------------- */
/* Streamed 3D shop fronts: halls, theatres and cinemas (near the viewer)     */
/* -------------------------------------------------------------------------- */

/** A real opening cut through the facade for a streamed shop front. */
export interface ShopCut {
  x: number;
  z: number;
  nx: number;
  nz: number;
  halfWidth: number;
  bottom: number;
  top: number;
}

/** Shop bay opening in the door-anchor local frame (cut into the interior shell). */
export interface ShopBayOpening {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface StorefrontOptions {
  /** Called whenever the set of streamed shop fronts changes (for facade cuts). */
  onShopCuts?: (cuts: ShopCut[]) => void;
  /** Front half width of a loaded walk-in room for this building index (null if none). */
  roomFor?: (buildingIndex: number) => { halfWidth: number } | null;
  /** Changes whenever walk-in rooms load or evict; a change forces a shop front rebuild. */
  roomEpoch?: () => number;
}

const SIGN_ID_CINEMA = 45;

/** The real hall behind the shop windows (0..12, see shopHalls.ts) for each shop kind. */
const KIND_THEME: Record<SignKind, number> = {
  LOBBY: 9, RESIDENCES: 11, STUDIO: 3, GALLERY: 3, CAFE: 0, MARKET: 8,
  BOOKS: 2, BAR: 5, DELI: 1, FLORIST: 7, PIZZA: 4, BAKERY: 6,
};

/** Which hall theme a sign band promises (hotel, studio and theatre signs share the lobby look). */
function themeOfSign(id: number): number {
  const d = SIGNS[id] ? SIGNS[id].display : 0;
  return d === 10 ? 9 : d;
}

/**
 * Theatres and cinemas: real places get a marquee, a blade sign, lit poster
 * cases and a hall of their own. 0 = none, 1 = theatre, 2 = cinema.
 */
export function theatreKindFor(building: BuildingData, edgeLen: number): 0 | 1 | 2 {
  const name = building.name ?? '';
  if (name) {
    if (/cinema|movie|imax|picture house|film center/i.test(name)) return 2;
    if (/theat(er|re)|opera|music hall|playhouse|concert hall/i.test(name)) return 1;
  }
  // A few anonymous big frontages are cinemas too, so every district has one.
  // They need a deep footprint: the hall behind them holds a full auditorium.
  if (edgeLen >= 10 && building.area >= 420 && hash01(Number(building.id) * 0.00317 + 5.1) < 0.017) return 2;
  return 0;
}

interface BayRecord {
  building: number;
  /** Door anchor frame of the building. */
  ax: number;
  az: number;
  c: number;
  s: number;
  nx: number;
  nz: number;
  /** Bay centre in world space + in the anchor local frame. */
  x: number;
  z: number;
  midX: number;
  gx0: number;
  gx1: number;
  bottom: number;
  top: number;
  /** Poster case bay (no glass, never cut). */
  poster: boolean;
}

interface BldgRecord {
  index: number;
  ax: number;
  az: number;
  c: number;
  s: number;
  nx: number;
  nz: number;
  /** World space centre of the frontage (viewer distance search). */
  x: number;
  z: number;
  /** Hall span in the anchor local frame. */
  xa: number;
  xb: number;
  depth: number;
  height: number;
  theme: number;
  seed: number;
  /** Normal (non poster) bay ids of this building. */
  bays: number[];
  place: 0 | 1 | 2;
}

/* ------------------------------ Show posters ------------------------------ */

const POSTER_COLS = 4;
const POSTER_ROWS = 2;

interface PosterDef {
  title: string;
  sub: string;
  bg: [string, string];
  ink: string;
  accent: string;
}

const POSTERS: PosterDef[] = [
  { title: 'THE PHANTOM', sub: 'A NEW MUSICAL · TONIGHT 8 PM', bg: ['#2a0d16', '#0c0509'], ink: '#f6e3b8', accent: '#d9a646' },
  { title: 'SWAN LAKE', sub: 'BALLET IN FOUR ACTS', bg: ['#0e1c2e', '#05080f'], ink: '#eef3fb', accent: '#8fb6e0' },
  { title: 'HAMLET', sub: 'LIMITED SEASON · MATINEE SUN', bg: ['#161218', '#07060a'], ink: '#f2e6c8', accent: '#c9a45a' },
  { title: 'CARMEN', sub: 'GRAND OPERA · 8 PM', bg: ['#2e1208', '#0e0504'], ink: '#ffe6c2', accent: '#e0743a' },
  { title: 'STARFALL', sub: 'NOW SHOWING · IMAX', bg: ['#0a1430', '#03050c'], ink: '#eaf1ff', accent: '#6aa4f0' },
  { title: 'MIDNIGHT RUN', sub: 'R · 2H 04M · CINEMA 1', bg: ['#1c0e2a', '#07040c'], ink: '#f6e6ff', accent: '#b06ae0' },
  { title: 'THE DEEP', sub: 'THRILLER · SCREEN 3', bg: ['#04212a', '#020a0e'], ink: '#e2fbf6', accent: '#3fb8b0' },
  { title: 'NEON CITY', sub: 'LATE SHOW · FRI & SAT', bg: ['#2a0a1c', '#0c0308'], ink: '#ffe6f2', accent: '#f05a9a' },
];

function drawPosterCell(ctx: CanvasRenderingContext2D, w: number, h: number, def: PosterDef, rng: () => number): void {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, def.bg[0]);
  g.addColorStop(1, def.bg[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // Artwork block.
  const ax = w * 0.08;
  const ay = h * 0.09;
  const aw = w * 0.84;
  const ah = h * 0.52;
  ctx.save();
  ctx.beginPath();
  ctx.rect(ax, ay, aw, ah);
  ctx.clip();
  const ag = ctx.createLinearGradient(0, ay, 0, ay + ah);
  ag.addColorStop(0, def.accent);
  ag.addColorStop(1, def.bg[0]);
  ctx.fillStyle = ag;
  ctx.fillRect(ax, ay, aw, ah);
  // Sun / planet glow.
  ctx.fillStyle = def.ink;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(ax + aw * (def.title.length % 2 ? 0.3 : 0.7), ay + ah * 0.34, ah * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // Skyline / wave silhouette.
  ctx.fillStyle = def.bg[1];
  for (let i = 0; i < 9; i++) {
    const bw = aw * (0.07 + rng() * 0.07);
    const bh = ah * (0.16 + rng() * 0.46);
    ctx.fillRect(ax + i * (aw / 8.6), ay + ah - bh, bw, bh);
  }
  // Headline figure silhouette.
  ctx.fillStyle = 'rgba(4,3,6,0.86)';
  ctx.beginPath();
  ctx.arc(w * 0.5, ay + ah * 0.54, w * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.5 - w * 0.16, ay + ah + 1);
  ctx.quadraticCurveTo(w * 0.5 - w * 0.14, ay + ah * 0.62, w * 0.5, ay + ah * 0.62);
  ctx.quadraticCurveTo(w * 0.5 + w * 0.14, ay + ah * 0.62, w * 0.5 + w * 0.16, ay + ah + 1);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Title, shrunk to fit.
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const font = (s: number) => `700 ${s}px Georgia, 'Times New Roman', serif`;
  let size = 40;
  ctx.font = font(size);
  const maxW = w * 0.82;
  const tw = ctx.measureText(def.title).width;
  if (tw > maxW) {
    size = Math.max(18, Math.floor((size * maxW) / tw));
    ctx.font = font(size);
  }
  ctx.fillStyle = def.ink;
  ctx.fillText(def.title, w * 0.5, h * 0.715);
  ctx.fillStyle = def.accent;
  ctx.fillRect(w * 0.3, h * 0.772, w * 0.4, 2);
  ctx.font = "700 13px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";
  ctx.fillStyle = def.accent;
  ctx.fillText(def.sub, w * 0.5, h * 0.815);
  // Credits block.
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let i = 0; i < 3; i++) ctx.fillRect(w * 0.24, h * 0.872 + i * 9, w * 0.52 - i * 18, 2.5);
  // Border.
  ctx.strokeStyle = def.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, w - 8, h - 8);
}

function makePosterAtlas(): THREE.CanvasTexture {
  const cw = 256;
  const ch = 384;
  const canvas = document.createElement('canvas');
  canvas.width = cw * POSTER_COLS;
  canvas.height = ch * POSTER_ROWS;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for show posters.');
  for (let i = 0; i < POSTER_COLS * POSTER_ROWS; i++) {
    const col = i % POSTER_COLS;
    const row = Math.floor(i / POSTER_COLS);
    ctx.save();
    ctx.translate(col * cw, row * ch);
    ctx.beginPath();
    ctx.rect(0, 0, cw, ch);
    ctx.clip();
    drawPosterCell(ctx, cw, ch, POSTERS[i], rngFrom(3301 + i * 53.1));
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_ShowPosters';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* -------------------------- Marquee letterboards -------------------------- */

/** 2 x 2 atlas: 0 THEATRE board, 1 CINEMA board, 2 plain maroon panel, 3 gold trim. */
function drawMarqueeCell(ctx: CanvasRenderingContext2D, w: number, h: number, i: number): void {
  if (i === 3) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f0d088');
    g.addColorStop(0.5, '#c9a45a');
    g.addColorStop(1, '#7a5a24');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    return;
  }
  if (i === 2) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a1820');
    g.addColorStop(1, '#1c0a0e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c9a45a';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    return;
  }
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#34131a');
  g.addColorStop(0.55, '#1e0a0e');
  g.addColorStop(1, '#120608');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const rg = ctx.createRadialGradient(w / 2, h * 0.45, 10, w / 2, h * 0.45, w * 0.5);
  rg.addColorStop(0, 'rgba(255,190,110,0.20)');
  rg.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#c9a45a';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  const name = i === 0 ? 'THEATRE' : 'CINEMA';
  const sub = i === 0 ? 'BOX OFFICE · TONIGHT 8 PM · ORCHESTRA SEATING' : 'NOW SHOWING · 7 SCREENS · IMAX · STADIUM SEATING';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let size = 78;
  const font = (s: number) => `700 ${s}px Georgia, 'Times New Roman', serif`;
  ctx.font = font(size);
  const maxW = w - 120;
  const tw = ctx.measureText(name).width;
  if (tw > maxW) {
    size = Math.floor((size * maxW) / tw);
    ctx.font = font(size);
  }
  ctx.shadowColor = 'rgba(255,180,90,0.75)';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ffe9c2';
  ctx.fillText(name, w / 2, h * 0.43);
  ctx.shadowBlur = 0;
  ctx.font = "700 18px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";
  ctx.fillStyle = '#e0a04e';
  ctx.fillText(sub, w / 2, h * 0.8);
  ctx.fillStyle = '#e0a04e';
  const corners: Array<[number, number]> = [[32, 32], [w - 32, 32], [32, h - 32], [w - 32, h - 32]];
  for (const [ex, ey] of corners) {
    ctx.beginPath();
    ctx.moveTo(ex, ey - 7);
    ctx.lineTo(ex + 7, ey);
    ctx.lineTo(ex, ey + 7);
    ctx.lineTo(ex - 7, ey);
    ctx.closePath();
    ctx.fill();
  }
}

function makeMarqueeAtlas(): THREE.CanvasTexture {
  const cw = 512;
  const ch = 128;
  const canvas = document.createElement('canvas');
  canvas.width = cw * 2;
  canvas.height = ch * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for marquee boards.');
  for (let i = 0; i < 4; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    ctx.save();
    ctx.translate(col * cw, row * ch);
    ctx.beginPath();
    ctx.rect(0, 0, cw, ch);
    ctx.clip();
    drawMarqueeCell(ctx, cw, ch, i);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_MarqueeBoards';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------ Blade signs ------------------------------- */

/** 2 x 1 atlas: 0 THEATRE, 1 CINEMA (vertical stacked letters). */
function drawBladeCell(ctx: CanvasRenderingContext2D, w: number, h: number, i: number): void {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#34131a');
  g.addColorStop(0.5, '#200b10');
  g.addColorStop(1, '#140709');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#c9a45a';
  ctx.lineWidth = 6;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  ctx.fillStyle = '#ffe2a8';
  for (let y = 34; y < h - 20; y += 30) {
    for (const x of [24, w - 24]) {
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const name = i === 0 ? 'THEATRE' : 'CINEMA';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = "700 52px Georgia, 'Times New Roman', serif";
  const step = (h - 80) / name.length;
  ctx.fillStyle = '#ffe9c2';
  ctx.shadowColor = 'rgba(255,180,90,0.8)';
  ctx.shadowBlur = 10;
  for (let k = 0; k < name.length; k++) ctx.fillText(name[k], w / 2, 44 + step * (k + 0.5));
  ctx.shadowBlur = 0;
}

function makeBladeAtlas(): THREE.CanvasTexture {
  const cw = 128;
  const ch = 512;
  const canvas = document.createElement('canvas');
  canvas.width = cw * 2;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for blade signs.');
  for (let i = 0; i < 2; i++) {
    ctx.save();
    ctx.translate(i * cw, 0);
    ctx.beginPath();
    ctx.rect(0, 0, cw, ch);
    ctx.clip();
    drawBladeCell(ctx, cw, ch, i);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_BladeSigns';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* -------------------------------------------------------------------------- */
/* Factory                                                                    */
/* -------------------------------------------------------------------------- */

export function createStorefronts(
  buildings: BuildingData[],
  anchors: DoorAnchor[],
  options: StorefrontOptions = {},
): StorefrontSystem {
  const displayTex = makeDisplayAtlas();
  const signTex = makeSignAtlas();
  const posterTex = makePosterAtlas();
  const marqueeTex = makeMarqueeAtlas();
  const bladeTex = makeBladeAtlas();

  const frameAcc = new Accum();
  const clothAcc = new Accum();
  const glassAcc = new Accum();
  const signAcc = new Accum();
  const posterAcc = new Accum();
  const marqueeAcc = new Accum();
  const bladeAcc = new Accum();
  const bulbAcc = new Accum();
  /** Glass quads of real shop bays (kept separate so streamed bays can drop their 2D display). */
  const glassQuads: Array<{ p: Array<[number, number, number]>; uv: Array<[number, number]>; bay: number }> = [];
  const bayRecords: BayRecord[] = [];
  const bldgRecords: BldgRecord[] = [];
  const places: Array<{ index: number; kind: 1 | 2; edge: number; x: number; z: number; nx: number; nz: number }> = [];
  const shellBays: ShopBayOpening[][] = buildings.map(() => []);

  const colorCache = new Map<string, THREE.Color>();
  const col = (hex: string): THREE.Color => {
    let cc = colorCache.get(hex);
    if (!cc) {
      cc = new THREE.Color(hex);
      colorCache.set(hex, cc);
    }
    return cc;
  };

  const du = 1 / DISPLAY_COLS;
  const dv = 1 / DISPLAY_ROWS;
  const su = 1 / SIGN_COLS;
  const sv = 1 / SIGN_ROWS;
  const pu = 1 / POSTER_COLS;
  const pv = 1 / POSTER_ROWS;
  const mu = 1 / 2;
  const mv = 1 / 2;
  const bu = 1 / 2;

  let buildingsWith = 0;
  let baysTotal = 0;
  let awningsTotal = 0;

  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    const b = buildings[i];
    if (!b || !a || a.edgeLen < 3.0) continue;
    const half = a.edgeLen * 0.5;
    const doorHalf = 1.06 * a.scale + 0.1;
    const sideSpan = half - doorHalf;
    if (sideSpan < 0.85) continue;

    const cls = classifyBuilding(b, i);
    const roll = hash01(Number(b.id) * 0.00073 + i * 0.613);
    const roll2 = hash01(Number(b.id) * 0.00191 + i * 1.313);
    let style: Style;
    if (cls.archetype === 'glass-tower' || cls.archetype === 'concrete-office') style = 'modern';
    else if (cls.archetype === 'deco-tower' || cls.archetype === 'stone-office' || cls.archetype === 'loft') {
      style = roll < 0.62 ? 'classic' : 'modern';
    } else if (cls.archetype === 'brick-walkup') {
      style = roll < 0.42 ? 'residential' : 'shop';
    } else {
      style = roll < 0.84 ? 'shop' : 'residential';
    }

    const place = theatreKindFor(b, a.edgeLen);
    const isPlace = place !== 0;
    const rng = rngFrom(Number(b.id) * 0.0001 + i * 7.31 + roll2);
    const c = Math.cos(a.yaw);
    const s = Math.sin(a.yaw);
    const nx = s;
    const nz = c;
    const P = (lx: number, y: number, lz: number): [number, number, number] => [
      a.x + lx * c + lz * s,
      y,
      a.z - lx * s + lz * c,
    ];
    const faceQuad = (
      acc: Accum,
      x0: number,
      x1: number,
      y0: number,
      y1: number,
      z: number,
      color: THREE.Color | null,
      uvRect?: [number, number, number, number],
    ): void => {
      const u0 = uvRect ? uvRect[0] : 0;
      const v0 = uvRect ? uvRect[1] : 0;
      const u1 = uvRect ? uvRect[2] : 1;
      const v1 = uvRect ? uvRect[3] : 1;
      acc.quad(
        [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)],
        [[u0, v0], [u1, v0], [u1, v1], [u0, v1]],
        color,
      );
    };

    const frameHex = FRAME_COLORS[style][Math.floor(rng() * FRAME_COLORS[style].length) % FRAME_COLORS[style].length];
    const pilHex = PILASTER_COLORS[style][Math.floor(rng() * PILASTER_COLORS[style].length) % PILASTER_COLORS[style].length];
    const bandHex = BAND_COLORS[style][Math.floor(rng() * BAND_COLORS[style].length) % BAND_COLORS[style].length];
    const frameC = col(frameHex);
    const frameDark = col('#15171a');
    const pilC = col(pilHex);
    const pilShade = col(pilHex).clone().multiplyScalar(0.72);
    const bandC = col(bandHex);
    const riserC = col(style === 'modern' ? '#171b20' : style === 'classic' ? '#5a5044' : style === 'residential' ? '#4f4136' : '#332c26');
    const trimC = col(style === 'classic' ? '#8c7a5c' : style === 'residential' ? '#8a7a68' : '#4a3c2c');
    const signPaint = rng() < 0.72 ? col(frameHex) : col('#191b1f');
    const corniceC = col(style === 'modern' ? '#3a4046' : style === 'classic' ? '#c2b8a4' : style === 'residential' ? '#7c6852' : '#6c5c4c');
    const goldC = col('#c9a45a');
    const bronzC = col('#3a2a1c');
    const maroonC = col('#2e1218');
    const maroonLt = col('#42181f');

    // Hall theme and sign pool for this building.
    let signPool: number[] | null;
    let hallTheme: number;
    let themeChosen = false;
    if (place === 1) {
      signPool = null;
      hallTheme = 10;
      themeChosen = true;
    } else if (place === 2) {
      signPool = null;
      hallTheme = 12;
      themeChosen = true;
    } else if (style === 'residential') {
      signPool = null;
      hallTheme = 11;
      themeChosen = true;
    } else if (style === 'shop') {
      signPool = SHOP_SIGNS_BY_KIND[a.sign] ?? SHOP_SIGN_IDS;
      hallTheme = KIND_THEME[a.sign] ?? 0;
      themeChosen = true;
    } else if (style === 'modern') {
      signPool = MODERN_SIGN_IDS;
      hallTheme = 9;
    } else {
      signPool = CLASSIC_SIGN_IDS;
      hallTheme = 9;
    }

    // --- Edge-wide architecture: frieze band + stepped cornice ---
    faceQuad(frameAcc, -half + 0.08, half - 0.08, 3.72, 4.26, 0.1, bandC);
    faceQuad(frameAcc, -half + 0.02, half - 0.02, 4.26, 4.42, 0.18, corniceC);
    faceQuad(frameAcc, -half, half, 4.42, 4.6, 0.3, corniceC.clone().multiplyScalar(0.9));
    // Shadow reveal between the sign band and the frieze.
    faceQuad(frameAcc, -half + 0.1, half - 0.1, 3.66, 3.74, 0.15, frameDark);

    const bBayIds: number[] = [];
    let bMinX = Infinity;
    let bMaxX = -Infinity;

    // --- Bays on the left and right of the door ---
    const sides: Array<[number, number]> = [[-half + 0.06, -doorHalf], [doorHalf, half - 0.06]];
    for (let si = 0; si < 2; si++) {
      const [spanStart, spanEnd] = sides[si];
      const span = spanEnd - spanStart;
      if (span < 0.85) continue;
      const bayCount = span < 2.3 ? 1 : clamp(Math.round(span / 4.1), 1, 7);
      const bayW = span / bayCount;

      const drawPilaster = (px: number, full: boolean): void => {
        const pw = style === 'modern' ? (full ? 0.22 : 0.16) : full ? 0.28 : 0.2;
        faceQuad(frameAcc, px - pw / 2, px + pw / 2, 0, full ? 4.26 : 3.72, 0.2, pilC);
        faceQuad(frameAcc, px - pw / 2 - 0.05, px + pw / 2 + 0.05, 0, 0.5, 0.24, pilShade);
        if (full) {
          faceQuad(frameAcc, px - pw / 2 - 0.04, px + pw / 2 + 0.04, 3.84, 4.08, 0.24, pilShade);
          faceQuad(frameAcc, px - pw / 2 - 0.03, px + pw / 2 + 0.03, 4.08, 4.2, 0.26, pilC);
        }
      };

      // Pilaster at the outer edge of the span.
      drawPilaster(si === 0 ? spanStart : spanEnd, true);

      for (let k = 0; k < bayCount; k++) {
        const bx0 = spanStart + k * bayW;
        const bx1 = bx0 + bayW;
        const inset = 0.09;
        const gx0 = bx0 + inset + 0.08;
        const gx1 = bx1 - inset - 0.08;

        // Mullion pilaster on every bay boundary, full pilaster beside the door.
        if (k === 0) drawPilaster(bx0, true);
        else drawPilaster(bx0, false);
        if (k === bayCount - 1) drawPilaster(bx1, true);

        // Pick the sign, display theme, awning and colours for this bay.
        let signId = -1;
        if (signPool && !isPlace) {
          let cands = signPool;
          if (themeChosen) {
            const f = signPool.filter((id) => themeOfSign(id) === hallTheme);
            if (f.length > 0) cands = f;
          }
          signId = cands[Math.floor(rng() * cands.length) % cands.length];
          if (!themeChosen) {
            hallTheme = themeOfSign(signId);
            themeChosen = true;
          }
        }
        const displayTheme = isPlace ? 10
          : style === 'residential' ? 11 : signId >= 0 ? SIGNS[signId].display : Math.floor(rng() * 8);
        const dCol = displayTheme % DISPLAY_COLS;
        const dRow = Math.floor(displayTheme / DISPLAY_COLS);
        const dU0 = dCol * du;
        const dU1 = dU0 + du;
        // CanvasTexture has flipY = true, so canvas row 0 lives at v = 1.
        const dV1 = 1 - dRow * dv;
        const dV0 = dV1 - dv;

        // The bay next to the door carries a lit poster case in theatres and cinemas.
        const nearDoor = (si === 0 && k === bayCount - 1) || (si === 1 && k === 0);
        const posterBay = isPlace && nearDoor && bayW >= 1.45;
        const bayId = bayRecords.length;
        const midX = (gx0 + gx1) * 0.5;

        // Interior glow spilling onto the riser and reveal around the glass.
        faceQuad(frameAcc, bx0, bx1, 0, 0.6, 0.1, riserC);
        faceQuad(frameAcc, bx0, bx1, 0.6, 0.66, 0.1, trimC);
        // Solid stall riser panel inset shadow.
        faceQuad(frameAcc, gx0 + 0.02, gx1 - 0.02, 0.08, 0.52, 0.115, col(style === 'modern' ? '#262c33' : '#463c32'));

        // Display glass: a flat 2D poster far away; near the viewer the bay is
        // taken over by the real hall behind it (see the streamer below).
        if (!posterBay) {
          glassQuads.push({
            p: [P(gx0, 0.66, 0.05), P(gx1, 0.66, 0.05), P(gx1, 2.86, 0.05), P(gx0, 2.86, 0.05)],
            uv: [[dU0, dV0], [dU1, dV0], [dU1, dV1], [dU0, dV1]],
            bay: bayId,
          });
          shellBays[i].push({ x0: gx0 - 0.03, x1: gx1 + 0.03, y0: 0.63, y1: 2.89 });
        }
        bayRecords.push({
          building: i,
          ax: a.x,
          az: a.z,
          c,
          s,
          nx,
          nz,
          x: a.x + midX * c,
          z: a.z - midX * s,
          midX,
          gx0,
          gx1,
          bottom: 0.66,
          top: 2.86,
          poster: posterBay,
        });
        if (!posterBay) {
          bBayIds.push(bayId);
          if (gx0 < bMinX) bMinX = gx0;
          if (gx1 > bMaxX) bMaxX = gx1;
        }

        // Frame: jambs, head, transom bar and a centre mullion for wide bays.
        faceQuad(frameAcc, bx0 + inset, gx0, 0.6, 2.96, 0.11, frameC);
        faceQuad(frameAcc, gx1, bx1 - inset, 0.6, 2.96, 0.11, frameC);
        faceQuad(frameAcc, gx0, gx1, 2.86, 2.96, 0.11, frameC);
        faceQuad(frameAcc, gx0, gx1, 2.34, 2.4, 0.12, frameC);
        if (gx1 - gx0 > 3.2) {
          faceQuad(frameAcc, midX - 0.035, midX + 0.035, 0.66, 2.86, 0.115, frameC);
        }

        // Lit poster case filling the bay (theatre / cinema bays next to the door).
        if (posterBay) {
          const fx0 = gx0 - 0.02;
          const fx1 = gx1 + 0.02;
          // Backing board, bronze plinth and head, gold stiles.
          faceQuad(frameAcc, fx0, fx1, 0.6, 2.92, 0.1, col('#150b0e'));
          faceQuad(frameAcc, fx0, fx1, 0.6, 0.74, 0.13, bronzC);
          faceQuad(frameAcc, fx0, fx1, 2.8, 2.92, 0.13, bronzC);
          faceQuad(frameAcc, fx0, fx0 + 0.06, 0.6, 2.92, 0.14, goldC);
          faceQuad(frameAcc, fx1 - 0.06, fx1, 0.6, 2.92, 0.14, goldC);
          const gw = fx1 - fx0 - 0.12;
          const gcx = (fx0 + fx1) * 0.5;
          const n = clamp(Math.round(gw / 1.02), 1, 3);
          const gap = 0.12;
          const pw = Math.min(1.0, (gw - gap * (n + 1)) / n);
          const ph = Math.min(1.96, pw * 1.5);
          const py = 1.77;
          const posterBase = place === 1 ? 0 : 4;
          const startX = gcx - (n * pw + (n - 1) * gap) / 2;
          for (let p = 0; p < n; p++) {
            const px0 = startX + p * (pw + gap);
            const px1 = px0 + pw;
            const idxp = posterBase + (Math.floor(rng() * 4) % 4);
            const colP = idxp % POSTER_COLS;
            const rowP = Math.floor(idxp / POSTER_COLS);
            const u0 = colP * pu;
            const u1 = u0 + pu;
            const v1 = 1 - rowP * pv;
            const v0 = v1 - pv;
            // Gold mount border, then the lit poster itself.
            faceQuad(frameAcc, px0 - 0.05, px1 + 0.05, py - ph / 2 - 0.05, py + ph / 2 + 0.05, 0.125, col('#d9b46a'));
            faceQuad(posterAcc, px0, px1, py - ph / 2, py + ph / 2, 0.14, null, [u0, v0, u1, v1]);
          }
        }

        // Sign band (or transom windows for residential bays, plain board for places).
        if (isPlace) {
          // The marquee above carries the lettering; the band stays a painted board.
          faceQuad(frameAcc, bx0 + 0.02, bx1 - 0.02, 2.96, 3.7, 0.13, col('#2a1016'));
          faceQuad(frameAcc, bx0 + 0.02, bx1 - 0.02, 3.66, 3.72, 0.16, trimC);
          faceQuad(frameAcc, bx0 + inset + 0.08, bx1 - inset - 0.08, 3.02, 3.56, 0.155, maroonLt);
        } else if (signId >= 0) {
          const sCol = signId % SIGN_COLS;
          const sRow = Math.floor(signId / SIGN_COLS);
          const sU0 = sCol * su;
          const sU1 = sU0 + su;
          const sV1 = 1 - sRow * sv;
          const sV0 = sV1 - sv;
          faceQuad(frameAcc, bx0 + 0.02, bx1 - 0.02, 2.96, 3.7, 0.13, signPaint);
          faceQuad(frameAcc, bx0 + 0.02, bx1 - 0.02, 3.66, 3.72, 0.16, trimC);
          faceQuad(
            signAcc,
            bx0 + inset + 0.08,
            bx1 - inset - 0.08,
            3.02,
            3.56,
            0.155,
            null,
            [sU0, sV0, sU1, sV1],
          );
        } else {
          // Residential: three small transom panes instead of a shop sign.
          faceQuad(frameAcc, bx0 + 0.02, bx1 - 0.02, 2.96, 3.7, 0.12, bandC);
          const panes = Math.max(1, Math.floor((gx1 - gx0) / 1.35));
          const pwT = (gx1 - gx0) / panes;
          for (let p = 0; p < panes; p++) {
            const px0 = gx0 + p * pwT + 0.07;
            const px1 = gx0 + (p + 1) * pwT - 0.07;
            faceQuad(glassAcc, px0, px1, 3.04, 3.62, 0.145, null, [
              (11 % DISPLAY_COLS) * du,
              1 - Math.floor(11 / DISPLAY_COLS) * dv - dv,
              (11 % DISPLAY_COLS + 1) * du,
              1 - Math.floor(11 / DISPLAY_COLS) * dv,
            ]);
          }
        }

        // Fabric awning on some bays (never under a marquee).
        const wantsAwning = !isPlace && (style === 'shop' ? rng() < 0.62 : style === 'classic' ? rng() < 0.34 : style === 'residential' ? rng() < 0.16 : false);
        if (wantsAwning && bayW >= 2.6) {
          const [cA, cB] = AWNING_COLORS[Math.floor(rng() * AWNING_COLORS.length) % AWNING_COLORS.length];
          const ax0 = bx0 + 0.2;
          const ax1 = bx1 - 0.2;
          const topY = 2.96;
          const lowY = 2.5;
          const topZ = 0.14;
          const lowZ = 1.02;
          const strips = Math.max(4, Math.round((ax1 - ax0) / 0.55));
          const stripeW = (ax1 - ax0) / strips;
          for (let st = 0; st < strips; st++) {
            const sx0 = ax0 + st * stripeW;
            const sx1 = sx0 + stripeW;
            const cc = col(st % 2 === 0 ? cA : cB);
            clothAcc.quad(
              [P(sx0, lowY, lowZ), P(sx1, lowY, lowZ), P(sx1, topY, topZ), P(sx0, topY, topZ)],
              [[0, 0], [1, 0], [1, 1], [0, 1]],
              cc,
            );
            // Valance hanging from the front edge.
            clothAcc.quad(
              [P(sx0, lowY - 0.2, lowZ), P(sx1, lowY - 0.2, lowZ), P(sx1, lowY, lowZ), P(sx0, lowY, lowZ)],
              [[0, 0], [1, 0], [1, 1], [0, 1]],
              cc,
            );
            // Side cheeks closing the awning ends.
            if (st === 0) {
              clothAcc.tri([P(sx0, lowY, lowZ), P(sx0, topY, topZ), P(sx0, lowY, topZ)], [[0, 0], [0, 1], [1, 0]], cc);
            }
            if (st === strips - 1) {
              clothAcc.tri([P(sx1, lowY, topZ), P(sx1, topY, topZ), P(sx1, lowY, lowZ)], [[0, 0], [0, 1], [1, 0]], cc);
            }
          }
          awningsTotal += 1;
        }

        baysTotal += 1;
      }
    }

    /* ------------- Theatre / cinema front: marquee, bulbs, blade ------------- */

    if (isPlace) {
      places.push({ index: i, kind: place as 1 | 2, edge: a.edgeLen, x: a.x, z: a.z, nx, nz });
      const mw = clamp(a.edgeLen * 0.66, 3.6, 11.0);
      const halfM = mw * 0.5;
      const y0m = 3.34;
      const y1m = 4.3;
      const zWall = 0.16;
      const zOut = 2.55;
      const uvA: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]];
      // Canopy body: two sides, top and soffit.
      frameAcc.quad([P(halfM, y0m, zOut), P(halfM, y0m, zWall), P(halfM, y1m, zWall), P(halfM, y1m, zOut)], uvA, maroonC);
      frameAcc.quad([P(-halfM, y0m, zWall), P(-halfM, y0m, zOut), P(-halfM, y1m, zOut), P(-halfM, y1m, zWall)], uvA, maroonC);
      frameAcc.quad([P(halfM, y1m, zWall), P(-halfM, y1m, zWall), P(-halfM, y1m, zOut), P(halfM, y1m, zOut)], uvA, maroonC);
      frameAcc.quad([P(halfM, y0m, zOut), P(-halfM, y0m, zOut), P(-halfM, y0m, zWall), P(halfM, y0m, zWall)], uvA, maroonLt);
      // Front face: dark backing, gold frame, recessed letterboard.
      faceQuad(frameAcc, -halfM, halfM, y0m, y1m, zOut, col('#1a0a0e'));
      faceQuad(frameAcc, -halfM, halfM, y0m, y0m + 0.1, zOut + 0.012, goldC);
      faceQuad(frameAcc, -halfM, halfM, y1m - 0.08, y1m, zOut + 0.012, goldC);
      faceQuad(frameAcc, -halfM, -halfM + 0.14, y0m, y1m, zOut + 0.012, goldC);
      faceQuad(frameAcc, halfM - 0.14, halfM, y0m, y1m, zOut + 0.012, goldC);
      // Letterboard (textured): THEATRE or CINEMA.
      const bU0 = place === 1 ? 0 : mu;
      const bU1 = bU0 + mu;
      faceQuad(marqueeAcc, -halfM + 0.17, halfM - 0.17, y0m + 0.12, y1m - 0.1, zOut + 0.02, null, [bU0, mv, bU1, 1]);
      // Marquee bulbs: two rows on the front, a grid under the soffit.
      const warm: THREE.Color = new THREE.Color(1.25, 0.95, 0.56);
      const warmDim: THREE.Color = new THREE.Color(1.02, 0.76, 0.44);
      const nbF = Math.max(8, Math.round((mw - 0.56) / 0.24));
      const stepF = (mw - 0.56) / nbF;
      const zBulb = zOut + 0.035;
      for (let k = 0; k < nbF; k++) {
        const bx = -halfM + 0.28 + stepF * (k + 0.5);
        for (const by of [y0m + 0.05, y1m - 0.04]) {
          bulbAcc.quad(
            [P(bx - 0.045, by - 0.045, zBulb), P(bx + 0.045, by - 0.045, zBulb), P(bx + 0.045, by + 0.045, zBulb), P(bx - 0.045, by + 0.045, zBulb)],
            uvA,
            warm,
          );
        }
      }
      const ySof = y0m - 0.012;
      const halfBulb = 0.055;
      for (let zz = zWall + 0.36; zz <= zOut - 0.3; zz += 0.44) {
        for (let bx = -halfM + 0.3; bx <= halfM - 0.3; bx += 0.44) {
          bulbAcc.quad(
            [P(bx + halfBulb, ySof, zz + halfBulb), P(bx - halfBulb, ySof, zz + halfBulb), P(bx - halfBulb, ySof, zz - halfBulb), P(bx + halfBulb, ySof, zz - halfBulb)],
            uvA,
            warmDim,
          );
        }
      }
      // Vertical blade sign above the marquee, projecting out from the wall.
      const sideB = hash01(i * 2.17 + Number(b.id) * 0.004) < 0.5 ? -1 : 1;
      const bxC = sideB * Math.max(0.6, halfM - 0.42);
      const yB0 = 4.96;
      const yB1 = 9.28;
      const zB0 = 0.2;
      const zB1 = 1.12;
      const xT = 0.075;
      const blU0 = (place === 1 ? 0 : bu);
      const blU1 = blU0 + bu;
      bladeAcc.quad(
        [P(bxC + xT, yB0, zB1), P(bxC + xT, yB0, zB0), P(bxC + xT, yB1, zB0), P(bxC + xT, yB1, zB1)],
        [[blU0, 0], [blU1, 0], [blU1, 1], [blU0, 1]],
        null,
      );
      bladeAcc.quad(
        [P(bxC - xT, yB0, zB0), P(bxC - xT, yB0, zB1), P(bxC - xT, yB1, zB1), P(bxC - xT, yB1, zB0)],
        [[blU0, 0], [blU1, 0], [blU1, 1], [blU0, 1]],
        null,
      );
      // Gold caps on the blade edges.
      faceQuad(frameAcc, bxC - xT, bxC + xT, yB0, yB1, zB1 + 0.01, goldC);
      frameAcc.quad([P(bxC + xT, yB1, zB0), P(bxC - xT, yB1, zB0), P(bxC - xT, yB1, zB1), P(bxC + xT, yB1, zB1)], uvA, goldC);
      frameAcc.quad([P(bxC + xT, yB0, zB1), P(bxC - xT, yB0, zB1), P(bxC - xT, yB0, zB0), P(bxC + xT, yB0, zB0)], uvA, goldC);
      // Two iron brackets tying the blade to the wall.
      for (const by of [yB0 + 0.25, yB1 - 0.25]) {
        faceQuad(frameAcc, bxC - 0.03, bxC + 0.03, by - 0.03, by + 0.03, zB0 + 0.004, frameDark);
      }
    }

    /* ------------------------- Hall record for this building ----------------- */

    if (bBayIds.length > 0) {
      const pts = b.pts ?? [];
      let inward = 0;
      for (let k = 0; k + 1 < pts.length; k += 2) {
        const dd = -((pts[k] - a.x) * nx + (pts[k + 1] - a.z) * nz);
        if (dd > inward) inward = dd;
      }
      const depth = Math.min(hallDepthFor(hallTheme), Math.max(2.0, inward - 0.35));
      const xa = bMinX - 0.08;
      const xb = bMaxX + 0.08;
      const midXc = (xa + xb) * 0.5;
      bldgRecords.push({
        index: i,
        ax: a.x,
        az: a.z,
        c,
        s,
        nx,
        nz,
        x: a.x + midXc * c,
        z: a.z - midXc * s,
        xa,
        xb,
        depth,
        height: hallHeightFor(hallTheme),
        theme: hallTheme,
        seed: hash01(i * 7.13 + Number(b.id) * 0.0013 + 0.77),
        bays: bBayIds,
        place,
      });
    }
    buildingsWith += 1;
  }

  /* ------------------------------- Materials ------------------------------- */

  const frameMat = new THREE.MeshStandardMaterial({
    name: 'NYC_StorefrontFrames',
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.22,
    envMapIntensity: 0.75,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    name: 'NYC_StorefrontAwnings',
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.35,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    name: 'NYC_StorefrontGlass',
    map: displayTex,
    emissiveMap: displayTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.3,
    roughness: 0.24,
    metalness: 0.05,
    envMapIntensity: 0.55,
  });
  const signMat = new THREE.MeshStandardMaterial({
    name: 'NYC_StorefrontSigns',
    map: signTex,
    emissiveMap: signTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.1,
    roughness: 0.6,
    metalness: 0.05,
    envMapIntensity: 0.4,
  });
  const posterMat = new THREE.MeshStandardMaterial({
    name: 'NYC_ShowPosters',
    map: posterTex,
    emissiveMap: posterTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.4,
    roughness: 0.4,
    metalness: 0.0,
    envMapIntensity: 0.5,
  });
  const marqueeMat = new THREE.MeshStandardMaterial({
    name: 'NYC_MarqueeBoards',
    map: marqueeTex,
    emissiveMap: marqueeTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.45,
    roughness: 0.55,
    metalness: 0.06,
    vertexColors: true,
    envMapIntensity: 0.5,
  });
  const bladeMat = new THREE.MeshStandardMaterial({
    name: 'NYC_BladeSigns',
    map: bladeTex,
    emissiveMap: bladeTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.45,
    roughness: 0.55,
    metalness: 0.06,
    vertexColors: true,
    envMapIntensity: 0.5,
  });
  const bulbMat = new THREE.MeshBasicMaterial({
    name: 'NYC_MarqueeBulbs',
    vertexColors: true,
    toneMapped: true,
  });

  const group = new THREE.Group();
  group.name = 'NYC_Storefronts';
  const meshes: THREE.Mesh[] = [];
  for (const [acc, mat, name] of [
    [frameAcc, frameMat, 'NYC_StorefrontFrames'],
    [clothAcc, clothMat, 'NYC_StorefrontAwnings'],
    [signAcc, signMat, 'NYC_StorefrontSigns'],
    [posterAcc, posterMat, 'NYC_ShowPosters'],
    [marqueeAcc, marqueeMat, 'NYC_MarqueeBoards'],
    [bladeAcc, bladeMat, 'NYC_BladeSigns'],
    [bulbAcc, bulbMat, 'NYC_MarqueeBulbs'],
  ] as Array<[Accum, THREE.Material, string]>) {
    const mesh = acc.toMesh(mat, name);
    if (mesh) {
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      group.add(mesh);
      meshes.push(mesh);
    }
  }

  /* -------------------- 2D display glass (bays at rest) -------------------- */

  const glassMesh = new THREE.Mesh(new THREE.BufferGeometry(), glassMat);
  glassMesh.name = 'NYC_StorefrontGlass';
  glassMesh.castShadow = false;
  glassMesh.receiveShadow = false;
  glassMesh.matrixAutoUpdate = false;
  group.add(glassMesh);

  let activeBays = new Set<number>();

  const rebuildGlassBase = (): void => {
    const pos: number[] = [];
    const nor: number[] = [];
    const uv: number[] = [];
    const colArr: number[] = [];
    const idx: number[] = [];
    // Transom panes (and anything else written straight into glassAcc).
    for (let k = 0; k < glassAcc.pos.length; k++) pos.push(glassAcc.pos[k]);
    for (let k = 0; k < glassAcc.nor.length; k++) nor.push(glassAcc.nor[k]);
    for (let k = 0; k < glassAcc.uv.length; k++) uv.push(glassAcc.uv[k]);
    for (let k = 0; k < glassAcc.col.length; k++) colArr.push(glassAcc.col[k]);
    for (let k = 0; k < glassAcc.idx.length; k++) idx.push(glassAcc.idx[k]);
    // Shop bay glass still drawn as a 2D display poster.
    for (const q of glassQuads) {
      if (activeBays.has(q.bay)) continue;
      const [a, b, c] = q.p;
      const e1x = b[0] - a[0];
      const e1y = b[1] - a[1];
      const e1z = b[2] - a[2];
      const e2x = c[0] - a[0];
      const e2y = c[1] - a[1];
      const e2z = c[2] - a[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l;
      ny /= l;
      nz /= l;
      const base = pos.length / 3;
      for (let k = 0; k < 4; k++) {
        pos.push(q.p[k][0], q.p[k][1], q.p[k][2]);
        nor.push(nx, ny, nz);
        uv.push(q.uv[k][0], q.uv[k][1]);
        colArr.push(1, 1, 1);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colArr), 3));
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
    geo.computeBoundingSphere();
    glassMesh.geometry.dispose();
    glassMesh.geometry = geo;
  };

  /* ------------- Streamed real halls, theatre foyers and cinemas ----------- */

  const shopGroup = new THREE.Group();
  shopGroup.name = 'NYC_ShopInteriors';
  group.add(shopGroup);

  const interiorMat = new THREE.MeshBasicMaterial({
    name: 'NYC_ShopInteriorLit',
    vertexColors: true,
    side: THREE.DoubleSide,
    toneMapped: true,
  });
  const shopGlassMat = new THREE.MeshStandardMaterial({
    name: 'NYC_ShopWindowGlass',
    color: 0xdfeaf4,
    transparent: true,
    opacity: 0.085,
    roughness: 0.06,
    metalness: 0.45,
    envMapIntensity: 1.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const glareTex = makeGlareTexture();
  const glareMat = new THREE.MeshBasicMaterial({
    name: 'NYC_ShopGlassGlare',
    map: glareTex,
    transparent: true,
    opacity: 0.06,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const interiorMesh = new THREE.Mesh(new THREE.BufferGeometry(), interiorMat);
  interiorMesh.name = 'NYC_ShopInteriorLit';
  interiorMesh.frustumCulled = false;
  const shopGlassMesh = new THREE.Mesh(new THREE.BufferGeometry(), shopGlassMat);
  shopGlassMesh.name = 'NYC_ShopWindowGlass';
  shopGlassMesh.renderOrder = 1;
  shopGlassMesh.frustumCulled = false;
  const glareMesh = new THREE.Mesh(new THREE.BufferGeometry(), glareMat);
  glareMesh.name = 'NYC_ShopGlassGlare';
  glareMesh.renderOrder = 2;
  glareMesh.frustumCulled = false;
  shopGroup.add(interiorMesh, shopGlassMesh, glareMesh);

  const shop3d = { active: 0, triangles: 0, halls: 0, rooms: 0, screens: 0, rebuilds: 0 };
  const HALL_RADIUS = 68;
  // Six nearest halls fit the facade cut budget almost always, so the closest
  // buildings never fall back to flat posters; eight often ran out of cuts.
  const HALL_MAX = 6;
  const CUT_BUDGET = 60;
  // Rebuild only after the viewer moved this far (metres squared): rebuilding
  // every step cost 40-150 ms of script time and made walking hitch.
  const REBUILD_STEP2 = 144;
  let lastViewerX = Infinity;
  let lastViewerZ = Infinity;
  let lastEpoch = -1;
  let forceRebuild = true;

  const quadGeometry = (pos: number[], nor: number[], uv: number[], idx: number[]): THREE.BufferGeometry => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    if (nor.length > 0) g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
    if (uv.length > 0) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
    g.setIndex(idx);
    return g;
  };

  const hallBoxByBg = new Map<BldgRecord, HallBox>();
  const activeHallBoxes: HallBox[] = [];
  const rebuildShopFronts = (vx: number, vz: number): void => {
    activeHallBoxes.length = 0;
    const near: Array<{ bg: BldgRecord; d: number }> = [];
    const r2 = HALL_RADIUS * HALL_RADIUS;
    for (const bg of bldgRecords) {
      const dx = bg.x - vx;
      const dz = bg.z - vz;
      const d = dx * dx + dz * dz;
      if (d < r2) near.push({ bg, d });
    }
    near.sort((p, q) => p.d - q.d);
    const chosen = near.slice(0, HALL_MAX).map((n) => n.bg);
    const covered = new Set<number>();
    let halls = 0;
    let rooms = 0;
    let screens = 0;
    let cutCount = 0;
    const acc = new LitAccum();
    for (const bg of chosen) {
      // A loaded walk-in room takes over the bays it covers; the rest stay 2D.
      const room = options.roomFor ? options.roomFor(bg.index) : null;
      if (room) {
        let n = 0;
        for (const bi of bg.bays) {
          const bay = bayRecords[bi];
          const hw = (bay.gx1 - bay.gx0) * 0.5;
          if (Math.abs(bay.midX) + hw <= room.halfWidth - 0.02 && cutCount + n < CUT_BUDGET) {
            covered.add(bi);
            n += 1;
          }
        }
        cutCount += n;
        if (n > 0) rooms += 1;
        continue;
      }
      if (cutCount + bg.bays.length > CUT_BUDGET) continue;
      cutCount += bg.bays.length;
      halls += 1;
      const hb = hallBoxByBg.get(bg);
      if (hb) activeHallBoxes.push(hb);
      if (bg.place === 2) screens += 1;
      appendShopHall(
        {
          building: bg.index,
          theme: bg.theme,
          ax: bg.ax,
          az: bg.az,
          c: bg.c,
          s: bg.s,
          xa: bg.xa,
          xb: bg.xb,
          depth: bg.depth,
          height: bg.height,
          seed: bg.seed,
        },
        acc,
      );
      for (const bi of bg.bays) covered.add(bi);
    }
    activeBays = covered;
    rebuildGlassBase();

    const gPos: number[] = [];
    const gNor: number[] = [];
    const gUv: number[] = [];
    const gIdx: number[] = [];
    const lPos: number[] = [];
    const lUv: number[] = [];
    const lIdx: number[] = [];
    const cuts: ShopCut[] = [];
    for (const bi of covered) {
      const bay = bayRecords[bi];
      const P = (lx: number, y: number, lz: number): [number, number, number] => [
        bay.ax + lx * bay.c + lz * bay.s,
        y,
        bay.az - lx * bay.s + lz * bay.c,
      ];
      const xa = bay.gx0 + 0.015;
      const xb = bay.gx1 - 0.015;
      const corners: Array<[number, number, number]> = [
        P(xa, bay.bottom + 0.015, 0.062),
        P(xb, bay.bottom + 0.015, 0.062),
        P(xb, bay.top - 0.015, 0.062),
        P(xa, bay.top - 0.015, 0.062),
      ];
      const uvs: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]];
      const base = gPos.length / 3;
      const baseL = lPos.length / 3;
      for (let k = 0; k < 4; k++) {
        const p = corners[k];
        gPos.push(p[0], p[1], p[2]);
        gNor.push(bay.nx, 0, bay.nz);
        gUv.push(uvs[k][0], uvs[k][1]);
        lPos.push(p[0], p[1], p[2]);
        lUv.push(uvs[k][0], uvs[k][1]);
      }
      gIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      lIdx.push(baseL, baseL + 1, baseL + 2, baseL, baseL + 2, baseL + 3);
      cuts.push({
        x: bay.x,
        z: bay.z,
        nx: bay.nx,
        nz: bay.nz,
        halfWidth: Math.max(0.1, (bay.gx1 - bay.gx0) * 0.5 - 0.035),
        bottom: bay.bottom + 0.005,
        top: bay.top - 0.005,
      });
    }
    interiorMesh.geometry.dispose();
    interiorMesh.geometry = acc.toGeometry();
    shopGlassMesh.geometry.dispose();
    shopGlassMesh.geometry = quadGeometry(gPos, gNor, gUv, gIdx);
    glareMesh.geometry.dispose();
    glareMesh.geometry = quadGeometry(lPos, [], lUv, lIdx);
    shop3d.rebuilds += 1;
    shop3d.active = halls + rooms;
    shop3d.halls = halls;
    shop3d.rooms = rooms;
    shop3d.screens = screens;
    shop3d.triangles = acc.triangles + covered.size * 4;
    if (options.onShopCuts) options.onShopCuts(cuts);
  };

  const triangles = frameAcc.triangles + clothAcc.triangles + glassAcc.triangles + glassQuads.length * 2 + signAcc.triangles
    + posterAcc.triangles + marqueeAcc.triangles + bladeAcc.triangles + bulbAcc.triangles;
  const hallBoxes: HallBox[] = bldgRecords.map((bg) => {
    const hb: HallBox = {
      index: bg.index,
      ax: bg.ax,
      az: bg.az,
      c: bg.c,
      s: bg.s,
      half: Math.max(Math.abs(bg.xa), Math.abs(bg.xb)) + 0.15,
      depth: bg.depth + 0.15,
      height: bg.height,
      theme: bg.theme,
    };
    hallBoxByBg.set(bg, hb);
    return hb;
  });
  let lastGlow = -1;

  // Every bay starts as its 2D display poster until the viewer comes close.
  rebuildGlassBase();

  return {
    group,
    shellBays,
    places,
    hallBoxes,
    activeHallBoxes,
    stats: { buildings: buildingsWith, bays: baysTotal, awnings: awningsTotal, triangles, meshes: meshes.length + 4, shop3d },
    update(nightGlow: number, viewerX?: number, viewerZ?: number): void {
      const g = clamp(nightGlow, 0, 1);
      if (Math.abs(g - lastGlow) >= 0.002) {
        lastGlow = g;
        // Display windows glow from inside; signs and marquee boards light up with the street lamps.
        glassMat.emissiveIntensity = 0.2 + 0.95 * g;
        signMat.emissiveIntensity = 0.1 + 0.5 * g;
        posterMat.emissiveIntensity = 0.34 + 0.66 * g;
        marqueeMat.emissiveIntensity = 0.34 + 0.62 * g;
        bladeMat.emissiveIntensity = 0.34 + 0.62 * g;
        bulbMat.color.setScalar(0.78 + 0.3 * g);
        // Lit interiors stay warm after dark; the glass reflects a little more.
        interiorMat.color.setScalar(0.94 + 0.14 * g);
        shopGlassMat.opacity = 0.085 - 0.02 * g;
        glareMat.opacity = 0.05 + 0.05 * g;
      }
      const epoch = options.roomEpoch ? options.roomEpoch() : 0;
      if (epoch !== lastEpoch) {
        lastEpoch = epoch;
        forceRebuild = true;
      }
      if (viewerX !== undefined && viewerZ !== undefined) {
        const dx = viewerX - lastViewerX;
        const dz = viewerZ - lastViewerZ;
        if (forceRebuild || dx * dx + dz * dz > REBUILD_STEP2) {
          forceRebuild = false;
          lastViewerX = viewerX;
          lastViewerZ = viewerZ;
          rebuildShopFronts(viewerX, viewerZ);
        }
      }
    },
    dispose(): void {
      for (const mesh of meshes) mesh.geometry.dispose();
      frameMat.dispose();
      clothMat.dispose();
      glassMat.dispose();
      signMat.dispose();
      posterMat.dispose();
      marqueeMat.dispose();
      bladeMat.dispose();
      bulbMat.dispose();
      displayTex.dispose();
      signTex.dispose();
      posterTex.dispose();
      marqueeTex.dispose();
      bladeTex.dispose();
      glassMesh.geometry.dispose();
      interiorMat.dispose();
      shopGlassMat.dispose();
      glareMat.dispose();
      glareTex.dispose();
      interiorMesh.geometry.dispose();
      shopGlassMesh.geometry.dispose();
      glareMesh.geometry.dispose();
      group.clear();
    },
  };
}
/** Soft diagonal glare bands for the reflective shop glass overlay. */
function makeGlareTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 64, 64);
    ctx.save();
    ctx.translate(32, 32);
    ctx.rotate(-0.5);
    const bands: Array<[number, number, number]> = [[-22, 7, 0.5], [-12, 2.5, 0.32], [4, 11, 0.36], [18, 3.5, 0.42], [27, 8, 0.22]];
    for (const [x, w, a] of bands) {
      const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${a})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - w, -60, w * 2, 120);
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_ShopGlassGlare';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}
