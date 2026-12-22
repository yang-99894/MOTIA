import type { BackgroundConfig, GradientDirection } from '../types'

// =========================================================================
// 1. 48 SOLID COLOR PRESETS (Exact match to reference screenshots 1-4)
// =========================================================================
export const SOLID_COLORS: { hex: string; name: string }[] = [
  // Row 1
  { hex: '#FFFFFF', name: '纯白' },
  { hex: '#000000', name: '纯黑' },
  { hex: '#DCDCDC', name: '浅灰' },
  { hex: '#8A8A8A', name: '中灰' },
  { hex: '#FDF3B8', name: '奶黄' },
  { hex: '#F7CE9E', name: '杏仁奶' },
  // Row 2
  { hex: '#FCE98A', name: '柠檬黄' },
  { hex: '#FBC889', name: '蜜杏黄' },
  { hex: '#F9B08A', name: '柔珊瑚' },
  { hex: '#F5A21E', name: '橘子汽水' },
  { hex: '#DFEEFA', name: '冰川蓝' },
  { hex: '#EAF9D8', name: '嫩芽绿' },
  // Row 3
  { hex: '#FD836E', name: '西柚橘' },
  { hex: '#FD93BA', name: '甜心粉' },
  { hex: '#A9242A', name: '复古红' },
  { hex: '#FC5B5D', name: '草莓红' },
  { hex: '#FD2E7E', name: '芭比玫红' },
  { hex: '#D11D59', name: '树莓红' },
  // Row 4
  { hex: '#C99AF9', name: '香芋紫' },
  { hex: '#9E3CFA', name: '电光紫' },
  { hex: '#9FEAFD', name: '晴空青' },
  { hex: '#35CCF9', name: '海盐蓝' },
  { hex: '#499CD7', name: '澄海蓝' },
  { hex: '#2A64F5', name: '克莱因蓝' },
  // Row 5
  { hex: '#AC4953', name: '干枯玫瑰' },
  { hex: '#CB9A55', name: '焦糖卡其' },
  { hex: '#D4C380', name: '亚麻金' },
  { hex: '#FEF8B7', name: '浅奶油黄' },
  { hex: '#D9DFAA', name: '开心果绿' },
  { hex: '#D6CE98', name: '燕麦沙' },
  // Row 6
  { hex: '#A3B474', name: '牛油果绿' },
  { hex: '#82B66E', name: '青草绿' },
  { hex: '#B8F2B9', name: '薄荷冰绿' },
  { hex: '#608952', name: '森林苔绿' },
  { hex: '#596539', name: '复古橄榄' },
  { hex: '#326869', name: '松石深青' },
  // Row 7
  { hex: '#2F5E85', name: '牛仔蓝' },
  { hex: '#4C7A8C', name: '雾霾青' },
  { hex: '#4A657A', name: '莫兰迪灰蓝' },
  { hex: '#3A619B', name: '学院藏蓝' },
  { hex: '#9ED1D6', name: '浅灰薄荷' },
  { hex: '#9BEAFD', name: '冰透天蓝' },
  // Row 8
  { hex: '#A7D8DF', name: '海风蓝' },
  { hex: '#B1C6D3', name: '浅雾蓝' },
  { hex: '#A7C1EB', name: '矢车菊蓝' },
  { hex: '#B2B5D7', name: '丁香灰紫' },
  { hex: '#A893D1', name: '藕荷紫' },
  { hex: '#D7BCE7', name: '浅薰衣草' },
  // Row 9
  { hex: '#B99E9A', name: '奶咖藕粉' },
  { hex: '#FAD4E1', name: '樱花奶霜' },
  { hex: '#EA9EB8', name: '蜜桃粉' },
  { hex: '#6E1622', name: '酒红丝绒' },
  { hex: '#6B211E', name: '勃艮第棕' },
  { hex: '#422A16', name: '深焙咖啡' },
]

// =========================================================================
// 2. 12 GRADIENT PRESETS (Exact match to reference screenshot 5)
// =========================================================================
export interface GradientPreset {
  id: string
  name: string
  color1: string
  color2: string
  direction: GradientDirection
  transition: number
}

export const GRADIENT_PRESETS: GradientPreset[] = [
  { id: 'g-sakura', name: '粉紫樱花', color1: '#F9A9A9', color2: '#DFC0E8', direction: 'to-bottom', transition: 80 },
  { id: 'g-ice', name: '冰雪晴空', color1: '#FFFFFF', color2: '#B5DCFF', direction: 'to-bottom', transition: 80 },
  { id: 'g-neon', name: '蓝紫霓虹', color1: '#2899DB', color2: '#9E5BE5', direction: 'to-bottom', transition: 80 },
  { id: 'g-lime', name: '薄荷青柠', color1: '#C3FAD4', color2: '#F5FCA8', direction: 'to-bottom', transition: 80 },
  { id: 'g-sky', name: '晴空湛蓝', color1: '#86F3FF', color2: '#5578FF', direction: 'to-bottom', transition: 80 },
  { id: 'g-dusk', name: '暮色晚霞', color1: '#6D75D9', color2: '#EFA697', direction: 'to-bottom', transition: 80 },
  { id: 'g-peach', name: '蜜桃奶霜', color1: '#FAF4DF', color2: '#DC8592', direction: 'to-bottom', transition: 80 },
  { id: 'g-taro', name: '香芋奶油', color1: '#FCF6E3', color2: '#D9BAFA', direction: 'to-bottom', transition: 80 },
  { id: 'g-summer', name: '青柠盛夏', color1: '#E9EF68', color2: '#69DF5D', direction: 'to-bottom', transition: 80 },
  { id: 'g-matcha', name: '抹茶蜜桃', color1: '#DCF9DA', color2: '#F6CECE', direction: 'to-bottom', transition: 80 },
  { id: 'g-dream', name: '甜紫暖黄', color1: '#EBC3F5', color2: '#FFF4B0', direction: 'to-right', transition: 80 },
  { id: 'g-sunset', name: '落日橘红', color1: '#FA593C', color2: '#FBD889', direction: 'to-right', transition: 80 },
]

// =========================================================================
// 3. 41 HD PROCEDURAL MATERIAL TEXTURES (Exact match to screenshots 10-15)
// =========================================================================
export interface MaterialPreset {
  id: string
  name: string
}

export const MATERIAL_PRESETS: MaterialPreset[] = [
  // Row 1 (Screenshot 10)
  { id: 'mat-paper-fine', name: '细腻白纸' },
  { id: 'mat-paper-smooth', name: '柔白相纸' },
  { id: 'mat-paper-ivory', name: '象牙肌理纸' },
  { id: 'mat-leather-charcoal', name: '炭灰皮革' },
  // Row 2 (Screenshot 10 - Plaids)
  { id: 'mat-plaid-cream-red', name: '米白红线格' },
  { id: 'mat-plaid-xmas-classic', name: '红绿圣诞格' },
  { id: 'mat-plaid-red-fabric', name: '圣诞红格布' },
  { id: 'mat-plaid-red-gold', name: '深红细线格' },
  // Row 3 (Screenshot 10 - Stripes & Holiday)
  { id: 'mat-stripe-xmas-green', name: '红绿竖条纹' },
  { id: 'mat-stripe-red-cream', name: '红白竖条纹' },
  { id: 'mat-pattern-xmas-tree', name: '圣诞树星点' },
  { id: 'mat-plaid-green-tartan', name: '墨绿格纹布' },
  // Row 4 (Screenshot 11 - Leather & Vintage Dark Film)
  { id: 'mat-leather-brown', name: '焦糖复古皮' },
  { id: 'mat-film-dust-dark', name: '暗黑划痕胶片' },
  { id: 'mat-film-dust-black', name: '黑底微尘' },
  { id: 'mat-film-fold-black', name: '暗黑折痕纸' },
  // Row 5 (Screenshot 11 - Notebooks & Watercolor Papers)
  { id: 'mat-notebook-grid', name: '蓝线方格纸' },
  { id: 'mat-notebook-lined', name: '经典横线纸' },
  { id: 'mat-paper-rough-white', name: '粗纹水彩白纸' },
  { id: 'mat-paper-cream-felt', name: '暖奶羊皮纸' },
  // Row 6 (Screenshot 11 - Canvas, Kraft & Starry Gradients)
  { id: 'mat-paper-grey-canvas', name: '浅灰画布纹' },
  { id: 'mat-paper-kraft', name: '燕麦牛皮纸' },
  { id: 'mat-starry-red', name: '红棕微星纸' },
  { id: 'mat-starry-green', name: '森林微星纸' },
  // Row 7 (Screenshot 14 - Shimmer & Pastel Glitter)
  { id: 'mat-glitter-pink', name: '玫瑰闪粉纸' },
  { id: 'mat-glitter-purple', name: '香芋闪粉纸' },
  { id: 'mat-glitter-mint', name: '薄荷细闪纸' },
  { id: 'mat-glitter-blush', name: '樱花细闪纸' },
  // Row 8 (Screenshot 14 - Apricot, Sky, Peach, Sparkle Black)
  { id: 'mat-glitter-apricot', name: '杏金闪粉纸' },
  { id: 'mat-soft-sky', name: '雾感天蓝纸' },
  { id: 'mat-soft-peach', name: '雾感暖橘纸' },
  { id: 'mat-paper-cool-white', name: '冷白卡纸' },
  // Row 9 (Screenshot 14-15 - Playful Polka Dots & Cute Patterns)
  { id: 'mat-dots-blue', name: '白底蓝波点' },
  { id: 'mat-stars-yellow', name: '奶黄四角星' },
  { id: 'mat-plus-green', name: '抹茶小加号' },
  { id: 'mat-dots-pink-black', name: '粉底黑波点' },
  // Row 10 (Screenshot 15 - Sakura, Plaster, Black/Pink/Charcoal/Red Dots)
  { id: 'mat-sakura-pink', name: '樱花瓣粉纸' },
  { id: 'mat-paper-plaster', name: '浅灰肌理纸' },
  { id: 'mat-dots-black-white', name: '黑底白波点' },
  { id: 'mat-heart-pink', name: '粉底波点爱心' },
  { id: 'mat-dots-charcoal', name: '炭灰小圆点' },
  { id: 'mat-dots-red-white', name: '复古红白波点' },
  { id: 'mat-dots-burgundy-cream', name: '酒红奶油波点' },
  { id: 'mat-dots-cocoa-white', name: '摩卡棕白波点' },
  { id: 'mat-corduroy-navy', name: '午夜蓝灯芯绒' },
  { id: 'mat-stripe-sky-cream', name: '海盐蓝竖条纹' },
  { id: 'mat-indigo-cyanotype', name: '苍山蓝染肌理' },
  { id: 'mat-celadon-rice', name: '天青宣纸肌理' },
]

// Seeded helper for deterministic grain/texture patterns
function seededRand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function addFineGrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity = 0.04,
  warm = false,
  sparkle = false,
  seed = 42
) {
  const tile = 128
  const off = document.createElement('canvas')
  off.width = tile
  off.height = tile
  const octx = off.getContext('2d')!
  const rand = seededRand(seed)
  const img = octx.createImageData(tile, tile)
  const d = img.data

  for (let i = 0; i < d.length; i += 4) {
    const v = rand()
    if (sparkle && v > 0.965) {
      d[i] = 255
      d[i + 1] = 255
      d[i + 2] = 255
      d[i + 3] = Math.round(140 + rand() * 100)
    } else {
      const dark = v < 0.5
      d[i] = dark ? (warm ? 90 : 30) : 255
      d[i + 1] = dark ? (warm ? 72 : 30) : 252
      d[i + 2] = dark ? (warm ? 55 : 30) : 246
      d[i + 3] = Math.round(rand() * 255 * intensity)
    }
  }
  octx.putImageData(img, 0, 0)
  const pat = ctx.createPattern(off, 'repeat')
  if (pat) {
    ctx.save()
    ctx.fillStyle = pat
    ctx.fillRect(0, 0, w, h)
    ctx.restore()
  }
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.save()
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(cx, cy - r)
  ctx.quadraticCurveTo(cx + r * 0.14, cy - r * 0.14, cx + r, cy)
  ctx.quadraticCurveTo(cx + r * 0.14, cy + r * 0.14, cx, cy + r)
  ctx.quadraticCurveTo(cx - r * 0.14, cy + r * 0.14, cx - r, cy)
  ctx.quadraticCurveTo(cx - r * 0.14, cy - r * 0.14, cx, cy - r)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawTinyHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  color: string
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, s * 0.72)
  ctx.bezierCurveTo(-s * 1.05, s * 0.1, -s * 0.95, -s * 0.78, 0, -s * 0.28)
  ctx.bezierCurveTo(s * 0.95, -s * 0.78, s * 1.05, s * 0.1, 0, s * 0.72)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawSakuraFlower(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  rot: number
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(rot)
  ctx.fillStyle = '#FFF5F8'
  for (let i = 0; i < 5; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI * 2) / 5)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.bezierCurveTo(-r * 0.42, -r * 0.45, -r * 0.34, -r * 1.02, -r * 0.08, -r * 0.92)
    ctx.lineTo(0, -r * 0.75)
    ctx.lineTo(r * 0.08, -r * 0.92)
    ctx.bezierCurveTo(r * 0.34, -r * 1.02, r * 0.42, -r * 0.45, 0, 0)
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = '#F6B8C9'
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function drawGradientBackground(
  ctx: CanvasRenderingContext2D,
  color1: string,
  color2: string,
  direction: GradientDirection,
  transition: number,
  w: number,
  h: number
) {
  ctx.save()
  // Map transition (0..100) to stop spread around midpoint 0.5
  const spread = Math.max(0.04, (transition / 100) * 0.5)
  const stop1 = Math.max(0, 0.5 - spread)
  const stop2 = Math.min(1, 0.5 + spread)

  if (direction === 'conic') {
    if (typeof ctx.createConicGradient === 'function') {
      const grad = ctx.createConicGradient(0, w / 2, h / 2)
      grad.addColorStop(0, color1)
      grad.addColorStop(0.5, color2)
      grad.addColorStop(1, color1)
      ctx.fillStyle = grad
    } else {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) * 0.55)
      grad.addColorStop(stop1, color1)
      grad.addColorStop(stop2, color2)
      ctx.fillStyle = grad
    }
  } else {
    let x0 = 0
    let y0 = 0
    let x1 = 0
    let y1 = h
    if (direction === 'to-bottom-right') {
      x0 = 0
      y0 = 0
      x1 = w
      y1 = h
    } else if (direction === 'to-bottom-left') {
      x0 = w
      y0 = 0
      x1 = 0
      y1 = h
    } else if (direction === 'to-right') {
      x0 = 0
      y0 = 0
      x1 = w
      y1 = 0
    }
    const grad = ctx.createLinearGradient(x0, y0, x1, y1)
    grad.addColorStop(stop1, color1)
    grad.addColorStop(stop2, color2)
    ctx.fillStyle = grad
  }

  ctx.fillRect(0, 0, w, h)
  ctx.restore()
}

export function drawMaterialBackground(
  ctx: CanvasRenderingContext2D,
  materialId: string,
  w: number,
  h: number
) {
  const unit = Math.max(48, Math.round(Math.min(w, h) / 6))
  ctx.save()

  switch (materialId) {
    case 'mat-paper-fine':
      ctx.fillStyle = '#EBEBEB'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.08, false, false, 11)
      break

    case 'mat-paper-smooth':
      ctx.fillStyle = '#F5F5F5'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.03, false, false, 12)
      break

    case 'mat-paper-ivory':
      ctx.fillStyle = '#EFECE7'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.06, true, false, 13)
      break

    case 'mat-leather-charcoal': {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#5E6062')
      grad.addColorStop(1, '#4C4E50')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.11, false, false, 14)
      break
    }

    case 'mat-leather-brown': {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#964724')
      grad.addColorStop(1, '#783418')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.14, true, false, 15)
      break
    }

    case 'mat-film-dust-dark':
    case 'mat-film-dust-black':
    case 'mat-film-fold-black': {
      ctx.fillStyle = materialId === 'mat-film-dust-dark' ? '#191B1C' : '#0A0B0C'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.09, false, false, 16)
      const rand = seededRand(materialId === 'mat-film-fold-black' ? 91 : 73)
      // Vertical subtle scratches
      ctx.strokeStyle = 'rgba(255,255,255,0.14)'
      ctx.lineWidth = Math.max(1, w / 900)
      const lineCount = materialId === 'mat-film-fold-black' ? 3 : 8
      for (let i = 0; i < lineCount; i++) {
        const lx = rand() * w
        ctx.beginPath()
        ctx.moveTo(lx, 0)
        ctx.lineTo(lx + (rand() - 0.5) * 6, h)
        ctx.stroke()
      }
      if (materialId === 'mat-film-fold-black') {
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'
        ctx.beginPath()
        ctx.moveTo(0, h * 0.84)
        ctx.lineTo(w, h * 0.84)
        ctx.stroke()
      }
      // White vintage dust specks
      ctx.fillStyle = 'rgba(255,255,255,0.45)'
      const speckCount = Math.round((w * h) / 22000) + 18
      for (let i = 0; i < speckCount; i++) {
        ctx.beginPath()
        ctx.arc(rand() * w, rand() * h, 0.7 + rand() * 1.4, 0, Math.PI * 2)
        ctx.fill()
      }
      break
    }

    case 'mat-plaid-cream-red': {
      ctx.fillStyle = '#EFE7D4'
      ctx.fillRect(0, 0, w, h)
      const t = unit * 1.4
      ctx.fillStyle = 'rgba(138, 30, 34, 0.86)'
      for (let x = t * 0.45; x < w; x += t) {
        ctx.fillRect(x, 0, t * 0.07, h)
      }
      for (let y = t * 0.45; y < h; y += t) {
        ctx.fillRect(0, y, w, t * 0.07)
      }
      ctx.strokeStyle = 'rgba(138, 30, 34, 0.42)'
      ctx.lineWidth = Math.max(1.5, t * 0.02)
      for (let x = t * 0.36; x < w; x += t) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.moveTo(x + t * 0.25, 0)
        ctx.lineTo(x + t * 0.25, h)
        ctx.stroke()
      }
      for (let y = t * 0.36; y < h; y += t) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.moveTo(0, y + t * 0.25)
        ctx.lineTo(w, y + t * 0.25)
        ctx.stroke()
      }
      addFineGrain(ctx, w, h, 0.07, true, false, 21)
      break
    }

    case 'mat-plaid-xmas-classic': {
      ctx.fillStyle = '#EAE2CF'
      ctx.fillRect(0, 0, w, h)
      const t = unit * 1.4
      const bw = t * 0.22
      // Green bands
      ctx.fillStyle = 'rgba(42, 92, 59, 0.65)'
      for (let x = 0; x < w; x += t) ctx.fillRect(x + t * 0.52, 0, bw, h)
      for (let y = 0; y < h; y += t) ctx.fillRect(0, y + t * 0.52, w, bw)
      // Burgundy bands
      ctx.fillStyle = 'rgba(146, 30, 34, 0.68)'
      for (let x = 0; x < w; x += t) ctx.fillRect(x + t * 0.14, 0, bw, h)
      for (let y = 0; y < h; y += t) ctx.fillRect(0, y + t * 0.14, w, bw)
      addFineGrain(ctx, w, h, 0.09, true, false, 22)
      break
    }

    case 'mat-plaid-red-fabric': {
      ctx.fillStyle = '#A02626'
      ctx.fillRect(0, 0, w, h)
      const t = unit * 1.15
      ctx.fillStyle = 'rgba(128, 22, 22, 0.42)'
      for (let x = 0; x < w; x += t) ctx.fillRect(x, 0, t * 0.32, h)
      for (let y = 0; y < h; y += t) ctx.fillRect(0, y, w, t * 0.32)
      ctx.strokeStyle = 'rgba(230, 128, 120, 0.45)'
      ctx.lineWidth = Math.max(2, t * 0.05)
      for (let x = t * 0.65; x < w; x += t) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = t * 0.65; y < h; y += t) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
      addFineGrain(ctx, w, h, 0.12, true, false, 23)
      break
    }

    case 'mat-plaid-red-gold': {
      ctx.fillStyle = '#92201E'
      ctx.fillRect(0, 0, w, h)
      const t = unit * 1.2
      ctx.fillStyle = 'rgba(60, 12, 12, 0.34)'
      for (let x = 0; x < w; x += t) ctx.fillRect(x + t * 0.1, 0, t * 0.18, h)
      for (let y = 0; y < h; y += t) ctx.fillRect(0, y + t * 0.1, w, t * 0.18)
      ctx.strokeStyle = 'rgba(218, 120, 96, 0.5)'
      ctx.lineWidth = Math.max(1.5, t * 0.025)
      for (let x = t * 0.62; x < w; x += t) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = t * 0.62; y < h; y += t) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
      addFineGrain(ctx, w, h, 0.13, true, false, 24)
      break
    }

    case 'mat-stripe-xmas-green': {
      ctx.fillStyle = '#EFE9D9'
      ctx.fillRect(0, 0, w, h)
      const s = Math.max(16, unit * 0.36)
      for (let x = 0, idx = 0; x < w; x += s, idx++) {
        if (idx % 4 === 0) {
          ctx.fillStyle = '#2B4A2E'
          ctx.fillRect(x, 0, s * 0.55, h)
        } else if (idx % 4 === 2) {
          ctx.fillStyle = '#8C2126'
          ctx.fillRect(x, 0, s * 0.55, h)
        }
      }
      addFineGrain(ctx, w, h, 0.08, true, false, 25)
      break
    }

    case 'mat-stripe-red-cream': {
      ctx.fillStyle = '#EFE7D8'
      ctx.fillRect(0, 0, w, h)
      const s = Math.max(16, unit * 0.34)
      ctx.fillStyle = '#922227'
      for (let x = 0; x < w; x += s * 2) {
        ctx.fillRect(x, 0, s * 0.92, h)
      }
      addFineGrain(ctx, w, h, 0.08, true, false, 26)
      break
    }

    case 'mat-pattern-xmas-tree': {
      ctx.fillStyle = '#F3ECDC'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(46, unit * 0.72)
      ctx.strokeStyle = 'rgba(180, 166, 138, 0.35)'
      ctx.lineWidth = 1.5
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let row = 0, y = step * 0.45; y < h + step; row++, y += step * 0.85) {
        for (let col = 0, x = step * 0.35; x < w + step; col++, x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          const px = x + ox
          if ((row + col) % 2 === 0) {
            // Cute sage pine tree
            ctx.fillStyle = '#8C9B7C'
            const s = step * 0.22
            ctx.beginPath()
            ctx.moveTo(px, y - s)
            ctx.lineTo(px + s * 0.72, y + s * 0.65)
            ctx.lineTo(px - s * 0.72, y + s * 0.65)
            ctx.closePath()
            ctx.fill()
            ctx.fillStyle = '#9B7B58'
            ctx.fillRect(px - s * 0.14, y + s * 0.65, s * 0.28, s * 0.32)
          } else {
            // Gold star
            drawFourPointStar(ctx, px, y, step * 0.13, '#B79A5E')
          }
        }
      }
      addFineGrain(ctx, w, h, 0.05, true, false, 27)
      break
    }

    case 'mat-plaid-green-tartan': {
      ctx.fillStyle = '#EFE9DC'
      ctx.fillRect(0, 0, w, h)
      const t = unit * 1.25
      ctx.fillStyle = 'rgba(34, 68, 42, 0.78)'
      for (let x = 0; x < w; x += t) ctx.fillRect(x + t * 0.12, 0, t * 0.26, h)
      for (let y = 0; y < h; y += t) ctx.fillRect(0, y + t * 0.12, w, t * 0.26)
      ctx.strokeStyle = 'rgba(154, 42, 46, 0.7)'
      ctx.lineWidth = Math.max(2, t * 0.03)
      for (let x = t * 0.65; x < w; x += t) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.moveTo(x + t * 0.1, 0)
        ctx.lineTo(x + t * 0.1, h)
        ctx.stroke()
      }
      for (let y = t * 0.65; y < h; y += t) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.moveTo(0, y + t * 0.1)
        ctx.lineTo(w, y + t * 0.1)
        ctx.stroke()
      }
      addFineGrain(ctx, w, h, 0.09, true, false, 28)
      break
    }

    case 'mat-notebook-grid': {
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(18, Math.round(Math.min(w, h) / 28))
      ctx.strokeStyle = '#C7DFEE'
      ctx.lineWidth = Math.max(1, w / 900)
      ctx.beginPath()
      for (let x = 0; x <= w; x += step) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
      }
      for (let y = 0; y <= h; y += step) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
      }
      ctx.stroke()
      break
    }

    case 'mat-notebook-lined': {
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(22, Math.round(h / 24))
      ctx.strokeStyle = '#C6DEEF'
      ctx.lineWidth = Math.max(1, w / 850)
      ctx.beginPath()
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
      }
      ctx.stroke()
      // Classic pink/red vertical margin line
      ctx.strokeStyle = '#E8A5AE'
      ctx.lineWidth = Math.max(1.5, w / 650)
      ctx.beginPath()
      ctx.moveTo(w * 0.14, 0)
      ctx.lineTo(w * 0.14, h)
      ctx.stroke()
      break
    }

    case 'mat-paper-rough-white':
      ctx.fillStyle = '#F2F2F2'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.13, false, false, 31)
      break

    case 'mat-paper-cream-felt':
      ctx.fillStyle = '#F3EDE3'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.09, true, false, 32)
      break

    case 'mat-paper-grey-canvas':
      ctx.fillStyle = '#DCDEDF'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.15, false, false, 33)
      break

    case 'mat-paper-kraft':
      ctx.fillStyle = '#DFD2C0'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.16, true, false, 34)
      break

    case 'mat-starry-red':
    case 'mat-starry-green': {
      const grad = ctx.createLinearGradient(0, 0, 0, h)
      if (materialId === 'mat-starry-red') {
        grad.addColorStop(0, '#9B2C27')
        grad.addColorStop(0.55, '#B4655B')
        grad.addColorStop(1, '#B3A49E')
      } else {
        grad.addColorStop(0, '#2C5C2D')
        grad.addColorStop(0.55, '#598256')
        grad.addColorStop(1, '#A6B5A3')
      }
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.14, true, false, 35)
      const rand = seededRand(materialId === 'mat-starry-red' ? 36 : 37)
      const count = 18
      for (let i = 0; i < count; i++) {
        drawFourPointStar(
          ctx,
          rand() * w,
          rand() * h,
          Math.max(4, Math.min(w, h) * (0.012 + rand() * 0.014)),
          'rgba(255,253,245,0.88)'
        )
      }
      break
    }

    case 'mat-glitter-pink':
      ctx.fillStyle = '#E09EA5'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.14, false, true, 41)
      break

    case 'mat-glitter-purple':
      ctx.fillStyle = '#B399C6'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.14, false, true, 42)
      break

    case 'mat-glitter-mint':
      ctx.fillStyle = '#C7E4DC'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.11, false, true, 43)
      break

    case 'mat-glitter-blush':
      ctx.fillStyle = '#ECD0DD'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.11, false, true, 44)
      break

    case 'mat-glitter-apricot':
      ctx.fillStyle = '#DDA988'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.16, true, true, 45)
      break

    case 'mat-soft-sky': {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#D4EEFB')
      grad.addColorStop(1, '#BCE2F7')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.05, false, false, 46)
      break
    }

    case 'mat-soft-peach': {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#F7A76C')
      grad.addColorStop(1, '#F5BA85')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.06, true, false, 47)
      break
    }

    case 'mat-paper-cool-white':
      ctx.fillStyle = '#F3F6FA'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.04, false, false, 48)
      break

    case 'mat-dots-blue': {
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(46, unit * 0.9)
      const r = step * 0.13
      ctx.fillStyle = '#1997D4'
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.72) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-stars-yellow': {
      ctx.fillStyle = '#F6CB54'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(54, unit * 1.05)
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.78) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          drawFourPointStar(ctx, x + ox, y, step * 0.24, '#FFFFFF')
        }
      }
      break
    }

    case 'mat-plus-green': {
      ctx.fillStyle = '#D2E6A9'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(52, unit * 0.95)
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = Math.max(3, step * 0.085)
      ctx.lineCap = 'round'
      const arm = step * 0.17
      for (let row = 0, y = step * 0.4; y < h + step; row++, y += step * 0.8) {
        for (let x = step * 0.4; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.save()
          ctx.translate(x + ox, y)
          ctx.rotate(0.24)
          ctx.beginPath()
          ctx.moveTo(-arm, 0)
          ctx.lineTo(arm, 0)
          ctx.moveTo(0, -arm)
          ctx.lineTo(0, arm)
          ctx.stroke()
          ctx.restore()
        }
      }
      break
    }

    case 'mat-dots-pink-black': {
      ctx.fillStyle = '#FADBE4'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(44, unit * 0.82)
      const r = step * 0.1
      ctx.fillStyle = '#111111'
      for (let row = 0, y = step * 0.3; y < h + step; row++, y += step * 0.7) {
        for (let x = step * 0.3; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-sakura-pink': {
      ctx.fillStyle = '#F5AFC3'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(64, unit * 1.15)
      for (let row = 0, y = step * 0.4; y < h + step; row++, y += step * 0.82) {
        for (let col = 0, x = step * 0.4; x < w + step; col++, x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          drawSakuraFlower(ctx, x + ox, y, step * 0.2, (row + col) * 0.7)
        }
      }
      break
    }

    case 'mat-paper-plaster':
      ctx.fillStyle = '#EAEAEA'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.22, false, false, 51)
      break

    case 'mat-dots-black-white': {
      ctx.fillStyle = '#080808'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(54, unit * 1.0)
      const r = step * 0.14
      ctx.fillStyle = '#FFFFFF'
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.72) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-heart-pink': {
      ctx.fillStyle = '#FBB4D7'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(58, unit * 1.05)
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.76) {
        for (let col = 0, x = step * 0.35; x < w + step; col++, x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          if (row % 2 === 1) {
            drawTinyHeart(ctx, x + ox, y, step * 0.19, '#FFFFFF')
          } else {
            ctx.fillStyle = '#FFFFFF'
            ctx.beginPath()
            ctx.arc(x + ox, y, step * 0.13, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      break
    }

    case 'mat-dots-charcoal': {
      ctx.fillStyle = '#3A3A3A'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(38, unit * 0.68)
      const r = step * 0.1
      ctx.fillStyle = '#929292'
      for (let row = 0, y = step * 0.3; y < h + step; row++, y += step * 0.7) {
        for (let x = step * 0.3; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-dots-red-white': {
      ctx.fillStyle = '#DE1C12'
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(56, unit * 1.0)
      const r = step * 0.14
      ctx.fillStyle = '#FFFFFF'
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.72) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-dots-burgundy-cream': {
      ctx.fillStyle = '#4B0E14'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.045, true, false, 191)
      const step = Math.max(58, unit * 1.05)
      const r = step * 0.12
      ctx.fillStyle = '#F2EAE0'
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.78) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-dots-cocoa-white': {
      ctx.fillStyle = '#533522'
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.05, true, false, 197)
      const step = Math.max(54, unit * 0.96)
      const r = step * 0.11
      ctx.fillStyle = '#FAF6EE'
      for (let row = 0, y = step * 0.35; y < h + step; row++, y += step * 0.76) {
        for (let x = step * 0.35; x < w + step; x += step) {
          const ox = row % 2 === 1 ? step * 0.5 : 0
          ctx.beginPath()
          ctx.arc(x + ox, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      break
    }

    case 'mat-corduroy-navy': {
      ctx.fillStyle = '#11223D'
      ctx.fillRect(0, 0, w, h)
      const rib = Math.max(10, Math.round(unit * 0.18))
      for (let x = 0; x < w; x += rib) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
        ctx.fillRect(x, 0, Math.max(2, rib * 0.35), h)
        ctx.fillStyle = 'rgba(0, 0, 0, 0.24)'
        ctx.fillRect(x + Math.round(rib * 0.65), 0, Math.max(2, rib * 0.25), h)
      }
      addFineGrain(ctx, w, h, 0.05, false, false, 211)
      break
    }

    case 'mat-stripe-sky-cream': {
      ctx.fillStyle = '#F7F5EE'
      ctx.fillRect(0, 0, w, h)
      const sw = Math.max(44, Math.round(unit * 0.85))
      ctx.fillStyle = '#BDD4E4'
      for (let x = 0; x < w; x += sw * 2) {
        ctx.fillRect(x, 0, sw, h)
      }
      addFineGrain(ctx, w, h, 0.035, true, false, 223)
      break
    }

    case 'mat-indigo-cyanotype': {
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, '#163547')
      g.addColorStop(0.52, '#1E4357')
      g.addColorStop(1, '#122A38')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      // Weathered horizontal fold creases like Screenshots 6 & 7!
      const rand = seededRand(257)
      for (let i = 0; i < 6; i++) {
        const cy = h * (0.14 + i * 0.16 + (rand() - 0.5) * 0.04)
        const cg = ctx.createLinearGradient(0, cy - 12, 0, cy + 12)
        cg.addColorStop(0, 'rgba(220, 236, 242, 0)')
        cg.addColorStop(0.5, 'rgba(218, 234, 240, 0.16)')
        cg.addColorStop(1, 'rgba(10, 24, 34, 0.22)')
        ctx.fillStyle = cg
        ctx.fillRect(0, cy - 12, w, 24)
      }
      addFineGrain(ctx, w, h, 0.065, false, false, 263)
      break
    }

    case 'mat-celadon-rice': {
      const g = ctx.createRadialGradient(w * 0.68, h * 0.44, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.85)
      g.addColorStop(0, '#EDF5F1')
      g.addColorStop(0.5, '#D2E5DE')
      g.addColorStop(1, '#BED8CF')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      addFineGrain(ctx, w, h, 0.075, false, true, 271)
      break
    }

    default:
      ctx.fillStyle = '#F2EFE7'
      ctx.fillRect(0, 0, w, h)
      break
  }

  ctx.restore()
}

// Cached crisp preview thumbnails for material tiles
const thumbCache = new Map<string, string>()

export function getMaterialThumbnail(materialId: string): string {
  const existing = thumbCache.get(materialId)
  if (existing) return existing
  const c = document.createElement('canvas')
  c.width = 160
  c.height = 160
  const ctx = c.getContext('2d')!
  drawMaterialBackground(ctx, materialId, 160, 160)
  const url = c.toDataURL('image/jpeg', 0.86)
  thumbCache.set(materialId, url)
  return url
}

export function gradientToCss(
  color1: string,
  color2: string,
  direction: GradientDirection,
  transition = 80
): string {
  const spread = Math.max(4, Math.round((transition / 100) * 50))
  const s1 = Math.max(0, 50 - spread)
  const s2 = Math.min(100, 50 + spread)
  if (direction === 'conic') {
    return `conic-gradient(from 90deg, ${color1} 0%, ${color2} 50%, ${color1} 100%)`
  }
  const dirMap: Record<Exclude<GradientDirection, 'conic'>, string> = {
    'to-bottom': 'to bottom',
    'to-bottom-right': '135deg',
    'to-bottom-left': '225deg',
    'to-right': 'to right',
  }
  return `linear-gradient(${dirMap[direction]}, ${color1} ${s1}%, ${color2} ${s2}%)`
}

/**
 * Draw custom image / solid / gradient / material background onto canvas
 */
export function drawBackgroundConfig(
  ctx: CanvasRenderingContext2D,
  config: BackgroundConfig,
  w: number,
  h: number,
  customBgImg?: HTMLImageElement | null
) {
  if (config.mode === 'custom' && customBgImg) {
    ctx.save()
    const blur = config.customBlur || 0
    if (blur > 0) {
      ctx.filter = `blur(${blur}px)`
    }
    const pad = blur > 0 ? blur * 2 : 0
    const scale = Math.max((w + pad * 2) / customBgImg.width, (h + pad * 2) / customBgImg.height)
    const dw = customBgImg.width * scale
    const dh = customBgImg.height * scale
    ctx.drawImage(customBgImg, (w - dw) / 2, (h - dh) / 2, dw, dh)
    ctx.filter = 'none'
    ctx.restore()
    return true
  }

  if (config.mode === 'solid' && config.solidColor) {
    ctx.save()
    ctx.fillStyle = config.solidColor
    ctx.fillRect(0, 0, w, h)
    ctx.restore()
    return true
  }

  if (config.mode === 'gradient' && config.gradient) {
    drawGradientBackground(
      ctx,
      config.gradient.color1,
      config.gradient.color2,
      config.gradient.direction,
      config.gradient.transition,
      w,
      h
    )
    return true
  }

  if (config.mode === 'material' && config.materialId) {
    drawMaterialBackground(ctx, config.materialId, w, h)
    return true
  }

  return false
}
