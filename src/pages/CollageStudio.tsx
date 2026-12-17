import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import JSZip from 'jszip'
import {
  LayoutGrid,
  ImagePlus,
  Sticker,
  Type,
  Palette,
  Pencil,
  Bookmark,
  Undo2,
  Redo2,
  Download,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  ArrowUp,
  ArrowDown,
  Upload,
  Check,
  Magnet,
  ZoomIn,
  ZoomOut,
  PanelLeftClose,
  PanelLeftOpen,
  Layers,
  Scissors,
  Sparkles,
  AppWindow,
  BookTemplate,
  RefreshCw,
} from 'lucide-react'
import {
  ASPECT_RATIOS,
  type AspectRatioKey,
  type CollageLayer,
  type CollageProject,
  type DoodleLayer,
  type FrameStyleId,
  type PhotoLayer,
  type PhotoMaskId,
  type StickerBorderMode,
  type StickerLayer,
  type TextLayer,
  type WidgetKind,
  type WidgetLayer,
} from '../types'
import {
  OFFICIAL_BACKGROUNDS,
  OFFICIAL_FRAMES,
  OFFICIAL_STICKERS,
} from '../assets/assetRegistry'
import { OFFICIAL_TEMPLATES, type CollageTemplate } from '../assets/templates'
import {
  listCustomStickers,
  loadImage,
  readFileAsDataURL,
  saveCustomSticker,
  type CustomStickerAsset,
} from '../utils/storage'
import { removeBackgroundAI, removeSolidBackgroundFast } from '../utils/cutout'
import { renderCollageToCanvas } from '../utils/collageRenderer'
import {
  DRAWER_VARIANTS,
  JELLY_HOVER,
  JELLY_TAP,
  SPRING_SNAPPY,
  floatingAmbient,
} from '../utils/motion'

interface CollageStudioProps {
  initialProject?: CollageProject | null
  onSaveProject: (project: CollageProject) => Promise<void>
  onRegisterHeaderActions: (node: React.ReactNode) => void
}

type LeftRailTab =
  | 'templates'
  | 'layout'
  | 'photo'
  | 'sticker'
  | 'widgets'
  | 'text'
  | 'background'
  | 'doodle'
  | 'favorites'

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

export const CollageStudio: React.FC<CollageStudioProps> = ({
  initialProject,
  onSaveProject,
  onRegisterHeaderActions,
}) => {
  const [projectId] = useState(() => initialProject?.id || uid())
  const [title, setTitle] = useState(initialProject?.title || '未命名画册 #01')
  const [screens, setScreens] = useState<number>(initialProject?.screens || 1)
  const [ratio, setRatio] = useState<AspectRatioKey>(initialProject?.ratio || '3:4')
  const [backgroundId, setBackgroundId] = useState<string>(
    initialProject?.backgroundId || 'cream-oat'
  )
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | undefined>(
    initialProject?.customBackgroundUrl
  )
  const [layers, setLayers] = useState<CollageLayer[]>(initialProject?.layers || [])
  const [history, setHistory] = useState<CollageLayer[][]>([])
  const [future, setFuture] = useState<CollageLayer[][]>([])

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [railTab, setRailTab] = useState<LeftRailTab>('sticker')
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true)
  const [stickerCat, setStickerCat] = useState<'decor' | 'tape' | 'stamp'>('decor')
  const [customStickers, setCustomStickers] = useState<CustomStickerAsset[]>([])

  // Desk & physics states
  const [zoom, setZoom] = useState<number>(1)
  const [snapEnabled, setSnapEnabled] = useState<boolean>(true)
  const [snapGuides, setSnapGuides] = useState<{ x?: number; y?: number }>({})
  const [paperTilt, setPaperTilt] = useState<{ id: string; tilt: number } | null>(null)
  const [jellyPulse, setJellyPulse] = useState<boolean>(false)

  // Doodle state
  const [doodleActive, setDoodleActive] = useState(false)
  const [doodleColor, setDoodleColor] = useState('#D1493B')
  const [doodleWidth, setDoodleWidth] = useState(10)
  const [doodleDashed, setDoodleDashed] = useState(false)

  // Save, cutout & export states
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [exporting, setExporting] = useState(false)
  const [cutoutStatus, setCutoutStatus] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  // Canvas & image cache
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map())
  const customBgImgRef = useRef<HTMLImageElement | null>(null)
  const [renderTick, setRenderTick] = useState(0)

  const dragRef = useRef<{
    mode: 'move' | 'resize' | 'rotate' | 'doodle'
    layerId?: string
    startX: number
    startY: number
    lastX: number
    origX: number
    origY: number
    origW: number
    origH: number
    origRot: number
    doodleId?: string
  } | null>(null)

  const ratioPreset = useMemo(
    () => ASPECT_RATIOS.find((r) => r.key === ratio) || ASPECT_RATIOS[1],
    [ratio]
  )
  const logicalWidth = ratioPreset.width * screens
  const logicalHeight = ratioPreset.height

  const selectedLayer = useMemo(
    () => layers.find((l) => l.id === selectedId) || null,
    [layers, selectedId]
  )

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2200)
  }

  // Load user custom stickers
  useEffect(() => {
    listCustomStickers().then(setCustomStickers).catch(() => {})
  }, [])

  // Preload custom background image
  useEffect(() => {
    if (!customBackgroundUrl) {
      customBgImgRef.current = null
      setRenderTick((t) => t + 1)
      return
    }
    loadImage(customBackgroundUrl)
      .then((img) => {
        customBgImgRef.current = img
        setRenderTick((t) => t + 1)
      })
      .catch(() => {})
  }, [customBackgroundUrl])

  // Preload layer images into cache
  useEffect(() => {
    let active = true
    const urls = new Set<string>()
    for (const l of layers) {
      if ((l.type === 'photo' || l.type === 'sticker') && !imageCacheRef.current.has(l.src)) {
        urls.add(l.src)
      }
    }
    if (urls.size === 0) return
    Promise.all(
      Array.from(urls).map((u) =>
        loadImage(u)
          .then((img) => {
            imageCacheRef.current.set(u, img)
          })
          .catch(() => {})
      )
    ).then(() => {
      if (active) setRenderTick((t) => t + 1)
    })
    return () => {
      active = false
    }
  }, [layers])

  // Render preview canvas (incorporating paper physics tilt while dragging)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const previewScale = Math.min(1, 1600 / Math.max(logicalWidth, logicalHeight))
    canvas.width = Math.round(logicalWidth * previewScale)
    canvas.height = Math.round(logicalHeight * previewScale)

    const displayLayers = paperTilt
      ? layers.map((l) =>
          l.id === paperTilt.id ? { ...l, rotation: l.rotation + paperTilt.tilt } : l
        )
      : layers

    renderCollageToCanvas(canvas, {
      logicalWidth,
      logicalHeight,
      screens,
      backgroundId,
      customBgImg: customBgImgRef.current,
      layers: displayLayers,
      imageCache: imageCacheRef.current,
      selectedLayerId: doodleActive ? null : selectedId,
      showGuides: true,
    })

    // Draw cobalt magnetic snap guidelines directly on preview canvas
    if (snapGuides.x !== undefined || snapGuides.y !== undefined) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        const sx = canvas.width / logicalWidth
        const sy = canvas.height / logicalHeight
        ctx.save()
        ctx.scale(sx, sy)
        ctx.strokeStyle = '#2B5CE6'
        ctx.lineWidth = 2.5
        ctx.setLineDash([8, 6])
        if (snapGuides.x !== undefined) {
          ctx.beginPath()
          ctx.moveTo(snapGuides.x, 0)
          ctx.lineTo(snapGuides.x, logicalHeight)
          ctx.stroke()
        }
        if (snapGuides.y !== undefined) {
          ctx.beginPath()
          ctx.moveTo(0, snapGuides.y)
          ctx.lineTo(logicalWidth, snapGuides.y)
          ctx.stroke()
        }
        ctx.restore()
      }
    }
  }, [
    logicalWidth,
    logicalHeight,
    screens,
    backgroundId,
    layers,
    selectedId,
    doodleActive,
    renderTick,
    paperTilt,
    snapGuides,
  ])

  // Debounced auto-save to IndexedDB whenever project has content
  const autoSaveTimerRef = useRef<number | null>(null)
  useEffect(() => {
    if (layers.length === 0) return
    setSaveState('saving')
    if (autoSaveTimerRef.current) window.clearTimeout(autoSaveTimerRef.current)
    autoSaveTimerRef.current = window.setTimeout(async () => {
      try {
        const thumbCanvas = document.createElement('canvas')
        const thumbScale = Math.min(1, 480 / Math.max(logicalWidth, logicalHeight))
        thumbCanvas.width = Math.round(logicalWidth * thumbScale)
        thumbCanvas.height = Math.round(logicalHeight * thumbScale)
        renderCollageToCanvas(thumbCanvas, {
          logicalWidth,
          logicalHeight,
          screens,
          backgroundId,
          customBgImg: customBgImgRef.current,
          layers,
          imageCache: imageCacheRef.current,
          showGuides: false,
        })
        await onSaveProject({
          id: projectId,
          title: title.trim() || '未命名画册 #01',
          updatedAt: Date.now(),
          screens,
          ratio,
          backgroundId,
          customBackgroundUrl,
          layers,
          thumbnail: thumbCanvas.toDataURL('image/jpeg', 0.8),
        })
        setSaveState('saved')
      } catch {
        setSaveState('idle')
      }
    }, 900)
    return () => {
      if (autoSaveTimerRef.current) window.clearTimeout(autoSaveTimerRef.current)
    }
  }, [layers, title, screens, ratio, backgroundId, customBackgroundUrl])

  const commitLayers = (next: CollageLayer[]) => {
    setHistory((h) => [...h.slice(-24), layers])
    setFuture([])
    setLayers(next)
  }

  const handleUndo = () => {
    if (history.length === 0) return
    const prev = history[history.length - 1]
    setFuture((f) => [layers, ...f.slice(0, 24)])
    setHistory((h) => h.slice(0, -1))
    setLayers(prev)
  }

  const handleRedo = () => {
    if (future.length === 0) return
    const next = future[0]
    setHistory((h) => [...h, layers])
    setFuture((f) => f.slice(1))
    setLayers(next)
  }

  const updateLayer = (id: string, patch: Partial<CollageLayer>) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? ({ ...l, ...patch } as CollageLayer) : l))
    )
  }

  const triggerJellyFeedback = () => {
    setJellyPulse(true)
    window.setTimeout(() => setJellyPulse(false), 380)
  }

  // Export HD PNG or multi-screen ZIP
  const handleExport = async (mode: 'single' | 'split-zip') => {
    setExporting(true)
    try {
      const outCanvas = document.createElement('canvas')
      outCanvas.width = logicalWidth
      outCanvas.height = logicalHeight
      renderCollageToCanvas(outCanvas, {
        logicalWidth,
        logicalHeight,
        screens,
        backgroundId,
        customBgImg: customBgImgRef.current,
        layers,
        imageCache: imageCacheRef.current,
        showGuides: false,
      })

      if (mode === 'single' || screens === 1) {
        const link = document.createElement('a')
        link.download = `${title || 'motia-creative'}.png`
        link.href = outCanvas.toDataURL('image/png')
        link.click()
        showToast('已导出高清无水印 PNG')
      } else {
        const zip = new JSZip()
        const screenW = ratioPreset.width
        const sliceCanvas = document.createElement('canvas')
        sliceCanvas.width = screenW
        sliceCanvas.height = logicalHeight
        const sctx = sliceCanvas.getContext('2d')!

        for (let i = 0; i < screens; i++) {
          sctx.clearRect(0, 0, screenW, logicalHeight)
          sctx.drawImage(
            outCanvas,
            i * screenW,
            0,
            screenW,
            logicalHeight,
            0,
            0,
            screenW,
            logicalHeight
          )
          const blob = await new Promise<Blob | null>((res) =>
            sliceCanvas.toBlob(res, 'image/png')
          )
          if (blob) {
            zip.file(`${title || 'collage'}-第${i + 1}屏.png`, blob)
          }
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' })
        const url = URL.createObjectURL(zipBlob)
        const link = document.createElement('a')
        link.download = `${title || 'motia-creative'}-${screens}屏切图.zip`
        link.href = url
        link.click()
        URL.revokeObjectURL(url)
        showToast(`已打包导出 ${screens} 屏无缝切图 (.zip)`)
      }
    } finally {
      setExporting(false)
    }
  }

  // Register lightweight top bar controls into StudioHeader
  useEffect(() => {
    onRegisterHeaderActions(
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="hidden w-36 border-b border-transparent bg-transparent px-1 py-0.5 text-xs font-medium text-[#1E1B18] outline-none transition focus:border-[#1E1B18] sm:block"
          placeholder="项目名称"
        />

        <span className="hidden items-center gap-1.5 font-mono-tech text-[10px] text-[#857C72] lg:inline-flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              saveState === 'saving'
                ? 'bg-[#E6B33D] animate-pulse'
                : saveState === 'saved'
                  ? 'bg-[#4E9A6F]'
                  : 'bg-[#C9BFB0]'
            }`}
          />
          {saveState === 'saving' ? '保存中' : saveState === 'saved' ? '已自动保存' : '本地草稿'}
        </span>

        <div className="flex items-center border border-[#DDD6C8] bg-[#FDFCF9]">
          <button
            onClick={handleUndo}
            disabled={history.length === 0}
            title="撤销"
            className="flex h-7 w-7 items-center justify-center text-[#4F4841] transition hover:bg-[#EFEAE0] disabled:opacity-30"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <div className="h-4 w-px bg-[#DDD6C8]" />
          <button
            onClick={handleRedo}
            disabled={future.length === 0}
            title="重做"
            className="flex h-7 w-7 items-center justify-center text-[#4F4841] transition hover:bg-[#EFEAE0] disabled:opacity-30"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => handleExport(screens > 1 ? 'split-zip' : 'single')}
          disabled={exporting}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#24211E] px-4 text-xs font-medium text-[#FDFBF8] shadow-[0_4px_14px_rgba(36,33,30,0.18)] transition hover:bg-[#3B3530] disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{screens > 1 ? `切图导出 (${screens}屏)` : '高清导出 +'}</span>
        </motion.button>
      </div>
    )
    return () => onRegisterHeaderActions(null)
  }, [title, saveState, history.length, future.length, screens, exporting, layers, backgroundId, ratio])

  // Upload photos
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    const newLayers: PhotoLayer[] = []
    for (let i = 0; i < files.length; i++) {
      const src = await readFileAsDataURL(files[i])
      const img = await loadImage(src)
      imageCacheRef.current.set(src, img)
      const maxDim = Math.min(ratioPreset.width, ratioPreset.height) * 0.56
      const scale = maxDim / Math.max(img.width, img.height)
      const w = Math.max(180, Math.round(img.width * scale))
      const h = Math.max(180, Math.round(img.height * scale))
      const offset = (layers.length + i) * 34
      newLayers.push({
        id: uid(),
        type: 'photo',
        name: `照片 ${layers.filter((l) => l.type === 'photo').length + i + 1}`,
        src,
        x: Math.min(logicalWidth - w / 2, ratioPreset.width / 2 + (offset % 180) - 60),
        y: Math.min(logicalHeight - h / 2, logicalHeight / 2 + (offset % 180) - 60),
        width: w,
        height: h,
        rotation: ((i % 3) - 1) * 3,
        opacity: 1,
        visible: true,
        locked: false,
        frame: 'polaroid',
        mask: 'rect',
        borderMode: 'none',
        borderWidth: 8,
        borderRadius: 0,
        shadow: true,
        caption: '',
        filter: 'none',
      })
    }
    commitLayers([...layers, ...newLayers])
    setSelectedId(newLayers[newLayers.length - 1].id)
    setDoodleActive(false)
    triggerJellyFeedback()
    e.target.value = ''
  }

  const handleAddSticker = async (src: string, name: string) => {
    const img = await loadImage(src)
    imageCacheRef.current.set(src, img)
    const maxDim = Math.min(ratioPreset.width, ratioPreset.height) * 0.27
    const scale = maxDim / Math.max(img.width || 200, img.height || 200)
    const jitterX = (Math.random() - 0.5) * 140
    const jitterY = (Math.random() - 0.5) * 140
    const layer: StickerLayer = {
      id: uid(),
      type: 'sticker',
      name,
      src,
      x: Math.round(logicalWidth / 2 + jitterX),
      y: Math.round(logicalHeight / 2 + jitterY),
      width: Math.round((img.width || 200) * scale),
      height: Math.round((img.height || 200) * scale),
      rotation: Math.round((Math.random() - 0.5) * 14),
      opacity: 1,
      visible: true,
      locked: false,
      borderMode: 'none',
      shadow: true,
    }
    commitLayers([...layers, layer])
    setSelectedId(layer.id)
    setDoodleActive(false)
    triggerJellyFeedback()
  }

  const handleUploadCustomSticker = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const src = await readFileAsDataURL(file)
    const asset: CustomStickerAsset = {
      id: uid(),
      name: file.name.replace(/\.[^.]+$/, ''),
      src,
      createdAt: Date.now(),
    }
    await saveCustomSticker(asset)
    setCustomStickers((prev) => [asset, ...prev])
    await handleAddSticker(asset.src, asset.name)
    showToast('已收藏至「我的素材」')
    e.target.value = ''
  }

  const handleAddTextPreset = (preset: 'editorial' | 'hand' | 'stamp' | 'tag') => {
    const configs: Record<typeof preset, Partial<TextLayer>> = {
      editorial: {
        name: '编辑大标题',
        text: 'WINTER\nJOURNAL',
        fontFamily: 'serif',
        fontSize: 92,
        color: '#1E1B18',
        bgColor: 'transparent',
        bold: true,
        stroke: false,
      },
      hand: {
        name: '手写碎碎念',
        text: '今日份奶油记录 ✦',
        fontFamily: 'hand',
        fontSize: 64,
        color: '#2F2A26',
        bgColor: 'transparent',
        bold: false,
        stroke: true,
      },
      stamp: {
        name: '胶片时间戳',
        text: "'26 12 16",
        fontFamily: 'caveat',
        fontSize: 56,
        color: '#D1493B',
        bgColor: 'transparent',
        bold: true,
        stroke: false,
      },
      tag: {
        name: '纸片标签',
        text: 'DAILY PLOG',
        fontFamily: 'sans',
        fontSize: 40,
        color: '#1E1B18',
        bgColor: '#FDFCF9',
        bold: true,
        stroke: false,
      },
    }
    const c = configs[preset]
    const layer: TextLayer = {
      id: uid(),
      type: 'text',
      name: c.name || '文字',
      text: c.text || '文字',
      x: Math.round(logicalWidth / 2),
      y: Math.round(logicalHeight * 0.24),
      width: 460,
      height: 120,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      fontFamily: c.fontFamily || 'serif',
      fontSize: c.fontSize || 64,
      color: c.color || '#1E1B18',
      bgColor: c.bgColor || 'transparent',
      align: 'center',
      bold: Boolean(c.bold),
      stroke: Boolean(c.stroke),
    }
    commitLayers([...layers, layer])
    setSelectedId(layer.id)
    setDoodleActive(false)
    triggerJellyFeedback()
  }

  const handleAddWidget = (kind: WidgetKind) => {
    const presets: Record<
      WidgetKind,
      { name: string; w: number; h: number; title: string; subtitle: string; meta: string; accentColor: string }
    > = {
      music: {
        name: '流体玻璃音乐播放器',
        w: 640,
        h: 200,
        title: 'Love Story (Lo-Fi)',
        subtitle: 'MOTIA Radio · 02:18',
        meta: 'PLAYING',
        accentColor: '#6C9FD4',
      },
      calendar: {
        name: '奶油日历便签',
        w: 270,
        h: 310,
        title: '16',
        subtitle: '今天也很开心 ✦',
        meta: 'DEC 2026',
        accentColor: '#C85A4B',
      },
      'film-exif': {
        name: '胶片参数条',
        w: 660,
        h: 112,
        title: 'PORTRA 400 · 36A',
        subtitle: '35mm  f/2.8  1/250s',
        meta: "'26 12 16",
        accentColor: '#FFA447',
      },
      'retro-window': {
        name: '复古电脑弹窗',
        w: 480,
        h: 220,
        title: 'memory.exe',
        subtitle: '把这一刻永久存档 ✦',
        meta: 'SAVE ✓',
        accentColor: '#E8DEC9',
      },
    }
    const p = presets[kind]
    const layer: WidgetLayer = {
      id: uid(),
      type: 'widget',
      name: p.name,
      widgetKind: kind,
      title: p.title,
      subtitle: p.subtitle,
      meta: p.meta,
      accentColor: p.accentColor,
      x: Math.round(logicalWidth / 2),
      y: Math.round(logicalHeight * 0.34),
      width: p.w,
      height: p.h,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
    }
    commitLayers([...layers, layer])
    setSelectedId(layer.id)
    setDoodleActive(false)
    triggerJellyFeedback()
  }

  const handleApplyTemplate = (tpl: CollageTemplate) => {
    setScreens(tpl.screens)
    setRatio(tpl.ratio)
    setCustomBackgroundUrl(undefined)
    setBackgroundId(tpl.backgroundId)
    const built = tpl.buildLayers()
    commitLayers(built)
    setSelectedId(built[0]?.id || null)
    setDoodleActive(false)
    showToast(`已套用模板「${tpl.name}」，点照片可直接替换`)
  }

  const handleReplaceSelectedPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedLayer || selectedLayer.type !== 'photo') return
    const src = await readFileAsDataURL(file)
    const img = await loadImage(src)
    imageCacheRef.current.set(src, img)
    updateLayer(selectedLayer.id, { src })
    showToast('已替换为你的照片 ✓')
    e.target.value = ''
  }

  const handleCutoutPhoto = async (layer: PhotoLayer, mode: 'ai' | 'fast') => {
    if (cutoutStatus) return
    try {
      setCutoutStatus(mode === 'ai' ? '准备本地 AI 抠图...' : '正在极速去底...')
      const resultUrl =
        mode === 'ai'
          ? await removeBackgroundAI(layer.src, (label, pct) =>
              setCutoutStatus(`${label} (${pct}%)`)
            )
          : await removeSolidBackgroundFast(layer.src, 48)

      const img = await loadImage(resultUrl)
      imageCacheRef.current.set(resultUrl, img)

      const stickerLayer: StickerLayer = {
        id: layer.id,
        type: 'sticker',
        name: `${layer.name} (抠图贴纸)`,
        src: resultUrl,
        x: layer.x,
        y: layer.y,
        width: layer.width,
        height: layer.height,
        rotation: layer.rotation,
        opacity: layer.opacity,
        visible: layer.visible,
        locked: layer.locked,
        borderMode: 'white',
        shadow: true,
      }
      commitLayers(layers.map((l) => (l.id === layer.id ? stickerLayer : l)))
      triggerJellyFeedback()
      showToast('抠图完成！已自动加上白色贴纸描边 ✦')
    } catch {
      showToast('本地 AI 模型拉取受网络影响，可先点「极速去纯色底」试试')
    } finally {
      setCutoutStatus(null)
    }
  }

  const handleSaveCutoutToFavorites = async (layer: StickerLayer) => {
    const asset: CustomStickerAsset = {
      id: uid(),
      name: layer.name,
      src: layer.src,
      createdAt: Date.now(),
    }
    await saveCustomSticker(asset)
    setCustomStickers((prev) => [asset, ...prev])
    showToast('已存入「素材收藏」，下次可直接复用 ✓')
  }

  const applyGridLayout = (cols: number) => {
    const photos = layers.filter((l): l is PhotoLayer => l.type === 'photo')
    if (photos.length === 0) {
      showToast('请先导入照片，即可一键网格排布')
      return
    }
    const rows = Math.ceil(photos.length / cols)
    const gap = 32
    const outerPad = 56
    const cellW = (logicalWidth - outerPad * 2 - gap * (cols - 1)) / cols
    const cellH = (logicalHeight - outerPad * 2 - gap * (rows - 1)) / rows

    let photoIdx = 0
    const updated = layers.map((l) => {
      if (l.type !== 'photo') return l
      const r = Math.floor(photoIdx / cols)
      const c = photoIdx % cols
      photoIdx++
      return {
        ...l,
        x: Math.round(outerPad + c * (cellW + gap) + cellW / 2),
        y: Math.round(outerPad + r * (cellH + gap) + cellH / 2),
        width: Math.round(cellW),
        height: Math.round(cellH),
        rotation: 0,
        frame: l.frame === 'polaroid' ? 'none' : l.frame,
      }
    })
    commitLayers(updated)
    showToast(`已切换为 ${cols} 列网格布局`)
  }

  // Pointer helpers with Paper Physics + Magnetic Snap
  const getLogicalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * logicalWidth,
      y: ((e.clientY - rect.top) / rect.height) * logicalHeight,
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.setPointerCapture(e.pointerId)
    const pt = getLogicalPoint(e)

    if (doodleActive) {
      const doodleId = uid()
      const newDoodle: DoodleLayer = {
        id: doodleId,
        type: 'doodle',
        name: `涂鸦 ${layers.filter((l) => l.type === 'doodle').length + 1}`,
        x: pt.x,
        y: pt.y,
        width: 10,
        height: 10,
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
        points: [pt],
        strokeColor: doodleColor,
        strokeWidth: doodleWidth,
        dashed: doodleDashed,
      }
      commitLayers([...layers, newDoodle])
      dragRef.current = {
        mode: 'doodle',
        doodleId,
        startX: pt.x,
        startY: pt.y,
        lastX: pt.x,
        origX: 0,
        origY: 0,
        origW: 0,
        origH: 0,
        origRot: 0,
      }
      return
    }

    // Handles on selected layer
    if (selectedLayer && !selectedLayer.locked && selectedLayer.type !== 'doodle') {
      const rad = (-selectedLayer.rotation * Math.PI) / 180
      const dx = pt.x - selectedLayer.x
      const dy = pt.y - selectedLayer.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)

      if (Math.hypot(lx, ly - (-selectedLayer.height / 2 - 48)) < 36) {
        dragRef.current = {
          mode: 'rotate',
          layerId: selectedLayer.id,
          startX: pt.x,
          startY: pt.y,
          lastX: pt.x,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origRot: selectedLayer.rotation,
        }
        return
      }
      if (Math.hypot(lx - (selectedLayer.width / 2 + 6), ly - (selectedLayer.height / 2 + 6)) < 38) {
        dragRef.current = {
          mode: 'resize',
          layerId: selectedLayer.id,
          startX: pt.x,
          startY: pt.y,
          lastX: pt.x,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origRot: selectedLayer.rotation,
        }
        return
      }
    }

    // Hit test top-down
    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i]
      if (!l.visible || l.type === 'doodle') continue
      const rad = (-l.rotation * Math.PI) / 180
      const dx = pt.x - l.x
      const dy = pt.y - l.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
      if (Math.abs(lx) <= l.width / 2 + 16 && Math.abs(ly) <= l.height / 2 + 16) {
        setSelectedId(l.id)
        if (!l.locked) {
          dragRef.current = {
            mode: 'move',
            layerId: l.id,
            startX: pt.x,
            startY: pt.y,
            lastX: pt.x,
            origX: l.x,
            origY: l.y,
            origW: l.width,
            origH: l.height,
            origRot: l.rotation,
          }
        }
        return
      }
    }

    setSelectedId(null)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const pt = getLogicalPoint(e)

    if (drag.mode === 'doodle' && drag.doodleId) {
      setLayers((prev) =>
        prev.map((l) =>
          l.id === drag.doodleId && l.type === 'doodle'
            ? { ...l, points: [...l.points, pt] }
            : l
        )
      )
      return
    }

    if (!drag.layerId) return

    if (drag.mode === 'move') {
      let nx = drag.origX + (pt.x - drag.startX)
      let ny = drag.origY + (pt.y - drag.startY)

      // Paper Physics: velocity-based subtle tilt while dragging
      const vx = pt.x - drag.lastX
      drag.lastX = pt.x
      const clampedTilt = Math.max(-7, Math.min(7, vx * 0.22))
      setPaperTilt({ id: drag.layerId, tilt: clampedTilt })

      // Magnetic Snap to screen centers, seams, and canvas midlines
      if (snapEnabled) {
        const threshold = 18
        const screenW = logicalWidth / screens
        const snapXs: number[] = [logicalWidth / 2]
        for (let i = 0; i < screens; i++) {
          snapXs.push(i * screenW + screenW / 2)
          if (i > 0) snapXs.push(i * screenW)
        }
        const snapYs: number[] = [logicalHeight / 2, logicalHeight * 0.25, logicalHeight * 0.75]

        let guideX: number | undefined
        let guideY: number | undefined

        for (const sx of snapXs) {
          if (Math.abs(nx - sx) < threshold) {
            nx = sx
            guideX = sx
            break
          }
        }
        for (const sy of snapYs) {
          if (Math.abs(ny - sy) < threshold) {
            ny = sy
            guideY = sy
            break
          }
        }
        setSnapGuides({ x: guideX, y: guideY })
      } else {
        setSnapGuides({})
      }

      updateLayer(drag.layerId, { x: Math.round(nx), y: Math.round(ny) })
    } else if (drag.mode === 'resize') {
      const origDist = Math.max(40, Math.hypot(drag.origW / 2, drag.origH / 2))
      const curDist = Math.max(40, Math.hypot(pt.x - drag.origX, pt.y - drag.origY))
      const factor = curDist / origDist
      updateLayer(drag.layerId, {
        width: Math.max(80, Math.round(drag.origW * factor)),
        height: Math.max(60, Math.round(drag.origH * factor)),
      })
    } else if (drag.mode === 'rotate') {
      const angle = (Math.atan2(pt.y - drag.origY, pt.x - drag.origX) * 180) / Math.PI + 90
      updateLayer(drag.layerId, { rotation: Math.round(angle) })
    }
  }

  const handlePointerUp = () => {
    dragRef.current = null
    setPaperTilt(null)
    setSnapGuides({})
  }

  const moveLayerOrder = (id: string, delta: 1 | -1) => {
    const idx = layers.findIndex((l) => l.id === id)
    if (idx < 0) return
    const target = idx + delta
    if (target < 0 || target >= layers.length) return
    const copy = [...layers]
    const [item] = copy.splice(idx, 1)
    copy.splice(target, 0, item)
    commitLayers(copy)
  }

  const duplicateLayer = (layer: CollageLayer) => {
    const cloned = {
      ...layer,
      id: uid(),
      name: `${layer.name} 副本`,
      x: layer.x + 36,
      y: layer.y + 36,
    }
    commitLayers([...layers, cloned])
    setSelectedId(cloned.id)
  }

  const deleteLayer = (id: string) => {
    commitLayers(layers.filter((l) => l.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const RAIL_ITEMS: { id: LeftRailTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'templates', label: '模板', icon: BookTemplate },
    { id: 'layout', label: '布局', icon: LayoutGrid },
    { id: 'photo', label: '照片', icon: ImagePlus },
    { id: 'sticker', label: '贴纸', icon: Sticker },
    { id: 'widgets', label: '组件', icon: AppWindow },
    { id: 'text', label: '文字', icon: Type },
    { id: 'background', label: '背景', icon: Palette },
    { id: 'doodle', label: '涂鸦', icon: Pencil },
    { id: 'favorites', label: '收藏', icon: Bookmark },
  ]

  return (
    <div className="sunlit-paper-desk relative flex h-[calc(100vh-52px)] w-full flex-col gap-3 overflow-hidden p-2.5 pb-14 md:flex-row md:p-3.5 md:pb-3.5">
      {/* Subtle editorial toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING_SNAPPY}
            className="fixed left-1/2 top-15 z-50 -translate-x-1/2 border border-[#1E1B18] bg-[#1E1B18] px-3.5 py-1.5 font-mono-tech text-[11px] text-[#FDFCF9] shadow-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          COLUMN 1: LEFT FLOATING STUDIO RAIL + ASSET DRAWER
         ========================================================= */}
      <div className="floating-studio-panel z-20 flex shrink-0 overflow-hidden">
        {/* 52px Vertical Rail */}
        <div className="flex w-full items-center justify-around border-[#EAE2D6] bg-transparent px-1 py-1 md:w-[54px] md:flex-col md:justify-start md:gap-1 md:border-r md:px-0 md:py-2.5">
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon
            const active = railTab === item.id && drawerOpen
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (railTab === item.id && drawerOpen) {
                    setDrawerOpen(false)
                  } else {
                    setRailTab(item.id)
                    setDrawerOpen(true)
                    if (item.id !== 'doodle') setDoodleActive(false)
                  }
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 text-[10px] font-medium transition-colors md:w-full md:py-2.5 ${
                  active ? 'text-[#1E1B18]' : 'text-[#7C746A] hover:text-[#1E1B18]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="left-rail-active"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-y-1.5 left-0 hidden w-[2.5px] bg-[#D1493B] md:block"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            )
          })}

          <div className="mt-auto hidden md:block">
            <button
              onClick={() => setDrawerOpen((v) => !v)}
              title={drawerOpen ? '收起素材栏' : '展开素材栏'}
              className="flex h-9 w-9 items-center justify-center text-[#8C8378] transition hover:text-[#1E1B18]"
            >
              {drawerOpen ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* 248px Collapsible Asset Drawer */}
        <AnimatePresence initial={false}>
          {drawerOpen && (
            <motion.div
              key="left-drawer"
              variants={DRAWER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
              className="studio-scroll max-h-[220px] w-full overflow-y-auto bg-transparent p-3.5 md:max-h-none md:w-[244px]"
            >
              {/* DRAWER: ONE-CLICK TEMPLATES */}
              {railTab === 'templates' && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">一键同款模板</span>
                    <span className="font-mono-tech text-[10px] text-[#8A8177]">
                      {OFFICIAL_TEMPLATES.length} 套
                    </span>
                  </div>
                  <div className="space-y-2">
                    {OFFICIAL_TEMPLATES.map((tpl) => (
                      <motion.button
                        key={tpl.id}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleApplyTemplate(tpl)}
                        className="group flex w-full items-center gap-3 rounded-xl border border-[#E5DDD0] bg-[#FDFCF9] p-2.5 text-left transition hover:border-[#24211E]"
                      >
                        <div
                          className="flex h-12 w-10 shrink-0 items-center justify-center rounded-lg border border-black/10 font-mono-tech text-[10px] font-bold text-[#24211E]/70"
                          style={{ backgroundColor: tpl.previewTint }}
                        >
                          {tpl.screens}P
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-semibold text-[#24211E]">
                            {tpl.name}
                          </div>
                          <div className="mt-0.5 font-mono-tech text-[10px] text-[#8A8177]">
                            {tpl.tag} · {tpl.ratio}
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* DRAWER: TRENDY EDITABLE WIDGETS */}
              {railTab === 'widgets' && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">潮流小组件</span>
                    <span className="font-mono-tech text-[10px] text-[#8A8177]">EDITABLE</span>
                  </div>
                  <div className="space-y-2">
                    {(
                      [
                        ['music', '流体玻璃音乐播放器', '可改歌名、歌手与主色调', '#DCEFF9'],
                        ['calendar', '奶油日历便签', '可改日期、月份与手写心情', '#FAF0E2'],
                        ['film-exif', '复古胶片参数条', '可改胶卷型号、光圈与日期', '#2B2724'],
                        ['retro-window', '复古电脑弹窗', '可改窗口标题与存档文案', '#F3EDE1'],
                      ] as [WidgetKind, string, string, string][]
                    ).map(([kind, label, desc, swatch]) => (
                      <motion.button
                        key={kind}
                        whileHover={JELLY_HOVER}
                        whileTap={JELLY_TAP}
                        onClick={() => handleAddWidget(kind)}
                        className="flex w-full items-center gap-3 rounded-xl border border-[#E5DDD0] bg-[#FDFCF9] p-2.5 text-left transition hover:border-[#24211E]"
                      >
                        <span
                          className="h-10 w-10 shrink-0 rounded-lg border border-black/10"
                          style={{ backgroundColor: swatch }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#24211E]">{label}</div>
                          <div className="mt-0.5 text-[10px] text-[#8A8177]">{desc}</div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* DRAWER: LAYOUT */}
              {railTab === 'layout' && (
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">拼贴布局</span>
                    <span className="font-mono-tech text-[10px] text-[#8A8177]">
                      {screens}×{ratio}
                    </span>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-[11px] font-medium text-[#5A534B]">
                      <span>跨屏数量 (无缝连图)</span>
                      <span className="font-mono-tech text-[#1E1B18]">{screens} 屏</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={9}
                      value={screens}
                      onChange={(e) => setScreens(Number(e.target.value))}
                      className="studio-slider w-full"
                    />
                    <div className="mt-1.5 flex justify-between font-mono-tech text-[9px] text-[#9A9186]">
                      <span>01</span>
                      <span>03</span>
                      <span>05</span>
                      <span>07</span>
                      <span>09</span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-[11px] font-medium text-[#5A534B]">画布比例</div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {ASPECT_RATIOS.map((r) => (
                        <button
                          key={r.key}
                          onClick={() => setRatio(r.key)}
                          className={`border py-1.5 text-center transition ${
                            ratio === r.key
                              ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                              : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#554E47] hover:border-[#1E1B18]'
                          }`}
                        >
                          <div className="font-mono-tech text-[11px] font-semibold">{r.label}</div>
                          <div className="text-[9px] opacity-75">{r.sublabel}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-[11px] font-medium text-[#5A534B]">
                      网格自动排布
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[1, 2, 3, 4].map((cols) => (
                        <button
                          key={cols}
                          onClick={() => applyGridLayout(cols)}
                          className="border border-[#DDD6C8] bg-[#FDFCF9] py-2 text-xs text-[#3C3630] transition hover:border-[#1E1B18] hover:bg-[#EFEAE0]"
                        >
                          {cols} 列网格
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* DRAWER: PHOTO */}
              {railTab === 'photo' && (
                <div className="space-y-4">
                  <div className="border-b border-[#DDD6C8] pb-2 font-serif-sc text-sm font-bold">
                    照片导入
                  </div>
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-[#BFB5A4] bg-[#FDFCF9] px-3 py-7 text-center transition hover:border-[#1E1B18] hover:bg-[#F3EFE6]">
                    <ImagePlus className="h-5 w-5 text-[#1E1B18]" />
                    <span className="text-xs font-medium text-[#1E1B18]">选择本地照片导入</span>
                    <span className="font-mono-tech text-[10px] text-[#8B8278]">
                      JPG / PNG / WEBP · 支持多选
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handlePhotoUpload}
                    />
                  </label>
                  <p className="text-[11px] leading-relaxed text-[#7D756B]">
                    导入后可直接拖拽摆位。拖动靠近画布中线或多屏接缝时会自动触发钴蓝磁吸对齐。
                  </p>
                </div>
              )}

              {/* DRAWER: STICKER SHEET */}
              {railTab === 'sticker' && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">贴纸簿</span>
                    <span className="font-mono-tech text-[10px] text-[#8A8177]">SHEET 01</span>
                  </div>

                  <div className="flex border-b border-[#DDD6C8]">
                    {(
                      [
                        ['decor', '装饰'],
                        ['tape', '和纸胶带'],
                        ['stamp', '邮戳标签'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() => setStickerCat(id)}
                        className={`flex-1 border-b-2 pb-1.5 text-[11px] font-medium transition ${
                          stickerCat === id
                            ? 'border-[#D1493B] text-[#1E1B18]'
                            : 'border-transparent text-[#857C72] hover:text-[#1E1B18]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Translucent Sticker Sheet Look */}
                  <div className="sticker-sheet-bg grid grid-cols-2 gap-2.5 border border-[#DDD6C8] p-2.5">
                    {OFFICIAL_STICKERS.filter((s) => s.category === stickerCat).map((st) => (
                      <motion.button
                        key={st.id}
                        whileHover={JELLY_HOVER}
                        whileTap={JELLY_TAP}
                        onClick={() => handleAddSticker(st.src, st.name)}
                        className="group flex flex-col items-center justify-center gap-1 p-1.5 text-center"
                      >
                        <img
                          src={st.src}
                          alt={st.name}
                          className="h-14 w-14 object-contain drop-shadow-[0_3px_5px_rgba(30,27,24,0.14)]"
                        />
                        <span className="w-full truncate text-[10px] text-[#6B635A] group-hover:text-[#1E1B18]">
                          {st.name}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* DRAWER: TEXT */}
              {railTab === 'text' && (
                <div className="space-y-3">
                  <div className="border-b border-[#DDD6C8] pb-2 font-serif-sc text-sm font-bold">
                    编辑式文字
                  </div>
                  <div className="space-y-2">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddTextPreset('editorial')}
                      className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-3 text-left transition hover:border-[#1E1B18]"
                    >
                      <div className="font-editorial text-2xl leading-none text-[#1E1B18]">
                        Editorial Title
                      </div>
                      <div className="mt-1 font-mono-tech text-[10px] text-[#8A8177]">
                        大号杂志衬线标题
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddTextPreset('hand')}
                      className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-3 text-left transition hover:border-[#1E1B18]"
                    >
                      <div className="font-hand text-xl text-[#1E1B18]">手写日常碎碎念 ✦</div>
                      <div className="mt-1 font-mono-tech text-[10px] text-[#8A8177]">
                        手帐白边手写体
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddTextPreset('stamp')}
                      className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-3 text-left transition hover:border-[#1E1B18]"
                    >
                      <div className="font-mono-tech text-base font-bold tracking-widest text-[#D1493B]">
                        &apos;26 12 16
                      </div>
                      <div className="mt-1 font-mono-tech text-[10px] text-[#8A8177]">
                        朱砂红胶片日期戳
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddTextPreset('tag')}
                      className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-3 text-left transition hover:border-[#1E1B18]"
                    >
                      <span className="inline-block border border-[#1E1B18] bg-[#F7F4EE] px-2 py-0.5 text-xs font-bold">
                        DAILY PLOG
                      </span>
                      <div className="mt-1.5 font-mono-tech text-[10px] text-[#8A8177]">
                        象牙底色纸片标签
                      </div>
                    </motion.button>
                  </div>
                </div>
              )}

              {/* DRAWER: BACKGROUND */}
              {railTab === 'background' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">纸张与底纹</span>
                    <label className="cursor-pointer font-mono-tech text-[10px] text-[#D1493B] hover:underline">
                      + 上传底图
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0]
                          if (!f) return
                          const url = await readFileAsDataURL(f)
                          setCustomBackgroundUrl(url)
                          e.target.value = ''
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {OFFICIAL_BACKGROUNDS.map((bg) => {
                      const active = !customBackgroundUrl && backgroundId === bg.id
                      return (
                        <button
                          key={bg.id}
                          onClick={() => {
                            setCustomBackgroundUrl(undefined)
                            setBackgroundId(bg.id)
                          }}
                          className={`group flex flex-col items-start gap-1 border p-1 transition ${
                            active
                              ? 'border-[#1E1B18] bg-[#FDFCF9]'
                              : 'border-transparent hover:border-[#CFC7B8]'
                          }`}
                        >
                          <div
                            className="relative h-10 w-full border border-black/10"
                            style={{ backgroundColor: bg.previewColor }}
                          >
                            {active && (
                              <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center bg-[#1E1B18] text-white">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                          <span className="w-full truncate text-[10px] text-[#554E47]">
                            {bg.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* DRAWER: DOODLE / DECOR */}
              {railTab === 'doodle' && (
                <div className="space-y-4">
                  <div className="border-b border-[#DDD6C8] pb-2 font-serif-sc text-sm font-bold">
                    手绘涂鸦笔
                  </div>
                  <button
                    onClick={() => setDoodleActive((v) => !v)}
                    className={`flex w-full items-center justify-center gap-2 border py-2 text-xs font-medium transition ${
                      doodleActive
                        ? 'border-[#D1493B] bg-[#D1493B] text-white'
                        : 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9] hover:bg-[#3A3530]'
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {doodleActive ? '正在画布绘制（点此结束）' : '开启画布自由涂鸦'}
                  </button>

                  <div>
                    <div className="mb-2 text-[11px] font-medium text-[#5A534B]">墨水颜色</div>
                    <div className="flex flex-wrap gap-2">
                      {['#D1493B', '#1E1B18', '#FDFCF9', '#2B5CE6', '#E6B33D', '#5B8C6E', '#C27E92'].map(
                        (c) => (
                          <button
                            key={c}
                            onClick={() => setDoodleColor(c)}
                            className={`h-6 w-6 border transition ${
                              doodleColor === c
                                ? 'scale-110 border-[#1E1B18] ring-1 ring-[#1E1B18]'
                                : 'border-[#CFC7B8]'
                            }`}
                            style={{ backgroundColor: c }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between text-[11px] text-[#5A534B]">
                      <span>笔触粗细</span>
                      <span className="font-mono-tech">{doodleWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={34}
                      value={doodleWidth}
                      onChange={(e) => setDoodleWidth(Number(e.target.value))}
                      className="studio-slider w-full"
                    />
                  </div>

                  <label className="flex items-center justify-between border-t border-[#DDD6C8] pt-3 text-xs text-[#4A433C]">
                    <span>手帐虚线笔刷</span>
                    <input
                      type="checkbox"
                      checked={doodleDashed}
                      onChange={(e) => setDoodleDashed(e.target.checked)}
                      className="accent-[#1E1B18]"
                    />
                  </label>
                </div>
              )}

              {/* DRAWER: FAVORITES / MY STICKERS */}
              {railTab === 'favorites' && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
                    <span className="font-serif-sc text-sm font-bold">素材收藏</span>
                    <span className="font-mono-tech text-[10px] text-[#8A8177]">
                      {customStickers.length} 件
                    </span>
                  </div>
                  <label className="flex cursor-pointer items-center justify-center gap-1.5 border border-dashed border-[#BFB5A4] bg-[#FDFCF9] py-3 text-xs font-medium text-[#3C3630] transition hover:border-[#1E1B18]">
                    <Upload className="h-3.5 w-3.5" />
                    上传透明 PNG 贴纸
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleUploadCustomSticker}
                    />
                  </label>

                  {customStickers.length === 0 ? (
                    <p className="py-6 text-center text-[11px] text-[#92897E]">
                      上传的自制贴纸会自动保存在本地收藏夹，随时点选贴上画布
                    </p>
                  ) : (
                    <div className="sticker-sheet-bg grid grid-cols-2 gap-2 border border-[#DDD6C8] p-2">
                      {customStickers.map((st) => (
                        <motion.button
                          key={st.id}
                          whileHover={JELLY_HOVER}
                          whileTap={JELLY_TAP}
                          onClick={() => handleAddSticker(st.src, st.name)}
                          className="flex aspect-square items-center justify-center p-1.5"
                        >
                          <img
                            src={st.src}
                            alt={st.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =========================================================
          COLUMN 2: CENTER STUDIO DESK (MAIN CANVAS FOCAL POINT)
         ========================================================= */}
      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center overflow-hidden p-4 sm:p-8">
        {/* Top-left subtle studio drafting coordinate readout */}
        <div className="pointer-events-none absolute left-5 top-4 hidden items-center gap-3 font-mono-tech text-[10px] tracking-wider text-[#8C8378] sm:flex">
          <span>
            CANVAS {logicalWidth}×{logicalHeight}
          </span>
          <span>·</span>
          <span>{screens} SCREEN{screens > 1 ? 'S' : ''}</span>
          {snapGuides.x !== undefined || snapGuides.y !== undefined ? (
            <span className="text-[#2B5CE6]">SNAP LOCKED</span>
          ) : null}
        </div>

        {/* Doodle active banner */}
        <AnimatePresence>
          {doodleActive && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-4 z-20 flex items-center gap-2 border border-[#D1493B] bg-[#FDFCF9] px-3 py-1 text-xs font-medium text-[#D1493B] shadow-sm"
            >
              <Pencil className="h-3 w-3" />
              涂鸦模式：直接在画布绘制
              <button
                onClick={() => setDoodleActive(false)}
                className="ml-1 bg-[#D1493B] px-2 py-0.5 text-[10px] text-white"
              >
                结束
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tactile Paper Canvas Wrapper with Crop Marks & Jelly Pulse */}
        <motion.div
          animate={
            jellyPulse
              ? { scaleX: [1, 1.015, 0.992, 1], scaleY: [1, 0.988, 1.01, 1] }
              : { scale: zoom }
          }
          transition={SPRING_SNAPPY}
          className="relative flex max-h-full max-w-full items-center justify-center"
        >
          {/* Drafting crop marks outside corners */}
          <span className="pointer-events-none absolute -left-3 -top-3 font-mono-tech text-[11px] text-[#ACA295]">
            +
          </span>
          <span className="pointer-events-none absolute -right-3 -top-3 font-mono-tech text-[11px] text-[#ACA295]">
            +
          </span>
          <span className="pointer-events-none absolute -bottom-3 -left-3 font-mono-tech text-[11px] text-[#ACA295]">
            +
          </span>
          <span className="pointer-events-none absolute -bottom-3 -right-3 font-mono-tech text-[11px] text-[#ACA295]">
            +
          </span>

          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className={`max-h-[70vh] max-w-full bg-[#FDFCF9] shadow-[0_1px_2px_rgba(30,27,24,0.08),0_24px_54px_rgba(30,27,24,0.16)] touch-none ${
              doodleActive ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
            }`}
            style={{ aspectRatio: `${logicalWidth} / ${logicalHeight}` }}
          />

          {/* Editorial Empty-Desk Welcome Overlay (with restrained staggered floating accents) */}
          {layers.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <motion.img
                src={OFFICIAL_STICKERS[0].src}
                alt=""
                animate={floatingAmbient(0, 4, 5.2)}
                className="mb-3 w-24 opacity-85 drop-shadow-xs"
              />
              <div className="font-editorial text-2xl tracking-tight text-[#2F2A26] italic sm:text-3xl">
                Start your spread.
              </div>
              <p className="mt-1.5 text-xs text-[#7D746A]">
                导入照片，或从左侧贴纸簿挑一枚贴纸落到纸面上
              </p>
              <label className="pointer-events-auto mt-4 inline-flex cursor-pointer items-center gap-1.5 border border-[#1E1B18] bg-[#FDFCF9] px-4 py-1.5 text-xs font-medium text-[#1E1B18] shadow-xs transition hover:bg-[#1E1B18] hover:text-[#FDFCF9]">
                <ImagePlus className="h-3.5 w-3.5" />
                导入第一张照片
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </label>
            </div>
          )}
        </motion.div>

        {/* Bottom Minimal Floating Desk Bar */}
        <div className="floating-studio-panel absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full! px-3 py-1.5 font-mono-tech text-[11px] text-[#554E47]">
          <button
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(1)))}
            title="缩小画布"
            className="p-1 hover:text-[#1E1B18]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(1)))}
            title="放大画布"
            className="p-1 hover:text-[#1E1B18]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <div className="mx-1 h-3.5 w-px bg-[#DFD7CA]" />

          <button
            onClick={() => setScreens((s) => Math.max(1, s - 1))}
            className="px-1 text-[#7D756B] hover:text-[#24211E]"
            title="减少一屏"
          >
            ‹
          </button>
          <span className="min-w-[34px] text-center text-[11px]">{screens}/9</span>
          <button
            onClick={() => setScreens((s) => Math.min(9, s + 1))}
            className="px-1 text-[#7D756B] hover:text-[#24211E]"
            title="增加一屏"
          >
            ›
          </button>

          <div className="mx-1 h-3.5 w-px bg-[#DFD7CA]" />

          <button
            onClick={() => setSnapEnabled((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] transition ${
              snapEnabled ? 'bg-[#5B82C4]/12 text-[#3B62A4]' : 'text-[#8C8378]'
            }`}
          >
            <Magnet className="h-3 w-3" />
            磁吸{snapEnabled ? '开' : '关'}
          </button>
        </div>
      </main>

      {/* =========================================================
          COLUMN 3: RIGHT FLOATING PROPERTY INSPECTOR (276px)
         ========================================================= */}
      <aside className="floating-studio-panel studio-scroll hidden w-[276px] shrink-0 overflow-y-auto p-4 lg:block">
        {selectedLayer ? (
          <div className="space-y-5">
            {/* Selected Layer Header */}
            <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-2.5">
              <div className="min-w-0">
                <div className="font-mono-tech text-[9px] tracking-widest text-[#8A8177] uppercase">
                  {selectedLayer.type} LAYER
                </div>
                <div className="truncate text-xs font-semibold text-[#1E1B18]">
                  {selectedLayer.name}
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => duplicateLayer(selectedLayer)}
                  title="复制"
                  className="p-1.5 text-[#6C655D] hover:bg-[#EAE4D8] hover:text-[#1E1B18]"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => updateLayer(selectedLayer.id, { locked: !selectedLayer.locked })}
                  title="锁定"
                  className="p-1.5 text-[#6C655D] hover:bg-[#EAE4D8] hover:text-[#1E1B18]"
                >
                  {selectedLayer.locked ? (
                    <Lock className="h-3.5 w-3.5 text-[#D1493B]" />
                  ) : (
                    <Unlock className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  onClick={() => deleteLayer(selectedLayer.id)}
                  title="删除"
                  className="p-1.5 text-[#6C655D] hover:bg-[#F5E0DE] hover:text-[#D1493B]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Precision Transform Coordinates */}
            {selectedLayer.type !== 'doodle' && (
              <div className="space-y-2.5">
                <div className="font-mono-tech text-[10px] tracking-wider text-[#8A8177] uppercase">
                  变换 · Transform
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { label: 'X', val: Math.round(selectedLayer.x), key: 'x' as const },
                    { label: 'Y', val: Math.round(selectedLayer.y), key: 'y' as const },
                    { label: 'W', val: Math.round(selectedLayer.width), key: 'width' as const },
                    { label: 'H', val: Math.round(selectedLayer.height), key: 'height' as const },
                  ].map((field) => (
                    <label
                      key={field.key}
                      className="flex items-center justify-between border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1"
                    >
                      <span className="font-mono-tech text-[10px] text-[#92897E]">
                        {field.label}
                      </span>
                      <input
                        type="number"
                        value={field.val}
                        onChange={(e) =>
                          updateLayer(selectedLayer.id, { [field.key]: Number(e.target.value) })
                        }
                        className="w-14 bg-transparent text-right font-mono-tech text-[11px] text-[#1E1B18] outline-none"
                      />
                    </label>
                  ))}
                </div>

                {/* Rotation & Opacity */}
                <div className="space-y-2 pt-1">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                      <span>旋转角度</span>
                      <span className="font-mono-tech">{selectedLayer.rotation}°</span>
                    </div>
                    <input
                      type="range"
                      min={-180}
                      max={180}
                      value={selectedLayer.rotation}
                      onChange={(e) =>
                        updateLayer(selectedLayer.id, { rotation: Number(e.target.value) })
                      }
                      className="studio-slider w-full"
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                      <span>透明度</span>
                      <span className="font-mono-tech">
                        {Math.round(selectedLayer.opacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={Math.round(selectedLayer.opacity * 100)}
                      onChange={(e) =>
                        updateLayer(selectedLayer.id, { opacity: Number(e.target.value) / 100 })
                      }
                      className="studio-slider w-full"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Layer Order */}
            <div className="flex items-center justify-between border-y border-[#DDD6C8] py-2.5">
              <span className="text-[11px] font-medium text-[#5A534B]">图层顺序</span>
              <div className="flex gap-1">
                <button
                  onClick={() => moveLayerOrder(selectedLayer.id, 1)}
                  className="inline-flex items-center gap-1 border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1 text-[10px] hover:border-[#1E1B18]"
                >
                  <ArrowUp className="h-3 w-3" /> 上移
                </button>
                <button
                  onClick={() => moveLayerOrder(selectedLayer.id, -1)}
                  className="inline-flex items-center gap-1 border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1 text-[10px] hover:border-[#1E1B18]"
                >
                  <ArrowDown className="h-3 w-3" /> 下移
                </button>
              </div>
            </div>

            {/* PHOTO SPECIFIC INSPECTOR */}
            {selectedLayer.type === 'photo' && (
              <div className="space-y-4">
                {/* Quick Replace Photo + Local AI Cutout */}
                <div className="space-y-1.5 rounded-xl border border-[#E6DDD0] bg-[#FDFCF9] p-2.5">
                  <label className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#F7F4EE] py-1.5 text-[11px] font-medium text-[#24211E] transition hover:border-[#24211E]">
                    <RefreshCw className="h-3 w-3" />
                    替换此照片
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleReplaceSelectedPhoto}
                    />
                  </label>

                  <button
                    onClick={() => handleCutoutPhoto(selectedLayer, 'ai')}
                    disabled={Boolean(cutoutStatus)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#24211E] py-2 text-[11px] font-medium text-[#FDFBF8] transition hover:bg-[#C85A4B] disabled:opacity-50"
                  >
                    <Scissors className="h-3.5 w-3.5" />
                    {cutoutStatus ? cutoutStatus : 'AI 一键抠图变贴纸'}
                  </button>

                  <button
                    onClick={() => handleCutoutPhoto(selectedLayer, 'fast')}
                    disabled={Boolean(cutoutStatus)}
                    className="flex w-full items-center justify-center gap-1 text-[10px] text-[#7D756B] hover:text-[#24211E]"
                  >
                    <Sparkles className="h-3 w-3" />
                    纯色/白底极速抠图（离线秒出）
                  </button>
                </div>

                <div>
                  <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">相框样式</div>
                  <div className="grid grid-cols-2 gap-1">
                    {OFFICIAL_FRAMES.map((f) => (
                      <button
                        key={f.id}
                        onClick={() =>
                          updateLayer(selectedLayer.id, { frame: f.id as FrameStyleId })
                        }
                        className={`border py-1.5 text-[11px] transition ${
                          selectedLayer.frame === f.id
                            ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                            : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740] hover:border-[#1E1B18]'
                        }`}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                    <span>圆角半径</span>
                    <span className="font-mono-tech">{selectedLayer.borderRadius || 0}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={140}
                    value={selectedLayer.borderRadius || 0}
                    onChange={(e) =>
                      updateLayer(selectedLayer.id, {
                        borderRadius: Number(e.target.value),
                        mask: 'rect',
                      })
                    }
                    className="studio-slider w-full"
                  />
                </div>

                <div>
                  <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">形状蒙版</div>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        ['rect', '矩形'],
                        ['rounded', '圆角'],
                        ['circle', '圆形'],
                        ['arch', '拱门'],
                        ['heart', '爱心'],
                        ['star', '五角星'],
                      ] as [PhotoMaskId, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() => updateLayer(selectedLayer.id, { mask: id })}
                        className={`border py-1 text-[11px] ${
                          selectedLayer.mask === id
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
                  <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">贴纸描边</div>
                  <div className="grid grid-cols-4 gap-1">
                    {(
                      [
                        ['none', '无'],
                        ['white', '纯白'],
                        ['cream', '奶油'],
                        ['dashed', '虚线'],
                      ] as [StickerBorderMode, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() =>
                          updateLayer(selectedLayer.id, {
                            frame: id !== 'none' ? 'none' : selectedLayer.frame,
                            borderMode: id,
                          })
                        }
                        className={`border py-1 text-[10px] ${
                          selectedLayer.borderMode === id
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
                  <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">调色滤镜</div>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        ['none', '原图'],
                        ['cream', '奶油'],
                        ['warm', '暖阳'],
                        ['film', '胶片'],
                        ['vintage', '复古'],
                        ['bw', '黑白'],
                      ] as [PhotoLayer['filter'], string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() => updateLayer(selectedLayer.id, { filter: id })}
                        className={`border py-1 text-[11px] ${
                          selectedLayer.filter === id
                            ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                            : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedLayer.frame === 'polaroid' && (
                  <div>
                    <div className="mb-1 text-[11px] font-medium text-[#5A534B]">拍立得题字</div>
                    <input
                      value={selectedLayer.caption || ''}
                      onChange={(e) =>
                        updateLayer(selectedLayer.id, { caption: e.target.value })
                      }
                      placeholder="写一句简短备注..."
                      className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none focus:border-[#1E1B18]"
                    />
                  </div>
                )}

                <label className="flex items-center justify-between text-xs text-[#4E4740]">
                  <span>纸张立体投影</span>
                  <input
                    type="checkbox"
                    checked={selectedLayer.shadow}
                    onChange={(e) =>
                      updateLayer(selectedLayer.id, { shadow: e.target.checked })
                    }
                    className="accent-[#1E1B18]"
                  />
                </label>
              </div>
            )}

            {/* STICKER SPECIFIC INSPECTOR */}
            {selectedLayer.type === 'sticker' && (
              <div className="space-y-3">
                <button
                  onClick={() => handleSaveCutoutToFavorites(selectedLayer)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] py-1.5 text-[11px] font-medium text-[#24211E] transition hover:border-[#24211E]"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#C85A4B]" />
                  存入「我的素材收藏」
                </button>
                <div className="text-[11px] font-medium text-[#5A534B]">贴纸边缘描边</div>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      ['none', '无描边'],
                      ['white', '纯白边'],
                      ['cream', '奶油边'],
                    ] as [StickerBorderMode, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => updateLayer(selectedLayer.id, { borderMode: id })}
                      className={`border py-1.5 text-[11px] ${
                        selectedLayer.borderMode === id
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                          : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label className="flex items-center justify-between text-xs text-[#4E4740]">
                  <span>投影</span>
                  <input
                    type="checkbox"
                    checked={selectedLayer.shadow}
                    onChange={(e) => updateLayer(selectedLayer.id, { shadow: e.target.checked })}
                    className="accent-[#1E1B18]"
                  />
                </label>
              </div>
            )}

            {/* WIDGET SPECIFIC INSPECTOR */}
            {selectedLayer.type === 'widget' && (
              <div className="space-y-3">
                <div>
                  <div className="mb-1 text-[11px] font-medium text-[#5A534B]">主标题 / 数值</div>
                  <input
                    value={selectedLayer.title}
                    onChange={(e) => updateLayer(selectedLayer.id, { title: e.target.value })}
                    className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none focus:border-[#24211E]"
                  />
                </div>
                <div>
                  <div className="mb-1 text-[11px] font-medium text-[#5A534B]">副标题 / 内容</div>
                  <input
                    value={selectedLayer.subtitle}
                    onChange={(e) => updateLayer(selectedLayer.id, { subtitle: e.target.value })}
                    className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none focus:border-[#24211E]"
                  />
                </div>
                <div>
                  <div className="mb-1 text-[11px] font-medium text-[#5A534B]">角标 / 日期</div>
                  <input
                    value={selectedLayer.meta}
                    onChange={(e) => updateLayer(selectedLayer.id, { meta: e.target.value })}
                    className="w-full border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 font-mono-tech text-xs outline-none focus:border-[#24211E]"
                  />
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] font-medium text-[#5A534B]">主题点缀色</div>
                  <div className="flex gap-1.5">
                    {['#6C9FD4', '#C85A4B', '#5B8C6E', '#E6B33D', '#E8DEC9', '#24211E'].map((c) => (
                      <button
                        key={c}
                        onClick={() => updateLayer(selectedLayer.id, { accentColor: c })}
                        className={`h-6 w-6 rounded-full border ${
                          selectedLayer.accentColor === c
                            ? 'border-[#24211E] ring-1 ring-[#24211E]'
                            : 'border-[#CFC7B8]'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TEXT SPECIFIC INSPECTOR */}
            {selectedLayer.type === 'text' && (
              <div className="space-y-3">
                <textarea
                  rows={3}
                  value={selectedLayer.text}
                  onChange={(e) => updateLayer(selectedLayer.id, { text: e.target.value })}
                  className="w-full border border-[#DDD6C8] bg-[#FDFCF9] p-2 text-xs outline-none focus:border-[#1E1B18]"
                />
                <div className="grid grid-cols-2 gap-1">
                  {(
                    [
                      ['serif', '编辑衬线'],
                      ['hand', '手写中文'],
                      ['sans', '利落黑体'],
                      ['caveat', '英文花体'],
                    ] as [TextLayer['fontFamily'], string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => updateLayer(selectedLayer.id, { fontFamily: id })}
                      className={`border py-1.5 text-[11px] ${
                        selectedLayer.fontFamily === id
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-[#FDFCF9]'
                          : 'border-[#DDD6C8] bg-[#FDFCF9] text-[#4E4740]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                    <span>字号</span>
                    <span className="font-mono-tech">{selectedLayer.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={24}
                    max={160}
                    value={selectedLayer.fontSize}
                    onChange={(e) =>
                      updateLayer(selectedLayer.id, { fontSize: Number(e.target.value) })
                    }
                    className="studio-slider w-full"
                  />
                </div>
                <div className="flex gap-1.5">
                  {['#1E1B18', '#FDFCF9', '#D1493B', '#2B5CE6', '#4E7A5D', '#C98A3A'].map((c) => (
                    <button
                      key={c}
                      onClick={() => updateLayer(selectedLayer.id, { color: c })}
                      className={`h-6 w-6 border ${
                        selectedLayer.color === c ? 'border-[#1E1B18] ring-1 ring-[#1E1B18]' : 'border-[#CFC7B8]'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div className="space-y-1.5 pt-1 text-xs text-[#4E4740]">
                  <label className="flex items-center justify-between">
                    <span>白色描边</span>
                    <input
                      type="checkbox"
                      checked={selectedLayer.stroke}
                      onChange={(e) => updateLayer(selectedLayer.id, { stroke: e.target.checked })}
                      className="accent-[#1E1B18]"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span>纸片底色</span>
                    <input
                      type="checkbox"
                      checked={selectedLayer.bgColor !== 'transparent'}
                      onChange={(e) =>
                        updateLayer(selectedLayer.id, {
                          bgColor: e.target.checked ? '#FDFCF9' : 'transparent',
                        })
                      }
                      className="accent-[#1E1B18]"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* NO LAYER SELECTED: CANVAS SUMMARY + LAYER STACK + CURATED PICKS */
          <div className="space-y-5">
            <div className="border-b border-[#DDD6C8] pb-2.5">
              <div className="font-mono-tech text-[9px] tracking-widest text-[#8A8177] uppercase">
                DOCUMENT · 画布概览
              </div>
              <div className="mt-1 font-serif-sc text-sm font-bold text-[#1E1B18]">{title}</div>
              <div className="mt-0.5 font-mono-tech text-[11px] text-[#7D756B]">
                {logicalWidth} × {logicalHeight} px · {screens} 屏 ({ratio})
              </div>
            </div>

            {/* Layer Stack */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4E4740]">
                  <Layers className="h-3.5 w-3.5" />
                  图层列表
                </span>
                <span className="font-mono-tech text-[10px] text-[#8A8177]">{layers.length}</span>
              </div>
              {layers.length === 0 ? (
                <div className="border border-dashed border-[#D6CEBF] bg-[#FDFCF9] py-4 text-center text-[11px] text-[#9A9186]">
                  画布暂无图层
                </div>
              ) : (
                <div className="max-h-44 space-y-1 overflow-y-auto pr-0.5">
                  {[...layers].reverse().map((l) => (
                    <div
                      key={l.id}
                      onClick={() => setSelectedId(l.id)}
                      className="flex cursor-pointer items-center justify-between border border-[#E5DEC9] bg-[#FDFCF9] px-2.5 py-1.5 text-[11px] transition hover:border-[#1E1B18]"
                    >
                      <span className="truncate text-[#2F2A26]">{l.name}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          updateLayer(l.id, { visible: !l.visible })
                        }}
                        className="text-[#8A8177] hover:text-[#1E1B18]"
                      >
                        {l.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Curated Quick Stickers */}
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[11px] font-semibold text-[#4E4740]">手边常用素材</span>
                <span className="font-mono-tech text-[9px] text-[#8A8177]">CLICK TO DROP</span>
              </div>
              <div className="sticker-sheet-bg grid grid-cols-3 gap-1.5 border border-[#DDD6C8] p-2">
                {OFFICIAL_STICKERS.slice(0, 6).map((st) => (
                  <motion.button
                    key={st.id}
                    whileHover={JELLY_HOVER}
                    whileTap={JELLY_TAP}
                    onClick={() => handleAddSticker(st.src, st.name)}
                    title={st.name}
                    className="flex aspect-square items-center justify-center p-1"
                  >
                    <img
                      src={st.src}
                      alt={st.name}
                      className="max-h-full max-w-full object-contain drop-shadow-xs"
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
