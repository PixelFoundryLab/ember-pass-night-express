// All art is drawn in code: suit glyphs, card scenes, rival portraits,
// the snowbound pass outside the carriage windows. No emoji, no images.
import { SUITS } from './cards.js';

export function suitGlyphSvg(suit, size = 38) {
  const { shape, color, dark } = SUITS[suit];
  const inner = {
    triangle: `<path d="M19 4 L34 32 L4 32 Z" fill="${color}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/><path d="M19 14 L26 28 L12 28 Z" fill="#ffe9b0"/>`,
    disc: `<circle cx="19" cy="19" r="15" fill="${color}" stroke="${dark}" stroke-width="3"/><path d="M7 22 Q13 15 19 22 T31 22" fill="none" stroke="#eaf6ff" stroke-width="3.4" stroke-linecap="round"/>`,
    diamond: `<path d="M19 3 L34 19 L19 35 L4 19 Z" fill="${color}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/><path d="M19 11 L26 19 L19 27 L12 19 Z" fill="#dcffe6"/>`,
    square: `<rect x="5" y="5" width="28" height="28" rx="4" fill="${color}" stroke="${dark}" stroke-width="3"/><rect x="13" y="13" width="12" height="12" rx="2" fill="#fff3cf"/>`,
  }[shape];
  return `<svg viewBox="0 0 38 38" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

// A little scene per card kind, tinted by suit.
export function cardSceneSvg(card) {
  const { color, dark } = SUITS[card.suit];
  const scenes = {
    attack: `<path d="M6 40 L34 8 L40 4 L38 14 L14 42 Z" fill="${color}" stroke="${dark}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 42 L52 30 L58 42 Z" fill="${dark}"/><circle cx="50" cy="14" r="4" fill="${color}"/>`,
    guard: `<path d="M31 3 L52 10 V26 C52 38 43 44 31 47 C19 44 10 38 10 26 V10 Z" fill="${color}" stroke="${dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M31 10 V40 M17 15 H45" stroke="#fff6df" stroke-width="3" stroke-linecap="round"/>`,
    heal: `<path d="M18 14 H44 L41 44 H21 Z" fill="#fff6df" stroke="${dark}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M31 20 V38 M22 29 H40" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
      <path d="M24 8 q3 -5 0 -8 M38 8 q3 -5 0 -8" stroke="${color}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    draw: `<rect x="8" y="12" width="26" height="34" rx="4" transform="rotate(-12 21 29)" fill="#fff6df" stroke="${dark}" stroke-width="2.6"/>
      <rect x="28" y="8" width="26" height="34" rx="4" transform="rotate(10 41 25)" fill="${color}" stroke="${dark}" stroke-width="2.6"/>`,
    steam: `<circle cx="20" cy="36" r="9" fill="#eef3ff" opacity=".92"/><circle cx="33" cy="28" r="12" fill="#ffffff"/>
      <circle cx="45" cy="37" r="8" fill="#e4ecff"/><path d="M14 46 H50" stroke="${dark}" stroke-width="3.4" stroke-linecap="round"/>`,
  };
  return `<svg viewBox="0 0 62 50" aria-hidden="true">${scenes[card.kind] ?? scenes.attack}</svg>`;
}

export function steamPipSvg(on) {
  return `<svg class="steamPip ${on ? '' : 'off'}" viewBox="0 0 26 26" aria-hidden="true">
    <circle cx="13" cy="15" r="8" fill="#f4f8ff"/><circle cx="8" cy="18" r="5.5" fill="#dfe9ff"/>
    <circle cx="18" cy="18" r="5.5" fill="#ffffff"/><path d="M5 23 H21" stroke="#8a5a14" stroke-width="2.6" stroke-linecap="round"/></svg>`;
}

export function intentIconSvg(kind) {
  const paths = {
    attack: '<path d="M4 22 L18 5 L22 3 L21 9 L9 24 Z" fill="currentColor"/><path d="M15 17 L21 23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    charge: '<path d="M13 2 L5 15 H11 L8 24 L20 9 H14 Z" fill="currentColor"/>',
    guard: '<path d="M13 2 L22 6 V13 C22 19 18 22 13 24 C8 22 4 19 4 13 V6 Z" fill="currentColor"/>',
    mend: '<path d="M10 4 H16 V10 H22 V16 H16 V22 H10 V16 H4 V10 H10 Z" fill="currentColor"/>',
  };
  return `<svg viewBox="0 0 26 26" aria-hidden="true">${paths[kind] ?? paths.attack}</svg>`;
}

export function cardBackSvg() {
  return `<svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="13" fill="none" stroke="#c9a24d" stroke-width="2.4"/>
    <path d="M20 9 L24 20 L20 31 L16 20 Z" fill="#ffd98a"/>
    <circle cx="20" cy="20" r="3" fill="#26306b"/></svg>`;
}

export function carriageIconSvg(state) {
  const body = state === 'done' ? '#8a5a14' : state === 'current' ? '#e8a63c' : '#39406e';
  const windowFill = state === 'upcoming' ? '#1a2048' : '#ffe9b0';
  return `<svg class="carIcon" viewBox="0 0 62 30" aria-hidden="true">
    <rect x="3" y="5" width="56" height="17" rx="4" fill="${body}" stroke="#0d1230" stroke-width="2"/>
    <rect x="9" y="10" width="9" height="8" rx="1.5" fill="${windowFill}"/>
    <rect x="22" y="10" width="9" height="8" rx="1.5" fill="${windowFill}"/>
    <rect x="35" y="10" width="9" height="8" rx="1.5" fill="${windowFill}"/>
    <rect x="47" y="9" width="7" height="13" rx="1.5" fill="#0d1230" opacity=".55"/>
    <circle cx="16" cy="26" r="3.6" fill="#cfd8ff"/><circle cx="46" cy="26" r="3.6" fill="#cfd8ff"/></svg>`;
}

// Rival portrait: coat, hat, lantern glow — a silhouette with a face,
// tinted per carriage so each rival reads differently at thumbnail size.
export function rivalPortraitSvg(carriage, hurt) {
  const p = carriage.palette;
  const twins = carriage.name.includes('Twins');
  const figure = (cx, flip) => `
    <g transform="translate(${cx} 0) scale(${flip} 1)">
      <path d="M-34 178 C-34 118 -20 96 0 96 C20 96 34 118 34 178 Z" fill="${p.coat}"/>
      <path d="M-34 178 C-34 118 -20 96 0 96 L0 178 Z" fill="#000" opacity=".18"/>
      <path d="M-9 100 L0 132 L9 100 L5 96 H-5 Z" fill="${p.trim}"/>
      <circle cx="0" cy="66" r="30" fill="${p.skin}"/>
      <path d="M-38 52 Q0 30 38 52 L34 60 Q0 46 -34 60 Z" fill="${p.hat}"/>
      <rect x="-24" y="14" width="48" height="34" rx="7" fill="${p.hat}"/>
      <rect x="-24" y="40" width="48" height="8" fill="${p.trim}"/>
      <circle cx="-11" cy="68" r="3.6" fill="#1c1410"/><circle cx="11" cy="68" r="3.6" fill="#1c1410"/>
      <path d="M-16 58 L-5 62 M16 58 L5 62" stroke="#1c1410" stroke-width="3" stroke-linecap="round"/>
      ${hurt
        ? '<path d="M-9 86 Q0 79 9 86" stroke="#7a2c1c" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
        : '<path d="M-9 84 Q0 90 9 84" stroke="#7a2c1c" stroke-width="3.4" fill="none" stroke-linecap="round"/>'}
    </g>`;
  return `<svg viewBox="0 0 158 178" aria-hidden="true">
    <ellipse cx="79" cy="170" rx="66" ry="8" fill="#000" opacity=".4"/>
    <circle cx="79" cy="88" r="76" fill="#ffd98a" opacity=".13"/>
    ${twins ? figure(46, 1) + figure(112, -1) : figure(79, 1)}
    <g transform="translate(128 118)">
      <rect x="-9" y="-14" width="18" height="26" rx="3" fill="#2a1c08" stroke="#c9a24d" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="6" fill="#ffca66"/><path d="M-5 -14 Q0 -22 5 -14" stroke="#c9a24d" stroke-width="2.4" fill="none"/>
    </g>
  </svg>`;
}

// The pass outside: moon, layered snow ridges, pines, drifting snow,
// and the warm window frames of the carriage itself.
export function backdropSvg(dawn) {
  const sky = dawn
    ? '<rect width="1280" height="720" fill="#f2a65e"/><rect width="1280" height="430" fill="#7fb2e0" opacity=".55"/>'
    : '<rect width="1280" height="720" fill="#101736"/>';
  const stars = dawn ? '' : Array.from({ length: 70 }, (_, i) => {
    const x = (i * 173) % 1280; const y = (i * 97) % 300; const r = 1 + (i % 3) * 0.7;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#dfe8ff" opacity="${0.35 + (i % 5) * 0.13}"/>`;
  }).join('');
  const pines = (baseY, scale, fill) => Array.from({ length: 16 }, (_, i) => {
    const x = i * 86 + (baseY % 40); const h = (46 + (i % 4) * 13) * scale;
    return `<path d="M${x} ${baseY} L${x + 15 * scale} ${baseY - h} L${x + 30 * scale} ${baseY} Z" fill="${fill}"/>`;
  }).join('');
  const snow = Array.from({ length: 90 }, (_, i) => {
    const x = (i * 149) % 1280; const y = (i * 83) % 640;
    return `<circle cx="${x}" cy="${y}" r="${1.6 + (i % 3)}" fill="#ffffff" opacity="${0.25 + (i % 4) * 0.14}"/>`;
  }).join('');
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${sky}${stars}
    <circle cx="1120" cy="104" r="${dawn ? 54 : 40}" fill="${dawn ? '#fff3cf' : '#f4ecd8'}"/>
    <circle cx="1120" cy="104" r="${dawn ? 86 : 64}" fill="${dawn ? '#ffd98a' : '#dfe8ff'}" opacity=".18"/>
    <path d="M0 380 L190 210 L340 340 L520 180 L700 350 L880 205 L1060 360 L1280 230 V720 H0 Z" fill="${dawn ? '#5a6fa8' : '#232c5c'}"/>
    <path d="M170 232 L190 210 L214 234 L196 240 L184 230 Z M498 204 L520 180 L546 206 L526 214 L512 202 Z M858 228 L880 205 L904 230 L886 238 L872 226 Z" fill="#eef3ff"/>
    <path d="M0 500 L240 380 L470 490 L720 375 L960 500 L1280 400 V720 H0 Z" fill="${dawn ? '#3d4a7d' : '#161e44'}"/>
    ${pines(560, 1, dawn ? '#24304f' : '#0d1433')}
    ${pines(640, 1.35, dawn ? '#1a2440' : '#080e28')}
    <rect y="640" width="1280" height="80" fill="${dawn ? '#2a3358' : '#05081c'}"/>
    ${snow}
    <g opacity=".9">
      <rect x="0" y="0" width="26" height="720" fill="#241207"/>
      <rect x="1254" y="0" width="26" height="720" fill="#241207"/>
      <rect x="416" y="0" width="16" height="720" fill="#2e1a0a" opacity=".8"/>
      <rect x="848" y="0" width="16" height="720" fill="#2e1a0a" opacity=".8"/>
    </g>
  </svg>`;
}
