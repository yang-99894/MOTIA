import type { FrameSlot } from '../types'

export type FrameCategoryId =
  | 'polaroid'
  | 'camera'
  | 'y2k'
  | 'film'
  | 'christmas'
  | 'digital'

export interface FrameCategoryMeta {
  id: FrameCategoryId
  label: string
}

export interface FrameAssetItem {
  id: string
  name: string
  category: FrameCategoryId
  src: string
  width: number
  height: number
  slots: Omit<FrameSlot, 'photoSrc' | 'offsetX' | 'offsetY' | 'scale' | 'filter'>[]
  featured?: boolean
}

const frameUrl = (file: string) => `${import.meta.env.BASE_URL}assets/frames/${file}`

export const FRAME_CATEGORIES: FrameCategoryMeta[] = [
  { id: 'polaroid', label: '拍立得' },
  { id: 'camera', label: '相机' },
  { id: 'y2k', label: '多巴胺千禧' },
  { id: 'film', label: '胶卷' },
  { id: 'christmas', label: '圣诞' },
  { id: 'digital', label: '数码' },
]

export const ALL_FRAME_ASSETS: FrameAssetItem[] = [
  {
    id: "frm-lace-rect",
    name: "复古白蕾丝镂空相框",
    category: "polaroid",
    src: frameUrl("frm-lace-rect.webp"),
    width: 720,
    height: 540,
    featured: true,
    slots: [{"id":"s1","x":0.075,"y":0.1,"w":0.85,"h":0.8}],
  },
  {
    id: "frm-brass-clip-3slot",
    name: "黄铜燕尾夹三连画报框",
    category: "polaroid",
    src: frameUrl("frm-brass-clip-3slot.webp"),
    width: 440,
    height: 1040,
    featured: true,
    slots: [
      {"id":"s1","x":0.1273,"y":0.1327,"w":0.7455,"h":0.2519},
      {"id":"s2","x":0.1273,"y":0.4,"w":0.7455,"h":0.2519},
      {"id":"s3","x":0.1273,"y":0.6673,"w":0.7455,"h":0.2519},
    ],
  },
  {
    id: "frm-lined-stamp",
    name: "横线信纸齿孔邮票框",
    category: "y2k",
    src: frameUrl("frm-lined-stamp.webp"),
    width: 580,
    height: 540,
    featured: false,
    slots: [{"id":"s1","x":0.0897,"y":0.0963,"w":0.8207,"h":0.8074}],
  },
  {
    id: "cam-pink-ccd",
    name: "樱花粉复古 CCD",
    category: "camera",
    src: frameUrl("cam-pink-ccd.webp"),
    width: 780,
    height: 468,
    featured: true,
    slots: [{"id":"s1","x":0.0744,"y":0.1474,"w":0.5551,"h":0.7692}],
  },
  {
    id: "cam-silver-ccd",
    name: "冷冽银金属 CCD",
    category: "camera",
    src: frameUrl("cam-silver-ccd.webp"),
    width: 780,
    height: 468,
    featured: true,
    slots: [{"id":"s1","x":0.0744,"y":0.1474,"w":0.5551,"h":0.7692}],
  },
  {
    id: "cam-black-ccd",
    name: "曜石黑专业 CCD",
    category: "camera",
    src: frameUrl("cam-black-ccd.webp"),
    width: 780,
    height: 468,
    featured: true,
    slots: [{"id":"s1","x":0.0744,"y":0.1474,"w":0.5551,"h":0.7692}],
  },
  {
    id: "cam-iceblue-ccd",
    name: "冰透蓝千禧 CCD",
    category: "camera",
    src: frameUrl("cam-iceblue-ccd.webp"),
    width: 780,
    height: 468,
    featured: false,
    slots: [{"id":"s1","x":0.0744,"y":0.1474,"w":0.5551,"h":0.7692}],
  },
  {
    id: "xmas-baroque-rect",
    name: "巴洛克雕花金画框",
    category: "christmas",
    src: frameUrl("xmas-baroque-rect.webp"),
    width: 370,
    height: 417,
    featured: true,
    slots: [{"id":"s1","x":0.1731,"y":0.1551,"w":0.6511,"h":0.6899}],
  },
  {
    id: "xmas-baroque-oval",
    name: "古典鎏金椭圆画框",
    category: "christmas",
    src: frameUrl("xmas-baroque-oval.webp"),
    width: 369,
    height: 434,
    featured: true,
    slots: [{"id":"s1","x":0.1831,"y":0.1631,"w":0.6365,"h":0.6807,"shape":"ellipse"}],
  },
  {
    id: "xmas-pine-wreath",
    name: "松果冬青圣诞花环框",
    category: "christmas",
    src: frameUrl("xmas-pine-wreath.webp"),
    width: 442,
    height: 440,
    featured: true,
    slots: [{"id":"s1","x":0.2318,"y":0.2261,"w":0.5522,"h":0.566}],
  },
  {
    id: "xmas-tartan-polaroid",
    name: "圣诞红绿格布艺拍立得",
    category: "christmas",
    src: frameUrl("xmas-tartan-polaroid.webp"),
    width: 345,
    height: 412,
    featured: true,
    slots: [{"id":"s1","x":0.105,"y":0.0988,"w":0.7899,"h":0.6956}],
  },
  {
    id: "xmas-forest-tartan",
    name: "复古森林绿格布艺框",
    category: "christmas",
    src: frameUrl("xmas-forest-tartan.webp"),
    width: 345,
    height: 412,
    featured: false,
    slots: [{"id":"s1","x":0.105,"y":0.0988,"w":0.7899,"h":0.6956}],
  },
  {
    id: "y2k-pearl-halo",
    name: "珠光星芒柔焦圆框",
    category: "y2k",
    src: frameUrl("y2k-pearl-halo.webp"),
    width: 290,
    height: 388,
    featured: true,
    slots: [{"id":"s1","x":0.1057,"y":0.1989,"w":0.7921,"h":0.5996,"shape":"ellipse"}],
  },
  {
    id: "y2k-cyber-star-oval",
    name: "克莱因蓝星光椭圆框",
    category: "y2k",
    src: frameUrl("y2k-cyber-star-oval.webp"),
    width: 292,
    height: 388,
    featured: true,
    slots: [{"id":"s1","x":0.1083,"y":0.0881,"w":0.7834,"h":0.8212,"shape":"ellipse"}],
  },
  {
    id: "y2k-sakura-bokeh",
    name: "樱花粉柔焦花瓣框",
    category: "y2k",
    src: frameUrl("y2k-sakura-bokeh.webp"),
    width: 290,
    height: 388,
    featured: true,
    slots: [{"id":"s1","x":0.1127,"y":0.0951,"w":0.7746,"h":0.8072}],
  },
  {
    id: "y2k-matcha-clover",
    name: "抹茶波点四叶草框",
    category: "y2k",
    src: frameUrl("y2k-matcha-clover.webp"),
    width: 291,
    height: 388,
    featured: false,
    slots: [{"id":"s1","x":0.1123,"y":0.2059,"w":0.7755,"h":0.5856}],
  },
  {
    id: "y2k-snow-leopard-4slot",
    name: "雪豹纹四宫格拼贴框",
    category: "y2k",
    src: frameUrl("y2k-snow-leopard-4slot.webp"),
    width: 680,
    height: 900,
    featured: true,
    slots: [{"id":"s1","x":0.058,"y":0.045,"w":0.43,"h":0.425,"radius":0.015},{"id":"s2","x":0.512,"y":0.045,"w":0.43,"h":0.425,"radius":0.015},{"id":"s3","x":0.058,"y":0.49,"w":0.43,"h":0.425,"radius":0.015},{"id":"s4","x":0.512,"y":0.49,"w":0.43,"h":0.425,"radius":0.015}],
  },
  {
    id: "y2k-tan-leopard-1slot",
    name: "复古美拉德豹纹框",
    category: "y2k",
    src: frameUrl("y2k-tan-leopard-1slot.webp"),
    width: 640,
    height: 820,
    featured: false,
    slots: [{"id":"s1","x":0.105,"y":0.085,"w":0.79,"h":0.83,"radius":0.012}],
  },
  {
    id: "y2k-pink-leopard-1slot",
    name: "千禧辣妹粉豹纹框",
    category: "y2k",
    src: frameUrl("y2k-pink-leopard-1slot.webp"),
    width: 680,
    height: 680,
    featured: false,
    slots: [{"id":"s1","x":0.105,"y":0.105,"w":0.79,"h":0.79,"radius":0.012}],
  },
  {
    id: "pol-classic-square",
    name: "经典方形拍立得",
    category: "polaroid",
    src: frameUrl("pol-classic-square.webp"),
    width: 640,
    height: 760,
    featured: true,
    slots: [{"id":"s1","x":0.078,"y":0.066,"w":0.844,"h":0.716,"radius":0.008}],
  },
  {
    id: "pol-instax-mini",
    name: "Instax 竖版小卡框",
    category: "polaroid",
    src: frameUrl("pol-instax-mini.webp"),
    width: 540,
    height: 820,
    featured: true,
    slots: [{"id":"s1","x":0.086,"y":0.062,"w":0.828,"h":0.742,"radius":0.01}],
  },
  {
    id: "pol-instax-wide",
    name: "Instax 宽幅横版框",
    category: "polaroid",
    src: frameUrl("pol-instax-wide.webp"),
    width: 820,
    height: 640,
    featured: false,
    slots: [{"id":"s1","x":0.062,"y":0.078,"w":0.876,"h":0.715,"radius":0.01}],
  },
  {
    id: "pol-aurora-pastel",
    name: "极光幻彩渐变拍立得",
    category: "polaroid",
    src: frameUrl("pol-aurora-pastel.webp"),
    width: 560,
    height: 820,
    featured: true,
    slots: [{"id":"s1","x":0.086,"y":0.062,"w":0.828,"h":0.742,"radius":0.01}],
  },
  {
    id: "pol-gold-foil",
    name: "香槟金箔拉丝拍立得",
    category: "polaroid",
    src: frameUrl("pol-gold-foil.webp"),
    width: 640,
    height: 760,
    featured: false,
    slots: [{"id":"s1","x":0.078,"y":0.066,"w":0.844,"h":0.716,"radius":0.008}],
  },
  {
    id: "pol-taped-torn",
    name: "和纸胶带手帐拍立得",
    category: "polaroid",
    src: frameUrl("pol-taped-torn.webp"),
    width: 660,
    height: 800,
    featured: true,
    slots: [{"id":"s1","x":0.095,"y":0.095,"w":0.81,"h":0.68,"radius":0.008}],
  },
  {
    id: "pol-grid-4slot",
    name: "四连拍立得相纸拼版",
    category: "polaroid",
    src: frameUrl("pol-grid-4slot.webp"),
    width: 760,
    height: 880,
    featured: true,
    slots: [{"id":"s1","x":0.065,"y":0.055,"w":0.415,"h":0.375,"radius":0.01},{"id":"s2","x":0.52,"y":0.055,"w":0.415,"h":0.375,"radius":0.01},{"id":"s3","x":0.065,"y":0.505,"w":0.415,"h":0.375,"radius":0.01},{"id":"s4","x":0.52,"y":0.505,"w":0.415,"h":0.375,"radius":0.01}],
  },
  {
    id: "y2k-photobooth-pink",
    name: "樱粉人生四格连拍条",
    category: "y2k",
    src: frameUrl("y2k-photobooth-pink.webp"),
    width: 420,
    height: 1080,
    featured: true,
    slots: [{"id":"s1","x":0.085,"y":0.035,"w":0.83,"h":0.202,"radius":0.015},{"id":"s2","x":0.085,"y":0.255,"w":0.83,"h":0.202,"radius":0.015},{"id":"s3","x":0.085,"y":0.475,"w":0.83,"h":0.202,"radius":0.015},{"id":"s4","x":0.085,"y":0.695,"w":0.83,"h":0.202,"radius":0.015}],
  },
  {
    id: "pol-photobooth-black",
    name: "经典黑人生四格连拍",
    category: "polaroid",
    src: frameUrl("pol-photobooth-black.webp"),
    width: 420,
    height: 1080,
    featured: true,
    slots: [{"id":"s1","x":0.085,"y":0.035,"w":0.83,"h":0.202,"radius":0.015},{"id":"s2","x":0.085,"y":0.255,"w":0.83,"h":0.202,"radius":0.015},{"id":"s3","x":0.085,"y":0.475,"w":0.83,"h":0.202,"radius":0.015},{"id":"s4","x":0.085,"y":0.695,"w":0.83,"h":0.202,"radius":0.015}],
  },
  {
    id: "y2k-postage-heart",
    name: "齿孔邮票爱心相框",
    category: "y2k",
    src: frameUrl("y2k-postage-heart.webp"),
    width: 660,
    height: 660,
    featured: false,
    slots: [{"id":"s1","x":0.14,"y":0.14,"w":0.72,"h":0.7,"shape":"heart"}],
  },
  {
    id: "film-35mm-3slot",
    name: "35mm 三连齿孔胶卷条",
    category: "film",
    src: frameUrl("film-35mm-3slot.webp"),
    width: 460,
    height: 1040,
    featured: true,
    slots: [{"id":"s1","x":0.145,"y":0.035,"w":0.71,"h":0.285,"radius":0.01},{"id":"s2","x":0.145,"y":0.357,"w":0.71,"h":0.285,"radius":0.01},{"id":"s3","x":0.145,"y":0.68,"w":0.71,"h":0.285,"radius":0.01}],
  },
  {
    id: "film-120-portra",
    name: "120 中画幅漏光底片框",
    category: "film",
    src: frameUrl("film-120-portra.webp"),
    width: 720,
    height: 760,
    featured: true,
    slots: [{"id":"s1","x":0.068,"y":0.064,"w":0.864,"h":0.868,"radius":0.008}],
  },
  {
    id: "film-kodak-slide",
    name: "柯达黄白反转片幻灯夹",
    category: "film",
    src: frameUrl("film-kodak-slide.webp"),
    width: 740,
    height: 740,
    featured: true,
    slots: [{"id":"s1","x":0.125,"y":0.145,"w":0.75,"h":0.5,"radius":0.03}],
  },
  {
    id: "film-white-slide",
    name: "白卡压纹幻灯片夹",
    category: "film",
    src: frameUrl("film-white-slide.webp"),
    width: 720,
    height: 720,
    featured: false,
    slots: [{"id":"s1","x":0.135,"y":0.165,"w":0.73,"h":0.54,"radius":0.025}],
  },
  {
    id: "dig-ipod-black",
    name: "经典黑 iPod 屏幕框",
    category: "digital",
    src: frameUrl("dig-ipod-black.webp"),
    width: 500,
    height: 820,
    featured: true,
    slots: [{"id":"s1","x":0.096,"y":0.061,"w":0.808,"h":0.388,"radius":0.025}],
  },
  {
    id: "dig-airdrop-card",
    name: "AirDrop 隔空投送框",
    category: "digital",
    src: frameUrl("dig-airdrop-card.webp"),
    width: 620,
    height: 740,
    featured: true,
    slots: [{"id":"s1","x":0.068,"y":0.148,"w":0.864,"h":0.7,"radius":0.03}],
  },
  {
    id: "dig-social-2slot",
    name: "社交双图动态贴文框",
    category: "digital",
    src: frameUrl("dig-social-2slot.webp"),
    width: 720,
    height: 640,
    featured: true,
    slots: [{"id":"s1","x":0.064,"y":0.27,"w":0.422,"h":0.595,"radius":0.04},{"id":"s2","x":0.514,"y":0.27,"w":0.422,"h":0.595,"radius":0.04}],
  },
  {
    id: "dig-macos-window",
    name: "桌面播放器视窗框",
    category: "digital",
    src: frameUrl("dig-macos-window.webp"),
    width: 760,
    height: 580,
    featured: false,
    slots: [{"id":"s1","x":0.022,"y":0.112,"w":0.956,"h":0.858,"radius":0.015}],
  },
]

const RECENT_FRAMES_KEY = 'motia_recent_frames_v1'

export function loadRecentFrameIds(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_FRAMES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function pushRecentFrameId(id: string): string[] {
  const prev = loadRecentFrameIds().filter((x) => x !== id)
  const next = [id, ...prev].slice(0, 18)
  try {
    localStorage.setItem(RECENT_FRAMES_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
  return next
}
