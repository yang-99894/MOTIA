import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw, Upload, Download, Sparkles } from 'lucide-react'
import { loadImage, readFileAsDataURL } from '../utils/storage'

interface DoubleCardStudioProps {
  onRegisterHeaderActions?: (node: React.ReactNode) => void
}

type CardStyle = 'polaroid' | 'photocard'
type PaperTheme = 'white' | 'cream' | 'blush' | 'mint' | 'dark'
type BackPattern = 'lined' | 'postcard' | 'dots' | 'blank'
type CardFilter = 'none' | 'cream' | 'warm' | 'film' | 'bw'

const PAPER_THEMES: Record<
  PaperTheme,
  { name: string; bg: string; border: string; ink: string; line: string }
> = {
  white: { name: '经典暖白', bg: '#FFFDF9', border: '#EAE1D4', ink: '#332D29', line: '#E5DDD0' },
  cream: { name: '黄油复古', bg: '#FAF2E1', border: '#E4D5BA', ink: '#4A3B2B', line: '#DFCEB2' },
  blush: { name: '蜜桃相纸', bg: '#FBECEF', border: '#EED2D8', ink: '#5E3B43', line: '#EBCBD2' },
  mint: { name: '薄荷相纸', bg: '#ECF7F3', border: '#CEE5DD', ink: '#2F4F47', line: '#CBE0D9' },
  dark: { name: '黑胶暗调', bg: '#2B2724', border: '#3E3834', ink: '#F5EFE6', line: '#47403B' },
}

const FILTER_CSS: Record<CardFilter, string> = {
  none: 'none',
  cream: 'brightness(1.06) contrast(0.94) saturate(0.88) sepia(0.08)',
  warm: 'sepia(0.18) saturate(1.15) brightness(1.03)',
  film: 'contrast(1.08) saturate(0.92) sepia(0.12)',
  bw: 'grayscale(1) contrast(1.08)',
}

export const DoubleCardStudio: React.FC<DoubleCardStudioProps> = ({
  onRegisterHeaderActions,
}) => {
  const [flipped, setFlipped] = useState(false)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null)

  const [cardStyle, setCardStyle] = useState<CardStyle>('polaroid')
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('cream')
  const [filter, setFilter] = useState<CardFilter>('cream')
  const [frontCaption, setFrontCaption] = useState('冬日奶油小记 ✦')

  const [backPattern, setBackPattern] = useState<BackPattern>('lined')
  const [backTitle, setBackTitle] = useState('TO: 未来的自己')
  const [backNote, setBackNote] = useState(
    '今天阳光很好，和喜欢的人一起喝了热红酒。\n把这一刻藏在拍立得背面，以后翻出来看还是会觉得很温暖。'
  )
  const [stampDate, setStampDate] = useState('2026.12.16')
  const [stampPlace, setStampPlace] = useState('MOTIA CREATIVE')
  const [backFont, setBackFont] = useState<'hand' | 'serif' | 'caveat'>('hand')
  const [showStamp, setShowStamp] = useState(true)

  const theme = PAPER_THEMES[paperTheme]

  useEffect(() => {
    if (!photoUrl) {
      setLoadedImg(null)
      return
    }
    loadImage(photoUrl).then(setLoadedImg).catch(() => {})
  }, [photoUrl])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await readFileAsDataURL(file)
    setPhotoUrl(url)
    setFlipped(false)
    e.target.value = ''
  }

  const renderFrontCanvas = () => {
    const W = 900
    const H = cardStyle === 'polaroid' ? 1120 : 1260
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')!

    const radius = cardStyle === 'photocard' ? 44 : 14
    ctx.fillStyle = theme.bg
    ctx.beginPath()
    ctx.roundRect(0, 0, W, H, radius)
    ctx.fill()
    ctx.strokeStyle = theme.border
    ctx.lineWidth = 6
    ctx.stroke()

    const pad = cardStyle === 'polaroid' ? 54 : 38
    const bottomSpace = cardStyle === 'polaroid' ? 210 : 120
    const imgX = pad
    const imgY = pad
    const imgW = W - pad * 2
    const imgH = H - pad - bottomSpace

    ctx.save()
    ctx.beginPath()
    ctx.roundRect(imgX, imgY, imgW, imgH, cardStyle === 'photocard' ? 24 : 4)
    ctx.clip()

    if (loadedImg) {
      ctx.filter = FILTER_CSS[filter]
      const ir = loadedImg.width / loadedImg.height
      const br = imgW / imgH
      let sx = 0
      let sy = 0
      let sw = loadedImg.width
      let sh = loadedImg.height
      if (ir > br) {
        sw = loadedImg.height * br
        sx = (loadedImg.width - sw) / 2
      } else {
        sh = loadedImg.width / br
        sy = (loadedImg.height - sh) / 2
      }
      ctx.drawImage(loadedImg, sx, sy, sw, sh, imgX, imgY, imgW, imgH)
      ctx.filter = 'none'
    } else {
      ctx.fillStyle = paperTheme === 'dark' ? '#3B3531' : '#EDE4D5'
      ctx.fillRect(imgX, imgY, imgW, imgH)
    }
    ctx.restore()

    if (frontCaption.trim()) {
      ctx.fillStyle = theme.ink
      ctx.font = '500 44px "Ma Shan Zheng", "Caveat", cursive'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(frontCaption, W / 2, H - bottomSpace / 2)
    }
    return canvas
  }

  const renderBackCanvas = () => {
    const W = 900
    const H = cardStyle === 'polaroid' ? 1120 : 1260
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')!

    const radius = cardStyle === 'photocard' ? 44 : 14
    ctx.fillStyle = theme.bg
    ctx.beginPath()
    ctx.roundRect(0, 0, W, H, radius)
    ctx.fill()
    ctx.strokeStyle = theme.border
    ctx.lineWidth = 6
    ctx.stroke()

    if (backPattern === 'lined') {
      ctx.strokeStyle = theme.line
      ctx.lineWidth = 2.5
      for (let y = 240; y < H - 150; y += 74) {
        ctx.beginPath()
        ctx.moveTo(84, y)
        ctx.lineTo(W - 84, y)
        ctx.stroke()
      }
    } else if (backPattern === 'dots') {
      ctx.fillStyle = theme.line
      for (let x = 76; x <= W - 76; x += 48) {
        for (let y = 86; y <= H - 86; y += 48) {
          ctx.beginPath()
          ctx.arc(x, y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    } else if (backPattern === 'postcard') {
      ctx.strokeStyle = theme.line
      ctx.lineWidth = 3
      ctx.strokeRect(46, 46, W - 92, H - 92)
      ctx.beginPath()
      ctx.moveTo(80, 220)
      ctx.lineTo(W - 80, 220)
      ctx.stroke()
    }

    if (showStamp) {
      ctx.save()
      ctx.translate(W - 185, 130)
      ctx.rotate(-0.1)
      ctx.strokeStyle = '#D1493B'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.ellipse(0, 0, 115, 52, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([7, 5])
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.ellipse(0, 0, 102, 42, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.fillStyle = '#D1493B'
      ctx.textAlign = 'center'
      ctx.font = '700 26px monospace'
      ctx.fillText(stampDate || '2026.12.16', 0, -2)
      ctx.font = '600 16px Georgia, serif'
      ctx.fillText(stampPlace || 'MOTIA CREATIVE', 0, 24)
      ctx.restore()
    }

    const fontMap = {
      hand: '"Ma Shan Zheng", "Caveat", cursive',
      serif: '"Noto Serif SC", Georgia, serif',
      caveat: '"Caveat", "Ma Shan Zheng", cursive',
    }

    ctx.fillStyle = theme.ink
    ctx.font = `700 42px ${fontMap[backFont]}`
    ctx.textAlign = 'left'
    ctx.fillText(backTitle, 84, 150)

    ctx.font = `500 38px ${fontMap[backFont]}`
    const maxLineW = W - 168
    const lineH = 74
    let curY = 292
    for (const para of backNote.split('\n')) {
      let line = ''
      for (const ch of para) {
        const test = line + ch
        if (ctx.measureText(test).width > maxLineW && line.length > 0) {
          ctx.fillText(line, 84, curY)
          line = ch
          curY += lineH
        } else {
          line = test
        }
      }
      ctx.fillText(line, 84, curY)
      curY += lineH
    }

    ctx.fillStyle = theme.ink
    ctx.globalAlpha = 0.45
    ctx.font = '500 22px monospace'
    ctx.textAlign = 'right'
    ctx.fillText(`✦ ${stampDate}`, W - 84, H - 70)
    ctx.globalAlpha = 1
    return canvas
  }

  const handleExport = (mode: 'pair' | 'front' | 'back') => {
    const frontC = renderFrontCanvas()
    const backC = renderBackCanvas()

    if (mode === 'front' || mode === 'back') {
      const a = document.createElement('a')
      a.download = `double-card-${mode}-${Date.now()}.png`
      a.href = (mode === 'front' ? frontC : backC).toDataURL('image/png')
      a.click()
      return
    }

    const out = document.createElement('canvas')
    out.width = 2160
    out.height = 1520
    const ctx = out.getContext('2d')!
    ctx.fillStyle = '#EAE5DC'
    ctx.fillRect(0, 0, out.width, out.height)

    ctx.save()
    ctx.translate(610, 760)
    ctx.rotate(-0.035)
    ctx.shadowColor = 'rgba(30, 27, 24, 0.18)'
    ctx.shadowBlur = 44
    ctx.shadowOffsetY = 18
    ctx.drawImage(frontC, -frontC.width / 2, -frontC.height / 2)
    ctx.restore()

    ctx.save()
    ctx.translate(1550, 760)
    ctx.rotate(0.035)
    ctx.shadowColor = 'rgba(30, 27, 24, 0.18)'
    ctx.shadowBlur = 44
    ctx.shadowOffsetY = 18
    ctx.drawImage(backC, -backC.width / 2, -backC.height / 2)
    ctx.restore()

    const a = document.createElement('a')
    a.download = `double-card-pair-${Date.now()}.png`
    a.href = out.toDataURL('image/png')
    a.click()
  }

  useEffect(() => {
    if (!onRegisterHeaderActions) return
    onRegisterHeaderActions(
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex h-7 items-center gap-1 border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 text-xs font-medium text-[#1E1B18] transition hover:border-[#1E1B18]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          {flipped ? '翻回正面' : '翻到背面写字'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => handleExport('pair')}
          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#24211E] px-4 text-xs font-medium text-[#FDFBF8] shadow-xs transition hover:bg-[#3B3530]"
        >
          <Download className="h-3.5 w-3.5" />
          导出双面拼图
        </motion.button>
      </div>
    )
    return () => onRegisterHeaderActions(null)
  }, [flipped, loadedImg, cardStyle, paperTheme, filter, frontCaption, backPattern, backTitle, backNote, stampDate, stampPlace, backFont, showStamp])

  const fontClass =
    backFont === 'hand'
      ? 'font-hand'
      : backFont === 'caveat'
        ? 'font-caveat'
        : 'font-serif-sc'

  return (
    <div className="sunlit-paper-desk flex h-[calc(100dvh-52px)] w-full flex-col overflow-hidden lg:flex-row lg:gap-3 lg:p-3.5">
      {/* Upper 3D Flip Stage (mobile ~48%, desktop full desk) */}
      <main className="relative flex h-[48dvh] shrink-0 flex-col items-center justify-center p-3 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-4">
        <div className="pointer-events-none absolute left-5 top-4 hidden items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#8C8378] sm:flex">
          <span>DOUBLE-SIDED CARD</span>
          <span>·</span>
          <span>{flipped ? 'BACK SIDE' : 'FRONT SIDE'}</span>
        </div>

        <div
          onClick={() => setFlipped((f) => !f)}
          className="perspective-1200 scale-[0.72] cursor-pointer select-none sm:scale-90 lg:scale-100"
          title="点击卡片 3D 翻转"
        >
          <div
            className={`preserve-3d relative transition-transform duration-700 ease-out ${
              cardStyle === 'polaroid' ? 'h-[400px] w-[320px]' : 'h-[430px] w-[305px]'
            } ${flipped ? 'rotate-y-180' : ''}`}
          >
            {/* FRONT */}
            <div
              className={`backface-hidden absolute inset-0 flex flex-col border shadow-[0_2px_4px_rgba(30,27,24,0.08),0_22px_48px_rgba(30,27,24,0.18)] ${
                cardStyle === 'photocard' ? 'rounded-[20px] p-3.5' : 'rounded-[4px] p-4 pb-5'
              }`}
              style={{ backgroundColor: theme.bg, borderColor: theme.border }}
            >
              <div
                className={`relative flex-1 overflow-hidden ${
                  cardStyle === 'photocard' ? 'rounded-[14px]' : 'rounded-[1px]'
                }`}
                style={{ backgroundColor: paperTheme === 'dark' ? '#3B3531' : '#EAE2D5' }}
              >
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Front"
                    className="h-full w-full object-cover"
                    style={{ filter: FILTER_CSS[filter] }}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-[#8E8276]">
                    <Sparkles className="h-5 w-5" />
                    <span>右侧上传正面照片</span>
                  </div>
                )}
              </div>
              <div
                className={`flex items-center justify-center font-hand text-lg ${
                  cardStyle === 'polaroid' ? 'h-14 pt-2' : 'h-10 pt-1.5'
                }`}
                style={{ color: theme.ink }}
              >
                {frontCaption || ' '}
              </div>
            </div>

            {/* BACK */}
            <div
              className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden border p-6 shadow-[0_2px_4px_rgba(30,27,24,0.08),0_22px_48px_rgba(30,27,24,0.18)] ${
                cardStyle === 'photocard' ? 'rounded-[20px]' : 'rounded-[4px]'
              }`}
              style={{
                backgroundColor: theme.bg,
                borderColor: theme.border,
                color: theme.ink,
                backgroundImage:
                  backPattern === 'lined'
                    ? `repeating-linear-gradient(to bottom, transparent, transparent 29px, ${theme.line} 30px)`
                    : backPattern === 'dots'
                      ? `radial-gradient(${theme.line} 1.2px, transparent 1.2px)`
                      : undefined,
                backgroundSize: backPattern === 'dots' ? '18px 18px' : undefined,
                backgroundPositionY: backPattern === 'lined' ? '82px' : undefined,
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className={`${fontClass} text-lg font-bold`}>{backTitle}</div>
                  {showStamp && (
                    <div className="-rotate-6 rounded-full border-2 border-[#D1493B] px-2.5 py-1 text-center leading-tight text-[#D1493B]">
                      <div className="font-mono-tech text-[10px] font-bold">{stampDate}</div>
                      <div className="text-[8px] tracking-wider">{stampPlace}</div>
                    </div>
                  )}
                </div>
                <p className={`${fontClass} mt-6 whitespace-pre-wrap text-base leading-[30px]`}>
                  {backNote}
                </p>
              </div>
              <div className="text-right font-mono-tech text-[11px] opacity-50">✦ {stampDate}</div>
            </div>
          </div>
        </div>

        <p className="mt-1 font-mono-tech text-[10px] tracking-wider text-[#8C8378] uppercase lg:mt-5">
          CLICK CARD TO FLIP 3D
        </p>
      </main>

      {/* Lower Docked Sheet on Mobile / Right Floating Inspector on Desktop */}
      <aside className="floating-studio-panel studio-scroll flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto rounded-b-none! p-4 pb-[calc(16px+env(safe-area-inset-bottom))] lg:w-[320px] lg:flex-none lg:rounded-[20px]! lg:pb-4">
        <div className="grid grid-cols-2 border border-[#DDD6C8] bg-[#FDFCF9]">
          <button
            onClick={() => setFlipped(false)}
            className={`py-2 text-xs font-medium transition ${
              !flipped ? 'bg-[#1E1B18] text-[#FDFCF9]' : 'text-[#6C655D] hover:text-[#1E1B18]'
            }`}
          >
            正面照片
          </button>
          <button
            onClick={() => setFlipped(true)}
            className={`py-2 text-xs font-medium transition ${
              flipped ? 'bg-[#1E1B18] text-[#FDFCF9]' : 'text-[#6C655D] hover:text-[#1E1B18]'
            }`}
          >
            背面写字
          </button>
        </div>

        {!flipped ? (
          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[#B9AFA0] bg-[#FDFCF9] py-3 text-xs font-medium text-[#1E1B18] transition hover:border-[#1E1B18]">
              <Upload className="h-3.5 w-3.5" />
              上传正面照片
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>

            <div>
              <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">卡片版型</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['polaroid', '经典拍立得'],
                    ['photocard', '圆角双面小卡'],
                  ] as [CardStyle, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setCardStyle(id)}
                    className={`border py-1.5 text-xs ${
                      cardStyle === id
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
              <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">相纸色调</div>
              <div className="grid grid-cols-5 gap-1.5">
                {(Object.keys(PAPER_THEMES) as PaperTheme[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => setPaperTheme(k)}
                    className={`flex flex-col items-center gap-1 border p-1 ${
                      paperTheme === k ? 'border-[#1E1B18] bg-[#FDFCF9]' : 'border-[#DDD6C8]'
                    }`}
                  >
                    <span
                      className="h-6 w-full border border-black/10"
                      style={{ backgroundColor: PAPER_THEMES[k].bg }}
                    />
                    <span className="text-[9px] text-[#554E47]">
                      {PAPER_THEMES[k].name.slice(0, 2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">照片滤镜</div>
              <div className="grid grid-cols-5 gap-1">
                {(
                  [
                    ['none', '原图'],
                    ['cream', '奶油'],
                    ['warm', '暖阳'],
                    ['film', '胶片'],
                    ['bw', '黑白'],
                  ] as [CardFilter, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setFilter(id)}
                    className={`border py-1 text-[10px] ${
                      filter === id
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
              <div className="mb-1 text-[11px] font-medium text-[#5A534B]">正面题字</div>
              <input
                value={frontCaption}
                onChange={(e) => setFrontCaption(e.target.value)}
                className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none focus:border-[#1E1B18]"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div>
              <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">背面纸张底纹</div>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    ['lined', '横线'],
                    ['postcard', '明信片'],
                    ['dots', '点阵'],
                    ['blank', '纯色'],
                  ] as [BackPattern, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setBackPattern(id)}
                    className={`border py-1.5 text-[11px] ${
                      backPattern === id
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
              <div className="mb-1 text-[11px] font-medium text-[#5A534B]">抬头</div>
              <input
                value={backTitle}
                onChange={(e) => setBackTitle(e.target.value)}
                className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none focus:border-[#1E1B18]"
              />
            </div>

            <div>
              <div className="mb-1 text-[11px] font-medium text-[#5A534B]">背面手写日记</div>
              <textarea
                rows={4}
                value={backNote}
                onChange={(e) => setBackNote(e.target.value)}
                className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-2 text-xs leading-relaxed outline-none focus:border-[#1E1B18]"
              />
            </div>

            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  ['hand', '手写中文'],
                  ['serif', '文艺宋体'],
                  ['caveat', '英文花体'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setBackFont(id)}
                  className={`border py-1.5 text-[11px] ${
                    backFont === id
                      ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                      : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#DDD6C8] pt-3">
              <label className="flex items-center justify-between text-xs text-[#4E4740]">
                <span>朱砂日期邮戳</span>
                <input
                  type="checkbox"
                  checked={showStamp}
                  onChange={(e) => setShowStamp(e.target.checked)}
                  className="accent-[#1E1B18]"
                />
              </label>
              {showStamp && (
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    value={stampDate}
                    onChange={(e) => setStampDate(e.target.value)}
                    className="border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1 font-mono-tech text-[11px] outline-none"
                  />
                  <input
                    value={stampPlace}
                    onChange={(e) => setStampPlace(e.target.value)}
                    className="border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1 font-mono-tech text-[11px] outline-none"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto grid grid-cols-2 gap-1.5 border-t border-[#DDD6C8] pt-3">
          <button
            onClick={() => handleExport('front')}
            className="border border-[#DDD6C8] bg-[#FDFCF9] py-2 text-xs text-[#3C3630] transition hover:border-[#1E1B18]"
          >
            仅导出正面
          </button>
          <button
            onClick={() => handleExport('back')}
            className="border border-[#DDD6C8] bg-[#FDFCF9] py-2 text-xs text-[#3C3630] transition hover:border-[#1E1B18]"
          >
            仅导出背面
          </button>
        </div>
      </aside>
    </div>
  )
}
