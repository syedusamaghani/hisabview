// Design tokens: ALL colours, spacing, radius, font sizes, shadows and motion live here, in ONE place.
// tailwind.config.ts reads this file, so changing a value here changes the whole app.
// Red and green are ONLY for money meaning.
//
// There are three styles (founder decision): Bold & Bright is the default, Warm & Desi and Calm & Clean
// can be chosen in Settings. Every style has the same set of tokens. The colours become CSS variables
// (see tailwind.config.ts), so switching a style is just setting `data-style` on the page, no rebuild.
// All money colours pass WCAG AA in every style (checked by tools/design/build.mjs).

export type StyleId = 'bold' | 'desi' | 'calm';
export const STYLE_IDS: StyleId[] = ['bold', 'desi', 'calm'];
export const DEFAULT_STYLE: StyleId = 'bold';

type Palette = {
  primary: string;
  primaryInk: string; // text on the primary colour
  primarySoft: string;
  accent: string;
  accentInk: string; // text on the accent colour
  page: string;
  surface: string;
  ink: string;
  inkSoft: string;
  line: string;
  moneyOut: string; // money went out / customer owes
  moneyOutSoft: string;
  moneyIn: string; // money came in
  moneyInSoft: string;
  scrim: string;
  headerBg: string; // the top bar of every screen
  headerInk: string;
  headerSub: string;
  headerLine: string; // thin line under the top bar
  chipBg: string; // round buttons inside the top bar
  chipInk: string;
  btnInk: string; // text on the main (primary) button
  ringBtn: string; // outline of the quiet (ghost) button
};

type Look = {
  name: string;
  colors: Palette;
  radius: { card: string; button: string };
  shadowColor: string; // "r, g, b" of the soft shadow
  minimal: boolean; // Bold: flat and quiet (no heavy shadows, lighter type, plain top bar)
  headerRadius: string; // how round the bottom of the top bar is
  jali: boolean; // Desi: the soft diamond pattern
};

export const looks: Record<StyleId, Look> = {
  bold: {
    name: 'Bold & Bright',
    colors: {
      primary: '#1D5BD8',
      primaryInk: '#FFFFFF',
      primarySoft: '#E8F0FD',
      accent: '#FFB020',
      accentInk: '#0F1B3D',
      page: '#F2F5FB',
      surface: '#FFFFFF',
      ink: '#0F1B3D',
      inkSoft: '#5B6785',
      line: '#E3E9F5',
      moneyOut: '#C4161C',
      moneyOutSoft: '#FDE8E8',
      moneyIn: '#087238',
      moneyInSoft: '#E3F6EB',
      scrim: 'rgba(15, 27, 61, 0.55)',
      headerBg: '#FFFFFF',
      headerInk: '#0F1B3D',
      headerSub: '#5B6785',
      headerLine: '#E3E9F5',
      chipBg: '#E8F0FD',
      chipInk: '#1D5BD8',
      btnInk: '#FFFFFF',
      ringBtn: '#C7D5F0',
    },
    radius: { card: '20px', button: '16px' },
    shadowColor: '29, 91, 216',
    minimal: true,
    headerRadius: '0px',
    jali: false,
  },
  desi: {
    name: 'Warm & Desi',
    colors: {
      primary: '#4A2A14', // chai brown
      primaryInk: '#FFF6E5',
      primarySoft: '#F5E6CB',
      accent: '#F0A500', // marigold
      accentInk: '#2B1A0E',
      page: '#FBF4E6', // cream
      surface: '#FFFDF8',
      ink: '#2B1A0E',
      inkSoft: '#6B5240',
      line: '#EADCC4',
      moneyOut: '#A8261C',
      moneyOutSoft: '#FBE3DD',
      moneyIn: '#1E6B2E',
      moneyInSoft: '#E2F0DC',
      scrim: 'rgba(43, 26, 14, 0.55)',
      headerBg: '#4A2A14',
      headerInk: '#FFF6E5',
      headerSub: '#F5E6CB',
      headerLine: '#4A2A14',
      chipBg: '#63422B',
      chipInk: '#F0A500',
      btnInk: '#F0A500',
      ringBtn: '#4A2A14',
    },
    radius: { card: '18px', button: '16px' },
    shadowColor: '74, 42, 20',
    minimal: false,
    headerRadius: '28px',
    jali: true,
  },
  calm: {
    name: 'Calm & Clean',
    colors: {
      primary: '#0B5F5A',
      primaryInk: '#FFFFFF',
      primarySoft: '#E3F1F0',
      accent: '#F5B041',
      accentInk: '#0E1B1A',
      page: '#F6F8F8',
      surface: '#FFFFFF',
      ink: '#0E1B1A',
      inkSoft: '#475957',
      line: '#DDE6E5',
      moneyOut: '#B3261E',
      moneyOutSoft: '#FCEBEA',
      moneyIn: '#0B7A3B',
      moneyInSoft: '#E4F4EA',
      scrim: 'rgba(14, 27, 26, 0.55)',
      headerBg: '#0B5F5A',
      headerInk: '#FFFFFF',
      headerSub: '#E3F1F0',
      headerLine: '#0B5F5A',
      chipBg: '#2C7A75',
      chipInk: '#F5B041',
      btnInk: '#F5B041',
      ringBtn: '#0B5F5A',
    },
    radius: { card: '16px', button: '16px' },
    shadowColor: '14, 27, 26',
    minimal: false,
    headerRadius: '28px',
    jali: false,
  },
};

// The colours of the default style, for the few places outside the page itself (the install manifest)
export const colors = { ...looks[DEFAULT_STYLE].colors, white: '#FFFFFF' };

// Everything that changes with the style, as CSS variable values
export function styleVars(id: StyleId): Record<string, string> {
  const look = looks[id];
  const c = look.colors;
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
  const sh = look.shadowColor;
  const vars: Record<string, string> = {
    '--r-card': look.radius.card,
    '--r-button': look.radius.button,
    '--r-header': look.headerRadius,
    '--fw-heavy': look.minimal ? '600' : '800',
    '--fw-bold': look.minimal ? '500' : '700',
    '--s-card': look.minimal ? `0 6px 22px rgba(${sh}, 0.08)` : `0 3px 14px rgba(${sh}, 0.10)`,
    '--s-dock': look.minimal ? `0 -1px 0 ${c.line}` : `0 -4px 18px rgba(${sh}, 0.10)`,
    '--s-btn': look.minimal ? 'none' : 'inset 0 -4px 0 rgba(0, 0, 0, 0.22)',
    '--s-btnPressed': look.minimal ? 'none' : 'inset 0 -1px 0 rgba(0, 0, 0, 0.22)',
    '--s-snack': '0 8px 24px rgba(20, 17, 43, 0.35)',
    '--s-mic': look.minimal ? `0 6px 18px rgba(${sh}, 0.28)` : `0 0 0 5px ${c.surface}, 0 0 0 8px ${c.accent}, 0 6px 16px rgba(${sh}, 0.25)`,
    '--s-micOn': look.minimal ? `0 0 0 8px rgba(${sh}, 0.18), 0 6px 18px rgba(${sh}, 0.28)` : `0 0 0 5px ${c.surface}, 0 0 0 10px ${c.primary}, 0 6px 16px rgba(${sh}, 0.25)`,
    '--c-scrim': c.scrim,
    '--jali-brand': look.jali ? jali('rgba(255, 246, 229, 0.16)') : 'none',
    '--jali-soft': look.jali ? jali('rgba(74, 42, 20, 0.05)') : 'none',
  };
  for (const key of colorKeys) vars[`--c-${key}`] = rgb(c[key]);
  return vars;
}

export const colorKeys = [
  'primary',
  'primaryInk',
  'primarySoft',
  'accent',
  'accentInk',
  'page',
  'surface',
  'ink',
  'inkSoft',
  'line',
  'moneyOut',
  'moneyOutSoft',
  'moneyIn',
  'moneyInSoft',
  'headerBg',
  'headerInk',
  'headerSub',
  'headerLine',
  'chipBg',
  'chipInk',
  'btnInk',
  'ringBtn',
] as const;

export const spacing = {
  tap: '48px', // smallest allowed tap target
  tapLg: '56px', // big action buttons (Diye / Mile)
  mic: '72px',
  micXL: '104px', // the big mic on the voice screen
  gutter: '16px', // side padding of every screen
};

export const radius = { pill: '999px' }; // card and button radius change with the style (CSS variables)

export const fontSize = {
  caption: '12px',
  label: '14px',
  body: '15px',
  title: '20px',
  display: '26px',
  amountS: '16px',
  amountM: 'min(20px, 5.8vw)', // fits two side-by-side cards at 360px
  amountL: '28px',
  amountXL: '44px',
};

// Animations stay under 300ms (and are switched off for "reduce motion").
export const motion = {
  fast: '120ms',
  base: '200ms',
  slow: '280ms',
};

// Soft jali (diamond lattice) pattern as a tiny inline SVG. Used lightly, only by Warm & Desi.
export function jali(stroke: string): string {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'>` +
    `<g fill='none' stroke='${stroke}' stroke-width='1'><path d='M18 2l16 16-16 16L2 18z'/>` +
    `<path d='M18 10l8 8-8 8-8-8z'/><circle cx='18' cy='18' r='2' fill='${stroke}' stroke='none'/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const fonts = {
  sans: ['Plus Jakarta Sans Variable', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
  urdu: ['Noto Naskh Arabic', 'Segoe UI', 'system-ui', 'sans-serif'],
};
