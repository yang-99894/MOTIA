/**
 * 官方内置素材注册表（Asset Registry）
 *
 * 后续上新方式：
 * 1. 把透明 PNG 贴纸放入 public/assets/stickers/ 并在 OFFICIAL_STICKERS 中添加一项（src: '/assets/stickers/xxx.png'）
 * 2. 把底纹图放入 public/assets/backgrounds/ 并在 OFFICIAL_BACKGROUNDS 中添加一项（imageUrl: '/assets/backgrounds/xxx.jpg'）
 * 3. 把相框图放入 public/assets/frames/ 并在 OFFICIAL_FRAMES 中登记即可
 */

import type { FrameStyleId } from '../types'

export interface BackgroundAsset {
  id: string
  name: string
  category: 'solid' | 'paper' | 'plaid' | 'gradient' | 'custom'
  previewColor: string
  pattern?:
    | 'solid'
    | 'grid'
    | 'dots'
    | 'lined'
    | 'red-plaid'
    | 'green-plaid'
    | 'oat-gingham'
    | 'gradient-butter'
    | 'gradient-blush'
    | 'gradient-mint'
  accentColor?: string
  imageUrl?: string
}

export interface StickerAsset {
  id: string
  name: string
  category: 'tape' | 'decor' | 'stamp'
  src: string
}

export interface FrameAsset {
  id: FrameStyleId
  name: string
  description: string
}

const svgToDataUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`

export const OFFICIAL_BACKGROUNDS: BackgroundAsset[] = [
  { id: 'cream-oat', name: '燕麦奶油', category: 'solid', previewColor: '#F7F1E5', pattern: 'solid' },
  { id: 'cream-white', name: '暖白相纸', category: 'solid', previewColor: '#FDFBF7', pattern: 'solid' },
  { id: 'butter-yellow', name: '黄油浅黄', category: 'solid', previewColor: '#FAF0C5', pattern: 'solid' },
  { id: 'glacier-blue', name: '海盐冰蓝', category: 'solid', previewColor: '#CBEBF7', pattern: 'solid' },
  { id: 'blush-pink', name: '蜜桃奶霜', category: 'solid', previewColor: '#F6DFE1', pattern: 'solid' },
  { id: 'matcha-mint', name: '抹茶薄荷', category: 'solid', previewColor: '#DCECE2', pattern: 'solid' },
  { id: 'cocoa-latte', name: '焦糖拿铁', category: 'solid', previewColor: '#DFC9B1', pattern: 'solid' },
  { id: 'paper-grid', name: '手帐方格', category: 'paper', previewColor: '#FBF7EE', accentColor: '#E1D5C1', pattern: 'grid' },
  { id: 'paper-dots', name: '点阵手帐', category: 'paper', previewColor: '#FAF6EE', accentColor: '#C9B9A2', pattern: 'dots' },
  { id: 'paper-lined', name: '横线信纸', category: 'paper', previewColor: '#FCF9F2', accentColor: '#DFD2BD', pattern: 'lined' },
  { id: 'red-plaid', name: '圣诞红格', category: 'plaid', previewColor: '#9E2A2B', accentColor: '#D6706E', pattern: 'red-plaid' },
  { id: 'green-plaid', name: '复古绿格', category: 'plaid', previewColor: '#2E5641', accentColor: '#8BB19A', pattern: 'green-plaid' },
  { id: 'oat-gingham', name: '奶咖格纹', category: 'plaid', previewColor: '#EFE4D2', accentColor: '#D5C0A2', pattern: 'oat-gingham' },
  { id: 'grad-butter', name: '落日黄油', category: 'gradient', previewColor: '#FCE8C5', pattern: 'gradient-butter' },
  { id: 'grad-blush', name: '草莓牛奶', category: 'gradient', previewColor: '#F8DAE2', pattern: 'gradient-blush' },
  { id: 'grad-mint', name: '薄荷苏打', category: 'gradient', previewColor: '#D2EFEA', pattern: 'gradient-mint' },
]

export const OFFICIAL_FRAMES: FrameAsset[] = [
  { id: 'none', name: '无边框', description: '原图直接贴合' },
  { id: 'polaroid', name: '拍立得', description: '经典宽底留白相纸' },
  { id: 'film', name: '复古胶片', description: '暗边齿孔胶片感' },
  { id: 'minimal-mat', name: '美术馆留白', description: '精致四周画框白边' },
  { id: 'rounded-shadow', name: '奶油卡片', description: '大圆角柔和投影' },
  { id: 'lace', name: '蕾丝花边', description: '复古波浪花边相框' },
  { id: 'plaid', name: '格子相框', description: '圣诞/手帐风红绿格边' },
]

export const OFFICIAL_STICKERS: StickerAsset[] = [
  // --- 胶带类 ---
  {
    id: 'tape-cream',
    name: '和纸米白胶带',
    category: 'tape',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72">
        <path d="M12 10 L248 8 L242 22 L250 38 L243 52 L249 64 L10 62 L18 48 L9 34 L17 20 Z" fill="#EFE4CC" fill-opacity="0.88" stroke="#DCCBA8" stroke-width="2"/>
        <line x1="20" y1="24" x2="238" y2="24" stroke="#E0CFAF" stroke-width="2" stroke-dasharray="6 6"/>
        <line x1="20" y1="48" x2="238" y2="48" stroke="#E0CFAF" stroke-width="2" stroke-dasharray="6 6"/>
      </svg>
    `),
  },
  {
    id: 'tape-blush',
    name: '蜜桃格纹胶带',
    category: 'tape',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72">
        <defs>
          <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#F5D3D6"/>
            <rect width="10" height="20" fill="#EBB4BA" fill-opacity="0.45"/>
            <rect width="20" height="10" fill="#EBB4BA" fill-opacity="0.45"/>
          </pattern>
        </defs>
        <path d="M10 10 L250 10 L244 26 L252 40 L245 54 L250 64 L10 64 L16 50 L8 36 L15 22 Z" fill="url(#g)" fill-opacity="0.92"/>
      </svg>
    `),
  },
  {
    id: 'tape-mint',
    name: '薄荷星点胶带',
    category: 'tape',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72">
        <path d="M12 12 L248 10 L242 26 L250 40 L243 56 L248 64 L12 62 L18 46 L10 34 L16 20 Z" fill="#C9E8DF" fill-opacity="0.9"/>
        <circle cx="52" cy="36" r="5" fill="#FFFDF8"/>
        <circle cx="96" cy="28" r="4" fill="#FFFDF8"/>
        <circle cx="136" cy="42" r="5" fill="#FFFDF8"/>
        <circle cx="178" cy="30" r="4" fill="#FFFDF8"/>
        <circle cx="214" cy="40" r="5" fill="#FFFDF8"/>
      </svg>
    `),
  },
  {
    id: 'tape-red-plaid',
    name: '红格圣诞胶带',
    category: 'tape',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72">
        <defs>
          <pattern id="rp" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#A62C2B"/>
            <rect width="8" height="24" fill="#7D1E1E" fill-opacity="0.55"/>
            <rect width="24" height="8" fill="#7D1E1E" fill-opacity="0.55"/>
            <line x1="16" y1="0" x2="16" y2="24" stroke="#EBC37E" stroke-width="1.5"/>
            <line x1="0" y1="16" x2="24" y2="16" stroke="#EBC37E" stroke-width="1.5"/>
          </pattern>
        </defs>
        <path d="M10 10 L250 10 L244 26 L252 40 L244 54 L250 64 L10 64 L16 50 L8 36 L16 22 Z" fill="url(#rp)" fill-opacity="0.94"/>
      </svg>
    `),
  },

  // --- 装饰类 ---
  {
    id: 'decor-red-bow',
    name: '复古丝绒蝴蝶结',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160">
        <path d="M98 78 C70 30, 18 28, 22 72 C24 102, 68 98, 96 82 Z" fill="#9E212B" stroke="#6E1118" stroke-width="3"/>
        <path d="M102 78 C130 30, 182 28, 178 72 C176 102, 132 98, 104 82 Z" fill="#B52B36" stroke="#6E1118" stroke-width="3"/>
        <path d="M92 84 C74 114, 54 134, 42 148 L66 144 L86 116 Z" fill="#8C1A23" stroke="#6E1118" stroke-width="2.5"/>
        <path d="M108 84 C126 114, 146 134, 158 148 L134 144 L114 116 Z" fill="#9E212B" stroke="#6E1118" stroke-width="2.5"/>
        <ellipse cx="100" cy="80" rx="16" ry="13" fill="#C93B47" stroke="#6E1118" stroke-width="3"/>
        <path d="M46 66 C58 58, 72 62, 82 72" stroke="#E27B84" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M154 66 C142 58, 128 62, 118 72" stroke="#E27B84" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'decor-cream-bow',
    name: '奶油缎带蝴蝶结',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160">
        <path d="M98 78 C68 32, 20 34, 24 72 C28 100, 72 96, 96 82 Z" fill="#F8EFE0" stroke="#CBB79B" stroke-width="3"/>
        <path d="M102 78 C132 32, 180 34, 176 72 C172 100, 128 96, 104 82 Z" fill="#FDF8EE" stroke="#CBB79B" stroke-width="3"/>
        <path d="M92 84 L54 144 L76 142 L94 106 Z" fill="#EFE2CE" stroke="#CBB79B" stroke-width="2.5"/>
        <path d="M108 84 L146 144 L124 142 L106 106 Z" fill="#F5EBDB" stroke="#CBB79B" stroke-width="2.5"/>
        <ellipse cx="100" cy="80" rx="15" ry="12" fill="#FFFDF8" stroke="#CBB79B" stroke-width="3"/>
      </svg>
    `),
  },
  {
    id: 'decor-sparkle',
    name: '闪亮星星',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 12 Q84 74 148 80 Q84 86 80 148 Q76 86 12 80 Q76 74 80 12 Z" fill="#F7D87C" stroke="#D5A83B" stroke-width="3"/>
        <path d="M126 24 Q128 40 144 42 Q128 44 126 60 Q124 44 108 42 Q124 40 126 24 Z" fill="#FFF7DA" stroke="#D5A83B" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'decor-gem-heart',
    name: '粉钻爱心',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 138 C34 108, 16 74, 24 48 C32 24, 62 24, 80 46 C98 24, 128 24, 136 48 C144 74, 126 108, 80 138 Z" fill="#F29EB6" stroke="#C96482" stroke-width="3"/>
        <polygon points="80,58 110,56 120,76 80,118 40,76 50,56" fill="#FBD0DC" fill-opacity="0.65"/>
        <line x1="80" y1="46" x2="80" y2="136" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2"/>
        <line x1="36" y1="68" x2="124" y2="68" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2"/>
      </svg>
    `),
  },
  {
    id: 'decor-clover',
    name: '幸运四叶草',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <circle cx="62" cy="58" r="24" fill="#8CC49E" stroke="#538D67" stroke-width="3"/>
        <circle cx="98" cy="58" r="24" fill="#9BD0AC" stroke="#538D67" stroke-width="3"/>
        <circle cx="62" cy="94" r="24" fill="#9BD0AC" stroke="#538D67" stroke-width="3"/>
        <circle cx="98" cy="94" r="24" fill="#8CC49E" stroke="#538D67" stroke-width="3"/>
        <path d="M80 94 Q84 128 106 144" stroke="#538D67" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="80" cy="76" r="7" fill="#E9F5EC"/>
      </svg>
    `),
  },
  {
    id: 'decor-daisy',
    name: '奶油小雏菊',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <g fill="#FFFDF8" stroke="#D8CCB8" stroke-width="2.5">
          <ellipse cx="80" cy="36" rx="14" ry="26"/>
          <ellipse cx="80" cy="124" rx="14" ry="26"/>
          <ellipse cx="36" cy="80" rx="26" ry="14"/>
          <ellipse cx="124" cy="80" rx="26" ry="14"/>
          <ellipse cx="48" cy="48" rx="14" ry="24" transform="rotate(-45 48 48)"/>
          <ellipse cx="112" cy="112" rx="14" ry="24" transform="rotate(-45 112 112)"/>
          <ellipse cx="112" cy="48" rx="14" ry="24" transform="rotate(45 112 48)"/>
          <ellipse cx="48" cy="112" rx="14" ry="24" transform="rotate(45 48 112)"/>
        </g>
        <circle cx="80" cy="80" r="20" fill="#F5CD6B" stroke="#D8A73A" stroke-width="2.5"/>
      </svg>
    `),
  },
  {
    id: 'decor-bear',
    name: '奶酪小熊贴纸',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <circle cx="52" cy="52" r="24" fill="#D9B48F" stroke="#FFFDF8" stroke-width="8"/>
        <circle cx="128" cy="52" r="24" fill="#D9B48F" stroke="#FFFDF8" stroke-width="8"/>
        <circle cx="90" cy="96" r="56" fill="#E3C19D" stroke="#FFFDF8" stroke-width="8"/>
        <circle cx="52" cy="52" r="12" fill="#F4DFC8"/>
        <circle cx="128" cy="52" r="12" fill="#F4DFC8"/>
        <ellipse cx="90" cy="108" rx="22" ry="16" fill="#FAF0E2"/>
        <circle cx="70" cy="88" r="5" fill="#3E322A"/>
        <circle cx="110" cy="88" r="5" fill="#3E322A"/>
        <ellipse cx="90" cy="101" rx="6" ry="4.5" fill="#4A392E"/>
        <circle cx="56" cy="104" r="7" fill="#F2B8BE" fill-opacity="0.7"/>
        <circle cx="124" cy="104" r="7" fill="#F2B8BE" fill-opacity="0.7"/>
      </svg>
    `),
  },
  {
    id: 'decor-postage',
    name: '复古邮票',
    category: 'decor',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 210">
        <rect x="14" y="14" width="152" height="182" rx="6" fill="#FAF4E8" stroke="#C8B496" stroke-width="4" stroke-dasharray="10 6"/>
        <rect x="28" y="28" width="124" height="154" fill="#E8D8C3"/>
        <circle cx="90" cy="92" r="34" fill="#F8E7C8" stroke="#B99976" stroke-width="2"/>
        <text x="90" y="99" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#6E5238">AIR MAIL</text>
        <text x="90" y="162" text-anchor="middle" font-family="monospace" font-size="14" fill="#7D6249">NO. 2026</text>
      </svg>
    `),
  },

  // --- 标签与印章 ---
  {
    id: 'stamp-daily',
    name: 'Daily Plog 标签',
    category: 'stamp',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84">
        <rect x="8" y="10" width="224" height="64" rx="32" fill="#FFFDF8" stroke="#2F2A26" stroke-width="3"/>
        <text x="120" y="51" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="26" fill="#2F2A26">✦ DAILY PLOG ✦</text>
      </svg>
    `),
  },
  {
    id: 'stamp-lucky',
    name: 'Lucky Day 椭圆章',
    category: 'stamp',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110">
        <ellipse cx="110" cy="55" rx="98" ry="44" fill="none" stroke="#B84A4A" stroke-width="3.5"/>
        <ellipse cx="110" cy="55" rx="88" ry="35" fill="none" stroke="#B84A4A" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="110" y="52" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="22" fill="#B84A4A">LUCKY DAY</text>
        <text x="110" y="74" text-anchor="middle" font-family="monospace" font-size="13" fill="#B84A4A">MOTIA CREATIVE</text>
      </svg>
    `),
  },
  {
    id: 'stamp-ticket',
    name: '电影纪念票根',
    category: 'stamp',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 110">
        <path d="M16 14 H244 V40 A15 15 0 0 0 244 70 V96 H16 V70 A15 15 0 0 0 16 40 Z" fill="#F9EBC8" stroke="#C9A86A" stroke-width="3"/>
        <line x1="74" y1="20" x2="74" y2="90" stroke="#C9A86A" stroke-width="2" stroke-dasharray="5 5"/>
        <text x="45" y="61" text-anchor="middle" font-family="monospace" font-weight="700" font-size="16" fill="#7D5D28">01</text>
        <text x="160" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="22" fill="#5A431D">MEMORY TICKET</text>
        <text x="160" y="74" text-anchor="middle" font-family="monospace" font-size="13" fill="#8A6A34">ADMIT ONE · SWEET TIME</text>
      </svg>
    `),
  },
  {
    id: 'stamp-date',
    name: '胶片时间戳',
    category: 'stamp',
    src: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 68">
        <rect x="6" y="6" width="228" height="56" rx="10" fill="#2B2623" fill-opacity="0.82"/>
        <text x="120" y="43" text-anchor="middle" font-family="monospace" font-weight="700" font-size="24" letter-spacing="3" fill="#FF9D42">'26 12 16</text>
      </svg>
    `),
  },
]

/**
 * Draw any official background (solid, paper, plaid, gradient) onto a 2D Canvas.
 */
export function drawBackgroundOnCanvas(
  ctx: CanvasRenderingContext2D,
  bgId: string,
  width: number,
  height: number,
  customBgImg?: HTMLImageElement | null
) {
  if (customBgImg) {
    const scale = Math.max(width / customBgImg.width, height / customBgImg.height)
    const dw = customBgImg.width * scale
    const dh = customBgImg.height * scale
    ctx.drawImage(customBgImg, (width - dw) / 2, (height - dh) / 2, dw, dh)
    return
  }

  const bg = OFFICIAL_BACKGROUNDS.find((b) => b.id === bgId) || OFFICIAL_BACKGROUNDS[0]

  ctx.save()
  if (bg.pattern === 'gradient-butter') {
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#FFF8E3')
    grad.addColorStop(0.5, '#FBE6C2')
    grad.addColorStop(1, '#F5D5B8')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)
  } else if (bg.pattern === 'gradient-blush') {
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#FFF3F5')
    grad.addColorStop(0.5, '#F7DCE4')
    grad.addColorStop(1, '#EED6E8')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)
  } else if (bg.pattern === 'gradient-mint') {
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#F1FAF7')
    grad.addColorStop(0.5, '#D4F0E8')
    grad.addColorStop(1, '#D7E7F7')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)
  } else {
    ctx.fillStyle = bg.previewColor
    ctx.fillRect(0, 0, width, height)
  }

  if (bg.pattern === 'grid') {
    const step = Math.max(28, Math.round(Math.min(width, height) / 24))
    ctx.strokeStyle = bg.accentColor || '#E1D5C1'
    ctx.lineWidth = Math.max(1, width / 900)
    ctx.beginPath()
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
    }
    ctx.stroke()
  } else if (bg.pattern === 'dots') {
    const step = Math.max(26, Math.round(Math.min(width, height) / 26))
    ctx.fillStyle = bg.accentColor || '#C9B9A2'
    const r = Math.max(1.5, width / 650)
    for (let x = step / 2; x < width; x += step) {
      for (let y = step / 2; y < height; y += step) {
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  } else if (bg.pattern === 'lined') {
    const step = Math.max(36, Math.round(height / 24))
    ctx.strokeStyle = bg.accentColor || '#DFD2BD'
    ctx.lineWidth = Math.max(1, width / 850)
    ctx.beginPath()
    for (let y = step; y < height; y += step) {
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
    }
    ctx.stroke()
  } else if (bg.pattern === 'red-plaid' || bg.pattern === 'green-plaid' || bg.pattern === 'oat-gingham') {
    const tile = Math.max(72, Math.round(Math.min(width, height) / 7))
    const stripe = tile * 0.34
    const isRed = bg.pattern === 'red-plaid'
    const isGreen = bg.pattern === 'green-plaid'

    ctx.fillStyle = isRed
      ? 'rgba(122, 22, 24, 0.42)'
      : isGreen
        ? 'rgba(24, 54, 38, 0.42)'
        : 'rgba(213, 192, 162, 0.38)'

    for (let x = 0; x < width; x += tile) {
      ctx.fillRect(x, 0, stripe, height)
    }
    for (let y = 0; y < height; y += tile) {
      ctx.fillRect(0, y, width, stripe)
    }

    // Fine woven accent lines
    ctx.strokeStyle = isRed
      ? 'rgba(240, 178, 166, 0.45)'
      : isGreen
        ? 'rgba(182, 214, 192, 0.42)'
        : 'rgba(255, 252, 245, 0.55)'
    ctx.lineWidth = Math.max(1.5, tile * 0.03)
    ctx.beginPath()
    for (let x = tile * 0.68; x < width; x += tile) {
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
    }
    for (let y = tile * 0.68; y < height; y += tile) {
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
    }
    ctx.stroke()
  }

  ctx.restore()
}
