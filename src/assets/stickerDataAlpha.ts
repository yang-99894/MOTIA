export type StickerCategoryId =
  | 'minimal-life'
  | 'collage-items'
  | 'cutout-letters'
  | 'numbers'
  | 'autumn'
  | 'euro-xmas'
  | 'cozy-xmas'
  | '3d-letters'
  | 'gems'
  | 'punctuation'
  | 'lace'
  | 'mint'
  | 'digital'
  | 'sweet'
  | 'ascii'
  | 'flowers'
  | 'y2k'
  | 'romance'
  | 'travel'
  | 'caution'
  | 'journal'
  | 'tapes'
  | 'food'

export interface StickerItem {
  id: string
  name: string
  category: StickerCategoryId
  featured?: boolean
  src: string
}

export const svgUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`

// =========================================================================
// 1. 拼贴字母 (26 Magazine Ransom-Note Cutout Letters A-Z)
// =========================================================================
const CUTOUT_STYLES: {
  bg: string
  fg: string
  font: string
  italic?: boolean
  outline?: string
  dots?: boolean
  shape: string
}[] = [
  { bg: '#EFE3C8', fg: '#0E6B47', font: 'Impact, "Arial Black", sans-serif', shape: 'M16 14 L126 10 L132 132 L12 136 Z' },
  { bg: '#161616', fg: '#E8967A', font: 'Georgia, serif', outline: '#FCE5D8', shape: 'M22 12 L118 14 L132 134 L10 132 Z' },
  { bg: '#E69BB8', fg: '#1F1B1D', font: 'Georgia, serif', italic: true, dots: true, shape: 'M14 18 L128 14 L126 128 L16 132 Z' },
  { bg: '#EDE9DE', fg: '#5AA9CB', font: 'Georgia, serif', italic: true, shape: 'M18 12 L126 16 L124 134 L14 130 Z' },
  { bg: '#0E4E5E', fg: '#F7B519', font: '"Arial Black", sans-serif', outline: '#182428', shape: 'M16 16 L124 12 L130 130 L14 134 Z' },
  { bg: '#8CC4B8', fg: '#1F1F1F', font: 'Impact, sans-serif', outline: '#E5F2EE', shape: 'M24 10 L114 14 L120 134 L20 132 Z' },
  { bg: '#4E9CD4', fg: '#F0A422', font: '"Arial Black", sans-serif', shape: 'M22 12 L118 16 L122 132 L18 134 Z' },
  { bg: '#A9322C', fg: '#E8CA64', font: 'Georgia, serif', shape: 'M14 16 L128 14 L130 132 L16 130 Z' },
  { bg: '#D8C7AE', fg: '#9A3820', font: 'Georgia, serif', shape: 'M16 18 L124 12 L128 130 L14 132 Z' },
  { bg: '#323482', fg: '#7882C8', font: 'Georgia, serif', shape: 'M20 12 L124 14 L120 132 L16 134 Z' },
  { bg: '#ECEAE4', fg: '#262423', font: '"Arial Black", sans-serif', shape: 'M18 14 L122 10 L126 134 L16 130 Z' },
  { bg: '#5AC478', fg: '#2F3630', font: '"Arial Black", sans-serif', shape: 'M14 16 L128 16 L126 130 L16 128 Z' },
]

export const CUTOUT_LETTER_STICKERS: StickerItem[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  .split('')
  .map((ch, i) => {
    const st = CUTOUT_STYLES[i % CUTOUT_STYLES.length]
    const display = st.italic ? ch.toLowerCase() : ch
    const rot = ((i % 5) - 2) * 2
    return {
      id: `cutout-letter-${ch.toLowerCase()}`,
      name: `拼贴字母 ${ch}`,
      category: 'cutout-letters',
      featured: i < 4,
      src: svgUrl(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">
          <defs>
            <filter id="sh${i}" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity="0.22"/>
            </filter>
          </defs>
          <g transform="rotate(${rot} 72 72)" filter="url(#sh${i})">
            <path d="${st.shape}" fill="${st.bg}"/>
            ${st.dots ? `<pattern id="pt${i}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.4" fill="#FFF" fill-opacity="0.32"/></pattern><path d="${st.shape}" fill="url(#pt${i})"/>` : ''}
            <text x="72" y="102" text-anchor="middle" font-family="${st.font.replace(/"/g, "'")}" font-weight="900" font-style="${st.italic ? 'italic' : 'normal'}" font-size="94" fill="${st.fg}" ${st.outline ? `stroke="${st.outline}" stroke-width="2.5"` : ''}>${display}</text>
          </g>
        </svg>
      `),
    }
  })

// =========================================================================
// 2. 数字 (Cutout Numbers 0-9 + Special Year/Date Clips)
// =========================================================================
const NUMBER_LIST = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '2026', '12', '25', '01']

export const NUMBER_STICKERS: StickerItem[] = NUMBER_LIST.map((num, i) => {
  const st = CUTOUT_STYLES[(i + 4) % CUTOUT_STYLES.length]
  const isWide = num.length > 2
  const fontSize = num.length === 1 ? 94 : num.length === 2 ? 68 : 48
  return {
    id: `cutout-num-${num}`,
    name: `拼贴数字 ${num}`,
    category: 'numbers',
    featured: num === '4' || num === '2026',
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${isWide ? 200 : 144} 144">
        <path d="${isWide ? 'M12 24 L188 18 L192 122 L8 126 Z' : st.shape}" fill="${st.bg}"/>
        <text x="${isWide ? 100 : 72}" y="${isWide ? 90 : 102}" text-anchor="middle" font-family="${st.font.replace(/"/g, "'")}" font-weight="900" font-size="${fontSize}" fill="${st.fg}">${num}</text>
      </svg>
    `),
  }
})

// =========================================================================
// 3. 立体字母 (26 3D Glossy Cream Ceramic Button Letters A-Z — Screenshot 10!)
// =========================================================================
export const THREE_D_LETTER_STICKERS: StickerItem[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  .split('')
  .map((ch, i) => ({
    id: `3d-letter-${ch.toLowerCase()}`,
    name: `立体字母 ${ch}`,
    category: '3d-letters',
    featured: i === 0 || i === 12,
    src: svgUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">
        <defs>
          <radialGradient id="btn${i}" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="58%" stop-color="#F2EFEA"/>
            <stop offset="86%" stop-color="#DBD6CE"/>
            <stop offset="100%" stop-color="#BFB9B0"/>
          </radialGradient>
          <filter id="bsh${i}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#1E1B18" flood-opacity="0.28"/>
          </filter>
        </defs>
        <circle cx="70" cy="68" r="54" fill="url(#btn${i})" filter="url(#bsh${i})"/>
        <ellipse cx="56" cy="40" rx="22" ry="11" fill="#FFFFFF" fill-opacity="0.72" transform="rotate(-18 56 40)"/>
        <text x="70" y="88" text-anchor="middle" font-family="'Arial Black', 'Noto Sans SC', sans-serif" font-weight="900" font-size="60" fill="#181715">${ch}</text>
      </svg>
    `),
  }))

// =========================================================================
// 4. 标点符号 (14 Torn Magazine Punctuation Marks — Screenshot 14!)
// =========================================================================
const PUNCT_SPECS: { id: string; sym: string; name: string; bg: string; fg: string; font: string }[] = [
  { id: 'comma', sym: ',', name: '逗号', bg: '#DED5C6', fg: '#2C2A1A', font: 'Georgia, serif' },
  { id: 'bang-blue', sym: '!', name: '蓝底感叹号', bg: '#3B82B8', fg: '#EEF4FA', font: 'Impact, sans-serif' },
  { id: 'bang-dark', sym: '!', name: '黑底感叹号', bg: '#22211F', fg: '#F4EFE4', font: 'Impact, sans-serif' },
  { id: 'q-yellow', sym: '?', name: '黄字问号', bg: '#7E807D', fg: '#DCE21E', font: '"Arial Black", sans-serif' },
  { id: 'q-paper', sym: '?', name: '报纸问号', bg: '#D2D3D1', fg: '#3E4042', font: 'Georgia, serif' },
  { id: 'amp', sym: '&', name: '粉紫符号 &', bg: '#EBEAE6', fg: '#C866A6', font: 'Georgia, serif' },
  { id: 'quote-l', sym: '“', name: '左引号', bg: '#3E3C3B', fg: '#23C685', font: '"Arial Black", sans-serif' },
  { id: 'quote-r', sym: '”', name: '右引号', bg: '#2B8C68', fg: '#F5F7F5', font: '"Arial Black", sans-serif' },
  { id: 'colon', sym: ':', name: '深绿冒号', bg: '#244A2B', fg: '#DFDDD2', font: '"Arial Black", sans-serif' },
  { id: 'dots', sym: '···', name: '陶土省略号', bg: '#C66B4C', fg: '#E6D6C8', font: '"Arial Black", sans-serif' },
  { id: 'percent', sym: '%', name: '青底百分号', bg: '#2B8EA3', fg: '#F2F4F5', font: '"Arial Black", sans-serif' },
  { id: 'at', sym: '@', name: '蓝紫 @', bg: '#E3E5E8', fg: '#342B78', font: '"Arial Black", sans-serif' },
  { id: 'heart-mark', sym: '♥', name: '报刊爱心', bg: '#F4E4E8', fg: '#C63646', font: 'Georgia, serif' },
  { id: 'star-mark', sym: '★', name: '报刊星星', bg: '#FAF0C8', fg: '#292A27', font: 'Georgia, serif' },
]

export const PUNCTUATION_STICKERS: StickerItem[] = PUNCT_SPECS.map((p, i) => ({
  id: `punct-${p.id}`,
  name: p.name,
  category: 'punctuation',
  featured: i === 5 || i === 6,
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">
      <path d="M22 14 L120 18 L116 126 L18 122 Z" fill="${p.bg}"/>
      <text x="70" y="${p.sym === '“' || p.sym === '”' ? 114 : 98}" text-anchor="middle" font-family="${p.font.replace(/"/g, "'")}" font-weight="900" font-size="${p.sym.length > 1 ? 66 : 88}" fill="${p.fg}">${p.sym}</text>
    </svg>
  `),
}))

// =========================================================================
// 5. Ascii (10 Playful ASCII / Kaomoji / Pixel Text Stickers)
// =========================================================================
const ASCII_SPECS: { id: string; text: string; name: string; color: string; bg?: string }[] = [
  { id: 'rec', text: '[ REC ● ]', name: 'REC 录像标', color: '#E0443E', bg: '#1E1D1B' },
  { id: 'kaomoji1', text: '(｡･ω･｡)', name: '乖巧颜文字', color: '#292A27', bg: '#FAF6EE' },
  { id: 'kaomoji2', text: 'ʕ•ᴥ•ʔ', name: '小熊颜文字', color: '#5A4332', bg: '#F5E9D6' },
  { id: 'sparkle-line', text: '✦·.·´¯`·.·✦', name: '星光波浪线', color: '#292A27' },
  { id: 'love100', text: '♡ 100% ♡', name: '心动满格', color: '#D14B72', bg: '#FCEAF0' },
  { id: 'loading', text: '>> LOADING...', name: '进度字符', color: '#2E7E6C', bg: '#E3F4EE' },
  { id: 'music-ascii', text: '♪ NOW PLAYING ♫', name: '正在播放', color: '#292A27', bg: '#E4EFF8' },
  { id: 'wink', text: '★~(◠‿◕✿)', name: '眨眼小花', color: '#C85A4B', bg: '#FDF7EC' },
  { id: 'star-row', text: '☆ ★ ☆ ★ ☆', name: '星星字符排', color: '#D49A2A' },
  { id: 'heart-333', text: '<333*', name: '薄荷 <333*', color: '#52D4A0', bg: '#1F2A26' },
]

export const ASCII_STICKERS: StickerItem[] = ASCII_SPECS.map((a) => ({
  id: `ascii-${a.id}`,
  name: a.name,
  category: 'ascii',
  featured: a.id === 'rec' || a.id === 'heart-333',
  src: svgUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 78">
      ${a.bg ? `<rect x="8" y="10" width="244" height="58" rx="12" fill="${a.bg}" stroke="${a.color}" stroke-opacity="0.3" stroke-width="2"/>` : ''}
      <text x="130" y="48" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="23" fill="${a.color}">${a.text.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&/g, '&amp;')}</text>
    </svg>
  `),
}))
