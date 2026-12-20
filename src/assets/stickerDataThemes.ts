import { svgUrl, type StickerItem } from './stickerDataAlpha'

// =========================================================================
// 6. 宝石 (16 Faceted Crystal Gems & Glossy Pearls — Screenshots 11-13!)
// =========================================================================
const makeRoundGem = (id: string, name: string, c1: string, c2: string, c3: string, featured = false): StickerItem => ({
  id: `gem-${id}`,
  name,
  category: 'gems',
  featured,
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
      <line x1="34" y1="34" x2="126" y2="126" stroke="#FFF" stroke-opacity="0.35" stroke-width="1.2"/>
      <line x1="126" y1="34" x2="34" y2="126" stroke="#FFF" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="58" cy="54" r="9" fill="#FFF" fill-opacity="0.85"/>
    </svg>
  `),
})

const makeHeartGem = (id: string, name: string, c1: string, c2: string, c3: string): StickerItem => ({
  id: `gem-${id}`,
  name,
  category: 'gems',
  featured: true,
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="hg-${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF"/>
          <stop offset="22%" stop-color="${c1}"/>
          <stop offset="68%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <path d="M80 140 C30 108, 12 72, 22 44 C32 18, 64 20, 80 46 C96 20, 128 18, 138 44 C148 72, 130 108, 80 140 Z" fill="url(#hg-${id})" stroke="${c3}" stroke-width="2"/>
      <polygon points="80,58 112,48 122,74 80,122 38,74 48,48" fill="#FFF" fill-opacity="0.34" stroke="#FFF" stroke-opacity="0.75" stroke-width="1.5"/>
      <line x1="80" y1="46" x2="80" y2="138" stroke="#FFF" stroke-opacity="0.55" stroke-width="1.4"/>
      <line x1="30" y1="68" x2="130" y2="68" stroke="#FFF" stroke-opacity="0.45" stroke-width="1.4"/>
      <circle cx="54" cy="48" r="8" fill="#FFF" fill-opacity="0.82"/>
    </svg>
  `),
})

const makePearl = (id: string, name: string, light: string, mid: string, dark: string): StickerItem => ({
  id: `gem-pearl-${id}`,
  name,
  category: 'gems',
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">
      <defs>
        <radialGradient id="pl-${id}" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="28%" stop-color="${light}"/>
          <stop offset="68%" stop-color="${mid}"/>
          <stop offset="100%" stop-color="${dark}"/>
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="54" fill="url(#pl-${id})"/>
      <ellipse cx="52" cy="48" rx="14" ry="9" fill="#FFF" fill-opacity="0.78" transform="rotate(-24 52 48)"/>
    </svg>
  `),
})

export const GEM_STICKERS: StickerItem[] = [
  makeRoundGem('pink-cut', '粉钻圆切', '#F9C4DE', '#E472A8', '#962E61', true),
  makeRoundGem('peridot', '橄榄绿圆钻', '#D4F596', '#72BD35', '#2F6314'),
  makeRoundGem('white-diamond', '白钻圆切', '#FFFFFF', '#D8E3F0', '#7D8FA6', true),
  makeHeartGem('ruby-heart', '红宝石爱心', '#FF98A4', '#DE2332', '#7E0914'),
  makeHeartGem('sakura-heart', '樱粉爱心钻', '#FFD5E8', '#F27BB5', '#A93872'),
  {
    id: 'gem-sapphire-moon',
    name: '蓝宝石月牙',
    category: 'gems',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="sm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#BCEBFF"/>
            <stop offset="45%" stop-color="#2D7AF2"/>
            <stop offset="100%" stop-color="#112A7E"/>
          </linearGradient>
        </defs>
        <path d="M104 20 C56 24, 24 62, 32 104 C40 138, 86 152, 122 130 C92 132, 68 110, 68 80 C68 50, 84 30, 104 20 Z" fill="url(#sm)" stroke="#B7E4FF" stroke-width="2"/>
        <path d="M52 54 L66 78 L46 100" stroke="#FFF" stroke-opacity="0.7" stroke-width="2" fill="none"/>
        <circle cx="52" cy="56" r="5" fill="#FFF"/>
      </svg>
    `),
  },
  {
    id: 'gem-emerald-rect',
    name: '海蓝方钻',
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
        <line x1="26" y1="36" x2="48" y2="40" stroke="#FFF" stroke-opacity="0.6"/>
        <line x1="134" y1="36" x2="112" y2="40" stroke="#FFF" stroke-opacity="0.6"/>
        <line x1="26" y1="124" x2="48" y2="120" stroke="#FFF" stroke-opacity="0.6"/>
        <line x1="134" y1="124" x2="112" y2="120" stroke="#FFF" stroke-opacity="0.6"/>
      </svg>
    `),
  },
  {
    id: 'gem-gold-star',
    name: '黄晶五角星',
    category: 'gems',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFBE0"/>
            <stop offset="45%" stop-color="#F6CE3C"/>
            <stop offset="100%" stop-color="#A8740A"/>
          </linearGradient>
        </defs>
        <polygon points="80,14 99,56 146,60 110,92 122,138 80,114 38,138 50,92 14,60 61,56" fill="url(#gs)" stroke="#FFF8D0" stroke-width="2"/>
        <polygon points="80,44 90,66 114,68 96,84 102,108 80,96 58,108 64,84 46,68 70,66" fill="#FFF" fill-opacity="0.45"/>
      </svg>
    `),
  },
  {
    id: 'gem-clover',
    name: '翡翠四叶草',
    category: 'gems',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="gc" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#EBFAA8"/>
            <stop offset="50%" stop-color="#79BD34"/>
            <stop offset="100%" stop-color="#2D5A12"/>
          </radialGradient>
        </defs>
        <circle cx="58" cy="56" r="28" fill="url(#gc)" stroke="#E5F8A8" stroke-width="1.5"/>
        <circle cx="102" cy="56" r="28" fill="url(#gc)" stroke="#E5F8A8" stroke-width="1.5"/>
        <circle cx="58" cy="100" r="28" fill="url(#gc)" stroke="#E5F8A8" stroke-width="1.5"/>
        <circle cx="102" cy="100" r="28" fill="url(#gc)" stroke="#E5F8A8" stroke-width="1.5"/>
        <circle cx="80" cy="78" r="10" fill="#FFF" fill-opacity="0.85"/>
      </svg>
    `),
  },
  {
    id: 'gem-butterfly',
    name: '粉晶蝴蝶',
    category: 'gems',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 150">
        <defs>
          <linearGradient id="gb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE0F0"/>
            <stop offset="50%" stop-color="#EA67A6"/>
            <stop offset="100%" stop-color="#8A1E56"/>
          </linearGradient>
        </defs>
        <path d="M84 72 C58 22, 14 26, 20 68 C24 94, 58 92, 82 80 Z" fill="url(#gb)" stroke="#FFD6EB" stroke-width="2"/>
        <path d="M86 72 C112 22, 156 26, 150 68 C146 94, 112 92, 88 80 Z" fill="url(#gb)" stroke="#FFD6EB" stroke-width="2"/>
        <path d="M82 82 C54 90, 32 118, 48 132 C64 144, 80 116, 84 94 Z" fill="url(#gb)" stroke="#FFD6EB" stroke-width="1.8"/>
        <path d="M88 82 C116 90, 138 118, 122 132 C106 144, 90 116, 86 94 Z" fill="url(#gb)" stroke="#FFD6EB" stroke-width="1.8"/>
        <ellipse cx="85" cy="80" rx="6" ry="24" fill="#FFF" fill-opacity="0.9"/>
      </svg>
    `),
  },
  {
    id: 'gem-amethyst-drop',
    name: '紫晶水滴',
    category: 'gems',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 160">
        <defs>
          <linearGradient id="ad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F2D8FF"/>
            <stop offset="48%" stop-color="#9A4BE0"/>
            <stop offset="100%" stop-color="#45127A"/>
          </linearGradient>
        </defs>
        <path d="M70 14 C106 66, 118 96, 108 124 C98 148, 42 148, 32 124 C22 96, 34 66, 70 14 Z" fill="url(#ad)" stroke="#EBD2FF" stroke-width="2"/>
        <polygon points="70,42 94,96 70,130 46,96" fill="#FFF" fill-opacity="0.32" stroke="#FFF" stroke-opacity="0.7"/>
      </svg>
    `),
  },
  {
    id: 'gem-champagne-flower',
    name: '香槟水晶花',
    category: 'gems',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="cf" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="50%" stop-color="#F0C2A4"/>
            <stop offset="100%" stop-color="#9E6242"/>
          </radialGradient>
        </defs>
        <g fill="url(#cf)" stroke="#FFF5EB" stroke-width="1.6">
          <ellipse cx="80" cy="40" rx="18" ry="28"/>
          <ellipse cx="118" cy="68" rx="18" ry="28" transform="rotate(72 118 68)"/>
          <ellipse cx="104" cy="112" rx="18" ry="28" transform="rotate(144 104 112)"/>
          <ellipse cx="56" cy="112" rx="18" ry="28" transform="rotate(-144 56 112)"/>
          <ellipse cx="42" cy="68" rx="18" ry="28" transform="rotate(-72 42 68)"/>
        </g>
        <circle cx="80" cy="80" r="16" fill="#FFF9F0" stroke="#D9A889" stroke-width="2"/>
      </svg>
    `),
  },
  makePearl('white', '奶白珍珠', '#FAF8F4', '#D7D2C8', '#8B857B'),
  makePearl('champagne', '香槟珍珠', '#FBE2D0', '#C9967A', '#6E4A36'),
  makePearl('lilac', '香芋珍珠', '#E5D8EE', '#9682A8', '#4A3C58'),
  makePearl('black', '黑珍珠', '#8D9894', '#3D4845', '#151918'),
]

// =========================================================================
// 7. 蕾丝 (8 Delicate Vintage Lace Trims & Doilies)
// =========================================================================
export const LACE_STICKERS: StickerItem[] = [
  {
    id: 'lace-strip',
    name: '奶油蕾丝花边条',
    category: 'lace',
    featured: true,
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
    name: '蕾丝爱心纸垫',
    category: 'lace',
    featured: true,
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
    name: '珍珠蕾丝边',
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
    id: 'lace-pink-trim',
    name: '蜜桃蕾丝花边',
    category: 'lace',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 72">
        <rect x="10" y="16" width="280" height="40" rx="8" fill="#FCEBF0" fill-opacity="0.92" stroke="#EABCC9" stroke-width="3" stroke-dasharray="8 5"/>
        <line x1="20" y1="36" x2="280" y2="36" stroke="#EABCC9" stroke-width="1.8" stroke-dasharray="3 5"/>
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
// 8. 薄荷绿 (12 Mint Aesthetic Stickers — Screenshot 15!)
// =========================================================================
export const MINT_STICKERS: StickerItem[] = [
  {
    id: 'mint-dv',
    name: '薄荷复古DV',
    category: 'mint',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140">
        <rect x="44" y="34" width="112" height="72" rx="16" fill="#7AC8C4" stroke="#458D8A" stroke-width="3"/>
        <rect x="16" y="42" width="38" height="44" rx="8" fill="#9EE0DC" stroke="#458D8A" stroke-width="3"/>
        <circle cx="32" cy="64" r="14" fill="#2A3A3A" stroke="#D2F4F2" stroke-width="3"/>
        <circle cx="28" cy="60" r="4" fill="#FFF" fill-opacity="0.7"/>
        <rect x="76" y="48" width="54" height="36" rx="6" fill="#BCECE8" stroke="#458D8A" stroke-width="2"/>
        <rect x="134" y="88" width="14" height="8" rx="3" fill="#D9F6F4"/>
      </svg>
    `),
  },
  {
    id: 'mint-ipod',
    name: '薄荷经典音乐机',
    category: 'mint',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 180">
        <rect x="20" y="12" width="90" height="156" rx="16" fill="#BCEBE0" stroke="#75B5A7" stroke-width="3"/>
        <rect x="30" y="24" width="70" height="54" rx="6" fill="#324743"/>
        <circle cx="65" cy="122" r="28" fill="#F2FBF8" stroke="#85C2B4" stroke-width="2"/>
        <circle cx="65" cy="122" r="10" fill="#BCEBE0"/>
      </svg>
    `),
  },
  {
    id: 'mint-heart-btn',
    name: '薄荷陶瓷爱心扣',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <defs>
          <radialGradient id="mhb" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#E7FAF6"/>
            <stop offset="55%" stop-color="#9FDAD0"/>
            <stop offset="100%" stop-color="#5E9E93"/>
          </radialGradient>
        </defs>
        <path d="M80 134 C32 104, 16 70, 26 44 C36 20, 64 24, 80 48 C96 24, 124 20, 134 44 C144 70, 128 104, 80 134 Z" fill="url(#mhb)"/>
        <circle cx="68" cy="74" r="6" fill="#467E74"/>
        <circle cx="92" cy="74" r="6" fill="#467E74"/>
        <line x1="68" y1="74" x2="92" y2="74" stroke="#E8FAF7" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'mint-dot-btn',
    name: '薄荷波点纽扣',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="58" fill="#92DFD2" stroke="#62B5A7" stroke-width="3"/>
        <g fill="#FFFFFF" fill-opacity="0.88">
          <circle cx="48" cy="48" r="6"/><circle cx="102" cy="48" r="6"/><circle cx="48" cy="102" r="6"/><circle cx="102" cy="102" r="6"/>
          <circle cx="75" cy="34" r="5"/><circle cx="75" cy="116" r="5"/><circle cx="34" cy="75" r="5"/><circle cx="116" cy="75" r="5"/>
        </g>
        <circle cx="65" cy="75" r="6" fill="#3D786F"/>
        <circle cx="85" cy="75" r="6" fill="#3D786F"/>
      </svg>
    `),
  },
  {
    id: 'mint-apple',
    name: '星点薄荷苹果',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 160">
        <defs>
          <radialGradient id="ma" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#EBFBF8"/>
            <stop offset="55%" stop-color="#A8DDD5"/>
            <stop offset="100%" stop-color="#69A79D"/>
          </radialGradient>
        </defs>
        <path d="M75 34 Q82 14 96 18" stroke="#5A8C83" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M75 44 C46 32, 22 56, 26 94 C30 128, 56 146, 75 138 C94 146, 120 128, 124 94 C128 56, 104 32, 75 44 Z" fill="url(#ma)"/>
        <text x="56" y="88" font-size="18" fill="#FFF">✦</text>
        <text x="92" y="106" font-size="14" fill="#FFF">✦</text>
      </svg>
    `),
  },
  {
    id: 'mint-starfish',
    name: '冰透薄荷海星',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="msf" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#DDFBF8"/>
            <stop offset="55%" stop-color="#6FD4CC"/>
            <stop offset="100%" stop-color="#2E8B84"/>
          </radialGradient>
        </defs>
        <polygon points="80,14 97,56 144,62 108,92 118,138 80,114 42,138 52,92 16,62 63,56" fill="url(#msf)" stroke="#C6F7F2" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'mint-bow',
    name: '薄荷丝带蝴蝶结',
    category: 'mint',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150">
        <path d="M98 70 C68 26, 20 28, 24 68 C28 96, 72 90, 96 76 Z" fill="#A9DCD3" stroke="#68A89E" stroke-width="2.5"/>
        <path d="M102 70 C132 26, 180 28, 176 68 C172 96, 128 90, 104 76 Z" fill="#BCE8E0" stroke="#68A89E" stroke-width="2.5"/>
        <path d="M92 78 L52 138 L74 134 L94 98 Z" fill="#92CEC3"/>
        <path d="M108 78 L148 138 L126 134 L106 98 Z" fill="#A9DCD3"/>
        <ellipse cx="100" cy="72" rx="15" ry="12" fill="#D4F2EC" stroke="#68A89E" stroke-width="2.5"/>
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
  {
    id: 'mint-cream-swirl',
    name: '薄荷彩虹奶油顶',
    category: 'mint',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <ellipse cx="80" cy="112" rx="56" ry="22" fill="#9BE3D8"/>
        <ellipse cx="80" cy="92" rx="44" ry="19" fill="#F8C8DC"/>
        <ellipse cx="80" cy="72" rx="32" ry="16" fill="#C4EBF7"/>
        <path d="M62 62 Q80 18 98 62 Z" fill="#E6D2F7"/>
      </svg>
    `),
  },
]

// =========================================================================
// 9. 秋日 (10 Warm Cozy Autumn Scrapbook Stickers — Screenshots 2-4!)
// =========================================================================
export const AUTUMN_STICKERS: StickerItem[] = [
  {
    id: 'autumn-maple',
    name: '红枫叶',
    category: 'autumn',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="ml" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E67A35"/>
            <stop offset="55%" stop-color="#C24122"/>
            <stop offset="100%" stop-color="#7E2114"/>
          </linearGradient>
        </defs>
        <path d="M80 12 L92 48 L124 38 L108 72 L144 82 L106 102 L116 124 L84 114 L84 148 L76 148 L76 114 L44 124 L54 102 L16 82 L52 72 L36 38 L68 48 Z" fill="url(#ml)"/>
        <path d="M80 28 L80 116 M80 78 L114 78 M80 78 L46 78" stroke="#F6C188" stroke-opacity="0.45" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'autumn-word',
    name: 'Autumn 木牌字',
    category: 'autumn',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 94">
        <rect x="10" y="14" width="240" height="66" rx="33" fill="#EBD7B8" stroke="#9A5328" stroke-width="4"/>
        <text x="130" y="60" text-anchor="middle" font-family="'Caveat', Georgia, serif" font-weight="700" font-size="48" fill="#8E3D1C">Autumn</text>
      </svg>
    `),
  },
  {
    id: 'autumn-pumpkin',
    name: '秋日小南瓜',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 150">
        <path d="M85 40 Q90 16 102 22" stroke="#6D4B2A" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="52" cy="88" rx="36" ry="44" fill="#D9722A"/>
        <ellipse cx="118" cy="88" rx="36" ry="44" fill="#D9722A"/>
        <ellipse cx="85" cy="90" rx="34" ry="48" fill="#EB8B38" stroke="#C05C1C" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'autumn-orange',
    name: '干橙片',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="64" fill="#C9651E" stroke="#8C3E10" stroke-width="5"/>
        <circle cx="80" cy="80" r="54" fill="#E89D46"/>
        <g stroke="#F8DFB4" stroke-width="4">
          <line x1="80" y1="26" x2="80" y2="134"/><line x1="26" y1="80" x2="134" y2="80"/>
          <line x1="42" y1="42" x2="118" y2="118"/><line x1="118" y1="42" x2="42" y2="118"/>
        </g>
        <circle cx="80" cy="80" r="10" fill="#F8DFB4"/>
      </svg>
    `),
  },
  {
    id: 'autumn-cocoa',
    name: '棉花糖热可可',
    category: 'autumn',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 160">
        <path d="M126 68 C152 68, 152 108, 124 108" fill="none" stroke="#D5C2A8" stroke-width="10" stroke-linecap="round"/>
        <path d="M30 56 H130 L122 122 C120 136, 40 136, 38 122 Z" fill="#E6D7C2" stroke="#BDA98F" stroke-width="3"/>
        <ellipse cx="80" cy="56" rx="50" ry="16" fill="#683D24" stroke="#E6D7C2" stroke-width="4"/>
        <rect x="52" y="44" width="18" height="14" rx="4" fill="#FFFDF8"/>
        <rect x="74" y="48" width="18" height="14" rx="4" fill="#FFFDF8"/>
        <rect x="92" y="42" width="16" height="14" rx="4" fill="#FFFDF8"/>
      </svg>
    `),
  },
  {
    id: 'autumn-letter',
    name: '火漆牛皮信封',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 145">
        <rect x="14" y="18" width="172" height="110" rx="6" fill="#D9BD96" stroke="#A6875E" stroke-width="3"/>
        <path d="M14 18 L100 80 L186 18" fill="none" stroke="#A6875E" stroke-width="3"/>
        <line x1="100" y1="18" x2="100" y2="128" stroke="#9C7A52" stroke-width="3" stroke-dasharray="6 3"/>
        <circle cx="100" cy="76" r="18" fill="#9E2B25" stroke="#6E1A16" stroke-width="3"/>
        <text x="100" y="82" text-anchor="middle" font-size="14" fill="#F2D0A4">✦</text>
      </svg>
    `),
  },
  {
    id: 'autumn-choco',
    name: '黑巧克力块',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 180">
        <g transform="rotate(-14 75 90)">
          <rect x="34" y="18" width="82" height="144" rx="8" fill="#4B2B1B" stroke="#2D170D" stroke-width="3"/>
          <g fill="#613A26" stroke="#361D11" stroke-width="2">
            <rect x="42" y="28" width="30" height="36" rx="3"/><rect x="78" y="28" width="30" height="36" rx="3"/>
            <rect x="42" y="70" width="30" height="36" rx="3"/><rect x="78" y="70" width="30" height="36" rx="3"/>
            <rect x="42" y="112" width="30" height="36" rx="3"/><rect x="78" y="112" width="30" height="36" rx="3"/>
          </g>
        </g>
      </svg>
    `),
  },
  {
    id: 'autumn-candle',
    name: '琥珀香薰蜡烛',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 170">
        <path d="M75 18 Q84 36 75 46 Q66 36 75 18 Z" fill="#F8C84A"/>
        <rect x="34" y="50" width="82" height="102" rx="10" fill="#8B481E" stroke="#5A2B0E" stroke-width="3"/>
        <ellipse cx="75" cy="52" rx="41" ry="10" fill="#D59A5E"/>
        <rect x="46" y="78" width="58" height="44" rx="3" fill="#EFE4D2"/>
        <text x="75" y="104" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#5A3C22">AUTUMN</text>
      </svg>
    `),
  },
  {
    id: 'autumn-cookie',
    name: '果酱爱心曲奇',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 150">
        <path d="M80 136 C30 104, 14 70, 24 44 C34 18, 64 22, 80 46 C96 22, 126 18, 136 44 C146 70, 130 104, 80 136 Z" fill="#E4C190" stroke="#B68B55" stroke-width="5" stroke-dasharray="10 4"/>
        <path d="M80 106 C56 90, 48 72, 54 58 C60 44, 74 48, 80 60 C86 48, 100 44, 106 58 C112 72, 104 90, 80 106 Z" fill="#A4242B"/>
      </svg>
    `),
  },
  {
    id: 'autumn-books',
    name: '麻绳复古书堆',
    category: 'autumn',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 150">
        <rect x="24" y="92" width="142" height="32" rx="4" fill="#9E7950" stroke="#6E4E2E" stroke-width="3"/>
        <rect x="30" y="60" width="130" height="32" rx="4" fill="#B89468" stroke="#7A5A38" stroke-width="3"/>
        <rect x="26" y="28" width="138" height="32" rx="4" fill="#C9A87E" stroke="#856542" stroke-width="3"/>
        <line x1="95" y1="22" x2="95" y2="128" stroke="#E8D8BE" stroke-width="5"/>
        <circle cx="95" cy="26" r="7" fill="#E8D8BE"/>
      </svg>
    `),
  },
]

// =========================================================================
// 10. 欧式圣诞 & 温馨圣诞 (Christmas Packs — Screenshots 5-9!)
// =========================================================================
export const EURO_XMAS_STICKERS: StickerItem[] = [
  {
    id: 'xmas-gold-star',
    name: '复古鎏金星',
    category: 'euro-xmas',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="xgs" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FCE7A2"/>
            <stop offset="50%" stop-color="#C89B3C"/>
            <stop offset="100%" stop-color="#6E4C14"/>
          </linearGradient>
        </defs>
        <polygon points="80,10 98,58 148,60 108,90 122,140 80,110 38,140 52,90 12,60 62,58" fill="url(#xgs)" stroke="#F6DB8B" stroke-width="2"/>
        <line x1="80" y1="10" x2="80" y2="110" stroke="#FFF4C8" stroke-opacity="0.5" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'xmas-candycane',
    name: '绿丝带拐杖糖',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 180">
        <path d="M56 156 V56 C56 26, 98 26, 98 56" fill="none" stroke="#FFFDF9" stroke-width="20" stroke-linecap="round"/>
        <path d="M56 156 V56 C56 26, 98 26, 98 56" fill="none" stroke="#B6252B" stroke-width="20" stroke-dasharray="14 14" stroke-linecap="butt"/>
        <path d="M56 84 C36 70, 26 88, 52 94 Z M56 84 C76 70, 86 88, 60 94 Z" fill="#2A5E3B" stroke="#183A23" stroke-width="2"/>
        <circle cx="56" cy="88" r="6" fill="#3B7A50"/>
      </svg>
    `),
  },
  {
    id: 'xmas-gingerbread',
    name: '姜饼小人',
    category: 'euro-xmas',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
        <circle cx="80" cy="40" r="24" fill="#B56E38" stroke="#7D461E" stroke-width="3"/>
        <path d="M36 74 H124 Q134 74 134 84 Q134 94 124 94 H102 L114 148 Q116 160 102 160 Q92 160 88 148 L80 124 L72 148 Q68 160 58 160 Q44 160 46 148 L58 94 H36 Q26 94 26 84 Q26 74 36 74 Z" fill="#B56E38" stroke="#7D461E" stroke-width="3"/>
        <circle cx="72" cy="36" r="3" fill="#FFF"/><circle cx="88" cy="36" r="3" fill="#FFF"/>
        <path d="M72 48 Q80 54 88 48" stroke="#FFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="80" cy="86" r="4.5" fill="#C8282E"/><circle cx="80" cy="104" r="4.5" fill="#2E7043"/>
      </svg>
    `),
  },
  {
    id: 'xmas-wax-seal',
    name: '圣诞树火漆章',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="64" fill="#9E2125" stroke="#6E1215" stroke-width="5"/>
        <circle cx="80" cy="80" r="50" fill="#B52B30" stroke="#7E161A" stroke-width="3"/>
        <polygon points="80,38 110,108 50,108" fill="#E3B964" stroke="#9A7228" stroke-width="2"/>
        <rect x="74" y="108" width="12" height="14" fill="#C49442"/>
      </svg>
    `),
  },
  {
    id: 'xmas-wreath-badge',
    name: 'MERRY CHRISTMAS 花环',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150">
        <circle cx="110" cy="75" r="56" fill="none" stroke="#2D5A36" stroke-width="18" stroke-dasharray="14 6"/>
        <circle cx="70" cy="36" r="5" fill="#C62B2F"/><circle cx="150" cy="40" r="5" fill="#C62B2F"/><circle cx="148" cy="112" r="5" fill="#C62B2F"/>
        <rect x="26" y="50" width="168" height="50" rx="8" fill="#9E1E22" stroke="#E5C17B" stroke-width="2.5"/>
        <text x="110" y="72" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="16" fill="#FCEAC2">MERRY</text>
        <text x="110" y="92" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="16" fill="#FCEAC2">CHRISTMAS</text>
      </svg>
    `),
  },
  {
    id: 'xmas-velvet-bow',
    name: '丝绒红蝴蝶结',
    category: 'euro-xmas',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160">
        <path d="M98 78 C70 30, 18 28, 22 72 C24 102, 68 98, 96 82 Z" fill="#9E212B" stroke="#6E1118" stroke-width="3"/>
        <path d="M102 78 C130 30, 182 28, 178 72 C176 102, 132 98, 104 82 Z" fill="#B52B36" stroke="#6E1118" stroke-width="3"/>
        <path d="M92 84 C74 114, 54 134, 42 148 L66 144 L86 116 Z" fill="#8C1A23"/>
        <path d="M108 84 C126 114, 146 134, 158 148 L134 144 L114 116 Z" fill="#9E212B"/>
        <ellipse cx="100" cy="80" rx="16" ry="13" fill="#C93B47" stroke="#6E1118" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'xmas-snowflake',
    name: '鎏金复古雪花',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <g stroke="#D4AA56" stroke-width="4" stroke-linecap="round">
          <line x1="80" y1="16" x2="80" y2="144"/><line x1="16" y1="80" x2="144" y2="80"/>
          <line x1="34" y1="34" x2="126" y2="126"/><line x1="126" y1="34" x2="34" y2="126"/>
          <path d="M68 32 L80 44 L92 32 M68 128 L80 116 L92 128 M32 68 L44 80 L32 92 M128 68 L116 80 L128 92" fill="none"/>
        </g>
        <circle cx="80" cy="80" r="10" fill="#F2D28B"/>
      </svg>
    `),
  },
  {
    id: 'xmas-snowglobe',
    name: '水晶球圣诞树',
    category: 'euro-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180">
        <circle cx="80" cy="76" r="56" fill="#E3EFEA" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="4"/>
        <polygon points="80,34 106,104 54,104" fill="#2F5E39"/>
        <circle cx="80" cy="34" r="5" fill="#F2C85B"/>
        <circle cx="56" cy="58" r="3" fill="#FFF"/><circle cx="102" cy="66" r="3" fill="#FFF"/><circle cx="62" cy="82" r="2.5" fill="#FFF"/>
        <path d="M40 126 H120 L128 158 H32 Z" fill="#9E2428" stroke="#6E1418" stroke-width="3"/>
        <rect x="38" y="122" width="84" height="10" rx="4" fill="#D4AA56"/>
      </svg>
    `),
  },
]

export const COZY_XMAS_STICKERS: StickerItem[] = [
  {
    id: 'cozy-stocking',
    name: '针织圣诞袜',
    category: 'cozy-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 175">
        <path d="M58 40 H106 V106 C106 136, 78 156, 48 152 C28 148, 22 124, 38 114 L58 102 Z" fill="#9E242B" stroke="#6E151A" stroke-width="3"/>
        <rect x="48" y="20" width="66" height="28" rx="10" fill="#F6EFE2" stroke="#D9CEBC" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'cozy-mittens',
    name: '雪花针织手套',
    category: 'cozy-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160">
        <path d="M56 36 Q90 10 124 36" fill="none" stroke="#9E242B" stroke-width="3"/>
        <rect x="28" y="46" width="48" height="82" rx="22" fill="#F5EFE2" stroke="#315C3A" stroke-width="3"/>
        <rect x="28" y="42" width="48" height="18" rx="6" fill="#315C3A"/>
        <rect x="104" y="46" width="48" height="82" rx="22" fill="#F5EFE2" stroke="#315C3A" stroke-width="3"/>
        <rect x="104" y="42" width="48" height="18" rx="6" fill="#315C3A"/>
        <text x="52" y="96" text-anchor="middle" font-size="22" fill="#315C3A">❄</text>
        <text x="128" y="96" text-anchor="middle" font-size="22" fill="#315C3A">❄</text>
      </svg>
    `),
  },
  {
    id: 'cozy-lights',
    name: '暖色彩灯串',
    category: 'cozy-xmas',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 90">
        <path d="M12 22 Q140 62 268 22" fill="none" stroke="#3D3833" stroke-width="3"/>
        <ellipse cx="48" cy="44" rx="8" ry="13" fill="#F7C94A"/>
        <ellipse cx="94" cy="54" rx="8" ry="13" fill="#D9453E"/>
        <ellipse cx="140" cy="58" rx="8" ry="13" fill="#4BA368"/>
        <ellipse cx="186" cy="54" rx="8" ry="13" fill="#F7C94A"/>
        <ellipse cx="232" cy="44" rx="8" ry="13" fill="#D9453E"/>
      </svg>
    `),
  },
  {
    id: 'cozy-gifts',
    name: '节日礼物盒堆',
    category: 'cozy-xmas',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160">
        <rect x="24" y="76" width="132" height="64" rx="6" fill="#2E5C3E" stroke="#1D3E29" stroke-width="3"/>
        <rect x="82" y="76" width="16" height="64" fill="#D6A94E"/>
        <rect x="44" y="34" width="92" height="44" rx="6" fill="#9E242B" stroke="#6E151A" stroke-width="3"/>
        <rect x="83" y="34" width="14" height="44" fill="#F2D28B"/>
      </svg>
    `),
  },
  {
    id: 'cozy-north-pole',
    name: 'NORTH POLE 标牌',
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
    name: 'Christmas Wishes 牌',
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

// =========================================================================
// 11. 数码 (8 Retro Digital / Y2K / CCD Stickers)
// =========================================================================
export const DIGITAL_STICKERS: StickerItem[] = [
  {
    id: 'dig-folder',
    name: '复古蓝文件夹',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 144">
        <path d="M16 32 H68 L82 48 H164 V126 H16 Z" fill="#89BFE8" stroke="#4A7EA8" stroke-width="3" stroke-linejoin="round"/>
        <rect x="16" y="54" width="148" height="72" rx="4" fill="#A6D4F5" stroke="#4A7EA8" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'dig-cd',
    name: '镭射 CD 光盘',
    category: 'digital',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6D4F0"/>
            <stop offset="35%" stop-color="#CBEBFA"/>
            <stop offset="68%" stop-color="#E7FAD2"/>
            <stop offset="100%" stop-color="#E4D4FB"/>
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r="66" fill="url(#cdg)" stroke="#B8C2CC" stroke-width="3"/>
        <circle cx="80" cy="80" r="22" fill="#E8ECEF" stroke="#B8C2CC" stroke-width="2"/>
        <circle cx="80" cy="80" r="11" fill="#FFFFFF" stroke="#9AA4AE" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'dig-ccd',
    name: '复古银色 CCD',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 130">
        <rect x="14" y="24" width="162" height="92" rx="14" fill="#DFE2E6" stroke="#8C929A" stroke-width="3"/>
        <rect x="34" y="14" width="32" height="12" rx="4" fill="#B8BEC6"/>
        <circle cx="106" cy="70" r="32" fill="#2A2E33" stroke="#A6ACB5" stroke-width="5"/>
        <circle cx="106" cy="70" r="18" fill="#182028" stroke="#5D7590" stroke-width="2"/>
        <rect x="30" y="42" width="28" height="14" rx="4" fill="#FFF7DF" stroke="#8C929A" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'dig-cursor',
    name: '像素鼠标指针',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150">
        <polygon points="24,14 24,116 50,92 68,132 86,124 68,84 100,84" fill="#FFFFFF" stroke="#1E1B18" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    `),
  },
  {
    id: 'dig-battery',
    name: '满格电量',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 96">
        <rect x="14" y="18" width="140" height="60" rx="10" fill="#FAF8F3" stroke="#292A27" stroke-width="4"/>
        <rect x="154" y="34" width="12" height="28" rx="4" fill="#292A27"/>
        <rect x="24" y="28" width="26" height="40" rx="4" fill="#67C97B"/>
        <rect x="56" y="28" width="26" height="40" rx="4" fill="#67C97B"/>
        <rect x="88" y="28" width="26" height="40" rx="4" fill="#67C97B"/>
        <rect x="120" y="28" width="24" height="40" rx="4" fill="#67C97B"/>
      </svg>
    `),
  },
  {
    id: 'dig-cassette',
    name: '复古磁带',
    category: 'digital',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 140">
        <rect x="14" y="16" width="182" height="108" rx="12" fill="#2F2C29" stroke="#191715" stroke-width="3"/>
        <rect x="28" y="28" width="154" height="62" rx="6" fill="#F2E8D5"/>
        <rect x="28" y="28" width="154" height="16" fill="#D8A18D"/>
        <circle cx="72" cy="64" r="12" fill="#2F2C29"/><circle cx="138" cy="64" r="12" fill="#2F2C29"/>
      </svg>
    `),
  },
]

// =========================================================================
// 12. 甜美 (10 Sweet / Coquette / Scrapbook Staples)
// =========================================================================
export const SWEET_STICKERS: StickerItem[] = [
  {
    id: 'sweet-ice-bow',
    name: '冰蓝透光蝴蝶结',
    category: 'sweet',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160">
        <defs>
          <linearGradient id="ib" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EEF6FC"/>
            <stop offset="50%" stop-color="#B9D1EC"/>
            <stop offset="100%" stop-color="#87A6D4"/>
          </linearGradient>
        </defs>
        <path d="M98 74 C66 26, 18 28, 22 70 C26 98, 70 94, 96 80 Z" fill="url(#ib)" fill-opacity="0.92" stroke="#7A97C4" stroke-width="2"/>
        <path d="M102 74 C134 26, 182 28, 178 70 C174 98, 130 94, 104 80 Z" fill="url(#ib)" fill-opacity="0.92" stroke="#7A97C4" stroke-width="2"/>
        <path d="M92 80 L54 146 L76 140 L94 102 Z" fill="url(#ib)" fill-opacity="0.88"/>
        <path d="M108 80 L146 146 L124 140 L106 102 Z" fill="url(#ib)" fill-opacity="0.88"/>
        <ellipse cx="100" cy="76" rx="15" ry="12" fill="#F2F8FE" stroke="#7A97C4" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'sweet-pink-bow',
    name: '蜜桃缎带蝴蝶结',
    category: 'sweet',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160">
        <path d="M98 74 C66 26, 18 28, 22 70 C26 98, 70 94, 96 80 Z" fill="#F7C7D4" stroke="#D98EA2" stroke-width="2.5"/>
        <path d="M102 74 C134 26, 182 28, 178 70 C174 98, 130 94, 104 80 Z" fill="#FAD7E1" stroke="#D98EA2" stroke-width="2.5"/>
        <path d="M92 80 L54 144 L76 138 L94 102 Z" fill="#F2B4C5"/>
        <path d="M108 80 L146 144 L124 138 L106 102 Z" fill="#F7C7D4"/>
        <ellipse cx="100" cy="76" rx="15" ry="12" fill="#FFF0F4" stroke="#D98EA2" stroke-width="2.5"/>
      </svg>
    `),
  },
  {
    id: 'sweet-cake',
    name: '草莓奶油蛋糕',
    category: 'sweet',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 160">
        <path d="M30 78 L140 78 L134 134 H36 Z" fill="#FAF2E4" stroke="#D9C7AE" stroke-width="3"/>
        <rect x="34" y="98" width="102" height="12" fill="#F5B8C6"/>
        <path d="M26 78 Q85 48 144 78 Z" fill="#FFFDF9" stroke="#E5DDD0" stroke-width="3"/>
        <path d="M85 30 C72 30, 68 54, 85 60 C102 54, 98 30, 85 30 Z" fill="#D93644"/>
        <path d="M78 32 Q85 22 92 32" stroke="#4D8C56" stroke-width="4" fill="none"/>
      </svg>
    `),
  },
  {
    id: 'sweet-cherry',
    name: '双颗甜樱桃',
    category: 'sweet',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M56 96 Q74 44 106 24 M108 106 Q98 54 106 24" stroke="#527D4A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="108" r="28" fill="#C9283B" stroke="#8C1524" stroke-width="2.5"/>
        <circle cx="108" cy="116" r="28" fill="#DB3246" stroke="#8C1524" stroke-width="2.5"/>
        <circle cx="42" cy="98" r="6" fill="#FFF" fill-opacity="0.65"/>
        <circle cx="98" cy="106" r="6" fill="#FFF" fill-opacity="0.65"/>
      </svg>
    `),
  },
  {
    id: 'sweet-vinyl',
    name: '复古黑胶唱片',
    category: 'sweet',
    featured: true,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="66" fill="#1D1C1B" stroke="#3A3835" stroke-width="2"/>
        <circle cx="80" cy="80" r="52" fill="none" stroke="#363432" stroke-width="1.5"/>
        <circle cx="80" cy="80" r="38" fill="none" stroke="#363432" stroke-width="1.5"/>
        <circle cx="80" cy="80" r="23" fill="#D8A18D"/>
        <circle cx="80" cy="80" r="5" fill="#FAF8F3"/>
      </svg>
    `),
  },
  {
    id: 'sweet-paperclip',
    name: '银色回形针',
    category: 'sweet',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 170">
        <path d="M40 44 V126 C40 144, 72 144, 72 126 V36 C72 16, 30 16, 30 36 V118 C30 130, 56 130, 56 118 V52" fill="none" stroke="#A6ABB0" stroke-width="7" stroke-linecap="round"/>
        <path d="M40 44 V126 C40 144, 72 144, 72 126 V36 C72 16, 30 16, 30 36 V118" fill="none" stroke="#EFF2F5" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'sweet-note-goodday',
    name: 'good day :) 纸条',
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
