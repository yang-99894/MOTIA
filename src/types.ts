export type AppRoute = 'home' | 'collage' | 'punch' | 'card' | 'projects'

export type AspectRatioKey = '1:1' | '3:4' | '4:5' | '9:16' | '16:9'

export interface AspectRatioPreset {
  key: AspectRatioKey
  label: string
  sublabel: string
  width: number
  height: number
}

export const ASPECT_RATIOS: AspectRatioPreset[] = [
  { key: '1:1', label: '1:1', sublabel: '方形', width: 1080, height: 1080 },
  { key: '3:4', label: '3:4', sublabel: '小红书', width: 1080, height: 1440 },
  { key: '4:5', label: '4:5', sublabel: 'IG 竖图', width: 1080, height: 1350 },
  { key: '9:16', label: '9:16', sublabel: '快拍/壁纸', width: 1080, height: 1920 },
  { key: '16:9', label: '16:9', sublabel: '横版', width: 1440, height: 810 },
]

export type FrameStyleId =
  | 'none'
  | 'polaroid'
  | 'film'
  | 'minimal-mat'
  | 'rounded-shadow'
  | 'lace'
  | 'plaid'

export type PhotoMaskId = 'rect' | 'rounded' | 'circle' | 'heart' | 'star' | 'arch'

export type StickerBorderMode = 'none' | 'white' | 'cream' | 'dashed'

export interface CollageBaseLayer {
  id: string
  type: 'photo' | 'sticker' | 'text' | 'doodle' | 'widget'
  name: string
  x: number // center x in logical canvas coords
  y: number // center y in logical canvas coords
  width: number
  height: number
  rotation: number // degrees
  opacity: number // 0..1
  visible: boolean
  locked: boolean
}

export interface PhotoLayer extends CollageBaseLayer {
  type: 'photo'
  src: string
  frame: FrameStyleId
  mask: PhotoMaskId
  borderMode: StickerBorderMode
  borderWidth: number
  borderRadius?: number
  shadow: boolean
  caption?: string
  filter: 'none' | 'warm' | 'film' | 'vintage' | 'bw' | 'cream'
}

export interface StickerLayer extends CollageBaseLayer {
  type: 'sticker'
  src: string
  borderMode: StickerBorderMode
  shadow: boolean
}

export interface TextLayer extends CollageBaseLayer {
  type: 'text'
  text: string
  fontFamily: 'sans' | 'serif' | 'hand' | 'caveat'
  fontSize: number
  color: string
  bgColor: string
  align: 'left' | 'center' | 'right'
  bold: boolean
  stroke: boolean
}

export interface DoodlePoint {
  x: number
  y: number
}

export interface DoodleLayer extends CollageBaseLayer {
  type: 'doodle'
  points: DoodlePoint[]
  strokeColor: string
  strokeWidth: number
  dashed: boolean
}

export type WidgetKind = 'music' | 'calendar' | 'film-exif' | 'retro-window'

export interface WidgetLayer extends CollageBaseLayer {
  type: 'widget'
  widgetKind: WidgetKind
  title: string
  subtitle: string
  meta: string
  accentColor: string
}

export type CollageLayer = PhotoLayer | StickerLayer | TextLayer | DoodleLayer | WidgetLayer

export type GradientDirection =
  | 'to-bottom'
  | 'to-bottom-right'
  | 'to-bottom-left'
  | 'to-right'
  | 'conic'

export interface BackgroundConfig {
  mode: 'custom' | 'solid' | 'gradient' | 'material'
  solidColor?: string
  gradient?: {
    color1: string
    color2: string
    direction: GradientDirection
    transition: number // 0..100
  }
  materialId?: string
  customImageUrl?: string
  customBlur?: number // 0..30 px
}

export interface CollageProject {
  id: string
  title: string
  updatedAt: number
  screens: number // 1..9
  ratio: AspectRatioKey
  backgroundId: string
  backgroundConfig?: BackgroundConfig
  customBackgroundUrl?: string
  layers: CollageLayer[]
  thumbnail?: string
}
