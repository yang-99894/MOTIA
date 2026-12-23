import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookmarkPlus, Download, Shuffle, Sparkles, Upload } from 'lucide-react'
import { AccentPicker } from '../components/AccentPicker'
import { loadImage, readFileAsDataURL, saveCustomSticker } from '../utils/storage'
import { SPRING_SNAPPY } from '../utils/motion'

interface PunchStudioProps {
  onRegisterHeaderActions?: (node: React.ReactNode) => void
}

type PunchMode = 'dot-swap' | 'half-sheet' | 'badge'
type BlockSide = 'right' | 'left' | 'top' | 'bottom'
type PunchShape = 'circle' | 'star' | 'heart' | 'clover' | 'star-badge'
type BadgeShape = 'circle' | 'heart' | 'cat-ear' | 'puffy-star'
type DistributionMode = 'random' | 'grid' | 'edge'
type PunchTab = 'layout' | 'color' | 'dots'
type PunchRatio = '4:3' | '1:1' | '3:4' | '3:2'

const PASTEL_COLORS = [
  { name: '海盐冰蓝', hex: '#BCEEFC' },
  { name: '黄油浅黄', hex: '#FAF3B0' },
  { name: '草莓奶霜', hex: '#FAD6E0' },
  { name: '薄荷苏打', hex: '#CBEFE2' },
  { name: '芋泥奶紫', hex: '#E4D8FA' },
  { name: '燕麦奶油', hex: '#F3E8D5' },
  { name: '暖橘杏仁', hex: '#FCE0C2' },
  { name: '朱砂红莓', hex: '#D1493B' },
]

const CONFETTI_COLORS = ['#BCEEFC', '#FAF3B0', '#FAD6E0', '#CBEFE2', '#FCE0C2']

const RATIO_DIMS: Record<PunchRatio, [number, number]> = {
  '4:3': [1440, 1080],
  '3:2': [1440, 960],
  '1:1': [1200, 1200],
  '3:4': [1080, 1440],
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface DotSpec {
  nx: number
  ny: number
  sizeFactor: number
  rotation: number
  confettiColor: string
}

function traceShape(
  ctx: CanvasRenderingContext2D,
  shape: PunchShape,
  cx: number,
  cy: number,
  r: number,
  rotation = 0
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(rotation)
  ctx.beginPath()

  if (shape === 'circle' || shape === 'star-badge') {
    ctx.arc(0, 0, r, 0, Math.PI * 2)
  } else if (shape === 'star') {
    const inner = r * 0.44
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : inner
      const ang = (Math.PI / 5) * i - Math.PI / 2
      const px = Math.cos(ang) * rad
      const py = Math.sin(ang) * rad
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
  } else if (shape === 'heart') {
    const s = r * 1.1
    ctx.moveTo(0, s * 0.85)
    ctx.bezierCurveTo(-s * 1.15, s * 0.15, -s * 1.05, -s * 0.85, 0, -s * 0.3)
    ctx.bezierCurveTo(s * 1.05, -s * 0.85, s * 1.15, s * 0.15, 0, s * 0.85)
    ctx.closePath()
  } else if (shape === 'clover') {
    const lobe = r * 0.56
    const offset = r * 0.42
    ctx.arc(-offset, -offset, lobe, 0, Math.PI * 2)
    ctx.arc(offset, -offset, lobe, 0, Math.PI * 2)
    ctx.arc(-offset, offset, lobe, 0, Math.PI * 2)
    ctx.arc(offset, offset, lobe, 0, Math.PI * 2)
  }
  ctx.restore()
}

function traceBadgeShape(
  ctx: CanvasRenderingContext2D,
  shape: BadgeShape,
  cx: number,
  cy: number,
  R: number
) {
  ctx.beginPath()
  if (shape === 'circle') {
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
  } else if (shape === 'heart') {
    const s = R * 1.04
    ctx.moveTo(cx, cy + s * 0.88)
    ctx.bezierCurveTo(cx - s * 1.24, cy + s * 0.24, cx - s * 1.1, cy - s * 0.82, cx, cy - s * 0.32)
    ctx.bezierCurveTo(cx + s * 1.1, cy - s * 0.82, cx + s * 1.24, cy + s * 0.24, cx, cy + s * 0.88)
    ctx.closePath()
  } else if (shape === 'cat-ear') {
    const r = R * 0.94
    ctx.moveTo(cx - r * 0.58, cy - r * 0.64)
    ctx.quadraticCurveTo(cx - r * 0.88, cy - r * 1.12, cx - r * 0.94, cy - r * 0.35)
    ctx.bezierCurveTo(cx - r * 1.05, cy + r * 0.48, cx - r * 0.68, cy + r * 0.98, cx, cy + r * 0.98)
    ctx.bezierCurveTo(cx + r * 0.68, cy + r * 0.98, cx + r * 1.05, cy + r * 0.48, cx + r * 0.94, cy - r * 0.35)
    ctx.quadraticCurveTo(cx + r * 0.88, cy - r * 1.12, cx + r * 0.58, cy - r * 0.64)
    ctx.quadraticCurveTo(cx, cy - r * 0.78, cx - r * 0.58, cy - r * 0.64)
    ctx.closePath()
  } else {
    // puffy-star (rounded 5-point star badge like Walkcolor reference!)
    const outer = R * 1.02
    const inner = R * 0.62
    const pts: { x: number; y: number }[] = []
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? outer : inner
      const ang = (Math.PI / 5) * i - Math.PI / 2
      pts.push({ x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad })
    }
    for (let i = 0; i < 10; i++) {
      const prev = pts[(i + 9) % 10]
      const curr = pts[i]
      const next = pts[(i + 1) % 10]
      const mx1 = (prev.x + curr.x) / 2
      const my1 = (prev.y + curr.y) / 2
      const mx2 = (curr.x + next.x) / 2
      const my2 = (curr.y + next.y) / 2
      if (i === 0) ctx.moveTo(mx1, my1)
      ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2)
    }
    ctx.closePath()
  }
}

function drawInnerStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = color
  ctx.beginPath()
  const inner = r * 0.45
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : inner
    const ang = (Math.PI / 5) * i - Math.PI / 2
    const px = Math.cos(ang) * rad
    const py = Math.sin(ang) * rad
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const ir = img.width / img.height
  const br = w / h
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height
  if (ir > br) {
    sw = img.height * br
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / br
    sy = (img.height - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

export const PunchStudio: React.FC<PunchStudioProps> = ({ onRegisterHeaderActions }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null)
  const [activeTab, setActiveTab] = useState<PunchTab>('layout')
  const [toast, setToast] = useState<string | null>(null)

  const [mode, setMode] = useState<PunchMode>('dot-swap')
  const [ratio, setRatio] = useState<PunchRatio>('4:3')
  const [blockSide, setBlockSide] = useState<BlockSide>('right')
  const [blockRatio, setBlockRatio] = useState<number>(50)
  const [blockColor, setBlockColor] = useState<string>('#BCEEFC')
  const [multiColorDots, setMultiColorDots] = useState<boolean>(false)
  const [embossShadow, setEmbossShadow] = useState<boolean>(true)

  // Punch die-cut states
  const [shape, setShape] = useState<PunchShape>('star')
  const [dotSize, setDotSize] = useState<number>(24)
  const [sizeVariance, setSizeVariance] = useState<number>(4)
  const [dotCount, setDotCount] = useState<number>(18)
  const [distribution, setDistribution] = useState<DistributionMode>('random')
  const [seed, setSeed] = useState<number>(202612)

  // Baji Badge states (Walkcolor badge.exe style!)
  const [badgeShape, setBadgeShape] = useState<BadgeShape>('circle')
  const [badgeGlitter, setBadgeGlitter] = useState<boolean>(true)
  const [badgeRimDots, setBadgeRimDots] = useState<boolean>(true)
  const [badgeCaption, setBadgeCaption] = useState<string>('Lucky girl era ✦')

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2200)
  }

  useEffect(() => {
    if (!imageUrl) {
      setLoadedImg(null)
      return
    }
    loadImage(imageUrl).then(setLoadedImg).catch(() => {})
  }, [imageUrl])

  const dots = useMemo<DotSpec[]>(() => {
    const rand = mulberry32(seed)
    const list: DotSpec[] = []
    if (distribution === 'grid') {
      const cols = Math.max(2, Math.round(Math.sqrt(dotCount)))
      const rows = Math.max(2, Math.ceil(dotCount / cols))
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (list.length >= dotCount) break
          list.push({
            nx: (c + 0.5) / cols,
            ny: (r + 0.5) / rows,
            sizeFactor: rand() * 2 - 1,
            rotation: (rand() - 0.5) * 0.35,
            confettiColor: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
          })
        }
      }
    } else if (distribution === 'edge') {
      for (let i = 0; i < dotCount; i++) {
        const edge = i % 4
        let nx = 0.1 + rand() * 0.8
        let ny = 0.1 + rand() * 0.8
        if (edge === 0) ny = 0.06 + rand() * 0.22
        else if (edge === 1) ny = 0.72 + rand() * 0.22
        else if (edge === 2) nx = 0.06 + rand() * 0.22
        else nx = 0.72 + rand() * 0.22
        list.push({
          nx,
          ny,
          sizeFactor: rand() * 2 - 1,
          rotation: (rand() - 0.5) * 0.6,
          confettiColor: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
        })
      }
    } else {
      for (let i = 0; i < dotCount; i++) {
        list.push({
          nx: 0.07 + rand() * 0.86,
          ny: 0.07 + rand() * 0.86,
          sizeFactor: rand() * 2 - 1,
          rotation: (rand() - 0.5) * 0.55,
          confettiColor: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
        })
      }
    }
    return list
  }, [dotCount, distribution, seed])

  const renderPunchCanvas = (targetCanvas: HTMLCanvasElement) => {
    const ctx = targetCanvas.getContext('2d')
    if (!ctx || !loadedImg) return

    if (mode === 'badge') {
      const S = 1080
      targetCanvas.width = S
      targetCanvas.height = S
      ctx.clearRect(0, 0, S, S)

      const cx = S / 2
      const cy = S / 2
      const R = S * 0.43

      // Soft outer pin drop shadow
      ctx.save()
      ctx.shadowColor = 'rgba(30, 28, 34, 0.28)'
      ctx.shadowBlur = 36
      ctx.shadowOffsetY = 16
      traceBadgeShape(ctx, badgeShape, cx, cy, R)
      ctx.fillStyle = blockColor
      ctx.fill()
      ctx.restore()

      // Clip inside badge contour
      ctx.save()
      traceBadgeShape(ctx, badgeShape, cx, cy, R)
      ctx.clip()

      // Colored rim mat + centered photo
      ctx.fillStyle = blockColor
      ctx.fillRect(0, 0, S, S)

      if (badgeRimDots) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)'
        for (let x = 36; x < S; x += 38) {
          for (let y = 36; y < S; y += 38) {
            ctx.beginPath()
            ctx.arc(x, y, 6.5, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // Inner photo window (slightly inset so cute polka-dot rim frames it, or full-bleed)
      const innerR = badgeRimDots ? R * 0.87 : R * 1.02
      ctx.save()
      traceBadgeShape(ctx, badgeShape, cx, cy, innerR)
      ctx.clip()
      drawCover(ctx, loadedImg, cx - innerR * 1.15, cy - innerR * 1.15, innerR * 2.3, innerR * 2.3)
      ctx.restore()

      // Optional Holo Glitter Sparkle Film
      if (badgeGlitter) {
        const rand = mulberry32(seed)
        for (let i = 0; i < 65; i++) {
          const gx = cx + (rand() * 2 - 1) * R * 0.92
          const gy = cy + (rand() * 2 - 1) * R * 0.92
          const gr = 2 + rand() * 5.5
          ctx.fillStyle = `rgba(255, 255, 255, ${0.28 + rand() * 0.5})`
          ctx.beginPath()
          ctx.arc(gx, gy, gr, 0, Math.PI * 2)
          ctx.fill()
          if (i % 7 === 0) {
            drawInnerStar(ctx, gx, gy, gr * 2.4, 'rgba(255,255,255,0.82)')
          }
        }
      }

      // Badge Slogan Sticker Pill
      if (badgeCaption.trim()) {
        ctx.save()
        const fontSz = 52
        ctx.font = `800 ${fontSz}px "Caveat", "Ma Shan Zheng", cursive`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const ty = cy + R * 0.56
        ctx.lineWidth = 13
        ctx.lineJoin = 'round'
        ctx.strokeStyle = '#FFFFFF'
        ctx.strokeText(badgeCaption, cx, ty)
        ctx.fillStyle = '#D1496B'
        ctx.fillText(badgeCaption, cx, ty)
        ctx.restore()
      }

      // 3D Tin-Pin Dome Specular Highlight + Wrapped Rim Shadow
      const dome = ctx.createRadialGradient(
        cx - R * 0.32,
        cy - R * 0.38,
        R * 0.06,
        cx,
        cy,
        R * 1.05
      )
      dome.addColorStop(0, 'rgba(255, 255, 255, 0.42)')
      dome.addColorStop(0.32, 'rgba(255, 255, 255, 0.08)')
      dome.addColorStop(0.82, 'rgba(0, 0, 0, 0)')
      dome.addColorStop(1, 'rgba(20, 18, 24, 0.28)')
      ctx.fillStyle = dome
      ctx.fillRect(0, 0, S, S)

      // Crisp inner rim highlight ring
      traceBadgeShape(ctx, badgeShape, cx, cy, R - 4)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'
      ctx.lineWidth = 6
      ctx.stroke()

      ctx.restore()
      return
    }

    const [W, H] = RATIO_DIMS[ratio]
    targetCanvas.width = W
    targetCanvas.height = H
    ctx.clearRect(0, 0, W, H)

    const isHorizontalSplit = blockSide === 'left' || blockSide === 'right'
    const frac = blockRatio / 100

    let photoRect = { x: 0, y: 0, w: W, h: H }
    let colorRect = { x: 0, y: 0, w: W, h: H }

    if (isHorizontalSplit) {
      const colorW = Math.round(W * frac)
      const photoW = W - colorW
      if (blockSide === 'right') {
        photoRect = { x: 0, y: 0, w: photoW, h: H }
        colorRect = { x: photoW, y: 0, w: colorW, h: H }
      } else {
        colorRect = { x: 0, y: 0, w: colorW, h: H }
        photoRect = { x: colorW, y: 0, w: photoW, h: H }
      }
    } else {
      const colorH = Math.round(H * frac)
      const photoH = H - colorH
      if (blockSide === 'top') {
        colorRect = { x: 0, y: 0, w: W, h: colorH }
        photoRect = { x: 0, y: colorH, w: W, h: photoH }
      } else {
        photoRect = { x: 0, y: 0, w: W, h: photoH }
        colorRect = { x: 0, y: photoH, w: W, h: colorH }
      }
    }

    const baseScale = Math.min(W, H) / 600

    const strokeDieCutShadow = (cx: number, cy: number, radius: number, rot: number) => {
      if (!embossShadow) return
      ctx.save()
      traceShape(ctx, shape, cx, cy, radius, rot)
      ctx.clip()
      traceShape(ctx, shape, cx, cy + 3 * baseScale, radius + 2, rot)
      ctx.strokeStyle = 'rgba(30, 26, 22, 0.24)'
      ctx.lineWidth = 6 * baseScale
      ctx.stroke()
      ctx.restore()
    }

    if (mode === 'dot-swap') {
      ctx.save()
      ctx.beginPath()
      ctx.rect(photoRect.x, photoRect.y, photoRect.w, photoRect.h)
      ctx.clip()
      drawCover(ctx, loadedImg, photoRect.x, photoRect.y, photoRect.w, photoRect.h)
      ctx.restore()

      ctx.fillStyle = blockColor
      ctx.fillRect(colorRect.x, colorRect.y, colorRect.w, colorRect.h)

      for (const d of dots) {
        const radius = Math.max(6, (dotSize + d.sizeFactor * sizeVariance * 1.4) * baseScale)
        const px = photoRect.x + d.nx * photoRect.w
        const py = photoRect.y + d.ny * photoRect.h
        const cx = colorRect.x + d.nx * colorRect.w
        const cy = colorRect.y + d.ny * colorRect.h

        ctx.save()
        if (embossShadow) {
          ctx.shadowColor = 'rgba(30, 26, 22, 0.18)'
          ctx.shadowBlur = 10 * baseScale
          ctx.shadowOffsetY = 4 * baseScale
        }
        traceShape(ctx, shape, px, py, radius, d.rotation)
        ctx.fillStyle = multiColorDots ? d.confettiColor : blockColor
        ctx.fill()
        ctx.shadowColor = 'transparent'
        if (shape === 'star-badge') drawInnerStar(ctx, px, py, radius * 0.56, '#1E1B18')
        ctx.restore()

        ctx.save()
        traceShape(ctx, shape, cx, cy, radius, d.rotation)
        ctx.clip()
        drawCover(ctx, loadedImg, colorRect.x, colorRect.y, colorRect.w, colorRect.h)
        ctx.restore()
        strokeDieCutShadow(cx, cy, radius, d.rotation)

        if (shape === 'star-badge') drawInnerStar(ctx, cx, cy, radius * 0.56, '#FDFCF9')
      }
    } else {
      drawCover(ctx, loadedImg, 0, 0, W, H)
      ctx.save()
      if (embossShadow) {
        ctx.shadowColor = 'rgba(30, 26, 22, 0.2)'
        ctx.shadowBlur = 18
      }
      ctx.fillStyle = blockColor
      ctx.fillRect(colorRect.x, colorRect.y, colorRect.w, colorRect.h)
      ctx.restore()

      for (const d of dots) {
        const radius = Math.max(8, (dotSize + d.sizeFactor * sizeVariance * 1.4) * baseScale)
        const cx = colorRect.x + d.nx * colorRect.w
        const cy = colorRect.y + d.ny * colorRect.h

        ctx.save()
        traceShape(ctx, shape, cx, cy, radius, d.rotation)
        ctx.clip()
        drawCover(ctx, loadedImg, 0, 0, W, H)
        ctx.restore()
        strokeDieCutShadow(cx, cy, radius, d.rotation)
        if (shape === 'star-badge') drawInnerStar(ctx, cx, cy, radius * 0.56, '#FDFCF9')

        const px = photoRect.x + d.nx * photoRect.w
        const py = photoRect.y + d.ny * photoRect.h
        ctx.save()
        if (embossShadow) {
          ctx.shadowColor = 'rgba(30, 26, 22, 0.2)'
          ctx.shadowBlur = 10 * baseScale
          ctx.shadowOffsetY = 4 * baseScale
        }
        traceShape(ctx, shape, px, py, radius, d.rotation)
        ctx.fillStyle = multiColorDots ? d.confettiColor : blockColor
        ctx.fill()
        ctx.shadowColor = 'transparent'
        if (shape === 'star-badge') drawInnerStar(ctx, px, py, radius * 0.56, '#1E1B18')
        ctx.restore()
      }
    }
  }

  useEffect(() => {
    if (!canvasRef.current || !loadedImg) return
    renderPunchCanvas(canvasRef.current)
  }, [
    loadedImg,
    mode,
    ratio,
    blockSide,
    blockRatio,
    blockColor,
    multiColorDots,
    embossShadow,
    shape,
    dotSize,
    sizeVariance,
    dots,
    badgeShape,
    badgeGlitter,
    badgeRimDots,
    badgeCaption,
    seed,
  ])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await readFileAsDataURL(file)
    setImageUrl(url)
    e.target.value = ''
  }

  const handleRandomRecipe = () => {
    if (mode === 'badge') {
      const bShapes: BadgeShape[] = ['circle', 'heart', 'cat-ear', 'puffy-star']
      setBadgeShape(bShapes[Math.floor(Math.random() * bShapes.length)])
      setBlockColor(PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)].hex)
      setBadgeGlitter(Math.random() > 0.25)
      setBadgeRimDots(Math.random() > 0.3)
      setSeed(Math.floor(Math.random() * 999999))
      return
    }
    const modes: PunchMode[] = ['dot-swap', 'half-sheet']
    const sides: BlockSide[] = ['right', 'left', 'top', 'bottom']
    const shapes: PunchShape[] = ['circle', 'star', 'heart', 'clover', 'star-badge']
    setMode(modes[Math.floor(Math.random() * modes.length)])
    setBlockSide(sides[Math.floor(Math.random() * sides.length)])
    setBlockRatio(40 + Math.floor(Math.random() * 21))
    setBlockColor(PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)].hex)
    setShape(shapes[Math.floor(Math.random() * shapes.length)])
    setMultiColorDots(Math.random() > 0.5)
    setDotSize(18 + Math.floor(Math.random() * 18))
    setDotCount(14 + Math.floor(Math.random() * 20))
    setSeed(Math.floor(Math.random() * 999999))
  }

  const handleExport = () => {
    if (!canvasRef.current || !loadedImg) return
    const link = document.createElement('a')
    link.download = `${mode === 'badge' ? 'motia-badge' : 'motia-punch'}-${Date.now()}.png`
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
    showToast(mode === 'badge' ? '已导出透明底吧唧徽章 PNG ✓' : '已导出高清压花作品 PNG ✓')
  }

  const handleSaveBadgeToStickers = async () => {
    if (!canvasRef.current || !loadedImg) return
    const src = canvasRef.current.toDataURL('image/png')
    await saveCustomSticker({
      id: `badge-${Date.now()}`,
      name: badgeCaption.trim() || '自制吧唧徽章',
      src,
      createdAt: Date.now(),
    })
    showToast('已存入拼贴工作台「收藏贴纸」✓')
  }

  useEffect(() => {
    if (!onRegisterHeaderActions) return
    onRegisterHeaderActions(
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={handleRandomRecipe}
          className="key inline-flex h-8 items-center gap-1 px-2.5 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">随机配方</span>
        </button>
        <label className="key inline-flex h-8 cursor-pointer items-center gap-1 px-2.5 text-xs">
          <Upload className="h-3.5 w-3.5" />
          <span>上传</span>
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>
        <AccentPicker />
        <button
          type="button"
          onClick={handleExport}
          disabled={!loadedImg}
          className="key key-accent inline-flex h-8 items-center gap-1 px-3.5 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          <span>导出</span>
        </button>
      </div>
    )
    return () => onRegisterHeaderActions(null)
  }, [
    loadedImg,
    mode,
    ratio,
    blockSide,
    blockRatio,
    blockColor,
    embossShadow,
    shape,
    dotSize,
    dotCount,
    seed,
    badgeShape,
    badgeGlitter,
    badgeRimDots,
    badgeCaption,
  ])

  return (
    <div className="sunlit-paper-desk relative flex h-[calc(100dvh-52px)] w-full flex-col overflow-hidden lg:flex-row lg:gap-3 lg:p-3.5">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING_SNAPPY}
            className="key-toast fixed left-1/2 top-15 z-50 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 font-mono-tech text-[11px] shadow-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Stage */}
      <main className="relative flex h-[45dvh] shrink-0 items-center justify-center p-4 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-8">
        <div className="pointer-events-none absolute left-5 top-4 hidden items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#8C8378] sm:flex">
          <span>{mode === 'badge' ? 'BAJI BADGE PRESS' : 'PUNCH PRESS STUDIO'}</span>
          <span>·</span>
          <span>
            {mode === 'dot-swap'
              ? 'DOT-SWAP'
              : mode === 'half-sheet'
                ? 'HALF-SHEET EMBOSS'
                : '3D GLOSSY PIN'}
          </span>
        </div>

        {loadedImg ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={SPRING_SNAPPY}
            className="relative"
          >
            <canvas
              ref={canvasRef}
              className={`max-h-[39dvh] max-w-full lg:max-h-[68vh] ${
                mode === 'badge'
                  ? 'bg-transparent'
                  : 'bg-[#FDFCF9] shadow-[0_1px_2px_rgba(30,27,24,0.08),0_22px_50px_rgba(30,27,24,0.16)]'
              }`}
            />
          </motion.div>
        ) : (
          <label className="floating-studio-panel flex h-56 w-76 cursor-pointer flex-col items-center justify-center gap-2.5 p-6 text-center transition hover:-translate-y-0.5">
            <div className="font-editorial text-2xl text-[#1E1B18] italic">Drop a photo :D</div>
            <span className="text-xs text-[#6E675E]">
              上传照片，制作压花打孔画报或立体吧唧徽章
            </span>
            <span className="key key-accent mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs">
              <Upload className="h-3.5 w-3.5" />
              选择本地照片
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        )}
      </main>

      {/* Retro .exe Control Window */}
      <aside className="floating-studio-panel flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-b-none! pb-[env(safe-area-inset-bottom)] lg:w-[332px] lg:flex-none lg:rounded-[16px]! lg:pb-0">
        <div className="win-bar shrink-0">
          <span>♥ {mode === 'badge' ? 'badge.exe' : 'punch.exe'}</span>
          <span className="flex items-center gap-1">
            <span className="win-dot text-[9px] leading-none">–</span>
            <span className="win-dot text-[8px] leading-none">□</span>
          </span>
        </div>

        <div className="px-3.5 pt-3">
          <div className="seg-track flex items-center gap-1 p-1">
            {(
              [
                ['layout', '玩法 & 款式'],
                ['color', '配色 & 质感'],
                ['dots', mode === 'badge' ? '徽章装饰' : '打孔参数'],
              ] as [PunchTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex-1 py-1.5 text-[11px] font-bold transition ${
                  activeTab === id ? 'seg-on' : 'text-[#6E675F]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-4">
          {activeTab === 'layout' && (
            <>
              <div>
                <div className="mb-2 text-[11px] font-bold text-[#4E4740]">选择玩法模式</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['dot-swap', '波点互换', '镜像打孔'],
                      ['half-sheet', '半幅压花', '色纸镂空'],
                      ['badge', '吧唧徽章', '立体亮闪'],
                    ] as [PunchMode, string, string][]
                  ).map(([m, title, sub]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`p-2 text-left ${mode === m ? 'key-chip is-on' : 'key-chip'}`}
                    >
                      <div className="text-xs font-bold">{title}</div>
                      <div className="mt-0.5 text-[10px] opacity-75">{sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'badge' ? (
                <div>
                  <div className="mb-2 text-[11px] font-bold text-[#4E4740]">吧唧异形轮廓</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['circle', '经典圆吧唧'],
                        ['heart', '饱满爱心章'],
                        ['cat-ear', '甜酷猫耳章'],
                        ['puffy-star', '胖胖五角星'],
                      ] as [BadgeShape, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setBadgeShape(id)}
                        className={`py-2 text-xs ${
                          badgeShape === id ? 'key-chip is-on' : 'key-chip'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <div className="mb-2 text-[11px] font-bold text-[#4E4740]">画布比例</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['4:3', '3:2', '1:1', '3:4'] as PunchRatio[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRatio(r)}
                          className={`py-1.5 font-mono-tech text-xs ${
                            ratio === r ? 'key-chip is-on' : 'key-chip'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-[11px] font-bold text-[#4E4740]">色纸方位</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          ['top', '上'],
                          ['bottom', '下'],
                          ['left', '左'],
                          ['right', '右'],
                        ] as [BlockSide, string][]
                      ).map(([side, label]) => (
                        <button
                          key={side}
                          type="button"
                          onClick={() => setBlockSide(side)}
                          className={`py-1.5 text-xs ${
                            blockSide === side ? 'key-chip is-on' : 'key-chip'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between text-[11px] font-bold text-[#4E4740]">
                      <span>色块占比</span>
                      <span className="font-mono-tech">{blockRatio}%</span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={75}
                      value={blockRatio}
                      onChange={(e) => setBlockRatio(Number(e.target.value))}
                      className="studio-slider w-full"
                    />
                  </div>
                </>
              )}
            </>
          )}

          {activeTab === 'color' && (
            <>
              <div>
                <div className="mb-2 text-[11px] font-bold text-[#4E4740]">
                  {mode === 'badge' ? '徽章包边色卡' : '压花色纸色卡'}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {PASTEL_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setBlockColor(c.hex)}
                      className={`flex flex-col items-center gap-1 p-1.5 ${
                        blockColor === c.hex ? 'key-chip is-on' : 'key-chip'
                      }`}
                    >
                      <span
                        className="h-6 w-full rounded-[6px] border border-[#2A2A2E]/40"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[10px]">{c.name.slice(0, 2)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="key-field flex items-center justify-between px-3 py-2">
                <span className="text-xs font-bold text-[#4E4740]">自由取色</span>
                <input
                  type="color"
                  value={blockColor}
                  onChange={(e) => setBlockColor(e.target.value)}
                  className="h-6 w-10 cursor-pointer border-0 bg-transparent"
                />
              </div>

              {mode !== 'badge' && (
                <div className="space-y-2.5 border-t border-[#DDD6C8] pt-3">
                  <label className="flex items-center justify-between text-xs font-medium text-[#4E4740]">
                    <span>真实冲压立体切口阴影</span>
                    <input
                      type="checkbox"
                      checked={embossShadow}
                      onChange={(e) => setEmbossShadow(e.target.checked)}
                      className="accent-[#2A2A2E]"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs font-medium text-[#4E4740]">
                    <span>照片侧使用马卡龙糖果彩点</span>
                    <input
                      type="checkbox"
                      checked={multiColorDots}
                      onChange={(e) => setMultiColorDots(e.target.checked)}
                      className="accent-[#2A2A2E]"
                    />
                  </label>
                </div>
              )}
            </>
          )}

          {activeTab === 'dots' && mode === 'badge' && (
            <div className="space-y-3.5">
              <div>
                <div className="mb-1.5 text-[11px] font-bold text-[#4E4740]">吧唧贴字标语</div>
                <input
                  value={badgeCaption}
                  onChange={(e) => setBadgeCaption(e.target.value)}
                  placeholder="输入徽章文字（留空则无文字）..."
                  className="key-field w-full px-3 py-2 text-xs outline-none"
                />
              </div>

              <label className="flex items-center justify-between text-xs font-medium text-[#4E4740]">
                <span>细闪星尘镭射膜（Glitter）</span>
                <input
                  type="checkbox"
                  checked={badgeGlitter}
                  onChange={(e) => setBadgeGlitter(e.target.checked)}
                  className="accent-[#2A2A2E]"
                />
              </label>

              <label className="flex items-center justify-between text-xs font-medium text-[#4E4740]">
                <span>波点包边衬圈</span>
                <input
                  type="checkbox"
                  checked={badgeRimDots}
                  onChange={(e) => setBadgeRimDots(e.target.checked)}
                  className="accent-[#2A2A2E]"
                />
              </label>

              {loadedImg && (
                <button
                  type="button"
                  onClick={handleSaveBadgeToStickers}
                  className="key key-accent flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
                >
                  <BookmarkPlus className="h-3.5 w-3.5" />
                  <span>将此吧唧存入拼贴「收藏贴纸」</span>
                </button>
              )}
            </div>
          )}

          {activeTab === 'dots' && mode !== 'badge' && (
            <>
              <div>
                <div className="mb-2 text-[11px] font-bold text-[#4E4740]">打孔刀模形状</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['circle', '圆形'],
                      ['star', '五角星'],
                      ['heart', '爱心'],
                      ['clover', '四叶草'],
                      ['star-badge', '星形圆章'],
                    ] as [PunchShape, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setShape(id)}
                      className={`py-1.5 text-[11px] ${
                        shape === id ? 'key-chip is-on' : 'key-chip'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] font-bold text-[#4E4740]">
                  <span>孔洞大小</span>
                  <span className="font-mono-tech">{dotSize}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={56}
                  value={dotSize}
                  onChange={(e) => setDotSize(Number(e.target.value))}
                  className="studio-slider w-full"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] font-bold text-[#4E4740]">
                  <span>大小错落感</span>
                  <span className="font-mono-tech">{sizeVariance}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={14}
                  value={sizeVariance}
                  onChange={(e) => setSizeVariance(Number(e.target.value))}
                  className="studio-slider w-full"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] font-bold text-[#4E4740]">
                  <span>打孔数量</span>
                  <span className="font-mono-tech">{dotCount}</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={56}
                  value={dotCount}
                  onChange={(e) => setDotCount(Number(e.target.value))}
                  className="studio-slider w-full"
                />
              </div>

              <div className="flex items-center gap-2 border-t border-[#DDD6C8] pt-3">
                <div className="seg-track flex flex-1 p-1">
                  {(
                    [
                      ['random', '随机'],
                      ['grid', '网格'],
                      ['edge', '边缘'],
                    ] as [DistributionMode, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDistribution(id)}
                      className={`flex-1 py-1 text-[11px] font-bold ${
                        distribution === id ? 'seg-on' : 'text-[#6C655D]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSeed((s) => s + Math.floor(Math.random() * 999 + 1))}
                  className="key inline-flex items-center gap-1 px-3 py-1.5 text-[11px]"
                >
                  <Shuffle className="h-3 w-3" />
                  <span>换排布</span>
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
