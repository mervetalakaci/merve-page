/**
 * Decorative, code-drawn artwork used instead of stock photos.
 *
 * Every motif is a stroke-only composition on a 400×300 canvas, so it scales
 * crisply and inherits its colour from `currentColor`. Backgrounds are CSS
 * gradients supplied by `ART_PALETTE`.
 */

export type ArtKind =
  | 'travel'
  | 'piano'
  | 'photography'
  | 'design'
  | 'floral'
  | 'food'
  | 'books'
  | 'london'
  | 'soup'
  | 'film'
  | 'tv'
  | 'music'
  | 'ai'
  | 'architecture'
  | 'backend';

export const ART_PALETTE: Record<ArtKind, { from: string; to: string }> = {
  travel: { from: '#ededeb', to: '#ffffff' },
  piano: { from: '#e8e8e5', to: '#fbfbfa' },
  photography: { from: '#eaeae7', to: '#fcfcfb' },
  design: { from: '#ececea', to: '#fefefd' },
  floral: { from: '#eeedeb', to: '#ffffff' },
  food: { from: '#efeeea', to: '#fdfdfc' },
  books: { from: '#ebebe8', to: '#fdfdfd' },
  london: { from: '#e6e6e3', to: '#fafaf8' },
  soup: { from: '#f0efeb', to: '#fefefd' },
  film: { from: '#ecebe8', to: '#fcfcfb' },
  tv: { from: '#ededea', to: '#fdfdfc' },
  music: { from: '#e9e8e4', to: '#fcfcfb' },
  ai: { from: '#efefec', to: '#fefefd' },
  architecture: { from: '#e8e8e5', to: '#fbfbfa' },
  backend: { from: '#efeee9', to: '#fdfdfc' },
};const stroke = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';

const art: Record<ArtKind, string> = {
  travel: `
    <g ${stroke} opacity="0.55">
      <circle cx="303" cy="86" r="17"/>
      <path d="M66 244h268" opacity="0.5"/>
    </g>
    <g ${stroke} opacity="0.82">
      <path d="M112 178 292 106 234 202 208 172Z"/>
      <path d="M208 172 292 106"/>
      <path d="M208 172 234 202"/>
    </g>
    <g ${stroke} opacity="0.4" stroke-dasharray="2 9">
      <path d="M78 214q74 34 156 12"/>
      <path d="M96 152q22-26 52-30"/>
    </g>
  `,

  piano: `
    <g ${stroke} opacity="0.75">
      <rect x="94" y="166" width="212" height="84" rx="7"/>
      <path d="M120 166v84M146 166v84M172 166v84M198 166v84M224 166v84M250 166v84M276 166v84" opacity="0.4"/>
      <path d="M94 250h212" opacity="0.35"/>
    </g>
    <g fill="currentColor" opacity="0.55">
      <rect x="114" y="166" width="12" height="42" rx="1.5"/>
      <rect x="140" y="166" width="12" height="42" rx="1.5"/>
      <rect x="192" y="166" width="12" height="42" rx="1.5"/>
      <rect x="218" y="166" width="12" height="42" rx="1.5"/>
      <rect x="244" y="166" width="12" height="42" rx="1.5"/>
    </g>
    <g ${stroke} opacity="0.6">
      <ellipse cx="152" cy="122" rx="9" ry="6.5" transform="rotate(-18 152 122)"/>
      <path d="M161 120V86M161 86c9 7 17 11 26 8"/>
      <ellipse cx="238" cy="106" rx="9" ry="6.5" transform="rotate(-18 238 106)"/>
      <path d="M247 104V70"/>
    </g>
  `,

  photography: `
    <g ${stroke} opacity="0.5" transform="rotate(-7 130 220)">
      <rect x="92" y="176" width="78" height="92" rx="5"/>
      <rect x="101" y="185" width="60" height="52" rx="2" opacity="0.65"/>
      <path d="M101 226l16-14 13 11 11-9 20 12" opacity="0.55"/>
      <circle cx="146" cy="199" r="5" opacity="0.55"/>
      <path d="M108 252h46" opacity="0.4"/>
    </g>
    <g ${stroke} opacity="0.78">
      <rect x="128" y="116" width="146" height="100" rx="14"/>
      <path d="M172 116v-7a10 10 0 0 1 10-10h42a10 10 0 0 1 10 10v7"/>
      <circle cx="201" cy="167" r="33"/>
      <circle cx="201" cy="167" r="23" opacity="0.5"/>
      <circle cx="201" cy="167" r="9"/>
      <circle cx="248" cy="137" r="5"/>
      <path d="M146 132h26" opacity="0.45"/>
    </g>
  `,

  design: `
    <g ${stroke} opacity="0.7">
      <circle cx="164" cy="136" r="52"/>
      <rect x="192" y="86" width="104" height="104" rx="6"/>
      <path d="M150 248h100l-50-86Z"/>
    </g>
    <g ${stroke} opacity="0.45">
      <circle cx="164" cy="136" r="30"/>
      <path d="M86 248h40"/>
    </g>
  `,

  floral: `
    <g ${stroke} opacity="0.7">
      <path d="M198 252c0-42-10-64-8-102"/>
      <path d="M190 214c-30-4-42-24-40-48 26 0 38 20 40 48Z"/>
      <path d="M196 196c28-6 36-26 32-48-24 4-32 22-32 48Z"/>
    </g>
    <g ${stroke} opacity="0.8">
      <circle cx="190" cy="112" r="23"/>
      <circle cx="166" cy="140" r="23"/>
      <circle cx="214" cy="140" r="23"/>
      <circle cx="190" cy="168" r="23" opacity="0.55"/>
    </g>
    <circle cx="190" cy="140" r="7" fill="currentColor" opacity="0.5"/>
  `,

  food: `
    <g ${stroke} opacity="0.8">
      <path d="M156 152h100v50a50 50 0 0 1-100 0Z"/>
      <path d="M256 166a24 24 0 0 1 0 46"/>
      <path d="M140 240h132"/>
      <path d="M168 140h76" opacity="0.45"/>
    </g>
    <g ${stroke} opacity="0.45">
      <path d="M182 124c9-10-9-18 0-28"/>
      <path d="M212 124c9-10-9-18 0-28"/>
      <path d="M242 124c9-10-9-18 0-28"/>
    </g>
    <circle cx="300" cy="96" r="14" opacity="0.4" ${stroke}/>
  `,

  books: `
    <g ${stroke} opacity="0.75">
      <rect x="126" y="188" width="152" height="26" rx="4"/>
      <rect x="118" y="154" width="168" height="26" rx="4"/>
      <rect x="134" y="120" width="136" height="26" rx="4"/>
      <path d="M146 201h56M146 167h56M154 133h56" opacity="0.5"/>
    </g>
    <g ${stroke} opacity="0.4">
      <circle cx="306" cy="96" r="20"/>
      <path d="M96 236h208"/>
    </g>
  `,

  london: `
    <g ${stroke} opacity="0.55">
      <circle cx="312" cy="82" r="16"/>
      <path d="M74 236h252"/>
    </g>
    <g ${stroke} opacity="0.8">
      <rect x="188" y="108" width="42" height="128"/>
      <path d="M188 108 209 66l21 42Z"/>
      <circle cx="209" cy="132" r="11"/>
      <path d="M209 132v-7M209 132l6 4"/>
      <path d="M108 236v-46a34 34 0 0 1 68 0v46"/>
      <path d="M142 156v-12"/>
      <rect x="252" y="182" width="40" height="54"/>
      <path d="M258 196h10M258 210h10"/>
    </g>
    <g ${stroke} opacity="0.35">
      <path d="M74 252q24-10 48 0t48 0 48 0 48 0 48 0"/>
    </g>
  `,

  soup: `
    <g ${stroke} opacity="0.8">
      <path d="M120 164h160a80 80 0 0 1-160 0Z"/>
      <path d="M186 232h28" opacity="0.7"/>
      <path d="M100 246h200" opacity="0.45"/>
      <path d="M138 176h124" opacity="0.35"/>
    </g>
    <g ${stroke} opacity="0.45">
      <path d="M178 138c10-11-10-20 0-31"/>
      <path d="M222 138c10-11-10-20 0-31"/>
    </g>
  `,

  film: `
    <g ${stroke} opacity="0.8">
      <rect x="108" y="108" width="184" height="88" rx="10"/>
      <path d="M124 108v88M276 108v88" opacity="0.55"/>
      <path d="M108 126h16M108 146h16M108 166h16M108 186h16" opacity="0.55"/>
      <path d="M276 126h16M276 146h16M276 166h16M276 186h16" opacity="0.55"/>
    </g>
    <g ${stroke} opacity="0.85">
      <path d="M200 128l9 20 22 2-17 15 5 22-19-11-19 11 5-22-17-15 22-2Z"/>
    </g>
    <g ${stroke} opacity="0.35">
      <path d="M96 232h208"/>
    </g>
  `,

  tv: `
    <g ${stroke} opacity="0.8">
      <rect x="122" y="112" width="156" height="104" rx="12"/>
      <path d="M178 112 158 72M222 112l20-40" opacity="0.7"/>
      <path d="M176 216v14M226 216v14M158 234h84"/>
      <path d="M146 138h108M146 152h108" opacity="0.35"/>
    </g>
    <g ${stroke} opacity="0.5">
      <path d="M300 128a40 40 0 0 1 0 72"/>
      <circle cx="150" cy="192" r="7"/>
    </g>
  `,

  music: `
    <g ${stroke} opacity="0.7">
      <circle cx="186" cy="158" r="88"/>
      <circle cx="186" cy="158" r="70" opacity="0.5"/>
      <circle cx="186" cy="158" r="52" opacity="0.32"/>
    </g>
    <g ${stroke} opacity="0.85">
      <circle cx="186" cy="158" r="17"/>
    </g>
    <circle cx="186" cy="158" r="4.5" fill="currentColor" opacity="0.55"/>
    <g ${stroke} opacity="0.6">
      <circle cx="318" cy="88" r="9"/>
      <path d="M318 97c-12 18-28 32-48 41"/>
      <path d="M266 134l5 9"/>
      <path d="M318 79v-9"/>
      <path d="M94 258h212" opacity="0.5"/>
    </g>
  `,

  ai: `
    <g ${stroke} opacity="0.4">
      <circle cx="200" cy="150" r="104" stroke-dasharray="3 10"/>
    </g>
    <g ${stroke} opacity="0.65">
      <path d="M132 196 200 112M200 112l80 56M132 196l112 32M280 168l-36 60"/>
    </g>
    <g ${stroke} opacity="0.85">
      <circle cx="132" cy="196" r="12"/>
      <circle cx="200" cy="112" r="14"/>
      <circle cx="280" cy="168" r="11"/>
      <circle cx="244" cy="228" r="9"/>
    </g>
    <circle cx="200" cy="112" r="4" fill="currentColor" opacity="0.6"/>
    <circle cx="132" cy="196" r="4" fill="currentColor" opacity="0.6"/>
  `,

  architecture: `
    <g ${stroke} opacity="0.8">
      <path d="M204 96 300 140 204 184 108 140Z"/>
      <path d="M204 152 300 196 204 240 108 196Z" opacity="0.7"/>
      <path d="M204 96v56M108 140v56M300 140v56"/>
    </g>
    <g ${stroke} opacity="0.35">
      <path d="M78 92h56M78 102h36"/>
    </g>
  `,

  backend: `
    <g ${stroke} opacity="0.8">
      <rect x="120" y="100" width="128" height="58" rx="9"/>
      <rect x="120" y="172" width="128" height="58" rx="9"/>
      <circle cx="142" cy="129" r="5"/>
      <circle cx="142" cy="201" r="5"/>
      <path d="M164 129h58M164 201h58" opacity="0.5"/>
    </g>
    <g ${stroke} opacity="0.45">
      <path d="M264 114a24 24 0 0 1 0 30M282 104a42 42 0 0 1 0 50"/>
      <path d="M82 236h228"/>
    </g>
  `,
};

export function getArt(kind: ArtKind): string {
  return art[kind];
}
