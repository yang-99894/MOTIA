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
  SlidersHorizontal,
  Frame,
  FlipHorizontal2,
  FlipVertical2,
  Plus,
  X,
} from 'lucide-react'
import {
  ASPECT_RATIOS,
  type AspectRatioKey,
  type BackgroundConfig,
  type CollageLayer,
  type CollageProject,
  type DoodleLayer,
  type FrameLayer,
  type PhotoLayer,
  type PhotoMaskId,
  type StickerBorderMode,
  type StickerLayer,
  type TextArtStyle,
  type TextLayer,
  type WidgetKind,
  type WidgetLayer,
} from '../types'
import {
  OFFICIAL_STICKERS,
} from '../assets/assetRegistry'
import { type FrameAssetItem } from '../assets/frameLibrary'
import { BackgroundPanel } from '../components/BackgroundPanel'
import { FramePanel } from '../components/FramePanel'
import { StickerPanel } from '../components/StickerPanel'
import { TemplateGalleryPanel } from '../components/TemplateGalleryPanel'
import { AccentPicker } from '../components/AccentPicker'
import { type CollageTemplate } from '../assets/templates'
import {
  deleteCustomSticker,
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
  | 'frame'
  | 'sticker'
  | 'widgets'
  | 'text'
  | 'background'
  | 'doodle'
  | 'favorites'

type MobileSheetMode = LeftRailTab | 'inspector' | 'layers' | null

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
  const [backgroundConfig, setBackgroundConfig] = useState<BackgroundConfig | undefined>(
    initialProject?.backgroundConfig
  )
  const [customBackgroundUrl, setCustomBackgroundUrl] = useState<string | undefined>(
    initialProject?.backgroundConfig?.customImageUrl || initialProject?.customBackgroundUrl
  )
  const [layers, setLayers] = useState<CollageLayer[]>(initialProject?.layers || [])
  const [history, setHistory] = useState<CollageLayer[][]>([])
  const [future, setFuture] = useState<CollageLayer[][]>([])

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeFrameSlotIdx, setActiveFrameSlotIdx] = useState<number | null>(null)
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null)
  const [showTemplateSwapBar, setShowTemplateSwapBar] = useState<boolean>(false)
  const [railTab, setRailTab] = useState<LeftRailTab>('templates')
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true)
  const [mobileSheet, setMobileSheet] = useState<MobileSheetMode>(null)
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

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const frameSlotInputRef = useRef<HTMLInputElement | null>(null)
  const batchReplaceInputRef = useRef<HTMLInputElement | null>(null)
  const singlePhotoSlotInputRef = useRef<HTMLInputElement | null>(null)
  const pendingSlotTargetRef = useRef<{ layerId: string; slotIndex: number } | null>(null)
  const pendingPhotoLayerIdRef = useRef<string | null>(null)
  const pointerDownInfoRef = useRef<{ x: number; y: number } | null>(null)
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

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map())
  const pinchRef = useRef<{
    layerId: string
    startDist: number
    startAngle: number
    startMidX: number
    startMidY: number
    origW: number
    origH: number
    origRot: number
    origX: number
    origY: number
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

  const replaceableSlotCount = useMemo(() => {
    let count = 0
    for (const l of layers) {
      if (l.type === 'photo') count += 1
      else if (l.type === 'frame') count += l.slots.length
    }
    return count
  }, [layers])

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2200)
  }

  useEffect(() => {
    listCustomStickers().then(setCustomStickers).catch(() => {})
  }, [])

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

  useEffect(() => {
    let active = true
    const urls = new Set<string>()
    for (const l of layers) {
      if ((l.type === 'photo' || l.type === 'sticker') && l.src && !imageCacheRef.current.has(l.src)) {
        urls.add(l.src)
      } else if (l.type === 'frame') {
        if (!imageCacheRef.current.has(l.frameSrc)) urls.add(l.frameSrc)
        for (const s of l.slots) {
          if (s.photoSrc && !imageCacheRef.current.has(s.photoSrc)) {
            urls.add(s.photoSrc)
          }
        }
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
      backgroundConfig,
      customBgImg: customBgImgRef.current,
      layers: displayLayers,
      imageCache: imageCacheRef.current,
      selectedLayerId: doodleActive ? null : selectedId,
      activeFrameSlotIndex:
        !doodleActive && selectedLayer?.type === 'frame' ? activeFrameSlotIdx : null,
      showGuides: true,
    })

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
    backgroundConfig,
    layers,
    selectedId,
    activeFrameSlotIdx,
    selectedLayer,
    doodleActive,
    renderTick,
    paperTilt,
    snapGuides,
  ])

  // Debounced auto-save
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
          backgroundConfig,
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
          backgroundConfig,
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
  }, [layers, title, screens, ratio, backgroundId, backgroundConfig, customBackgroundUrl])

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
        backgroundConfig,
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

  // Register lightweight top bar controls (ProCCD-style clean header on mobile!)
  useEffect(() => {
    onRegisterHeaderActions(
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="hidden w-36 border-b border-transparent bg-transparent px-1 py-0.5 text-xs font-medium text-[#292A27] outline-none transition focus:border-[#292A27] sm:block"
          placeholder="项目名称"
        />

        <span className="hidden items-center gap-1.5 font-mono-tech text-[10px] text-[#857C72] lg:inline-flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              saveState === 'saving'
                ? 'bg-[#E8CD83] animate-pulse'
                : saveState === 'saved'
                  ? 'bg-[#4E9A6F]'
                  : 'bg-[#C9BFB0]'
            }`}
          />
          {saveState === 'saving' ? '保存中' : saveState === 'saved' ? '已自动保存' : '本地草稿'}
        </span>

        <button
          onClick={handleUndo}
          disabled={history.length === 0}
          title="撤销"
          className="key flex h-8 w-8 items-center justify-center"
        >
          <Undo2 className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>
        <button
          onClick={handleRedo}
          disabled={future.length === 0}
          title="重做"
          className="key flex h-8 w-8 items-center justify-center"
        >
          <Redo2 className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>

        {/* Mobile Layers Quick Button */}
        <button
          onClick={() => setMobileSheet((m) => (m === 'layers' ? null : 'layers'))}
          title="图层"
          className="key flex h-8 w-8 items-center justify-center md:hidden"
        >
          <Layers className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>

        <AccentPicker />

        <button
          onClick={() => handleExport(screens > 1 ? 'split-zip' : 'single')}
          disabled={exporting}
          className="key key-accent inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap px-3.5 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{screens > 1 ? `切图(${screens}屏)` : '导出'}</span>
        </button>
      </div>
    )
    return () => onRegisterHeaderActions(null)
  }, [title, saveState, history.length, future.length, screens, exporting, layers, backgroundId, backgroundConfig, ratio])

  // Layer actions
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
    setMobileSheet(null)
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

  const handleAddTextPreset = (
    preset:
      | 'ransom'
      | 'jelly'
      | 'label-key'
      | 'typewriter'
      | 'editorial'
      | 'hand'
      | 'stamp'
      | 'tag'
  ) => {
    const configs: Record<typeof preset, Partial<TextLayer>> = {
      ransom: {
        name: '手撕报纸拼字',
        text: 'Lucky Day',
        fontFamily: 'serif',
        fontSize: 66,
        color: '#292A27',
        bgColor: 'transparent',
        bold: true,
        stroke: false,
        textStyle: 'ransom',
      },
      jelly: {
        name: '甜酷果冻立体字',
        text: 'Lucky girl era ♥',
        fontFamily: 'caveat',
        fontSize: 78,
        color: '#F59BB3',
        bgColor: 'transparent',
        bold: true,
        stroke: true,
        textStyle: 'jelly',
      },
      'label-key': {
        name: '波点键帽贴标',
        text: '今日份好心情 ✦',
        fontFamily: 'sans',
        fontSize: 44,
        color: '#7A1F38',
        bgColor: '#F5B7C6',
        bold: true,
        stroke: false,
        textStyle: 'label-key',
      },
      typewriter: {
        name: '电影黑条字幕',
        text: '把平凡的一天拍成电影\nKeep this soft moment',
        fontFamily: 'serif',
        fontSize: 34,
        color: '#FAF8F3',
        bgColor: 'rgba(26, 25, 28, 0.88)',
        bold: false,
        stroke: false,
        textStyle: 'typewriter',
      },
      editorial: {
        name: '编辑大标题',
        text: 'WINTER\nJOURNAL',
        fontFamily: 'serif',
        fontSize: 92,
        color: '#292A27',
        bgColor: 'transparent',
        bold: true,
        stroke: false,
        textStyle: 'plain',
      },
      hand: {
        name: '手写碎碎念',
        text: '今日份奶油记录 ✦',
        fontFamily: 'hand',
        fontSize: 64,
        color: '#292A27',
        bgColor: 'transparent',
        bold: false,
        stroke: true,
        textStyle: 'plain',
      },
      stamp: {
        name: '胶片时间戳',
        text: "'26 12 23",
        fontFamily: 'caveat',
        fontSize: 56,
        color: '#C85A4B',
        bgColor: 'transparent',
        bold: true,
        stroke: false,
        textStyle: 'plain',
      },
      tag: {
        name: '纸片标签',
        text: 'DAILY PLOG',
        fontFamily: 'sans',
        fontSize: 40,
        color: '#292A27',
        bgColor: '#FAF8F3',
        bold: true,
        stroke: false,
        textStyle: 'plain',
      },
    }
    const c = configs[preset]
    const layer: TextLayer = {
      id: uid(),
      type: 'text',
      name: c.name || '文字',
      text: c.text || '文字',
      x: Math.round(logicalWidth / 2),
      y: Math.round(logicalHeight * 0.26),
      width: 520,
      height: 130,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      fontFamily: c.fontFamily || 'serif',
      fontSize: c.fontSize || 64,
      color: c.color || '#292A27',
      bgColor: c.bgColor || 'transparent',
      align: 'center',
      bold: Boolean(c.bold),
      stroke: Boolean(c.stroke),
      textStyle: c.textStyle || 'plain',
    }
    commitLayers([...layers, layer])
    setSelectedId(layer.id)
    setDoodleActive(false)
    setMobileSheet(null)
    triggerJellyFeedback()
  }

  const handleAddWidget = (kind: WidgetKind) => {
    const presets: Record<
      WidgetKind,
      { name: string; w: number; h: number; title: string; subtitle: string; meta: string; accentColor: string }
    > = {
      lyrics: {
        name: '悬浮双语歌词条',
        w: 660,
        h: 175,
        title: '把温柔的瞬间都录进歌里',
        subtitle: 'Keep every soft moment on replay ✦',
        meta: '♪ 01:28 / 03:45',
        accentColor: '#F5B7C6',
      },
      'chat-dm': {
        name: '甜酷私信气泡框',
        w: 600,
        h: 155,
        title: '今天拍到了超喜欢的照片！',
        subtitle: '♥ 已读 · Tap to reply',
        meta: 'NEW MESSAGE · 刚刚',
        accentColor: '#F5B7C6',
      },
      'battery-mood': {
        name: '千禧心情电量贴',
        w: 540,
        h: 155,
        title: '快乐电量 98%',
        subtitle: '元气满满营业中 ✦',
        meta: 'MOOD · SUNNY 24°C',
        accentColor: '#F5B7C6',
      },
      receipt: {
        name: '复古便利店小票',
        w: 360,
        h: 490,
        title: '今日好心情 x1',
        subtitle: '冰拿铁与晚霞 x1',
        meta: '2026-12-23  #0042',
        accentColor: '#FAF8F3',
      },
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
        title: '23',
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
        meta: "'26 12 23",
        accentColor: '#FFA447',
      },
      'retro-window': {
        name: '复古电脑弹窗',
        w: 480,
        h: 220,
        title: 'memory.exe',
        subtitle: '把这一刻永久存档 ✦',
        meta: 'SAVE ✓',
        accentColor: '#F5B7C6',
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
    setMobileSheet(null)
    triggerJellyFeedback()
  }

  const handleSelectFrameAsset = async (
    frameAsset: FrameAssetItem,
    mode: 'replace' | 'add'
  ) => {
    try {
      if (!imageCacheRef.current.has(frameAsset.src)) {
        const img = await loadImage(frameAsset.src)
        imageCacheRef.current.set(frameAsset.src, img)
      }
    } catch {
      // fallback to async cache effect
    }

    const screenW = logicalWidth / screens
    const targetMax = Math.min(screenW, logicalHeight) * 0.72
    const scale = targetMax / Math.max(frameAsset.width, frameAsset.height)
    const w = Math.round(frameAsset.width * scale)
    const h = Math.round(frameAsset.height * scale)

    if (mode === 'replace' && selectedLayer && selectedLayer.type === 'frame') {
      const mergedSlots = frameAsset.slots.map((s, idx) => {
        const prev = selectedLayer.slots[idx]
        return {
          ...s,
          photoSrc: prev?.photoSrc,
          offsetX: prev?.offsetX,
          offsetY: prev?.offsetY,
          scale: prev?.scale,
          filter: prev?.filter,
        }
      })
      const curMax = Math.max(selectedLayer.width, selectedLayer.height)
      const repScale = curMax / Math.max(frameAsset.width, frameAsset.height)
      commitLayers(
        layers.map((l) =>
          l.id === selectedLayer.id && l.type === 'frame'
            ? {
                ...l,
                name: frameAsset.name,
                frameId: frameAsset.id,
                frameSrc: frameAsset.src,
                width: Math.round(frameAsset.width * repScale),
                height: Math.round(frameAsset.height * repScale),
                slots: mergedSlots,
              }
            : l
        )
      )
      setActiveFrameSlotIdx(0)
      setMobileSheet(null)
      triggerJellyFeedback()
      showToast(`已切换为「${frameAsset.name}」`)
      return
    }

    const newFrame: FrameLayer = {
      id: uid(),
      type: 'frame',
      name: frameAsset.name,
      frameId: frameAsset.id,
      frameSrc: frameAsset.src,
      x: Math.round(screenW / 2),
      y: Math.round(logicalHeight / 2),
      width: w,
      height: h,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      shadow: true,
      flipX: false,
      flipY: false,
      slots: frameAsset.slots.map((s) => ({ ...s })),
    }

    commitLayers([...layers, newFrame])
    setSelectedId(newFrame.id)
    setActiveFrameSlotIdx(0)
    setDoodleActive(false)
    setMobileSheet(null)
    triggerJellyFeedback()
    showToast('点击相框内的「+」即可选择照片放入')
  }

  const triggerFrameSlotUpload = (layerId: string, slotIndex: number) => {
    pendingSlotTargetRef.current = { layerId, slotIndex }
    if (frameSlotInputRef.current) {
      frameSlotInputRef.current.value = ''
      frameSlotInputRef.current.click()
    }
  }

  const handleFrameSlotFilesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const target = pendingSlotTargetRef.current
    if (files.length === 0 || !target) return

    const frameLayer = layers.find(
      (l): l is FrameLayer => l.id === target.layerId && l.type === 'frame'
    )
    if (!frameLayer) return

    const loadedUrls: string[] = []
    for (const file of files.slice(0, frameLayer.slots.length)) {
      const src = await readFileAsDataURL(file)
      const img = await loadImage(src)
      imageCacheRef.current.set(src, img)
      loadedUrls.push(src)
    }

    const nextSlots = frameLayer.slots.map((s) => ({ ...s }))
    // Fill clicked slot first
    nextSlots[target.slotIndex] = {
      ...nextSlots[target.slotIndex],
      photoSrc: loadedUrls[0],
      offsetX: 0,
      offsetY: 0,
      scale: 1,
    }

    // If user selected multiple photos at once, fill remaining empty/subsequent slots automatically!
    if (loadedUrls.length > 1) {
      const candidateIndices: number[] = []
      for (let i = 0; i < nextSlots.length; i++) {
        if (i !== target.slotIndex && !nextSlots[i].photoSrc) candidateIndices.push(i)
      }
      for (let i = 0; i < nextSlots.length; i++) {
        if (i !== target.slotIndex && !candidateIndices.includes(i)) candidateIndices.push(i)
      }
      for (let k = 1; k < loadedUrls.length && k - 1 < candidateIndices.length; k++) {
        const idx = candidateIndices[k - 1]
        nextSlots[idx] = {
          ...nextSlots[idx],
          photoSrc: loadedUrls[k],
          offsetX: 0,
          offsetY: 0,
          scale: 1,
        }
      }
    }

    updateLayer(frameLayer.id, { slots: nextSlots })
    setActiveFrameSlotIdx(target.slotIndex)
    triggerJellyFeedback()
    showToast(
      loadedUrls.length > 1 ? `已自动填入 ${loadedUrls.length} 张照片 ✓` : '照片已放入相框 ✓'
    )
    e.target.value = ''
  }

  const updateFrameSlot = (
    layer: FrameLayer,
    slotIndex: number,
    patch: Partial<FrameLayer['slots'][number]>
  ) => {
    const nextSlots = layer.slots.map((s, idx) => (idx === slotIndex ? { ...s, ...patch } : s))
    updateLayer(layer.id, { slots: nextSlots })
  }

  const hitTestFrameSlot = (
    layer: FrameLayer,
    pt: { x: number; y: number }
  ): number | null => {
    const rad = (-layer.rotation * Math.PI) / 180
    const dx = pt.x - layer.x
    const dy = pt.y - layer.y
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
    if (Math.abs(lx) > layer.width / 2 || Math.abs(ly) > layer.height / 2) return null

    const u = (lx + layer.width / 2) / layer.width
    const v = (ly + layer.height / 2) / layer.height

    for (let i = layer.slots.length - 1; i >= 0; i--) {
      const s = layer.slots[i]
      const effX = layer.flipX ? 1 - s.x - s.w : s.x
      const effY = layer.flipY ? 1 - s.y - s.h : s.y
      if (u >= effX && u <= effX + s.w && v >= effY && v <= effY + s.h) {
        return i
      }
    }
    return null
  }

  const handleApplyTemplate = (tpl: CollageTemplate, emptySlots = false) => {
    setScreens(tpl.screens)
    setRatio(tpl.ratio)
    setCustomBackgroundUrl(undefined)
    setBackgroundConfig(tpl.backgroundConfig)
    setBackgroundId(tpl.backgroundId)
    setActiveTemplateId(tpl.id)
    setShowTemplateSwapBar(true)
    const built = tpl.buildLayers(emptySlots)
    commitLayers(built)
    setSelectedId(null)
    setActiveFrameSlotIdx(null)
    setDoodleActive(false)
    setMobileSheet(null)
    triggerJellyFeedback()
    showToast(
      emptySlots
        ? `已套用「${tpl.code}」空白框 · 点击画布 + 即可填图`
        : `已套用「${tpl.name}」· 双击照片或点上方可一键换图`
    )
  }

  const triggerBatchReplacePhotos = () => {
    if (batchReplaceInputRef.current) {
      batchReplaceInputRef.current.value = ''
      batchReplaceInputRef.current.click()
    }
  }

  const handleBatchReplaceTemplatePhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    type PhotoSlotTarget =
      | { kind: 'photo'; layerId: string; isEmpty: boolean; sortX: number; sortY: number }
      | {
          kind: 'frame-slot'
          layerId: string
          slotIndex: number
          isEmpty: boolean
          sortX: number
          sortY: number
        }

    const targets: PhotoSlotTarget[] = []
    for (const l of layers) {
      if (l.type === 'photo') {
        targets.push({
          kind: 'photo',
          layerId: l.id,
          isEmpty: !l.src,
          sortX: l.x,
          sortY: l.y,
        })
      } else if (l.type === 'frame') {
        l.slots.forEach((s, idx) => {
          const sx = l.x - l.width / 2 + (s.x + s.w / 2) * l.width
          const sy = l.y - l.height / 2 + (s.y + s.h / 2) * l.height
          targets.push({
            kind: 'frame-slot',
            layerId: l.id,
            slotIndex: idx,
            isEmpty: !s.photoSrc,
            sortX: sx,
            sortY: sy,
          })
        })
      }
    }

    if (targets.length === 0) {
      e.target.value = ''
      return
    }

    // Sort visually top-to-bottom (with screen column grouping for multi-screen spreads), prioritizing empty slots first
    const screenW = logicalWidth / Math.max(1, screens)
    const visualCompare = (a: PhotoSlotTarget, b: PhotoSlotTarget) => {
      if (a.isEmpty !== b.isEmpty) return a.isEmpty ? -1 : 1
      const screenA = Math.floor(a.sortX / screenW)
      const screenB = Math.floor(b.sortX / screenW)
      if (screenA !== screenB) return screenA - screenB
      if (Math.abs(a.sortY - b.sortY) > 120) return a.sortY - b.sortY
      return a.sortX - b.sortX
    }
    targets.sort(visualCompare)

    const loadedUrls: string[] = []
    for (const file of files.slice(0, targets.length)) {
      const src = await readFileAsDataURL(file)
      const img = await loadImage(src)
      imageCacheRef.current.set(src, img)
      loadedUrls.push(src)
    }

    const photoUpdates = new Map<string, string>()
    const frameUpdates = new Map<string, Map<number, string>>()
    for (let i = 0; i < loadedUrls.length && i < targets.length; i++) {
      const t = targets[i]
      if (t.kind === 'photo') {
        photoUpdates.set(t.layerId, loadedUrls[i])
      } else {
        const map = frameUpdates.get(t.layerId) || new Map<number, string>()
        map.set(t.slotIndex, loadedUrls[i])
        frameUpdates.set(t.layerId, map)
      }
    }

    const nextLayers = layers.map((l) => {
      if (l.type === 'photo' && photoUpdates.has(l.id)) {
        return { ...l, src: photoUpdates.get(l.id)! }
      }
      if (l.type === 'frame' && frameUpdates.has(l.id)) {
        const slotMap = frameUpdates.get(l.id)!
        return {
          ...l,
          slots: l.slots.map((s, idx) =>
            slotMap.has(idx)
              ? { ...s, photoSrc: slotMap.get(idx), offsetX: 0, offsetY: 0, scale: 1 }
              : s
          ),
        }
      }
      return l
    })

    commitLayers(nextLayers)
    setSelectedId(null)
    triggerJellyFeedback()
    showToast(`已一键替换 ${loadedUrls.length} 张照片 ✓`)
    e.target.value = ''
  }

  const handleClearTemplatePhotosToPlus = () => {
    if (replaceableSlotCount === 0) return
    const nextLayers = layers.map((l) => {
      if (l.type === 'photo') {
        return { ...l, src: '' }
      }
      if (l.type === 'frame') {
        return {
          ...l,
          slots: l.slots.map((s) => ({
            ...s,
            photoSrc: undefined,
            offsetX: 0,
            offsetY: 0,
            scale: 1,
          })),
        }
      }
      return l
    })
    commitLayers(nextLayers)
    setSelectedId(null)
    triggerJellyFeedback()
    showToast('已转为「+」待填图框，点击画布任意 + 即可选图')
  }

  const triggerSinglePhotoLayerUpload = (layerId: string) => {
    pendingPhotoLayerIdRef.current = layerId
    if (singlePhotoSlotInputRef.current) {
      singlePhotoSlotInputRef.current.value = ''
      singlePhotoSlotInputRef.current.click()
    }
  }

  const handleSinglePhotoLayerFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    const targetId = pendingPhotoLayerIdRef.current
    if (!file || !targetId) return
    const src = await readFileAsDataURL(file)
    const img = await loadImage(src)
    imageCacheRef.current.set(src, img)
    commitLayers(
      layers.map((l) => (l.id === targetId && l.type === 'photo' ? { ...l, src } : l))
    )
    setSelectedId(targetId)
    triggerJellyFeedback()
    showToast('照片已填入 ✓')
    e.target.value = ''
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
      showToast('本地 AI 模型拉取受网络影响，可先用「极速去纯色底」')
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
    showToast('已存入「素材收藏」✓')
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

  // Pointer helpers
  const getLogicalPoint = (e: { clientX: number; clientY: number }) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * logicalWidth,
      y: ((e.clientY - rect.top) / rect.height) * logicalHeight,
    }
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (doodleActive || !canvasRef.current) return
    const pt = getLogicalPoint(e)
    const down = pointerDownInfoRef.current
    if (down && Math.hypot(pt.x - down.x, pt.y - down.y) > 16) return

    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i]
      if (!l.visible || l.type === 'doodle') continue
      const rad = (-l.rotation * Math.PI) / 180
      const dx = pt.x - l.x
      const dy = pt.y - l.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
      if (Math.abs(lx) <= l.width / 2 + 12 && Math.abs(ly) <= l.height / 2 + 12) {
        if (l.type === 'frame') {
          const slotIdx = hitTestFrameSlot(l, pt)
          if (slotIdx !== null) {
            setSelectedId(l.id)
            setActiveFrameSlotIdx(slotIdx)
            if (!l.slots[slotIdx].photoSrc) {
              triggerFrameSlotUpload(l.id, slotIdx)
            }
          }
        } else if (l.type === 'photo' && !l.src) {
          setSelectedId(l.id)
          triggerSinglePhotoLayerUpload(l.id)
        }
        return
      }
    }
  }

  const handleCanvasDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (doodleActive || !canvasRef.current) return
    const pt = getLogicalPoint(e)
    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i]
      if (!l.visible || l.type === 'doodle') continue
      const rad = (-l.rotation * Math.PI) / 180
      const dx = pt.x - l.x
      const dy = pt.y - l.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
      if (Math.abs(lx) > l.width / 2 + 12 || Math.abs(ly) > l.height / 2 + 12) continue

      if (l.type === 'frame') {
        const slotIdx = hitTestFrameSlot(l, pt)
        if (slotIdx !== null) {
          setSelectedId(l.id)
          setActiveFrameSlotIdx(slotIdx)
          triggerFrameSlotUpload(l.id, slotIdx)
          return
        }
      } else if (l.type === 'photo') {
        setSelectedId(l.id)
        triggerSinglePhotoLayerUpload(l.id)
        return
      }
      return
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.setPointerCapture(e.pointerId)
    const pt = getLogicalPoint(e)
    pointerDownInfoRef.current = pt
    activePointersRef.current.set(e.pointerId, pt)

    // 2-Finger Touch Pinch-Zoom & Rotate on Mobile/Tablet!
    if (!doodleActive && activePointersRef.current.size === 2) {
      dragRef.current = null
      setPaperTilt(null)
      setSnapGuides({})
      const pts = Array.from(activePointersRef.current.values())
      const [p1, p2] = pts
      const midX = (p1.x + p2.x) / 2
      const midY = (p1.y + p2.y) / 2

      let target =
        selectedLayer && !selectedLayer.locked && selectedLayer.type !== 'doodle'
          ? selectedLayer
          : null

      if (!target) {
        for (let i = layers.length - 1; i >= 0; i--) {
          const l = layers[i]
          if (!l.visible || l.locked || l.type === 'doodle') continue
          const rad = (-l.rotation * Math.PI) / 180
          const dx = midX - l.x
          const dy = midY - l.y
          const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
          const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
          if (Math.abs(lx) <= l.width / 2 + 40 && Math.abs(ly) <= l.height / 2 + 40) {
            target = l
            setSelectedId(l.id)
            break
          }
        }
      }

      if (target) {
        pinchRef.current = {
          layerId: target.id,
          startDist: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
          startAngle: Math.atan2(p2.y - p1.y, p2.x - p1.x),
          startMidX: midX,
          startMidY: midY,
          origW: target.width,
          origH: target.height,
          origRot: target.rotation,
          origX: target.x,
          origY: target.y,
        }
      }
      return
    }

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

    if (selectedLayer && !selectedLayer.locked && selectedLayer.type !== 'doodle') {
      const rad = (-selectedLayer.rotation * Math.PI) / 180
      const dx = pt.x - selectedLayer.x
      const dy = pt.y - selectedLayer.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)

      if (Math.hypot(lx, ly - (-selectedLayer.height / 2 - 48)) < 42) {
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
      const cornerHit =
        Math.hypot(Math.abs(lx) - (selectedLayer.width / 2 + 6), Math.abs(ly) - (selectedLayer.height / 2 + 6)) < 44
      if (cornerHit) {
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

    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i]
      if (!l.visible || l.type === 'doodle') continue
      const rad = (-l.rotation * Math.PI) / 180
      const dx = pt.x - l.x
      const dy = pt.y - l.y
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
      if (Math.abs(lx) <= l.width / 2 + 18 && Math.abs(ly) <= l.height / 2 + 18) {
        setSelectedId(l.id)
        if (mobileSheet && mobileSheet !== 'inspector') setMobileSheet(null)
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
    setMobileSheet(null)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getLogicalPoint(e)
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, pt)
    }

    if (pinchRef.current && activePointersRef.current.size >= 2) {
      const pinch = pinchRef.current
      const [p1, p2] = Array.from(activePointersRef.current.values())
      const curDist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y))
      const curAngle = Math.atan2(p2.y - p1.y, p2.x - p1.x)
      const midX = (p1.x + p2.x) / 2
      const midY = (p1.y + p2.y) / 2
      const factor = Math.max(0.25, Math.min(4.5, curDist / pinch.startDist))
      const deltaDeg = ((curAngle - pinch.startAngle) * 180) / Math.PI

      updateLayer(pinch.layerId, {
        width: Math.max(70, Math.round(pinch.origW * factor)),
        height: Math.max(54, Math.round(pinch.origH * factor)),
        rotation: Math.round(pinch.origRot + deltaDeg),
        x: Math.round(pinch.origX + (midX - pinch.startMidX)),
        y: Math.round(pinch.origY + (midY - pinch.startMidY)),
      })
      return
    }

    const drag = dragRef.current
    if (!drag) return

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

      const vx = pt.x - drag.lastX
      drag.lastX = pt.x
      const clampedTilt = Math.max(-7, Math.min(7, vx * 0.22))
      setPaperTilt({ id: drag.layerId, tilt: clampedTilt })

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

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    activePointersRef.current.delete(e.pointerId)
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null
    }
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
    if (selectedId === id) {
      setSelectedId(null)
      if (mobileSheet === 'inspector') setMobileSheet(null)
    }
  }

  const RAIL_ITEMS: { id: LeftRailTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'templates', label: '模板', icon: BookTemplate },
    { id: 'layout', label: '布局', icon: LayoutGrid },
    { id: 'photo', label: '照片', icon: ImagePlus },
    { id: 'frame', label: '边框', icon: Frame },
    { id: 'sticker', label: '贴纸', icon: Sticker },
    { id: 'widgets', label: '组件', icon: AppWindow },
    { id: 'text', label: '文字', icon: Type },
    { id: 'background', label: '背景', icon: Palette },
    { id: 'doodle', label: '涂鸦', icon: Pencil },
    { id: 'favorites', label: '收藏', icon: Bookmark },
  ]

  // Shared Tool Drawer Body (used in Desktop Left Drawer & Mobile Bottom Sheet)
  const renderToolContent = (tab: LeftRailTab) => {
    if (tab === 'templates') {
      return (
        <TemplateGalleryPanel
          activeTemplateId={activeTemplateId}
          replaceableSlotCount={replaceableSlotCount}
          onApplyTemplate={handleApplyTemplate}
          onTriggerBatchReplace={triggerBatchReplacePhotos}
          onClearToPlusSlots={handleClearTemplatePhotosToPlus}
        />
      )
    }

    if (tab === 'widgets') {
      return (
        <div className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
            <span className="font-serif-sc text-sm font-bold">潮流小组件</span>
            <span className="font-mono-tech text-[10px] text-[#8A8177]">EDITABLE</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
            {(
              [
                ['lyrics', '悬浮双语歌词条', '音浪图标 + 双行歌词与时间戳', '#2A2930'],
                ['chat-dm', '甜酷私信气泡框', '头像爱心 + 对话文案与已读标', '#FBE9EE'],
                ['battery-mood', '千禧心情电量贴', '波点立体键帽 + 满格快乐电量', '#F5B7C6'],
                ['receipt', '复古便利店小票', '锯齿撕边 + 清单明细与条形码', '#FCFBF8'],
                ['music', '流体玻璃音乐播放器', '可改歌名、歌手与色调', '#DCEFF9'],
                ['calendar', '奶油日历便签', '可改日期、月份与心情', '#FAF0E2'],
                ['film-exif', '复古胶片参数条', '可改胶卷型号、光圈日期', '#2B2724'],
                ['retro-window', '复古电脑弹窗', '可改窗口标题与文案', '#F3EDE1'],
              ] as [WidgetKind, string, string, string][]
            ).map(([kind, label, desc, swatch]) => (
              <motion.button
                key={kind}
                whileHover={JELLY_HOVER}
                whileTap={JELLY_TAP}
                onClick={() => handleAddWidget(kind)}
                className="key flex w-full items-center gap-3 rounded-xl border border-[#E5DDD0] bg-[#FDFCF9] p-2.5 text-left transition hover:border-[#292A27]"
              >
                <span
                  className="h-9 w-9 shrink-0 rounded-lg border border-black/10"
                  style={{ backgroundColor: swatch }}
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#292A27]">{label}</div>
                  <div className="mt-0.5 text-[10px] text-[#8A8177]">{desc}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )
    }

    if (tab === 'layout') {
      return (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
            <span className="font-serif-sc text-sm font-bold">拼贴布局</span>
            <span className="font-mono-tech text-[10px] text-[#8A8177]">
              {screens}×{ratio}
            </span>
          </div>
          <div>
            <div className="mb-2 flex justify-between text-[11px] font-medium text-[#5A534B]">
              <span>跨屏数量 (1~9 屏无缝连图)</span>
              <span className="font-mono-tech text-[#292A27]">{screens} 屏</span>
            </div>
            <input
              type="range"
              min={1}
              max={9}
              value={screens}
              onChange={(e) => setScreens(Number(e.target.value))}
              className="studio-slider w-full"
            />
          </div>
          <div>
            <div className="mb-2 text-[11px] font-medium text-[#5A534B]">画布比例</div>
            <div className="grid grid-cols-5 gap-1.5 md:grid-cols-3">
              {ASPECT_RATIOS.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setRatio(r.key)}
                  className={`rounded-lg border py-1.5 text-center transition ${
                    ratio === r.key
                      ? 'key-chip is-on'
                      : 'key-chip'
                  }`}
                >
                  <div className="font-mono-tech text-[11px] font-semibold">{r.label}</div>
                  <div className="text-[9px] opacity-75">{r.sublabel}</div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-[11px] font-medium text-[#5A534B]">网格自动排布</div>
            <div className="grid grid-cols-4 gap-1.5 md:grid-cols-2">
              {[1, 2, 3, 4].map((cols) => (
                <button
                  key={cols}
                  onClick={() => applyGridLayout(cols)}
                  className="key rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] py-2 text-xs text-[#3C3630] transition hover:border-[#292A27]"
                >
                  {cols} 列网格
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (tab === 'photo') {
      return (
        <div className="space-y-3">
          <div className="border-b border-[#DDD6C8] pb-2 font-serif-sc text-sm font-bold">
            照片导入
          </div>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#BFB5A4] bg-[#FDFCF9] px-3 py-6 text-center transition hover:border-[#292A27]">
            <ImagePlus className="h-5 w-5 text-[#292A27]" />
            <span className="text-xs font-medium text-[#292A27]">选择本地照片导入（支持多选）</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </label>
        </div>
      )
    }

    if (tab === 'frame') {
      return (
        <div className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
            <span className="font-serif-sc text-sm font-bold">真实材质相框</span>
            <span className="font-mono-tech text-[10px] text-[#8A8177]">点框内 + 选图</span>
          </div>
          <FramePanel
            hasSelectedFrame={selectedLayer?.type === 'frame'}
            onSelectFrame={(item, mode) => handleSelectFrameAsset(item, mode)}
          />
        </div>
      )
    }

    if (tab === 'sticker') {
      return (
        <StickerPanel
          customStickers={customStickers}
          onSelectSticker={(src, name) => handleAddSticker(src, name)}
          onUploadCustomSticker={handleUploadCustomSticker}
          onDeleteCustomSticker={async (id) => {
            await deleteCustomSticker(id)
            setCustomStickers((prev) => prev.filter((x) => x.id !== id))
          }}
        />
      )
    }

    if (tab === 'text') {
      return (
        <div className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
            <span className="font-serif-sc text-sm font-bold">花字 & 编辑排版</span>
            <span className="font-mono-tech text-[10px] text-[#8A8177]">8 PRESETS</span>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
            <button
              type="button"
              onClick={() => handleAddTextPreset('ransom')}
              className="key p-2.5 text-left"
            >
              <div className="flex items-center gap-0.5 font-serif-sc text-sm font-extrabold">
                <span className="-rotate-3 bg-[#FAF4E8] px-1 text-[#232124] shadow-2xs">L</span>
                <span className="rotate-2 bg-[#F5B7C6] px-1 text-[#7A1F38]">u</span>
                <span className="-rotate-2 bg-[#26252A] px-1 text-white">c</span>
                <span className="rotate-3 bg-[#BCE0F2] px-1 text-[#1A426E]">k</span>
                <span className="-rotate-1 bg-[#F6DE8D] px-1 text-[#5E420C]">y</span>
              </div>
              <div className="mt-1 text-[10px] text-[#6E675F]">手撕报纸拼贴字（支持中英文）</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('jelly')}
              className="key p-2.5 text-left"
            >
              <div
                className="font-caveat text-xl font-extrabold text-[#F59BB3]"
                style={{
                  textShadow:
                    '-1.5px -1.5px 0 #7A2340, 1.5px -1.5px 0 #7A2340, -1.5px 1.5px 0 #7A2340, 1.5px 1.5px 0 #7A2340',
                }}
              >
                Lucky girl era ♥
              </div>
              <div className="mt-0.5 text-[10px] text-[#6E675F]">甜酷双层果冻描边字</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('label-key')}
              className="key p-2.5 text-left"
            >
              <span className="key-chip is-on inline-block px-2 py-0.5 text-[11px]">
                今日份好心情 ✦
              </span>
              <div className="mt-1 text-[10px] text-[#6E675F]">立体波点键帽贴标字</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('typewriter')}
              className="key p-2.5 text-left"
            >
              <span className="inline-block rounded bg-[#1E1D20] px-2 py-0.5 font-serif-sc text-[11px] text-[#FAF8F3]">
                把平凡拍成电影
              </span>
              <div className="mt-1 text-[10px] text-[#6E675F]">复古电影胶片黑条字幕</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('editorial')}
              className="key p-2.5 text-left"
            >
              <div className="font-editorial text-xl leading-none">Editorial Title</div>
              <div className="mt-1 text-[10px] text-[#6E675F]">杂志大号衬线标题</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('hand')}
              className="key p-2.5 text-left"
            >
              <div className="font-hand text-lg">手写日常记录 ✦</div>
              <div className="mt-0.5 text-[10px] text-[#6E675F]">手帐白边手写体</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('stamp')}
              className="key p-2.5 text-left"
            >
              <div className="font-mono-tech text-sm font-bold tracking-widest text-[#C85A4B]">
                &apos;26 12 23
              </div>
              <div className="mt-1 text-[10px] text-[#6E675F]">胶片日期时间戳</div>
            </button>

            <button
              type="button"
              onClick={() => handleAddTextPreset('tag')}
              className="key p-2.5 text-left"
            >
              <span className="inline-block border border-[#292A27] bg-[#FAF8F3] px-2 py-0.5 text-[11px] font-bold">
                DAILY PLOG
              </span>
              <div className="mt-1 text-[10px] text-[#6E675F]">极简纸片标签</div>
            </button>
          </div>
        </div>
      )
    }

    if (tab === 'background') {
      return (
        <BackgroundPanel
          value={
            backgroundConfig || {
              mode: customBackgroundUrl ? 'custom' : 'solid',
              solidColor: '#F7F1E5',
              customImageUrl: customBackgroundUrl,
            }
          }
          onChange={(next) => {
            setBackgroundConfig(next)
            if (next.mode === 'custom' && next.customImageUrl) {
              setCustomBackgroundUrl(next.customImageUrl)
            } else if (!next.customImageUrl) {
              setCustomBackgroundUrl(undefined)
            }
          }}
        />
      )
    }

    if (tab === 'doodle') {
      return (
        <div className="space-y-4">
          <div className="border-b border-[#DDD6C8] pb-2 font-serif-sc text-sm font-bold">
            手绘涂鸦笔
          </div>
          <button
            onClick={() => {
              setDoodleActive((v) => !v)
              setMobileSheet(null)
            }}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium transition ${
              doodleActive ? 'key key-ink' : 'key key-accent'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            {doodleActive ? '结束画布涂鸦' : '开启画布自由涂鸦'}
          </button>
          <div className="flex flex-wrap gap-2">
            {['#C85A4B', '#292A27', '#FDFCF9', '#5B82C4', '#E8CD83', '#5B8C6E', '#D8A18D'].map(
              (c) => (
                <button
                  key={c}
                  onClick={() => setDoodleColor(c)}
                  className={`h-7 w-7 rounded-full border ${
                    doodleColor === c ? 'scale-110 border-[#292A27] ring-1 ring-[#292A27]' : 'border-[#CFC7B8]'
                  }`}
                  style={{ backgroundColor: c }}
                />
              )
            )}
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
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
          <label className="flex items-center justify-between text-xs text-[#4A433C]">
            <span>手帐虚线笔刷</span>
            <input
              type="checkbox"
              checked={doodleDashed}
              onChange={(e) => setDoodleDashed(e.target.checked)}
              className="accent-[#292A27]"
            />
          </label>
        </div>
      )
    }

    // favorites
    return (
      <div className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-[#DDD6C8] pb-2">
          <span className="font-serif-sc text-sm font-bold">素材收藏</span>
          <span className="font-mono-tech text-[10px] text-[#8A8177]">
            {customStickers.length} 件
          </span>
        </div>
        <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#BFB5A4] bg-[#FDFCF9] py-3 text-xs font-medium text-[#3C3630]">
          <Upload className="h-3.5 w-3.5" />
          上传透明 PNG 贴纸
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUploadCustomSticker}
          />
        </label>
        {customStickers.length > 0 && (
          <div className="sticker-sheet-bg grid grid-cols-4 gap-2 rounded-xl border border-[#DDD6C8] p-2 md:grid-cols-2">
            {customStickers.map((st) => (
              <motion.button
                key={st.id}
                whileHover={JELLY_HOVER}
                whileTap={JELLY_TAP}
                onClick={() => handleAddSticker(st.src, st.name)}
                className="flex aspect-square items-center justify-center p-1"
              >
                <img src={st.src} alt={st.name} className="max-h-full max-w-full object-contain" />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Shared Layer Stack Panel
  const renderLayersList = () => (
    <div className="space-y-2">
      <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-2">
        <span className="font-serif-sc text-sm font-bold">图层管理</span>
        <span className="font-mono-tech text-[10px] text-[#8A8177]">{layers.length} 个图层</span>
      </div>
      {layers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6CEBF] bg-[#FDFCF9] py-6 text-center text-xs text-[#9A9186]">
          画布暂无图层
        </div>
      ) : (
        <div className="space-y-1.5">
          {[...layers].reverse().map((l) => (
            <div
              key={l.id}
              onClick={() => {
                setSelectedId(l.id)
                setMobileSheet('inspector')
              }}
              className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-xs transition ${
                l.id === selectedId
                  ? 'border-[#292A27] bg-[#F2EFE7]'
                  : 'border-[#E5DEC9] bg-[#FDFCF9]'
              }`}
            >
              <span className="truncate font-medium text-[#292A27]">{l.name}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    moveLayerOrder(l.id, 1)
                  }}
                  className="p-1 text-[#6C6B66]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    moveLayerOrder(l.id, -1)
                  }}
                  className="p-1 text-[#6C6B66]"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    updateLayer(l.id, { visible: !l.visible })
                  }}
                  className="p-1 text-[#6C6B66]"
                >
                  {l.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteLayer(l.id)
                  }}
                  className="p-1 text-[#C85A4B]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  // Shared Property Inspector Body (Desktop Right Column & Mobile Bottom Sheet)
  const renderPropertyInspector = () => {
    if (!selectedLayer) {
      return (
        <div className="space-y-5">
          <div className="border-b border-[#DDD6C8] pb-2.5">
            <div className="font-mono-tech text-[9px] tracking-widest text-[#8A8177] uppercase">
              DOCUMENT · 画布概览
            </div>
            <div className="mt-1 font-serif-sc text-sm font-bold text-[#292A27]">{title}</div>
            <div className="mt-0.5 font-mono-tech text-[11px] text-[#7D756B]">
              {logicalWidth} × {logicalHeight} px · {screens} 屏 ({ratio})
            </div>
          </div>

          {renderLayersList()}

          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-[11px] font-semibold text-[#4E4740]">手边常用素材</span>
              <span className="font-mono-tech text-[9px] text-[#8A8177]">CLICK TO DROP</span>
            </div>
            <div className="sticker-sheet-bg grid grid-cols-3 gap-1.5 rounded-xl border border-[#DDD6C8] p-2">
              {OFFICIAL_STICKERS.slice(0, 6).map((st) => (
                <motion.button
                  key={st.id}
                  whileHover={JELLY_HOVER}
                  whileTap={JELLY_TAP}
                  onClick={() => handleAddSticker(st.src, st.name)}
                  className="flex aspect-square items-center justify-center p-1"
                >
                  <img src={st.src} alt={st.name} className="max-h-full max-w-full object-contain" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {/* Selected Layer Header */}
        <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-2">
          <div className="min-w-0">
            <div className="font-mono-tech text-[9px] tracking-widest text-[#8A8177] uppercase">
              {selectedLayer.type} LAYER
            </div>
            <div className="truncate text-xs font-semibold text-[#292A27]">
              {selectedLayer.name}
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => duplicateLayer(selectedLayer)}
              title="复制"
              className="p-1.5 text-[#6C6B66] hover:text-[#292A27]"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => updateLayer(selectedLayer.id, { locked: !selectedLayer.locked })}
              title="锁定"
              className="p-1.5 text-[#6C6B66] hover:text-[#292A27]"
            >
              {selectedLayer.locked ? (
                <Lock className="h-3.5 w-3.5 text-[#C85A4B]" />
              ) : (
                <Unlock className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              onClick={() => deleteLayer(selectedLayer.id)}
              title="删除"
              className="p-1.5 text-[#C85A4B]"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Transform Sliders */}
        {selectedLayer.type !== 'doodle' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-4 gap-1.5 lg:grid-cols-2">
              {[
                { label: 'X', val: Math.round(selectedLayer.x), key: 'x' as const },
                { label: 'Y', val: Math.round(selectedLayer.y), key: 'y' as const },
                { label: 'W', val: Math.round(selectedLayer.width), key: 'width' as const },
                { label: 'H', val: Math.round(selectedLayer.height), key: 'height' as const },
              ].map((field) => (
                <label
                  key={field.key}
                  className="key-field flex items-center justify-between rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2 py-1"
                >
                  <span className="font-mono-tech text-[10px] text-[#92897E]">{field.label}</span>
                  <input
                    type="number"
                    value={field.val}
                    onChange={(e) =>
                      updateLayer(selectedLayer.id, { [field.key]: Number(e.target.value) })
                    }
                    className="w-11 bg-transparent text-right font-mono-tech text-[11px] text-[#292A27] outline-none"
                  />
                </label>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-1">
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
        <div className="flex items-center justify-between border-y border-[#DDD6C8] py-2">
          <span className="text-[11px] font-medium text-[#5A534B]">图层顺序</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => moveLayerOrder(selectedLayer.id, 1)}
              className="key inline-flex items-center gap-1 rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1 text-[10px]"
            >
              <ArrowUp className="h-3 w-3" /> 上移
            </button>
            <button
              onClick={() => moveLayerOrder(selectedLayer.id, -1)}
              className="key inline-flex items-center gap-1 rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1 text-[10px]"
            >
              <ArrowDown className="h-3 w-3" /> 下移
            </button>
          </div>
        </div>

        {/* PHOTO CONTROLS */}
        {selectedLayer.type === 'photo' && (
          <div className="space-y-3.5">
            <div className="space-y-1.5 rounded-xl border border-[#E6DDD0] bg-[#FDFCF9] p-2.5">
              <label className="key flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#F2EFE7] py-1.5 text-[11px] font-medium text-[#292A27]">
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
                className="key key-accent flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#292A27] py-2 text-[11px] font-medium text-[#FAF8F3] disabled:opacity-50"
              >
                <Scissors className="h-3.5 w-3.5" />
                {cutoutStatus ? cutoutStatus : 'AI 一键抠图变贴纸'}
              </button>

              <button
                onClick={() => handleCutoutPhoto(selectedLayer, 'fast')}
                disabled={Boolean(cutoutStatus)}
                className="flex w-full items-center justify-center gap-1 text-[10px] text-[#7D756B]"
              >
                <Sparkles className="h-3 w-3" />
                纯色/白底极速抠图（离线秒出）
              </button>
            </div>

            <button
              onClick={() => {
                setRailTab('frame')
                setDrawerOpen(true)
                setMobileSheet('frame')
              }}
              className="key flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#F2EFE7] py-2 text-[11px] font-medium text-[#292A27] transition hover:border-[#292A27]"
            >
              <Frame className="h-3.5 w-3.5 text-[#C85A4B]" />
              打开真实材质「边框」库（相机 / 拍立得 / 多宫格）
            </button>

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
                    className={`rounded-lg border py-1 text-[11px] ${
                      selectedLayer.mask === id
                        ? 'key-chip is-on'
                        : 'key-chip'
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
                    className={`rounded-lg border py-1 text-[10px] ${
                      selectedLayer.borderMode === id
                        ? 'key-chip is-on'
                        : 'key-chip'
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
                    className={`rounded-lg border py-1 text-[11px] ${
                      selectedLayer.filter === id
                        ? 'key-chip is-on'
                        : 'key-chip'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {selectedLayer.frame === 'polaroid' && (
              <input
                value={selectedLayer.caption || ''}
                onChange={(e) => updateLayer(selectedLayer.id, { caption: e.target.value })}
                placeholder="拍立得底部题字..."
                className="key-field w-full rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none"
              />
            )}

            <label className="flex items-center justify-between text-xs text-[#4E4740]">
              <span>纸张立体投影</span>
              <input
                type="checkbox"
                checked={selectedLayer.shadow}
                onChange={(e) => updateLayer(selectedLayer.id, { shadow: e.target.checked })}
                className="accent-[#292A27]"
              />
            </label>
          </div>
        )}

        {/* FRAME LAYER CONTROLS (Multi-Slot Photos, Flip, Opacity & Crop!) */}
        {selectedLayer.type === 'frame' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() =>
                  updateLayer(selectedLayer.id, { flipX: !selectedLayer.flipX })
                }
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[11px] font-medium transition ${
                  selectedLayer.flipX
                    ? 'key-chip is-on'
                    : 'key-chip'
                }`}
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                水平翻转
              </button>
              <button
                onClick={() =>
                  updateLayer(selectedLayer.id, { flipY: !selectedLayer.flipY })
                }
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[11px] font-medium transition ${
                  selectedLayer.flipY
                    ? 'key-chip is-on'
                    : 'key-chip'
                }`}
              >
                <FlipVertical2 className="h-3.5 w-3.5" />
                垂直翻转
              </button>
            </div>

            <div className="space-y-2 rounded-xl border border-[#E2DACB] bg-[#FDFCF9] p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#292A27]">
                  相框照片格 ({selectedLayer.slots.filter((s) => s.photoSrc).length}/
                  {selectedLayer.slots.length})
                </span>
                <button
                  onClick={() => {
                    const firstEmpty = selectedLayer.slots.findIndex((s) => !s.photoSrc)
                    triggerFrameSlotUpload(
                      selectedLayer.id,
                      firstEmpty >= 0 ? firstEmpty : activeFrameSlotIdx ?? 0
                    )
                  }}
                  className="key key-accent rounded-full bg-[#292A27] px-2.5 py-0.5 text-[10px] font-medium text-[#FAF8F3]"
                >
                  {selectedLayer.slots.length > 1 ? '批量导入照片' : '选图 / 换图'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {selectedLayer.slots.map((slot, idx) => {
                  const isActive = (activeFrameSlotIdx ?? 0) === idx
                  return (
                    <div
                      key={slot.id}
                      onClick={() => setActiveFrameSlotIdx(idx)}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border p-1.5 transition ${
                        isActive
                          ? 'border-[#C85A4B] bg-[#FAF4F0]'
                          : 'border-[#E6DFD2] bg-[#FAF8F3]'
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#D5D6DC]">
                        {slot.photoSrc ? (
                          <img
                            src={slot.photoSrc}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-bold text-[#45464B]">+</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-semibold text-[#292A27]">
                          照片格 {idx + 1}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              triggerFrameSlotUpload(selectedLayer.id, idx)
                            }}
                            className="text-[10px] font-medium text-[#C85A4B] underline"
                          >
                            {slot.photoSrc ? '换图' : '选图'}
                          </button>
                          {slot.photoSrc && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                updateFrameSlot(selectedLayer, idx, { photoSrc: undefined })
                              }}
                              className="text-[10px] text-[#8A8177]"
                            >
                              清空
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Active Slot Zoom, Pan & Filter */}
              {(() => {
                const curIdx = activeFrameSlotIdx ?? 0
                const curSlot = selectedLayer.slots[curIdx]
                if (!curSlot?.photoSrc) return null
                return (
                  <div className="space-y-2 border-t border-[#EAE3D6] pt-2">
                    <div className="text-[10px] font-medium text-[#6B635B]">
                      调整「照片格 {curIdx + 1}」构图
                    </div>
                    <div>
                      <div className="mb-0.5 flex justify-between text-[10px] text-[#6B635B]">
                        <span>画面缩放</span>
                        <span className="font-mono-tech">
                          {Math.round((curSlot.scale || 1) * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={100}
                        max={260}
                        value={Math.round((curSlot.scale || 1) * 100)}
                        onChange={(e) =>
                          updateFrameSlot(selectedLayer, curIdx, {
                            scale: Number(e.target.value) / 100,
                          })
                        }
                        className="studio-slider w-full"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <div className="mb-0.5 text-[10px] text-[#6B635B]">左右移动</div>
                        <input
                          type="range"
                          min={-100}
                          max={100}
                          value={Math.round((curSlot.offsetX || 0) * 100)}
                          onChange={(e) =>
                            updateFrameSlot(selectedLayer, curIdx, {
                              offsetX: Number(e.target.value) / 100,
                            })
                          }
                          className="studio-slider w-full"
                        />
                      </div>
                      <div>
                        <div className="mb-0.5 text-[10px] text-[#6B635B]">上下移动</div>
                        <input
                          type="range"
                          min={-100}
                          max={100}
                          value={Math.round((curSlot.offsetY || 0) * 100)}
                          onChange={(e) =>
                            updateFrameSlot(selectedLayer, curIdx, {
                              offsetY: Number(e.target.value) / 100,
                            })
                          }
                          className="studio-slider w-full"
                        />
                      </div>
                    </div>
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
                      ).map(([fid, label]) => (
                        <button
                          key={fid}
                          onClick={() =>
                            updateFrameSlot(selectedLayer, curIdx, { filter: fid })
                          }
                          className={`rounded-md border py-0.5 text-[10px] ${
                            (curSlot.filter || 'none') === fid
                              ? 'key-chip is-on'
                              : 'key-chip'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </div>

            <button
              onClick={() => {
                setRailTab('frame')
                setDrawerOpen(true)
                setMobileSheet('frame')
              }}
              className="key flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#F2EFE7] py-1.5 text-[11px] font-medium text-[#292A27]"
            >
              <Frame className="h-3.5 w-3.5" />
              切换其他边框款式（保留照片）
            </button>

            <label className="flex items-center justify-between text-xs text-[#4E4740]">
              <span>相框立体投影</span>
              <input
                type="checkbox"
                checked={selectedLayer.shadow}
                onChange={(e) => updateLayer(selectedLayer.id, { shadow: e.target.checked })}
                className="accent-[#292A27]"
              />
            </label>
          </div>
        )}

        {/* STICKER CONTROLS */}
        {selectedLayer.type === 'sticker' && (
          <div className="space-y-3">
            <button
              onClick={() => handleSaveCutoutToFavorites(selectedLayer)}
              className="key flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] py-2 text-[11px] font-medium text-[#292A27]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#C85A4B]" />
              存入「我的素材收藏」
            </button>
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
                  className={`rounded-lg border py-1.5 text-[11px] ${
                    selectedLayer.borderMode === id
                      ? 'key-chip is-on'
                      : 'key-chip'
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
                className="accent-[#292A27]"
              />
            </label>
          </div>
        )}

        {/* WIDGET CONTROLS */}
        {selectedLayer.type === 'widget' && (
          <div className="space-y-3">
            <input
              value={selectedLayer.title}
              onChange={(e) => updateLayer(selectedLayer.id, { title: e.target.value })}
              placeholder="主标题 / 数值"
              className="key-field w-full rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none"
            />
            <input
              value={selectedLayer.subtitle}
              onChange={(e) => updateLayer(selectedLayer.id, { subtitle: e.target.value })}
              placeholder="副标题 / 内容"
              className="key-field w-full rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 text-xs outline-none"
            />
            <input
              value={selectedLayer.meta}
              onChange={(e) => updateLayer(selectedLayer.id, { meta: e.target.value })}
              placeholder="角标 / 日期"
              className="key-field w-full rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] px-2.5 py-1.5 font-mono-tech text-xs outline-none"
            />
            <div className="flex gap-1.5">
              {['#A9C9D0', '#D8A18D', '#A9B0AF', '#E8CD83', '#E8DEC9', '#292A27'].map((c) => (
                <button
                  key={c}
                  onClick={() => updateLayer(selectedLayer.id, { accentColor: c })}
                  className={`h-6 w-6 rounded-full border ${
                    selectedLayer.accentColor === c
                      ? 'border-[#292A27] ring-1 ring-[#292A27]'
                      : 'border-[#CFC7B8]'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        )}

        {/* TEXT CONTROLS */}
        {selectedLayer.type === 'text' && (
          <div className="space-y-3">
            <textarea
              rows={3}
              value={selectedLayer.text}
              onChange={(e) => updateLayer(selectedLayer.id, { text: e.target.value })}
              className="key-field w-full rounded-lg border border-[#DDD6C8] bg-[#FDFCF9] p-2 text-xs outline-none"
            />
            <div>
              <div className="mb-1.5 text-[11px] font-bold text-[#4E4740]">花字质感样式</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['plain', '纯净排版'],
                    ['ransom', '手撕拼字'],
                    ['jelly', '果冻描边'],
                    ['label-key', '键帽贴标'],
                    ['typewriter', '电影黑条'],
                  ] as [TextArtStyle, string][]
                ).map(([st, label]) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateLayer(selectedLayer.id, { textStyle: st })}
                    className={`py-1.5 text-[10px] ${
                      (selectedLayer.textStyle || 'plain') === st ? 'key-chip is-on' : 'key-chip'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1 lg:grid-cols-2">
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
                  className={`rounded-lg border py-1.5 text-[11px] ${
                    selectedLayer.fontFamily === id
                      ? 'key-chip is-on'
                      : 'key-chip'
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
              {['#292A27', '#FDFCF9', '#C85A4B', '#5B82C4', '#4E7A5D', '#C98A3A'].map((c) => (
                <button
                  key={c}
                  onClick={() => updateLayer(selectedLayer.id, { color: c })}
                  className={`h-6 w-6 rounded-full border ${
                    selectedLayer.color === c ? 'border-[#292A27] ring-1 ring-[#292A27]' : 'border-[#CFC7B8]'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="sunlit-paper-desk relative flex h-[calc(100dvh-52px)] w-full flex-col overflow-hidden md:flex-row md:gap-3 md:p-3.5">
      {/* Hidden file inputs for Frame slots, single Photo slots, and 1-Click Batch Template Photo Swap */}
      <input
        ref={frameSlotInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFrameSlotFilesChange}
      />
      <input
        ref={batchReplaceInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleBatchReplaceTemplatePhotos}
      />
      <input
        ref={singlePhotoSlotInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleSinglePhotoLayerFileChange}
      />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING_SNAPPY}
            className="fixed left-1/2 top-15 z-50 -translate-x-1/2 whitespace-nowrap key-toast px-4 py-1.5 font-mono-tech text-[11px] text-[#FAF8F3] shadow-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          DESKTOP COLUMN 1: LEFT FLOATING STUDIO RAIL + DRAWER
         ========================================================= */}
      <div className="floating-studio-panel z-20 hidden shrink-0 overflow-hidden md:flex">
        <div className="flex w-[58px] flex-col items-center gap-1 border-r-[1.5px] border-[#2A2A2E] py-2.5">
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
                className={`key-tab relative mx-1 flex w-[calc(100%-8px)] flex-col items-center justify-center gap-0.5 py-1.5 text-[10px] ${
                  active ? 'is-on' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            )
          })}

          <div className="mt-auto">
            <button
              onClick={() => setDrawerOpen((v) => !v)}
              title={drawerOpen ? '收起素材栏' : '展开素材栏'}
              className="flex h-9 w-9 items-center justify-center text-[#8C8378] hover:text-[#292A27]"
            >
              {drawerOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {drawerOpen && (
            <motion.div
              key="desktop-left-drawer"
              variants={DRAWER_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
              className={`flex flex-col overflow-hidden ${
                railTab === 'templates' ? 'w-[308px]' : 'w-[252px]'
              }`}
            >
              <div className="win-bar shrink-0">
                <span>♥ {railTab}.exe</span>
                <span className="flex items-center gap-1">
                  <span className="win-dot text-[9px] leading-none">–</span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    title="收起面板"
                    className="win-dot text-[9px] leading-none"
                  >
                    ×
                  </button>
                </span>
              </div>
              <div className="studio-scroll flex-1 overflow-y-auto p-3.5">
                {renderToolContent(railTab)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =========================================================
          CENTER STUDIO DESK (MAIN CANVAS — FULL FOCUS ON MOBILE!)
         ========================================================= */}
      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center overflow-hidden px-3 pb-14 pt-3 sm:p-8">
        <div className="pointer-events-none absolute left-5 top-4 hidden items-center gap-3 font-mono-tech text-[10px] tracking-wider text-[#8C8378] sm:flex">
          <span>
            CANVAS {logicalWidth}×{logicalHeight}
          </span>
          <span>·</span>
          <span>
            {screens} SCREEN{screens > 1 ? 'S' : ''}
          </span>
        </div>

        <AnimatePresence>
          {!doodleActive && showTemplateSwapBar && replaceableSlotCount > 0 && (
            <motion.div
              key="template-quick-swap-bar"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={SPRING_SNAPPY}
              className="floating-studio-panel absolute top-2.5 z-20 flex items-center gap-1.5 rounded-[14px]! px-2.5 py-1 shadow-sm"
            >
              <button
                type="button"
                onClick={triggerBatchReplacePhotos}
                className="key key-accent inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#292A27] px-3 py-1 text-[11px] font-medium text-[#FAF8F3] transition hover:bg-[#3E403B]"
              >
                <ImagePlus className="h-3 w-3 shrink-0" />
                <span>批量换成我的照片 ({replaceableSlotCount})</span>
              </button>
              <button
                type="button"
                onClick={handleClearTemplatePhotosToPlus}
                className="key inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#3C3630] transition hover:border-[#292A27]"
              >
                <Plus className="h-3 w-3 shrink-0" />
                <span>变 + 空框</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTemplateSwapBar(false)}
                aria-label="关闭换图浮条"
                className="p-1 text-[#8A8177] hover:text-[#292A27]"
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {doodleActive && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-3 z-20 flex items-center gap-2 rounded-full border border-[#C85A4B] bg-[#FAF8F3] px-3.5 py-1 text-xs font-medium text-[#C85A4B] shadow-sm"
            >
              <Pencil className="h-3 w-3" />
              涂鸦模式：直接在画布绘制
              <button
                onClick={() => setDoodleActive(false)}
                className="ml-1 rounded-full bg-[#C85A4B] px-2 py-0.5 text-[10px] text-white"
              >
                完成
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={
            jellyPulse
              ? { scaleX: [1, 1.015, 0.992, 1], scaleY: [1, 0.988, 1.01, 1] }
              : { scale: zoom }
          }
          transition={SPRING_SNAPPY}
          className="relative flex max-h-full max-w-full items-center justify-center"
        >
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            onDoubleClick={handleCanvasDoubleClick}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`max-h-[66dvh] max-w-full bg-[#FDFCF9] shadow-[0_1px_2px_rgba(41,42,39,0.08),0_20px_48px_rgba(41,42,39,0.15)] touch-none md:max-h-[70vh] ${
              doodleActive ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
            }`}
            style={{ aspectRatio: `${logicalWidth} / ${logicalHeight}` }}
          />

          {layers.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
              <motion.img
                src={OFFICIAL_STICKERS[0].src}
                alt=""
                animate={floatingAmbient(0, 4, 5.2)}
                className="mb-2.5 w-20 opacity-85"
              />
              <div className="font-editorial text-2xl tracking-tight text-[#292A27] italic">
                Start your spread.
              </div>
              <p className="mt-1 text-[11px] text-[#7D746A]">
                导入照片，或从工具栏挑模板与贴纸开始拼贴
              </p>
              <label className="key key-accent pointer-events-auto mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#292A27] px-4 py-2 text-xs font-medium text-[#FAF8F3] shadow-sm">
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

        {/* Mobile Selected Layer Quick-Action Bar (appears right above bottom bar when a layer is selected!) */}
        <AnimatePresence>
          {selectedLayer && !mobileSheet && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="floating-studio-panel absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-[14px]! px-2.5 py-1.5 md:hidden"
            >
              <button
                onClick={() => setMobileSheet('inspector')}
                className="key key-accent inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#292A27] px-3 py-1 text-[11px] font-medium text-[#FAF8F3]"
              >
                <SlidersHorizontal className="h-3 w-3" />
                编辑属性
              </button>
              {selectedLayer.type === 'frame' && (
                <>
                  <button
                    onClick={() => {
                      const firstEmpty = selectedLayer.slots.findIndex((s) => !s.photoSrc)
                      triggerFrameSlotUpload(
                        selectedLayer.id,
                        firstEmpty >= 0 ? firstEmpty : activeFrameSlotIdx ?? 0
                      )
                    }}
                    className="key inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#292A27]"
                  >
                    <ImagePlus className="h-3 w-3" />
                    填图
                  </button>
                  <button
                    onClick={() =>
                      updateLayer(selectedLayer.id, { flipX: !selectedLayer.flipX })
                    }
                    className="key inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#292A27]"
                    title="翻转"
                  >
                    <FlipHorizontal2 className="h-3 w-3" />
                    翻转
                  </button>
                </>
              )}
              {selectedLayer.type === 'photo' && (
                <button
                  onClick={() => handleCutoutPhoto(selectedLayer, 'ai')}
                  disabled={Boolean(cutoutStatus)}
                  className="key inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#292A27]"
                >
                  <Scissors className="h-3 w-3" />
                  {cutoutStatus ? '抠图中...' : '抠图'}
                </button>
              )}
              <button
                onClick={() =>
                  updateLayer(selectedLayer.id, { locked: !selectedLayer.locked })
                }
                className={`p-1.5 ${selectedLayer.locked ? 'text-[#C85A4B]' : 'text-[#5A534B]'}`}
                title={selectedLayer.locked ? '解锁' : '锁定'}
              >
                {selectedLayer.locked ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <Unlock className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                onClick={() => duplicateLayer(selectedLayer)}
                className="p-1.5 text-[#5A534B]"
                title="复制"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => deleteLayer(selectedLayer.id)}
                className="p-1.5 text-[#C85A4B]"
                title="删除"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Zoom / Screen / Snap Bar (single-line nowrap, hidden on mobile when layer quickbar is active) */}
        <div
          className={`floating-studio-panel absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-[14px]! px-2.5 py-1 font-mono-tech text-[11px] text-[#554E47] ${
            selectedLayer || mobileSheet ? 'hidden md:flex' : 'flex'
          }`}
        >
          <button
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(1)))}
            className="shrink-0 p-1 hover:text-[#292A27]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="w-9 shrink-0 whitespace-nowrap text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(1)))}
            className="shrink-0 p-1 hover:text-[#292A27]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <div className="mx-0.5 h-3.5 w-px shrink-0 bg-[#DFD7CA]" />

          <button
            onClick={() => setScreens((s) => Math.max(1, s - 1))}
            className="shrink-0 px-1 text-[#7D756B] hover:text-[#292A27]"
          >
            ‹
          </button>
          <span className="shrink-0 whitespace-nowrap text-[11px]">{screens}/9</span>
          <button
            onClick={() => setScreens((s) => Math.min(9, s + 1))}
            className="shrink-0 px-1 text-[#7D756B] hover:text-[#292A27]"
          >
            ›
          </button>

          <div className="mx-0.5 h-3.5 w-px shrink-0 bg-[#DFD7CA]" />

          <button
            onClick={() => setSnapEnabled((s) => !s)}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-0.5 text-[10px] ${
              snapEnabled ? 'key-chip is-on' : 'key-chip'
            }`}
          >
            <Magnet className="h-3 w-3 shrink-0" />
            <span>磁吸{snapEnabled ? '开' : '关'}</span>
          </button>
        </div>
      </main>

      {/* =========================================================
          DESKTOP COLUMN 3: RIGHT FLOATING PROPERTY INSPECTOR
         ========================================================= */}
      <aside className="floating-studio-panel hidden w-[280px] shrink-0 flex-col overflow-hidden lg:flex">
        <div className="win-bar shrink-0">
          <span>♥ {selectedLayer ? 'layer.exe' : 'motia.exe'}</span>
          <span className="flex items-center gap-1">
            <span className="win-dot text-[9px] leading-none">–</span>
            <span className="win-dot text-[8px] leading-none">□</span>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              title="取消选中"
              className="win-dot text-[9px] leading-none"
            >
              ×
            </button>
          </span>
        </div>
        <div className="studio-scroll flex-1 overflow-y-auto p-4">{renderPropertyInspector()}</div>
      </aside>

      {/* =========================================================
          MOBILE: ProCCD-STYLE SLIDE-UP BOTTOM SHEET + FLOATING THUMB DOCK
         ========================================================= */}
      <AnimatePresence>
        {mobileSheet && (
          <motion.div
            key="mobile-sheet"
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={SPRING_SNAPPY}
            className={`floating-studio-panel fixed inset-x-2.5 bottom-[96px] z-30 flex flex-col overflow-hidden md:hidden ${
              mobileSheet === 'templates' ? 'max-h-[62dvh]' : 'max-h-[48dvh]'
            }`}
          >
            <div className="win-bar shrink-0">
              <span>
                ♥{' '}
                {mobileSheet === 'inspector'
                  ? 'layer.exe'
                  : mobileSheet === 'layers'
                    ? 'layers.exe'
                    : `${mobileSheet}.exe`}
              </span>
              <span className="flex items-center gap-1">
                <span className="win-dot text-[9px] leading-none">–</span>
                <span className="win-dot text-[8px] leading-none">□</span>
                <button
                  type="button"
                  onClick={() => setMobileSheet(null)}
                  aria-label="收起"
                  className="win-dot text-[9px] leading-none"
                >
                  ×
                </button>
              </span>
            </div>
            <div className="studio-scroll flex-1 overflow-y-auto px-4 pb-4 pt-3">
              {mobileSheet === 'inspector'
                ? renderPropertyInspector()
                : mobileSheet === 'layers'
                  ? renderLayersList()
                  : renderToolContent(mobileSheet)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile ProCCD-Style Floating Capsule Bottom Dock (lifted comfortably off bottom edge) */}
      <div className="z-30 shrink-0 px-3 pb-[max(22px,calc(env(safe-area-inset-bottom)+14px))] pt-1 md:hidden">
        <div className="floating-studio-panel flex h-[60px] items-center gap-2 rounded-[14px]! px-2.5">
          {/* Sticky Left Circular Add-Photo Button (like ProCCD!) */}
          <label className="key key-accent flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center">
            <ImagePlus className="h-4 w-4" />
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </label>

          {/* Horizontally Scrollable Single-Line Tool Strip */}
          <div className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto pr-1">
            {RAIL_ITEMS.map((item) => {
              const Icon = item.icon
              const active = mobileSheet === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setMobileSheet((prev) => (prev === item.id ? null : item.id))
                    if (item.id !== 'doodle') setDoodleActive(false)
                  }}
                  className={`key-tab flex shrink-0 flex-col items-center justify-center gap-0.5 whitespace-nowrap px-2.5 py-1 text-[10px] ${
                    active ? 'is-on' : ''
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              )
            })}
            {selectedLayer && (
              <button
                onClick={() =>
                  setMobileSheet((prev) => (prev === 'inspector' ? null : 'inspector'))
                }
                className={`flex shrink-0 flex-col items-center justify-center gap-0.5 whitespace-nowrap px-2.5 py-1 text-[10px] ${
                  mobileSheet === 'inspector' ? 'key key-accent' : 'key'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4 shrink-0" />
                <span>属性</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
