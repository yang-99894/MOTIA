import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Upload, Shuffle, Sparkles } from 'lucide-react'
import { loadImage, readFileAsDataURL } from '../utils/storage'
import { SPRING_SNAPPY } from '../utils/motion'

interface PunchStudioProps {
  onRegisterHeaderActions?: (node: React.ReactNode) => void
}

type PunchMode = 'dot-swap' | 'half-sheet'
type BlockSide = 'right' | 'left' | 'top' | 'bottom'
type PunchShape = 'circle' | 'star' | 'heart' | 'clover' | 'star-badge'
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

function drawInnerStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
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
  const [activeTab, setActiveTab] = useState<PunchTab>('dots')

  const [mode, setMode] = useState<PunchMode>('dot-swap')
  const [ratio, setRatio] = useState<PunchRatio>('4:3')
  const [blockSide, setBlockSide] = useState<BlockSide>('right')
  const [blockRatio, setBlockRatio] = useState<number>(50)
  const [blockColor, setBlockColor] = useState<string>('#BCEEFC')
  const [multiColorDots, setMultiColorDots] = useState<boolean>(false)

  const [shape, setShape] = useState<PunchShape>('star')
  const [dotSize, setDotSize] = useState<number>(24)
  const [sizeVariance, setSizeVariance] = useState<number>(4)
  const [dotCount, setDotCount] = useState<number>(18)
  const [distribution, setDistribution] = useState<DistributionMode>('random')
  const [seed, setSeed] = useState<number>(202612)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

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
        traceShape(ctx, shape, px, py, radius, d.rotation)
        ctx.fillStyle = multiColorDots ? d.confettiColor : blockColor
        ctx.fill()
        if (shape === 'star-badge') drawInnerStar(ctx, px, py, radius * 0.56, '#1E1B18')
        ctx.restore()

        ctx.save()
        traceShape(ctx, shape, cx, cy, radius, d.rotation)
        ctx.clip()
        drawCover(ctx, loadedImg, colorRect.x, colorRect.y, colorRect.w, colorRect.h)
        ctx.restore()

        if (shape === 'star-badge') drawInnerStar(ctx, cx, cy, radius * 0.56, '#FDFCF9')
      }
    } else {
      drawCover(ctx, loadedImg, 0, 0, W, H)
      ctx.fillStyle = blockColor
      ctx.fillRect(colorRect.x, colorRect.y, colorRect.w, colorRect.h)

      for (const d of dots) {
        const radius = Math.max(8, (dotSize + d.sizeFactor * sizeVariance * 1.4) * baseScale)
        const cx = colorRect.x + d.nx * colorRect.w
        const cy = colorRect.y + d.ny * colorRect.h

        ctx.save()
        traceShape(ctx, shape, cx, cy, radius, d.rotation)
        ctx.clip()
        drawCover(ctx, loadedImg, 0, 0, W, H)
        ctx.restore()
        if (shape === 'star-badge') drawInnerStar(ctx, cx, cy, radius * 0.56, '#FDFCF9')

        const px = photoRect.x + d.nx * photoRect.w
        const py = photoRect.y + d.ny * photoRect.h
        ctx.save()
        traceShape(ctx, shape, px, py, radius, d.rotation)
        ctx.fillStyle = multiColorDots ? d.confettiColor : blockColor
        ctx.fill()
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
    shape,
    dotSize,
    sizeVariance,
    dots,
  ])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await readFileAsDataURL(file)
    setImageUrl(url)
    e.target.value = ''
  }

  const handleRandomRecipe = () => {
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
    link.download = `punch-studio-${Date.now()}.png`
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  useEffect(() => {
    if (!onRegisterHeaderActions) return
    onRegisterHeaderActions(
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleRandomRecipe}
          className="inline-flex h-7 items-center gap-1 border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 text-xs font-medium text-[#1E1B18] transition hover:border-[#1E1B18]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D1493B]" />
          随机配方
        </motion.button>
        <label className="inline-flex h-7 cursor-pointer items-center gap-1 border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 text-xs font-medium text-[#1E1B18] transition hover:border-[#1E1B18]">
          <Upload className="h-3.5 w-3.5" />
          上传
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleExport}
          disabled={!loadedImg}
          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#24211E] px-4 text-xs font-medium text-[#FDFBF8] shadow-xs transition hover:bg-[#3B3530] disabled:opacity-40"
        >
          <Download className="h-3.5 w-3.5" />
          高清导出
        </motion.button>
      </div>
    )
    return () => onRegisterHeaderActions(null)
  }, [loadedImg, mode, ratio, blockSide, blockRatio, blockColor, shape, dotSize, dotCount, seed])

  return (
    <div className="sunlit-paper-desk flex h-[calc(100dvh-52px)] w-full flex-col overflow-hidden lg:flex-row lg:gap-3 lg:p-3.5">
      {/* Upper Preview Stage (dooo0t mobile style: ~46% top preview, full desk on desktop) */}
      <main className="relative flex h-[46dvh] shrink-0 items-center justify-center p-4 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-8">
        <div className="pointer-events-none absolute left-5 top-4 hidden items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#8C8378] sm:flex">
          <span>PUNCH PRESS STUDIO</span>
          <span>·</span>
          <span>{mode === 'dot-swap' ? 'DOT-SWAP' : 'HALF-SHEET EMBOSS'}</span>
        </div>

        {loadedImg ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={SPRING_SNAPPY}
            className="relative"
          >
            <span className="pointer-events-none absolute -left-3 -top-3 font-mono-tech text-[11px] text-[#ACA295]">
              +
            </span>
            <span className="pointer-events-none absolute -bottom-3 -right-3 font-mono-tech text-[11px] text-[#ACA295]">
              +
            </span>
            <canvas
              ref={canvasRef}
              className="max-h-[40dvh] max-w-full bg-[#FDFCF9] shadow-[0_1px_2px_rgba(30,27,24,0.08),0_22px_50px_rgba(30,27,24,0.16)] lg:max-h-[70vh]"
            />
          </motion.div>
        ) : (
          <label className="flex h-56 w-72 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-[#B9AFA0] bg-[#F7F4EE]/90 p-6 text-center transition hover:border-[#1E1B18] hover:bg-[#FDFCF9]">
            <div className="font-editorial text-2xl text-[#1E1B18] italic">Drop a photo :D</div>
            <span className="text-xs text-[#7D756B]">点击上传图片，开始压花打孔创作</span>
            <span className="mt-1 font-mono-tech text-[10px] text-[#9A9186]">
              LOCAL CANVAS · ZERO UPLOAD
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        )}
      </main>

      {/* Lower Docked Sheet on Mobile (dooo0t style) / Right Floating Panel on Desktop */}
      <aside className="floating-studio-panel studio-scroll flex min-h-0 w-full flex-1 flex-col overflow-y-auto rounded-b-none! pb-[env(safe-area-inset-bottom)] lg:w-[320px] lg:flex-none lg:rounded-[20px]! lg:pb-0">
        <div className="grid grid-cols-3 border-b border-[#DDD6C8] bg-[#F7F4EE]">
          {(
            [
              ['layout', '布局'],
              ['color', '底图色块'],
              ['dots', '波点压花'],
            ] as [PunchTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`border-b-2 py-2.5 text-xs font-medium transition ${
                activeTab === id
                  ? 'border-[#D1493B] bg-[#FDFCF9] text-[#1E1B18]'
                  : 'border-transparent text-[#7D756B] hover:text-[#1E1B18]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-5 p-4">
          {activeTab === 'layout' && (
            <>
              <div>
                <div className="mb-2 font-mono-tech text-[10px] tracking-wider text-[#8A8177] uppercase">
                  压花模式 · Mode
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setMode('dot-swap')}
                    className={`border p-2.5 text-left transition ${
                      mode === 'dot-swap'
                        ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                        : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#3C3630] hover:border-[#1E1B18]'
                    }`}
                  >
                    <div className="text-xs font-semibold">波点互换</div>
                    <div className="mt-0.5 text-[10px] opacity-70">照片与色块镜像打孔</div>
                  </button>
                  <button
                    onClick={() => setMode('half-sheet')}
                    className={`border p-2.5 text-left transition ${
                      mode === 'half-sheet'
                        ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                        : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#3C3630] hover:border-[#1E1B18]'
                    }`}
                  >
                    <div className="text-xs font-semibold">半幅色纸压花</div>
                    <div className="mt-0.5 text-[10px] opacity-70">色纸镂空透出原图</div>
                  </button>
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11px] font-medium text-[#5A534B]">画布比例</div>
                <div className="grid grid-cols-4 gap-1">
                  {(['4:3', '3:2', '1:1', '3:4'] as PunchRatio[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRatio(r)}
                      className={`border py-1.5 font-mono-tech text-xs ${
                        ratio === r
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                          : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11px] font-medium text-[#5A534B]">色块位置</div>
                <div className="grid grid-cols-4 gap-1">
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
                      onClick={() => setBlockSide(side)}
                      className={`border py-1.5 text-xs ${
                        blockSide === side
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                          : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-[11px] text-[#5A534B]">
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

          {activeTab === 'color' && (
            <>
              <div>
                <div className="mb-2 font-mono-tech text-[10px] tracking-wider text-[#8A8177] uppercase">
                  色卡 · Paper Swatches
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {PASTEL_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setBlockColor(c.hex)}
                      className={`flex flex-col items-start gap-1 border p-1 transition ${
                        blockColor === c.hex
                          ? 'border-[#1E1B18] bg-[#FDFCF9]'
                          : 'border-transparent hover:border-[#CFC7B8]'
                      }`}
                    >
                      <span
                        className="h-8 w-full border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[10px] text-[#554E47]">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border border-[#DDD6C8] bg-[#FDFCF9] px-3 py-2">
                <span className="text-xs text-[#4E4740]">自定义取色</span>
                <input
                  type="color"
                  value={blockColor}
                  onChange={(e) => setBlockColor(e.target.value)}
                  className="h-6 w-10 cursor-pointer border-0 bg-transparent"
                />
              </div>

              <label className="flex items-center justify-between border-t border-[#DDD6C8] pt-3 text-xs text-[#4E4740]">
                <span>照片侧使用马卡龙彩色波点</span>
                <input
                  type="checkbox"
                  checked={multiColorDots}
                  onChange={(e) => setMultiColorDots(e.target.checked)}
                  className="accent-[#1E1B18]"
                />
              </label>
            </>
          )}

          {activeTab === 'dots' && (
            <>
              <div>
                <div className="mb-2 font-mono-tech text-[10px] tracking-wider text-[#8A8177] uppercase">
                  打孔形状 · Die-Cut Shape
                </div>
                <div className="grid grid-cols-3 gap-1">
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
                      onClick={() => setShape(id)}
                      className={`border py-1.5 text-[11px] ${
                        shape === id
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                          : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                  <span>点大小</span>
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
                <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                  <span>大小差异</span>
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
                <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                  <span>点数量</span>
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

              <div className="flex items-center gap-1.5 border-t border-[#DDD6C8] pt-3">
                <div className="flex flex-1 border border-[#DDD6C8] bg-[#FDFCF9]">
                  {(
                    [
                      ['random', '随机'],
                      ['grid', '网格'],
                      ['edge', '边缘'],
                    ] as [DistributionMode, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setDistribution(id)}
                      className={`flex-1 py-1.5 text-[11px] ${
                        distribution === id
                          ? 'bg-[#1E1B18] text-[#FDFCF9]'
                          : 'text-[#6C655D] hover:text-[#1E1B18]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSeed((s) => s + Math.floor(Math.random() * 999 + 1))}
                  className="inline-flex items-center gap-1 border border-[#1E1B18] bg-[#FDFCF9] px-2.5 py-1.5 text-[11px] font-medium text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FDFCF9]"
                >
                  <Shuffle className="h-3 w-3" />
                  随机
                </motion.button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
