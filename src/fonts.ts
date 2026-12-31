/**
 * Self-hosted variable fonts, loaded through the FontFace API.
 *
 * Loading them here (instead of an external Google Fonts stylesheet) keeps the
 * HUD typography pixel-identical offline and removes a third-party request.
 * The CSS font stacks stay as a fallback while the local files decode.
 */

interface LocalFont {
  family: string;
  file: string;
  descriptors: FontFaceDescriptors;
}

// Resolve font files against the Vite base so the build also works from a subfolder (e.g. /after-rain/).
const FONT_BASE = `${import.meta.env.BASE_URL}fonts/`;

const LOCAL_FONTS: LocalFont[] = [
  {
    family: 'Bodoni Moda',
    file: 'bodoni-moda-latin.woff2',
    descriptors: { style: 'normal', weight: '400 900', display: 'swap' },
  },
  {
    family: 'Bodoni Moda',
    file: 'bodoni-moda-italic-latin.woff2',
    descriptors: { style: 'italic', weight: '400 900', display: 'swap' },
  },
  {
    family: 'Manrope',
    file: 'manrope-latin.woff2',
    descriptors: { style: 'normal', weight: '400 800', display: 'swap' },
  },
];

let started = false;

export function loadLocalFonts(): void {
  if (started) return;
  started = true;
  if (typeof FontFace === 'undefined' || !document.fonts) return;
  for (const def of LOCAL_FONTS) {
    try {
      const face = new FontFace(def.family, `url('${FONT_BASE}${def.file}') format('woff2')`, def.descriptors);
      face
        .load()
        .then((loaded) => {
          document.fonts.add(loaded);
        })
        .catch(() => {
          /* Keep the system font stack if a font file cannot be decoded. */
        });
    } catch {
      /* FontFace is unavailable in very old browsers; CSS fallbacks apply. */
    }
  }
}
