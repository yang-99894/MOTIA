import { drawBackgroundOnCanvas } from '../assets/assetRegistry'
import { drawBackgroundConfig } from '../assets/backgroundLibrary'
import type {
  BackgroundConfig,
  CollageLayer,
  DoodleLayer,
  FrameLayer,
  FrameSlot,
  PhotoLayer,
  PhotoMaskId,
  StickerLayer,
  TextLayer,
  WidgetLayer,
} from '../types'

const FILTER_MAP: Record<PhotoLayer['filter'], string> = {
  none: 'none',
  warm: 'sepia(0.18) saturate(1.15) brightness(1.03)',
  film: 'contrast(1.08) saturate(0.92) sepia(0.12)',
  vintage: 'sepia(0.35) contrast(0.95) brightness(0.98)',
  bw: 'grayscale(1) contrast(1.08)',
  cream: 'brightness(1.06) contrast(0.94) saturate(0.88) sepia(0.08)',
}

const FONT_MAP: Record<TextLayer['fontFamily'], string> = {
  sans: '"Noto Sans SC", sans-serif',
  serif: '"Noto Serif SC", Georgia, serif',
  hand: '"Ma Shan Zheng", "Caveat", cursive',
  caveat: '"Caveat", "Ma Shan Zheng", cursive',
}

function traceMaskPath(
  ctx: CanvasRenderingContext2D,
  mask: PhotoMaskId,
  x: number,
  y: number,
  w: number,
  h: number,
  customRadius?: number
) {
  ctx.beginPath()
  if (mask === 'rect') {
    if (customRadius && customRadius > 0) {
      ctx.roundRect(x, y, w, h, Math.min(customRadius, Math.min(w, h) / 2))
    } else {
      ctx.rect(x, y, w, h)
    }
  } else if (mask === 'rounded') {
    const r = customRadius && customRadius > 0 ? customRadius : Math.min(w, h) * 0.14
    ctx.roundRect(x, y, w, h, Math.min(r, Math.min(w, h) / 2))
  } else if (mask === 'circle') {
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
  } else if (mask === 'arch') {
    const r = w / 2
    ctx.moveTo(x, y + h)
    ctx.lineTo(x, y + r)
    ctx.arc(x + r, y + r, r, Math.PI, 0, false)
    ctx.lineTo(x + w, y + h)
    ctx.closePath()
  } else if (mask === 'heart') {
    const cx = x + w / 2
    const topY = y + h * 0.28
    ctx.moveTo(cx, y + h * 0.96)
    ctx.bezierCurveTo(x + w * 0.05, y + h * 0.68, x, y + h * 0.36, x + w * 0.14, y + h * 0.16)
    ctx.bezierCurveTo(x + w * 0.28, y - h * 0.02, x + w * 0.48, y + h * 0.06, cx, topY)
    ctx.bezierCurveTo(x + w * 0.52, y + h * 0.06, x + w * 0.72, y - h * 0.02, x + w * 0.86, y + h * 0.16)
    ctx.bezierCurveTo(x + w, y + h * 0.36, x + w * 0.95, y + h * 0.68, cx, y + h * 0.96)
    ctx.closePath()
  } else if (mask === 'star') {
    const cx = x + w / 2
    const cy = y + h / 2
    const outerR = Math.min(w, h) / 2
    const innerR = outerR * 0.44
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR
      const angle = (Math.PI / 5) * i - Math.PI / 2
      const px = cx + Math.cos(angle) * r
      const py = cy + Math.sin(angle) * r
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
  }
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.width / img.height
  const boxRatio = w / h
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / boxRatio
    sy = (img.height - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

function drawPhotoLayer(
  ctx: CanvasRenderingContext2D,
  layer: PhotoLayer,
  img: HTMLImageElement | undefined,
  showGuides = false
) {
  const w = layer.width
  const h = layer.height
  const hw = w / 2
  const hh = h / 2

  ctx.save()
  ctx.translate(layer.x, layer.y)
  ctx.rotate((layer.rotation * Math.PI) / 180)
  ctx.globalAlpha = layer.opacity

  if (layer.shadow) {
    ctx.shadowColor = 'rgba(47, 42, 38, 0.22)'
    ctx.shadowBlur = 22
    ctx.shadowOffsetY = 8
  }

  // Frame chrome
  let imgX = -hw
  let imgY = -hh
  let imgW = w
  let imgH = h

  if (layer.frame === 'polaroid') {
    const pad = Math.min(w, h) * 0.065
    const bottomPad = Math.min(w, h) * 0.21
    ctx.fillStyle = '#FFFDF9'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 8)
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#EAE0D2'
    ctx.lineWidth = 2
    ctx.stroke()

    imgX = -hw + pad
    imgY = -hh + pad
    imgW = w - pad * 2
    imgH = h - pad - bottomPad
  } else if (layer.frame === 'minimal-mat') {
    const pad = Math.min(w, h) * 0.085
    ctx.fillStyle = '#FCF9F2'
    ctx.fillRect(-hw, -hh, w, h)
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#E5DAC8'
    ctx.lineWidth = 2
    ctx.strokeRect(-hw, -hh, w, h)

    imgX = -hw + pad
    imgY = -hh + pad
    imgW = w - pad * 2
    imgH = h - pad * 2
  } else if (layer.frame === 'film') {
    const padX = w * 0.11
    const padY = h * 0.06
    ctx.fillStyle = '#252220'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 6)
    ctx.fill()
    ctx.shadowColor = 'transparent'

    // Sprocket holes
    ctx.fillStyle = '#F6F1E9'
    const holeCount = 6
    const holeW = padX * 0.48
    const holeH = (h - padY * 2) / (holeCount * 1.9)
    for (let i = 0; i < holeCount; i++) {
      const hy = -hh + padY + i * ((h - padY * 2) / holeCount) + holeH * 0.35
      ctx.beginPath()
      ctx.roundRect(-hw + padX * 0.26, hy, holeW, holeH, 3)
      ctx.roundRect(hw - padX * 0.74, hy, holeW, holeH, 3)
      ctx.fill()
    }

    imgX = -hw + padX
    imgY = -hh + padY
    imgW = w - padX * 2
    imgH = h - padY * 2
  } else if (layer.frame === 'lace') {
    const pad = Math.min(w, h) * 0.075
    ctx.fillStyle = '#FFFDF9'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 14)
    ctx.fill()
    ctx.shadowColor = 'transparent'

    // Scalloped lace border dots
    ctx.strokeStyle = '#E8D9C5'
    ctx.lineWidth = 3
    ctx.setLineDash([8, 6])
    ctx.strokeRect(-hw + 8, -hh + 8, w - 16, h - 16)
    ctx.setLineDash([])

    const r = 9
    ctx.fillStyle = '#FFFDF9'
    for (let x = -hw + 12; x <= hw - 12; x += 20) {
      ctx.beginPath()
      ctx.arc(x, -hh, r, 0, Math.PI * 2)
      ctx.arc(x, hh, r, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let y = -hh + 12; y <= hh - 12; y += 20) {
      ctx.beginPath()
      ctx.arc(-hw, y, r, 0, Math.PI * 2)
      ctx.arc(hw, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    imgX = -hw + pad
    imgY = -hh + pad
    imgW = w - pad * 2
    imgH = h - pad * 2
  } else if (layer.frame === 'plaid') {
    const pad = Math.min(w, h) * 0.08
    ctx.fillStyle = '#9E2A2B'
    ctx.fillRect(-hw, -hh, w, h)
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = 'rgba(243, 212, 147, 0.55)'
    ctx.lineWidth = 3
    for (let x = -hw; x < hw; x += 26) {
      ctx.beginPath()
      ctx.moveTo(x, -hh)
      ctx.lineTo(x, hh)
      ctx.stroke()
    }
    for (let y = -hh; y < hh; y += 26) {
      ctx.beginPath()
      ctx.moveTo(-hw, y)
      ctx.lineTo(hw, y)
      ctx.stroke()
    }
    imgX = -hw + pad
    imgY = -hh + pad
    imgW = w - pad * 2
    imgH = h - pad * 2
  }

  // Sticker outline around mask (for borderMode when frame === 'none' or 'rounded-shadow')
  const effectiveMask: PhotoMaskId =
    layer.frame === 'rounded-shadow' && layer.mask === 'rect' ? 'rounded' : layer.mask

  if (layer.borderMode !== 'none' && layer.frame === 'none') {
    ctx.save()
    traceMaskPath(ctx, effectiveMask, imgX, imgY, imgW, imgH, layer.borderRadius)
    ctx.lineWidth = Math.max(8, layer.borderWidth * 2)
    ctx.lineJoin = 'round'
    if (layer.borderMode === 'dashed') {
      ctx.strokeStyle = '#FFFDF8'
      ctx.setLineDash([14, 10])
    } else {
      ctx.strokeStyle = layer.borderMode === 'cream' ? '#FAF1DF' : '#FFFFFF'
    }
    ctx.stroke()
    ctx.restore()
  }

  // Draw clipped photo
  ctx.save()
  ctx.shadowColor = 'transparent'
  traceMaskPath(ctx, effectiveMask, imgX, imgY, imgW, imgH, layer.borderRadius)
  ctx.clip()

  if (img) {
    ctx.filter = FILTER_MAP[layer.filter] || 'none'
    drawCoverImage(ctx, img, imgX, imgY, imgW, imgH)
    ctx.filter = 'none'
  } else if (showGuides) {
    ctx.fillStyle = '#D2D3D8'
    ctx.fillRect(imgX, imgY, imgW, imgH)
    const btnR = Math.max(20, Math.min(44, Math.min(imgW, imgH) * 0.15))
    const cx = imgX + imgW / 2
    const cy = imgY + imgH / 2
    ctx.fillStyle = 'rgba(64, 65, 70, 0.92)'
    ctx.beginPath()
    ctx.arc(cx, cy, btnR, 0, Math.PI * 2)
    ctx.fill()
    const arm = btnR * 0.42
    ctx.strokeStyle = '#FFFFFF'
    ctx.lineWidth = Math.max(2.5, btnR * 0.09)
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(cx - arm, cy)
    ctx.lineTo(cx + arm, cy)
    ctx.moveTo(cx, cy - arm)
    ctx.lineTo(cx, cy + arm)
    ctx.stroke()
  }
  ctx.restore()

  // Polaroid subtle caption
  if (layer.frame === 'polaroid' && layer.caption) {
    ctx.shadowColor = 'transparent'
    ctx.fillStyle = '#5B5148'
    ctx.font = `500 ${Math.max(18, Math.round(w * 0.075))}px "Ma Shan Zheng", "Caveat", cursive`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(layer.caption, 0, hh - Math.min(w, h) * 0.105)
  }

  ctx.restore()
}

function drawStickerLayer(
  ctx: CanvasRenderingContext2D,
  layer: StickerLayer,
  img: HTMLImageElement | undefined
) {
  if (!img) return
  ctx.save()
  ctx.translate(layer.x, layer.y)
  ctx.rotate((layer.rotation * Math.PI) / 180)
  ctx.globalAlpha = layer.opacity

  if (layer.borderMode !== 'none') {
    // Soft crisp sticker halo border
    const haloColor = layer.borderMode === 'cream' ? '#FAF1DF' : '#FFFFFF'
    ctx.shadowColor = haloColor
    ctx.shadowBlur = 0
    const offsets = [
      [-4, 0],
      [4, 0],
      [0, -4],
      [0, 4],
      [-3, -3],
      [3, -3],
      [-3, 3],
      [3, 3],
    ]
    for (const [ox, oy] of offsets) {
      ctx.shadowOffsetX = ox
      ctx.shadowOffsetY = oy
      ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height)
    }
  }

  if (layer.shadow) {
    ctx.shadowColor = 'rgba(47, 42, 38, 0.2)'
    ctx.shadowBlur = 14
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 6
  } else {
    ctx.shadowColor = 'transparent'
  }

  ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height)
  ctx.restore()
}

function drawTextLayer(ctx: CanvasRenderingContext2D, layer: TextLayer) {
  ctx.save()
  ctx.translate(layer.x, layer.y)
  ctx.rotate((layer.rotation * Math.PI) / 180)
  ctx.globalAlpha = layer.opacity

  const style = layer.textStyle || 'plain'
  const weight = layer.bold ? '700' : '500'
  ctx.font = `${weight} ${layer.fontSize}px ${FONT_MAP[layer.fontFamily]}`
  ctx.textAlign = layer.align
  ctx.textBaseline = 'middle'

  const lines = layer.text.split('\n')
  const lineHeight = layer.fontSize * (style === 'ransom' ? 1.48 : 1.32)
  const totalH = lines.length * lineHeight

  // 1. Cut-out Magazine Ransom Lettering (手撕报纸赎金拼贴字)
  if (style === 'ransom') {
    const palettes: { bg: string; fg: string; font: string }[] = [
      { bg: '#FAF4E8', fg: '#232124', font: '"Noto Serif SC", Georgia, serif' },
      { bg: '#F5B7C6', fg: '#7A1F38', font: '"Noto Sans SC", sans-serif' },
      { bg: '#26252A', fg: '#FAF8F3', font: 'monospace' },
      { bg: '#BCE0F2', fg: '#1A426E', font: '"Noto Serif SC", Georgia, serif' },
      { bg: '#F6DE8D', fg: '#5E420C', font: '"Noto Sans SC", sans-serif' },
      { bg: '#CBE8D4', fg: '#1F4F33', font: '"Caveat", "Noto Sans SC", cursive' },
    ]
    const startY = -totalH / 2 + lineHeight / 2
    let globalIdx = 0
    lines.forEach((line, rIdx) => {
      const chars = Array.from(line)
      const cellStep = layer.fontSize * 1.06
      const rowW = chars.length * cellStep
      let cx = -rowW / 2 + cellStep / 2
      const cy = startY + rIdx * lineHeight
      for (const ch of chars) {
        if (ch.trim() === '') {
          cx += cellStep * 0.55
          globalIdx++
          continue
        }
        const pal = palettes[(globalIdx * 5 + ch.charCodeAt(0)) % palettes.length]
        const tilt = (((ch.charCodeAt(0) + globalIdx * 17) % 13) - 6) * 0.022
        const tileW = layer.fontSize * (ch.charCodeAt(0) > 255 ? 1.06 : 0.88)
        const tileH = layer.fontSize * 1.16

        ctx.save()
        ctx.translate(cx, cy + (((globalIdx % 3) - 1) * layer.fontSize * 0.05))
        ctx.rotate(tilt)
        ctx.shadowColor = 'rgba(28, 25, 24, 0.22)'
        ctx.shadowBlur = 10
        ctx.shadowOffsetY = 4
        ctx.fillStyle = pal.bg
        ctx.fillRect(-tileW / 2, -tileH / 2, tileW, tileH)
        ctx.shadowColor = 'transparent'
        ctx.strokeStyle = 'rgba(38, 37, 42, 0.22)'
        ctx.lineWidth = 2
        ctx.strokeRect(-tileW / 2, -tileH / 2, tileW, tileH)

        ctx.fillStyle = pal.fg
        ctx.font = `800 ${Math.round(layer.fontSize * 0.84)}px ${pal.font}`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(ch, 0, 2)
        ctx.restore()

        cx += cellStep
        globalIdx++
      }
    })
    ctx.restore()
    return
  }

  // 2. Polka-Dot Keycap Sticker Label (波点键帽贴标字)
  if (style === 'label-key') {
    ctx.font = `800 ${layer.fontSize}px ${FONT_MAP[layer.fontFamily]}`
    const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width), 40)
    const padX = layer.fontSize * 0.62
    const padY = layer.fontSize * 0.36
    const bw = maxW + padX * 2
    const bh = totalH + padY * 2
    const bx = -bw / 2
    const by = -bh / 2
    const fill = layer.bgColor && layer.bgColor !== 'transparent' ? layer.bgColor : '#F5B7C6'

    // Solid bottom keycap bevel
    ctx.fillStyle = '#2A2A2E'
    ctx.beginPath()
    ctx.roundRect(bx, by + 5, bw, bh, 18)
    ctx.fill()

    // Keycap body
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.roundRect(bx, by, bw, bh, 18)
    ctx.fill()

    // Subtle polka dots inside keycap
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(bx, by, bw, bh, 18)
    ctx.clip()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)'
    for (let x = bx + 10; x < bx + bw; x += 16) {
      for (let y = by + 10; y < by + bh; y += 16) {
        ctx.beginPath()
        ctx.arc(x, y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()

    ctx.strokeStyle = '#2A2A2E'
    ctx.lineWidth = Math.max(3, layer.fontSize * 0.065)
    ctx.beginPath()
    ctx.roundRect(bx, by, bw, bh, 18)
    ctx.stroke()

    const startY = -totalH / 2 + lineHeight / 2
    ctx.textAlign = 'center'
    ctx.fillStyle = layer.color || '#7A1F38'
    lines.forEach((line, idx) => {
      ctx.fillText(line, 0, startY + idx * lineHeight)
    })
    ctx.restore()
    return
  }

  // 3. Cinema / Typewriter Black Strip Subtitle (电影胶片黑条字幕)
  if (style === 'typewriter') {
    const startY = -totalH / 2 + lineHeight / 2
    ctx.textAlign = 'center'
    lines.forEach((line, idx) => {
      if (!line.trim()) return
      const ly = startY + idx * lineHeight
      const lw = ctx.measureText(line).width
      const padX = layer.fontSize * 0.45
      const barH = layer.fontSize * 1.18
      ctx.fillStyle =
        layer.bgColor && layer.bgColor !== 'transparent'
          ? layer.bgColor
          : 'rgba(26, 25, 28, 0.88)'
      ctx.beginPath()
      ctx.roundRect(-lw / 2 - padX, ly - barH / 2, lw + padX * 2, barH, 6)
      ctx.fill()
      ctx.fillStyle = layer.color || '#FAF8F3'
      ctx.fillText(line, 0, ly + 1)
    })
    ctx.restore()
    return
  }

  // 4. Glossy Double-Outline Jelly Text (甜酷双层果冻描边字)
  if (style === 'jelly') {
    const startY = -totalH / 2 + lineHeight / 2
    const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width), 40)
    const textX = layer.align === 'left' ? -maxW / 2 : layer.align === 'right' ? maxW / 2 : 0
    lines.forEach((line, idx) => {
      const ly = startY + idx * lineHeight
      ctx.lineJoin = 'round'
      ctx.miterLimit = 2
      // Outer deep outline
      ctx.shadowColor = 'rgba(122, 31, 56, 0.25)'
      ctx.shadowBlur = 12
      ctx.shadowOffsetY = 5
      ctx.lineWidth = Math.max(10, layer.fontSize * 0.26)
      ctx.strokeStyle = '#7A2340'
      ctx.strokeText(line, textX, ly)
      ctx.shadowColor = 'transparent'
      // Crisp white middle rim
      ctx.lineWidth = Math.max(6, layer.fontSize * 0.14)
      ctx.strokeStyle = '#FFFFFF'
      ctx.strokeText(line, textX, ly)
      // Main jelly fill
      ctx.fillStyle = layer.color || '#F28AA8'
      ctx.fillText(line, textX, ly)
    })
    ctx.restore()
    return
  }

  // 5. Default Plain / Editorial / Stroked Text
  const maxW = Math.max(...lines.map((l) => ctx.measureText(l).width), 40)

  if (layer.bgColor && layer.bgColor !== 'transparent') {
    const padX = layer.fontSize * 0.55
    const padY = layer.fontSize * 0.35
    ctx.fillStyle = layer.bgColor
    ctx.beginPath()
    ctx.roundRect(-maxW / 2 - padX, -totalH / 2 - padY, maxW + padX * 2, totalH + padY * 2, 16)
    ctx.fill()
  }

  const startY = -totalH / 2 + lineHeight / 2
  const textX = layer.align === 'left' ? -maxW / 2 : layer.align === 'right' ? maxW / 2 : 0

  lines.forEach((line, idx) => {
    const ly = startY + idx * lineHeight
    if (layer.stroke) {
      ctx.lineWidth = Math.max(4, layer.fontSize * 0.14)
      ctx.strokeStyle = '#FFFDF8'
      ctx.lineJoin = 'round'
      ctx.strokeText(line, textX, ly)
    }
    ctx.fillStyle = layer.color
    ctx.fillText(line, textX, ly)
  })

  ctx.restore()
}

function drawDoodleLayer(ctx: CanvasRenderingContext2D, layer: DoodleLayer) {
  if (layer.points.length < 2) return
  ctx.save()
  ctx.globalAlpha = layer.opacity
  ctx.strokeStyle = layer.strokeColor
  ctx.lineWidth = layer.strokeWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (layer.dashed) {
    ctx.setLineDash([layer.strokeWidth * 1.8, layer.strokeWidth * 1.6])
  }
  ctx.beginPath()
  ctx.moveTo(layer.points[0].x, layer.points[0].y)
  for (let i = 1; i < layer.points.length; i++) {
    ctx.lineTo(layer.points[i].x, layer.points[i].y)
  }
  ctx.stroke()
  ctx.restore()
}

function drawWidgetLayer(ctx: CanvasRenderingContext2D, layer: WidgetLayer) {
  const w = layer.width
  const h = layer.height
  const hw = w / 2
  const hh = h / 2

  ctx.save()
  ctx.translate(layer.x, layer.y)
  ctx.rotate((layer.rotation * Math.PI) / 180)
  ctx.globalAlpha = layer.opacity

  if (layer.widgetKind === 'music') {
    // Liquid Glass Music Player Widget
    ctx.shadowColor = 'rgba(65, 95, 130, 0.22)'
    ctx.shadowBlur = 24
    ctx.shadowOffsetY = 8

    const grad = ctx.createLinearGradient(-hw, -hh, hw, hh)
    grad.addColorStop(0, 'rgba(225, 242, 252, 0.86)')
    grad.addColorStop(0.5, 'rgba(196, 224, 246, 0.78)')
    grad.addColorStop(1, 'rgba(244, 236, 250, 0.86)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, Math.min(w, h) * 0.34)
    ctx.fill()

    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)'
    ctx.lineWidth = 4
    ctx.stroke()

    // Specular liquid gloss highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'
    ctx.beginPath()
    ctx.ellipse(-hw * 0.3, -hh * 0.62, w * 0.32, h * 0.14, -0.06, 0, Math.PI * 2)
    ctx.fill()

    // Mini album cover art tile
    const artSize = h * 0.56
    const artX = -hw + h * 0.22
    const artY = -artSize / 2
    ctx.fillStyle = layer.accentColor || '#6B9AD0'
    ctx.beginPath()
    ctx.roundRect(artX, artY, artSize, artSize, 14)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.font = `700 ${Math.round(artSize * 0.42)}px Georgia, serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('♪', artX + artSize / 2, artY + artSize / 2 + 2)

    // Song title & artist
    const textX = artX + artSize + 20
    ctx.textAlign = 'left'
    ctx.fillStyle = '#24303F'
    ctx.font = `700 ${Math.max(18, Math.round(h * 0.17))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.title || 'Cream Afternoon', textX, -hh * 0.3)

    ctx.fillStyle = 'rgba(36, 48, 63, 0.65)'
    ctx.font = `500 ${Math.max(13, Math.round(h * 0.115))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.subtitle || 'Lo-Fi Radio · 02:14', textX, -hh * 0.02)

    // Progress bar
    const barW = hw - textX - 24
    const barY = hh * 0.24
    ctx.fillStyle = 'rgba(36, 48, 63, 0.16)'
    ctx.beginPath()
    ctx.roundRect(textX, barY, Math.max(60, barW), 6, 3)
    ctx.fill()
    ctx.fillStyle = '#24303F'
    ctx.beginPath()
    ctx.roundRect(textX, barY, Math.max(30, barW * 0.58), 6, 3)
    ctx.fill()

    // Playback icons
    ctx.font = `700 ${Math.max(14, Math.round(h * 0.14))}px sans-serif`
    ctx.textAlign = 'center'
    const ctrlX = textX + Math.max(60, barW) / 2
    ctx.fillText('⏮   ⏸   ⏭', ctrlX, hh * 0.58)
  } else if (layer.widgetKind === 'calendar') {
    // Cream Daily Calendar Note Widget
    ctx.shadowColor = 'rgba(47, 42, 38, 0.18)'
    ctx.shadowBlur = 20
    ctx.shadowOffsetY = 8

    ctx.fillStyle = '#FDFBF7'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 16)
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#E2D8C8'
    ctx.lineWidth = 3
    ctx.stroke()

    // Top accent header
    const headerH = h * 0.27
    ctx.fillStyle = layer.accentColor || '#C85A4B'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, headerH, [16, 16, 0, 0])
    ctx.fill()

    // Binder holes
    ctx.fillStyle = '#FDFBF7'
    ctx.beginPath()
    ctx.arc(-hw * 0.55, -hh + headerH * 0.5, 6, 0, Math.PI * 2)
    ctx.arc(hw * 0.55, -hh + headerH * 0.5, 6, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FDFBF7'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 ${Math.max(15, Math.round(h * 0.1))}px monospace`
    ctx.fillText(layer.meta || 'DECEMBER 2026', 0, -hh + headerH * 0.52)

    // Big Day Number
    ctx.fillStyle = '#24211E'
    ctx.font = `700 ${Math.max(48, Math.round(h * 0.38))}px "Instrument Serif", Georgia, serif`
    ctx.fillText(layer.title || '16', 0, hh * 0.08)

    // Handwritten note line
    ctx.fillStyle = '#756C63'
    ctx.font = `500 ${Math.max(16, Math.round(h * 0.11))}px "Ma Shan Zheng", "Caveat", cursive`
    ctx.fillText(layer.subtitle || '今天也很开心 ✦', 0, hh * 0.68)
  } else if (layer.widgetKind === 'film-exif') {
    // Vintage Film EXIF Strip
    ctx.shadowColor = 'rgba(20, 18, 16, 0.22)'
    ctx.shadowBlur = 16
    ctx.shadowOffsetY = 6
    ctx.fillStyle = '#221F1D'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 10)
    ctx.fill()
    ctx.shadowColor = 'transparent'

    ctx.strokeStyle = 'rgba(255, 162, 68, 0.45)'
    ctx.lineWidth = 2
    ctx.strokeRect(-hw + 8, -hh + 8, w - 16, h - 16)

    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#FFA447'
    ctx.font = `700 ${Math.max(16, Math.round(h * 0.26))}px monospace`
    ctx.fillText(layer.title || 'PORTRA 400 · 36A', -hw + 24, -hh * 0.22)

    ctx.fillStyle = '#E6DDD0'
    ctx.font = `500 ${Math.max(13, Math.round(h * 0.18))}px monospace`
    ctx.fillText(layer.subtitle || '35mm  f/2.8  1/250s', -hw + 24, hh * 0.34)

    ctx.textAlign = 'right'
    ctx.fillStyle = '#FFA447'
    ctx.fillText(layer.meta || "'26 12 16", hw - 24, hh * 0.34)
  } else if (layer.widgetKind === 'retro-window') {
    // Retro Cream Desktop Window
    ctx.shadowColor = 'rgba(36, 33, 30, 0.18)'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 7

    ctx.fillStyle = '#FAF6EE'
    ctx.fillRect(-hw, -hh, w, h)
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#24211E'
    ctx.lineWidth = 3
    ctx.strokeRect(-hw, -hh, w, h)

    const barH = h * 0.22
    ctx.fillStyle = layer.accentColor || '#E8DEC9'
    ctx.fillRect(-hw, -hh, w, barH)
    ctx.beginPath()
    ctx.moveTo(-hw, -hh + barH)
    ctx.lineTo(hw, -hh + barH)
    ctx.stroke()

    // Window dots
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.arc(-hw + 22 + i * 20, -hh + barH / 2, 5, 0, Math.PI * 2)
      ctx.stroke()
    }

    ctx.fillStyle = '#24211E'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `600 ${Math.max(13, Math.round(h * 0.1))}px monospace`
    ctx.fillText(layer.title || 'memory.exe', 0, -hh + barH / 2)

    ctx.font = `500 ${Math.max(16, Math.round(h * 0.14))}px "Noto Serif SC", serif`
    ctx.fillText(layer.subtitle || '把这一刻永久存档 ✦', 0, hh * 0.08)

    // Mini OK button
    const btnW = w * 0.34
    const btnH = h * 0.2
    ctx.fillStyle = '#24211E'
    ctx.fillRect(-btnW / 2, hh * 0.44, btnW, btnH)
    ctx.fillStyle = '#FDFBF8'
    ctx.font = `600 ${Math.max(12, Math.round(h * 0.095))}px monospace`
    ctx.fillText(layer.meta || 'SAVE ✓', 0, hh * 0.44 + btnH / 2)
  } else if (layer.widgetKind === 'lyrics') {
    // Floating Transparent Bilingual Lyrics Overlay
    ctx.shadowColor = 'rgba(20, 18, 22, 0.35)'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 6

    ctx.fillStyle = 'rgba(28, 27, 31, 0.56)'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, Math.min(w, h) * 0.22)
    ctx.fill()

    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)'
    ctx.lineWidth = 2.5
    ctx.stroke()

    // Equalizer bars + timestamp pill
    const barBaseX = -hw + 28
    const barBaseY = -hh * 0.42
    ctx.fillStyle = layer.accentColor || '#F5B7C6'
    const heights = [0.55, 1, 0.42, 0.85]
    heights.forEach(( ratioH, i) => {
      const bh = h * 0.16 * ratioH
      ctx.beginPath()
      ctx.roundRect(barBaseX + i * 9, barBaseY - bh / 2, 5, bh, 2.5)
      ctx.fill()
    })

    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(255,255,255,0.72)'
    ctx.font = `600 ${Math.max(12, Math.round(h * 0.11))}px monospace`
    ctx.fillText(layer.meta || '♪ 01:28 / 03:45', barBaseX + 44, barBaseY)

    // Primary lyric line
    ctx.fillStyle = '#FFFFFF'
    ctx.font = `700 ${Math.max(18, Math.round(h * 0.2))}px "Noto Serif SC", Georgia, serif`
    ctx.fillText(layer.title || '把温柔的瞬间都录进歌里', -hw + 28, hh * 0.04)

    // Secondary lyric / translation
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)'
    ctx.font = `500 ${Math.max(13, Math.round(h * 0.13))}px "Caveat", "Noto Sans SC", sans-serif`
    ctx.fillText(layer.subtitle || 'Keep every soft moment on replay ✦', -hw + 28, hh * 0.48)
  } else if (layer.widgetKind === 'chat-dm') {
    // Sweet Y2K / IG Direct Message Bubble Card
    ctx.shadowColor = 'rgba(36, 33, 38, 0.18)'
    ctx.shadowBlur = 20
    ctx.shadowOffsetY = 8

    ctx.fillStyle = 'rgba(253, 251, 247, 0.94)'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 26)
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = '#2A2A2E'
    ctx.lineWidth = 3
    ctx.stroke()

    // Avatar dot
    const avR = h * 0.22
    const avX = -hw + avR + 22
    ctx.fillStyle = layer.accentColor || '#F5B7C6'
    ctx.beginPath()
    ctx.arc(avX, 0, avR, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#2A2A2E'
    ctx.lineWidth = 2.5
    ctx.stroke()
    ctx.fillStyle = '#2A2A2E'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `800 ${Math.round(avR * 0.85)}px Georgia, serif`
    ctx.fillText('♥', avX, 2)

    const tx = avX + avR + 18
    ctx.textAlign = 'left'
    ctx.fillStyle = '#8A8177'
    ctx.font = `700 ${Math.max(11, Math.round(h * 0.115))}px monospace`
    ctx.fillText(layer.meta || 'NEW MESSAGE · 刚刚', tx, -hh * 0.44)

    ctx.fillStyle = '#24211E'
    ctx.font = `700 ${Math.max(17, Math.round(h * 0.19))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.title || '今天拍到了超喜欢的照片！', tx, 0)

    ctx.fillStyle = '#C85A6E'
    ctx.font = `600 ${Math.max(13, Math.round(h * 0.135))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.subtitle || '♥ 已读 · Tap to reply', tx, hh * 0.44)
  } else if (layer.widgetKind === 'battery-mood') {
    // Keycap Y2K Mood Battery & Weather Sticker
    ctx.fillStyle = '#2A2A2E'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh + 6, w, h, 20)
    ctx.fill()

    ctx.fillStyle = layer.accentColor || '#F5B7C6'
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 20)
    ctx.fill()

    // Polka dots overlay
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 20)
    ctx.clip()
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    for (let x = -hw + 12; x < hw; x += 18) {
      for (let y = -hh + 12; y < hh; y += 18) {
        ctx.beginPath()
        ctx.arc(x, y, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()

    ctx.strokeStyle = '#2A2A2E'
    ctx.lineWidth = 3.5
    ctx.beginPath()
    ctx.roundRect(-hw, -hh, w, h, 20)
    ctx.stroke()

    // Battery body on left
    const bx = -hw + 24
    const by = -h * 0.22
    const bw = w * 0.26
    const bh = h * 0.44
    ctx.fillStyle = '#FFFDF9'
    ctx.strokeStyle = '#2A2A2E'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.roundRect(bx, by, bw, bh, 8)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#2A2A2E'
    ctx.fillRect(bx + bw + 2, -h * 0.09, 6, h * 0.18)

    // 4 cute battery cells
    const cellW = (bw - 16) / 4
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = c < 3 ? '#62B882' : '#A9DFBF'
      ctx.beginPath()
      ctx.roundRect(bx + 5 + c * (cellW + 2), by + 5, cellW, bh - 10, 3)
      ctx.fill()
    }

    const tx = bx + bw + 22
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#2A2A2E'
    ctx.font = `800 ${Math.max(12, Math.round(h * 0.12))}px monospace`
    ctx.fillText(layer.meta || 'MOOD · SUNNY 24°C', tx, -hh * 0.42)
    ctx.font = `800 ${Math.max(19, Math.round(h * 0.22))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.title || '快乐电量 98%', tx, 2)
    ctx.font = `600 ${Math.max(12, Math.round(h * 0.13))}px "Noto Sans SC", sans-serif`
    ctx.fillText(layer.subtitle || '元气满满营业中 ✦', tx, hh * 0.44)
  } else if (layer.widgetKind === 'receipt') {
    // Vintage Store Thermal Receipt Ticket with Zig-Zag Edges & Barcode
    ctx.shadowColor = 'rgba(30, 27, 24, 0.2)'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 8

    ctx.fillStyle = '#FCFBF8'
    ctx.beginPath()
    const zig = 14
    ctx.moveTo(-hw, -hh + 8)
    for (let x = -hw; x < hw; x += zig) {
      ctx.lineTo(x + zig / 2, -hh)
      ctx.lineTo(Math.min(hw, x + zig), -hh + 8)
    }
    ctx.lineTo(hw, hh - 8)
    for (let x = hw; x > -hw; x -= zig) {
      ctx.lineTo(x - zig / 2, hh)
      ctx.lineTo(Math.max(-hw, x - zig), hh - 8)
    }
    ctx.closePath()
    ctx.fill()

    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = 'rgba(42, 42, 46, 0.2)'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = '#262422'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `800 ${Math.max(18, Math.round(w * 0.085))}px monospace`
    ctx.fillText('MOTIA RECEIPT', 0, -hh + h * 0.14)

    ctx.fillStyle = '#7A7268'
    ctx.font = `600 ${Math.max(12, Math.round(w * 0.045))}px monospace`
    ctx.fillText(layer.meta || '2026-12-23  #0042', 0, -hh + h * 0.23)

    // Dashed receipt rule
    ctx.strokeStyle = '#BDB5A8'
    ctx.lineWidth = 2
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    ctx.moveTo(-hw + 22, -hh + h * 0.3)
    ctx.lineTo(hw - 22, -hh + h * 0.3)
    ctx.moveTo(-hw + 22, hh - h * 0.26)
    ctx.lineTo(hw - 22, hh - h * 0.26)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.textAlign = 'left'
    ctx.fillStyle = '#262422'
    ctx.font = `700 ${Math.max(15, Math.round(w * 0.056))}px "Noto Sans SC", monospace`
    ctx.fillText(`01  ${layer.title || '今日好心情 x1'}`, -hw + 26, -hh + h * 0.43)
    ctx.fillText(`02  ${layer.subtitle || '冰拿铁与晚霞 x1'}`, -hw + 26, -hh + h * 0.56)
    ctx.textAlign = 'right'
    ctx.fillText('FREE', hw - 26, -hh + h * 0.67)

    // Realistic barcode stripes
    const bcLeft = -hw + 34
    const bcRight = hw - 34
    const bcTop = hh - h * 0.21
    const bcH = h * 0.12
    ctx.fillStyle = '#262422'
    let bx = bcLeft
    let step = 0
    while (bx < bcRight - 4) {
      const bw = ((step * 7 + 3) % 4) + 2
      ctx.fillRect(bx, bcTop, bw, bcH)
      bx += bw + (((step * 5 + 2) % 3) + 2)
      step++
    }
  }

  ctx.restore()
}

function traceFrameSlotPath(
  ctx: CanvasRenderingContext2D,
  slot: FrameSlot,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.beginPath()
  if (slot.shape === 'ellipse') {
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
  } else if (slot.shape === 'heart') {
    const cx = x + w / 2
    const topY = y + h * 0.28
    ctx.moveTo(cx, y + h * 0.96)
    ctx.bezierCurveTo(x + w * 0.05, y + h * 0.68, x, y + h * 0.36, x + w * 0.14, y + h * 0.16)
    ctx.bezierCurveTo(x + w * 0.28, y - h * 0.02, x + w * 0.48, y + h * 0.06, cx, topY)
    ctx.bezierCurveTo(x + w * 0.52, y + h * 0.06, x + w * 0.72, y - h * 0.02, x + w * 0.86, y + h * 0.16)
    ctx.bezierCurveTo(x + w, y + h * 0.36, x + w * 0.95, y + h * 0.68, cx, y + h * 0.96)
    ctx.closePath()
  } else {
    const r = slot.radius ? slot.radius * Math.min(w, h) : 0
    if (r > 0) {
      ctx.roundRect(x, y, w, h, Math.min(r, Math.min(w, h) / 2))
    } else {
      ctx.rect(x, y, w, h)
    }
  }
}

function drawSlotCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  zoom = 1,
  offsetX = 0,
  offsetY = 0
) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return
  const baseScale = Math.max(w / iw, h / ih) * Math.max(1, zoom)
  const dw = iw * baseScale
  const dh = ih * baseScale
  const dx = x + (w - dw) / 2 + offsetX * w * 0.45
  const dy = y + (h - dh) / 2 + offsetY * h * 0.45
  ctx.drawImage(img, dx, dy, dw, dh)
}

function drawFrameLayer(
  ctx: CanvasRenderingContext2D,
  layer: FrameLayer,
  imageCache: Map<string, HTMLImageElement>,
  showGuides: boolean,
  activeSlotIndex?: number | null
) {
  const frameImg = imageCache.get(layer.frameSrc)
  const w = layer.width
  const h = layer.height
  const hw = w / 2
  const hh = h / 2

  ctx.save()
  ctx.translate(layer.x, layer.y)
  ctx.rotate((layer.rotation * Math.PI) / 180)
  ctx.globalAlpha = layer.opacity

  const bleed = 2
  const emptyCenters: { cx: number; cy: number; minDim: number }[] = []

  // 1. Draw each photo slot underneath the frame artwork
  layer.slots.forEach((slot, idx) => {
    const effX = layer.flipX ? 1 - slot.x - slot.w : slot.x
    const effY = layer.flipY ? 1 - slot.y - slot.h : slot.y
    const effRot =
      (slot.rotation || 0) * (layer.flipX ? -1 : 1) * (layer.flipY ? -1 : 1)

    const sw = slot.w * w
    const sh = slot.h * h
    const scx = -hw + effX * w + sw / 2
    const scy = -hh + effY * h + sh / 2

    const photoImg = slot.photoSrc ? imageCache.get(slot.photoSrc) : undefined

    ctx.save()
    ctx.translate(scx, scy)
    if (effRot) ctx.rotate((effRot * Math.PI) / 180)

    traceFrameSlotPath(
      ctx,
      slot,
      -sw / 2 - bleed,
      -sh / 2 - bleed,
      sw + bleed * 2,
      sh + bleed * 2
    )
    ctx.clip()

    if (photoImg) {
      ctx.filter = FILTER_MAP[slot.filter || 'none'] || 'none'
      drawSlotCoverImage(
        ctx,
        photoImg,
        -sw / 2 - bleed,
        -sh / 2 - bleed,
        sw + bleed * 2,
        sh + bleed * 2,
        slot.scale || 1,
        slot.offsetX || 0,
        slot.offsetY || 0
      )
      ctx.filter = 'none'
    } else if (showGuides) {
      // ProCCD-style neutral slot placeholder (only shown in interactive editor, never on export!)
      ctx.fillStyle = 'rgba(210, 211, 217, 0.94)'
      ctx.fillRect(-sw / 2 - bleed, -sh / 2 - bleed, sw + bleed * 2, sh + bleed * 2)
      emptyCenters.push({ cx: scx, cy: scy, minDim: Math.min(sw, sh) })
    }

    if (showGuides && activeSlotIndex === idx && photoImg) {
      ctx.strokeStyle = 'rgba(200, 90, 75, 0.9)'
      ctx.lineWidth = 5
      ctx.strokeRect(-sw / 2 + 2, -sh / 2 + 2, sw - 4, sh - 4)
    }

    ctx.restore()
  })

  // 2. Composite high-resolution photographic/textured frame artwork on top
  if (frameImg) {
    ctx.save()
    if (layer.shadow) {
      ctx.shadowColor = 'rgba(32, 29, 26, 0.20)'
      ctx.shadowBlur = 18
      ctx.shadowOffsetY = 6
    }
    ctx.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1)
    ctx.drawImage(frameImg, -hw, -hh, w, h)
    ctx.restore()
  }

  // 3. Draw crisp circular "+" add-photo buttons in the center of empty slots (preview only!)
  if (showGuides && emptyCenters.length > 0) {
    for (const { cx, cy, minDim } of emptyCenters) {
      const btnR = Math.max(20, Math.min(44, minDim * 0.16))
      ctx.save()
      ctx.fillStyle = 'rgba(64, 65, 70, 0.92)'
      ctx.beginPath()
      ctx.arc(cx, cy, btnR, 0, Math.PI * 2)
      ctx.fill()

      const arm = btnR * 0.42
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = Math.max(2.5, btnR * 0.09)
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(cx - arm, cy)
      ctx.lineTo(cx + arm, cy)
      ctx.moveTo(cx, cy - arm)
      ctx.lineTo(cx, cy + arm)
      ctx.stroke()
      ctx.restore()
    }
  }

  ctx.restore()
}

export interface RenderCollageOptions {
  logicalWidth: number
  logicalHeight: number
  screens: number
  backgroundId: string
  backgroundConfig?: BackgroundConfig
  customBgImg?: HTMLImageElement | null
  layers: CollageLayer[]
  imageCache: Map<string, HTMLImageElement>
  selectedLayerId?: string | null
  activeFrameSlotIndex?: number | null
  showGuides?: boolean
}

export function renderCollageToCanvas(
  canvas: HTMLCanvasElement,
  opts: RenderCollageOptions
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const {
    logicalWidth,
    logicalHeight,
    screens,
    backgroundId,
    backgroundConfig,
    customBgImg,
    layers,
    imageCache,
  } = opts
  const scaleX = canvas.width / logicalWidth
  const scaleY = canvas.height / logicalHeight

  ctx.save()
  ctx.scale(scaleX, scaleY)

  // 1. Background (rich BackgroundConfig first, fallback to legacy backgroundId)
  const handled = backgroundConfig
    ? drawBackgroundConfig(ctx, backgroundConfig, logicalWidth, logicalHeight, customBgImg)
    : false
  if (!handled) {
    drawBackgroundOnCanvas(ctx, backgroundId, logicalWidth, logicalHeight, customBgImg)
  }

  // 2. Layers
  for (const layer of layers) {
    if (!layer.visible) continue
    if (layer.type === 'photo') {
      drawPhotoLayer(
        ctx,
        layer,
        layer.src ? imageCache.get(layer.src) : undefined,
        Boolean(opts.showGuides)
      )
    } else if (layer.type === 'sticker') {
      drawStickerLayer(ctx, layer, imageCache.get(layer.src))
    } else if (layer.type === 'text') {
      drawTextLayer(ctx, layer)
    } else if (layer.type === 'doodle') {
      drawDoodleLayer(ctx, layer)
    } else if (layer.type === 'widget') {
      drawWidgetLayer(ctx, layer)
    } else if (layer.type === 'frame') {
      drawFrameLayer(
        ctx,
        layer,
        imageCache,
        Boolean(opts.showGuides),
        layer.id === opts.selectedLayerId ? opts.activeFrameSlotIndex : null
      )
    }
  }

  // 3. Multi-screen dashed seam guides (preview only)
  if (opts.showGuides && screens > 1) {
    const screenW = logicalWidth / screens
    ctx.save()
    ctx.strokeStyle = 'rgba(47, 42, 38, 0.35)'
    ctx.lineWidth = 3
    ctx.setLineDash([12, 10])
    for (let i = 1; i < screens; i++) {
      const gx = i * screenW
      ctx.beginPath()
      ctx.moveTo(gx, 0)
      ctx.lineTo(gx, logicalHeight)
      ctx.stroke()
    }
    ctx.restore()
  }

  // 4. Selection bounding box (preview only)
  if (opts.showGuides && opts.selectedLayerId) {
    const sel = layers.find((l) => l.id === opts.selectedLayerId)
    if (sel && sel.type !== 'doodle') {
      ctx.save()
      ctx.translate(sel.x, sel.y)
      ctx.rotate((sel.rotation * Math.PI) / 180)
      ctx.strokeStyle = '#C98A3A'
      ctx.lineWidth = 4
      ctx.setLineDash([10, 6])
      ctx.strokeRect(-sel.width / 2 - 6, -sel.height / 2 - 6, sel.width + 12, sel.height + 12)
      ctx.setLineDash([])

      // 4-Corner Resize handles (matching ProCCD Screenshot 7!)
      ctx.fillStyle = '#FFFFFF'
      ctx.strokeStyle = '#C98A3A'
      ctx.lineWidth = 3.5
      const corners = [
        [-sel.width / 2 - 6, -sel.height / 2 - 6],
        [sel.width / 2 + 6, -sel.height / 2 - 6],
        [-sel.width / 2 - 6, sel.height / 2 + 6],
        [sel.width / 2 + 6, sel.height / 2 + 6],
      ]
      for (const [cx, cy] of corners) {
        ctx.beginPath()
        ctx.arc(cx, cy, 14, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }

      // Rotate handle (top-center)
      ctx.beginPath()
      ctx.moveTo(0, -sel.height / 2 - 6)
      ctx.lineTo(0, -sel.height / 2 - 42)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(0, -sel.height / 2 - 48, 15, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      ctx.restore()
    }
  }

  ctx.restore()
}
