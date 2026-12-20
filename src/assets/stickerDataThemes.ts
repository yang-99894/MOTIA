import { svgUrl, type StickerItem } from './stickerDataAlpha'

// =========================================================================
// 宝石补充几何切面款（搭配实拍粉晶、蓝宝、珍珠项链使用）
// =========================================================================
const makeRoundGem = (
  id: string,
  name: string,
  c1: string,
  c2: string,
  c3: string
): StickerItem => ({
  id: `gem-${id}`,
  name,
  category: 'gems',
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <defs>
        <radialGradient id="rg-${id}" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="28%" stop-color="${c1}"/>
          <stop offset="70%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="64" fill="url(#rg-${id})" stroke="${c3}" stroke-width="2"/>
      <polygon points="80,22 114,44 128,80 114,116 80,138 46,116 32,80 46,44" fill="${c1}" fill-opacity="0.32" stroke="#FFF" stroke-opacity="0.65" stroke-width="1.5"/>
      <polygon points="80,44 105,60 105,100 80,116 55,100 55,60" fill="#FFF" fill-opacity="0.38" stroke="#FFF" stroke-opacity="0.85" stroke-width="1.5"/>
      <line x1="80" y1="16" x2="80" y2="144" stroke="#FFF" stroke-opacity="0.45" stroke-width="1.4"/>
      <line x1="16" y1="80" x2="144" y2="80" stroke="#FFF" stroke-opacity="0.45" stroke-width="1.4"/>
      <circle cx="58" cy="54" r="9" fill="#FFF" fill-opacity="0.85"/>
    </svg>
  `),
})

export const GEM_STICKERS: StickerItem[] = [
  makeRoundGem('pink-cut', '粉钻八心切', '#F9C4DE', '#E472A8', '#962E61'),
  makeRoundGem('white-diamond', '白钻璀璨切', '#FFFFFF', '#D8E3F0', '#7D8FA6'),
  makeRoundGem('peridot', '橄榄绿圆钻', '#D4F596', '#72BD35', '#2F6314'),
  {
    id: 'gem-emerald-rect',
    name: '海蓝祖母绿方切',
    category: 'gems',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="er" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#A8F5F7"/>
            <stop offset="50%" stop-color="#1EA4B5"/>
            <stop offset="100%" stop-color="#0B4F5E"/>
          </linearGradient>
        </defs>
        <polygon points="44,18 116,18 134,36 134,124 116,142 44,142 26,124 26,36" fill="url(#er)" stroke="#C8FAFC" stroke-width="2"/>
        <rect x="48" y="40" width="64" height="80" fill="#FFF" fill-opacity="0.28" stroke="#FFF" stroke-opacity="0.75" stroke-width="2"/>
      </svg>
    `),
  },
]

// =========================================================================
// 蕾丝 (Delicate Vintage Lace Trims & Doilies)
// =========================================================================
export const LACE_STICKERS: StickerItem[] = [
  {
    id: 'lace-strip',
    name: '奶油蕾丝花边条',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 76">
        <path d="M10 14 H290 V48 Q275 68 260 48 Q245 68 230 48 Q215 68 200 48 Q185 68 170 48 Q155 68 140 48 Q125 68 110 48 Q95 68 80 48 Q65 68 50 48 Q35 68 20 48 Q10 56 10 48 Z" fill="#FFFDF9" fill-opacity="0.95" stroke="#DFD5C6" stroke-width="2"/>
        <line x1="16" y1="26" x2="284" y2="26" stroke="#D8CEBE" stroke-width="2" stroke-dasharray="4 6"/>
        <g fill="#E5DBCC">
          <circle cx="35" cy="40" r="3"/><circle cx="65" cy="40" r="3"/><circle cx="95" cy="40" r="3"/><circle cx="125" cy="40" r="3"/>
          <circle cx="155" cy="40" r="3"/><circle cx="185" cy="40" r="3"/><circle cx="215" cy="40" r="3"/><circle cx="245" cy="40" r="3"/><circle cx="275" cy="40" r="3"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'lace-heart',
    name: '蕾丝镂空爱心垫',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 170">
        <path d="M90 152 C32 114, 14 76, 26 46 C38 18, 72 22, 90 50 C108 22, 142 18, 154 46 C166 76, 148 114, 90 152 Z" fill="#FFFDF9" stroke="#DDD3C4" stroke-width="6" stroke-dasharray="10 6"/>
        <path d="M90 132 C48 102, 34 74, 42 54 C50 36, 74 38, 90 60 C106 38, 130 36, 138 54 C146 74, 132 102, 90 132 Z" fill="none" stroke="#E4DACB" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>
    `),
  },
  {
    id: 'lace-doily',
    name: '圆形钩针蕾丝垫',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r="74" fill="#FFFDF9" fill-opacity="0.92" stroke="#DED5C6" stroke-width="8" stroke-dasharray="8 8"/>
        <circle cx="90" cy="90" r="56" fill="none" stroke="#DFD5C6" stroke-width="2" stroke-dasharray="4 5"/>
        <circle cx="90" cy="90" r="36" fill="none" stroke="#DFD5C6" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'lace-pearl-ribbon',
    name: '珍珠串蕾丝边',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64">
        <rect x="8" y="16" width="284" height="32" rx="16" fill="#FFFDF9" stroke="#E2D9C9" stroke-width="2"/>
        <g fill="#F2EBE0" stroke="#D3C8B8" stroke-width="1.5">
          <circle cx="30" cy="32" r="8"/><circle cx="58" cy="32" r="8"/><circle cx="86" cy="32" r="8"/><circle cx="114" cy="32" r="8"/>
          <circle cx="142" cy="32" r="8"/><circle cx="170" cy="32" r="8"/><circle cx="198" cy="32" r="8"/><circle cx="226" cy="32" r="8"/>
          <circle cx="254" cy="32" r="8"/><circle cx="274" cy="32" r="6"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'lace-frame-oval',
    name: '椭圆蕾丝相框贴',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 220">
        <ellipse cx="90" cy="110" rx="74" ry="94" fill="none" stroke="#FFFDF9" stroke-width="14"/>
        <ellipse cx="90" cy="110" rx="78" ry="98" fill="none" stroke="#DDD2C2" stroke-width="4" stroke-dasharray="8 6"/>
        <ellipse cx="90" cy="110" rx="64" ry="84" fill="none" stroke="#E4DACB" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>
    `),
  },
]

// =========================================================================
// 薄荷绿平面图案款（搭配薄荷冰淇淋、星闪甜甜圈、3D胖星星实拍材质使用 — 对应薄荷绿截图！）
// =========================================================================
export const MINT_STICKERS: StickerItem[] = [
  {
    id: 'mint-music-notes',
    name: '薄荷蓝跳动音符',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120">
        <text x="110" y="76" text-anchor="middle" font-family="Georgia, serif" font-size="52" fill="#6ECAD8" letter-spacing="5">𝄞 ♪ ♫ #</text>
      </svg>
    `),
  },
  {
    id: 'mint-polka-square',
    name: '薄荷绿波点方贴',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <pattern id="mpsq" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#7CECD6"/>
            <circle cx="8" cy="8" r="3.2" fill="#FFFFFF" fill-opacity="0.85"/>
          </pattern>
        </defs>
        <rect x="14" y="14" width="132" height="132" rx="10" fill="url(#mpsq)"/>
      </svg>
    `),
  },
  {
    id: 'mint-corset-lace',
    name: '薄荷缎带交叉绑带',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180">
        <path d="M34 22 C48 10, 60 22, 60 28 C60 22, 72 10, 86 22 C92 34, 72 40, 60 32 C48 40, 28 34, 34 22 Z" fill="#BCE8E0" stroke="#6AA99E" stroke-width="2.5"/>
        <g stroke="#B8E6DD" stroke-width="8" stroke-linecap="round">
          <line x1="36" y1="54" x2="84" y2="82"/><line x1="84" y1="54" x2="36" y2="82"/>
          <line x1="36" y1="90" x2="84" y2="118"/><line x1="84" y1="90" x2="36" y2="118"/>
          <line x1="36" y1="126" x2="84" y2="154"/><line x1="84" y1="126" x2="36" y2="154"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'mint-mustache',
    name: '薄荷复古小胡子',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 100">
        <path d="M105 56 C86 32, 54 34, 34 52 C20 64, 10 52, 20 42 C28 34, 24 52, 34 46 C56 26, 90 30, 105 46 C120 30, 154 26, 176 46 C186 52, 182 34, 190 42 C200 52, 190 64, 176 52 C156 34, 124 32, 105 56 Z" fill="#8CD5CC"/>
      </svg>
    `),
  },
  {
    id: 'mint-polka-heart',
    name: '薄荷波点爱心贴',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <defs>
          <pattern id="mph" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#BCE8DC"/>
            <circle cx="10" cy="10" r="3.8" fill="#FFFFFF" fill-opacity="0.9"/>
          </pattern>
        </defs>
        <path d="M80 136 C30 104, 14 70, 24 44 C34 18, 64 22, 80 46 C96 22, 126 18, 136 44 C146 70, 130 104, 80 136 Z" fill="url(#mph)"/>
      </svg>
    `),
  },
  {
    id: 'mint-gingham-patch',
    name: '薄荷格纹布贴',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <defs>
          <pattern id="mgp" width="28" height="28" patternUnits="userSpaceOnUse">
            <rect width="28" height="28" fill="#EBF8F5"/>
            <rect width="14" height="28" fill="#8CD0C5" fill-opacity="0.48"/>
            <rect width="28" height="14" fill="#8CD0C5" fill-opacity="0.48"/>
          </pattern>
        </defs>
        <rect x="14" y="14" width="122" height="122" rx="8" fill="url(#mgp)" stroke="#74BFB3" stroke-width="3" stroke-dasharray="8 4"/>
      </svg>
    `),
  },
]

// =========================================================================
// 节日与手帐纯排版字牌（去除所有简陋矢量卡通画，仅保留干净字体铭牌！）
// =========================================================================
export const AUTUMN_STICKERS: StickerItem[] = [
  {
    id: 'autumn-word',
    name: 'Autumn 复古字牌',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 94">
        <rect x="10" y="14" width="240" height="66" rx="33" fill="#EBD7B8" stroke="#9A5328" stroke-width="3.5"/>
        <text x="130" y="60" text-anchor="middle" font-family="'Caveat', Georgia, serif" font-weight="700" font-size="48" fill="#8E3D1C">Autumn</text>
      </svg>
    `),
  },
]

export const EURO_XMAS_STICKERS: StickerItem[] = [
  {
    id: 'xmas-wreath-badge',
    name: 'MERRY CHRISTMAS 铭牌',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 96">
        <rect x="12" y="14" width="206" height="68" rx="8" fill="#9E1E22" stroke="#E5C17B" stroke-width="3"/>
        <text x="115" y="44" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="18" letter-spacing="2" fill="#FCEAC2">MERRY</text>
        <text x="115" y="68" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="18" letter-spacing="2" fill="#FCEAC2">CHRISTMAS</text>
      </svg>
    `),
  },
  {
    id: 'xmas-snowflake',
    name: '鎏金细线雪花',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <g stroke="#D4AA56" stroke-width="3.5" stroke-linecap="round">
          <line x1="80" y1="16" x2="80" y2="144"/><line x1="16" y1="80" x2="144" y2="80"/>
          <line x1="34" y1="34" x2="126" y2="126"/><line x1="126" y1="34" x2="34" y2="126"/>
          <path d="M68 32 L80 44 L92 32 M68 128 L80 116 L92 128 M32 68 L44 80 L32 92 M128 68 L116 80 L128 92" fill="none"/>
        </g>
        <circle cx="80" cy="80" r="8" fill="#F2D28B"/>
      </svg>
    `),
  },
]

export const COZY_XMAS_STICKERS: StickerItem[] = [
  {
    id: 'cozy-north-pole',
    name: 'NORTH POLE 路牌',
    category: 'cozy-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84">
        <rect x="10" y="14" width="220" height="56" rx="6" fill="#3B4938" stroke="#C9B382" stroke-width="3"/>
        <text x="120" y="49" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="22" letter-spacing="2" fill="#EFE4C8">NORTH POLE</text>
      </svg>
    `),
  },
  {
    id: 'cozy-wishes',
    name: 'Christmas Wishes 贺卡签',
    category: 'cozy-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 124">
        <rect x="10" y="12" width="210" height="100" rx="8" fill="#FAF5EA" stroke="#2D5A36" stroke-width="4"/>
        <text x="115" y="56" text-anchor="middle" font-family="'Caveat', Georgia, serif" font-weight="700" font-size="36" fill="#2D5A36">Christmas</text>
        <text x="115" y="94" text-anchor="middle" font-family="'Caveat', Georgia, serif" font-weight="700" font-size="36" fill="#A6262B">Wishes</text>
      </svg>
    `),
  },
]

export const DIGITAL_STICKERS: StickerItem[] = []

export const SWEET_STICKERS: StickerItem[] = [
  {
    id: 'sweet-note-goodday',
    name: 'good day :) 便签纸',
    category: 'sweet',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120">
        <rect x="12" y="14" width="156" height="92" rx="4" fill="#FAF5EA" stroke="#DFD5C3" stroke-width="2.5"/>
        <text x="90" y="54" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#292A27">good</text>
        <text x="90" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#292A27">day :)</text>
      </svg>
    `),
  },
]
