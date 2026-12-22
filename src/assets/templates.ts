import type {
  AspectRatioKey,
  BackgroundConfig,
  CollageLayer,
  FrameLayer,
  PhotoLayer,
  StickerLayer,
  TextLayer,
} from '../types'
import { ALL_FRAME_ASSETS } from './frameLibrary'
import { ALL_STICKERS } from './stickerLibrary'

export type TemplateCategoryId =
  | 'all'
  | 'scroll'
  | 'sweet'
  | 'y2k'
  | 'film'
  | 'festive'

export const TEMPLATE_CATEGORIES: { id: TemplateCategoryId; label: string }[] = [
  { id: 'all', label: '全部精选' },
  { id: 'scroll', label: '多屏长卷' },
  { id: 'sweet', label: '甜美波点' },
  { id: 'y2k', label: '甜酷千禧' },
  { id: 'film', label: '胶片文艺' },
  { id: 'festive', label: '节日复古' },
]

export interface CollageTemplate {
  id: string
  code: string
  name: string
  author: string
  category: Exclude<TemplateCategoryId, 'all'>
  tag: string
  screens: number
  ratio: AspectRatioKey
  photoCount: number
  previewUrl: string
  backgroundId: string
  backgroundConfig: BackgroundConfig
  previewTint: string
  buildLayers: (emptySlots?: boolean) => CollageLayer[]
}

const base = () => import.meta.env.BASE_URL
const samplePhoto = (file: string, empty?: boolean) =>
  empty ? '' : `${base()}assets/template-photos/${file}`
const propAsset = (file: string) => `${base()}assets/template-props/${file}`
const realSticker = (file: string) => `${base()}assets/stickers/real/${file}`
const previewImg = (id: string) => `${base()}assets/template-previews/${id}.webp`

const findStickerSrc = (id: string, fallbackFile = 'ml-pink-cap.webp') =>
  ALL_STICKERS.find((s) => s.id === id)?.src || realSticker(fallbackFile)

let seq = 0
const uid = (p: string) => `${p}-${Date.now()}-${(++seq).toString(36)}`

function makePhoto(
  name: string,
  file: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<PhotoLayer> = {},
  empty?: boolean
): PhotoLayer {
  return {
    id: uid('ph'),
    type: 'photo',
    name,
    src: samplePhoto(file, empty),
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    visible: true,
    locked: opts.locked ?? false,
    frame: opts.frame ?? 'none',
    mask: opts.mask ?? 'rect',
    borderMode: opts.borderMode ?? 'none',
    borderWidth: opts.borderWidth ?? 8,
    borderRadius: opts.borderRadius ?? 0,
    shadow: opts.shadow ?? false,
    caption: opts.caption,
    filter: opts.filter ?? 'none',
  }
}

function makeProp(
  name: string,
  src: string,
  x: number,
  y: number,
  width: number,
  height: number,
  rotation = 0,
  shadow = true,
  opacity = 1
): StickerLayer {
  return {
    id: uid('st'),
    type: 'sticker',
    name,
    src,
    x,
    y,
    width,
    height,
    rotation,
    opacity,
    visible: true,
    locked: false,
    borderMode: 'none',
    shadow,
  }
}

function makeFrame(
  frameId: string,
  x: number,
  y: number,
  maxDim: number,
  photoFiles: string[],
  rotation = 0,
  empty?: boolean,
  filter: PhotoLayer['filter'] = 'none'
): FrameLayer {
  const def = ALL_FRAME_ASSETS.find((f) => f.id === frameId) || ALL_FRAME_ASSETS[0]
  const scale = maxDim / Math.max(def.width, def.height)
  return {
    id: uid('frm'),
    type: 'frame',
    name: def.name,
    frameId: def.id,
    frameSrc: def.src,
    x,
    y,
    width: Math.round(def.width * scale),
    height: Math.round(def.height * scale),
    rotation,
    opacity: 1,
    visible: true,
    locked: false,
    shadow: true,
    flipX: false,
    flipY: false,
    slots: def.slots.map((s, idx) => ({
      ...s,
      photoSrc: photoFiles[idx] ? samplePhoto(photoFiles[idx], empty) : undefined,
      filter,
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    })),
  }
}

function makeText(
  text: string,
  x: number,
  y: number,
  opts: Partial<TextLayer> = {}
): TextLayer {
  return {
    id: uid('txt'),
    type: 'text',
    name: text.slice(0, 12),
    text,
    x,
    y,
    width: opts.width ?? 560,
    height: opts.height ?? 110,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    visible: true,
    locked: false,
    fontFamily: opts.fontFamily ?? 'serif',
    fontSize: opts.fontSize ?? 48,
    color: opts.color ?? '#FAF8F3',
    bgColor: opts.bgColor ?? 'transparent',
    align: opts.align ?? 'center',
    bold: opts.bold ?? false,
    stroke: opts.stroke ?? false,
  }
}

export const OFFICIAL_TEMPLATES: CollageTemplate[] = [
  // =========================================================================
  // MT01: 蜜桃波点蕾丝少女 CCD (CR40 同款风格 · 9:16 · 1屏 · 4图)
  // =========================================================================
  {
    id: 'mt01',
    code: 'MT01',
    name: '蜜桃波点蕾丝少女 CCD',
    author: 'MOTIA Studio',
    category: 'sweet',
    tag: '少女波点 CCD',
    screens: 1,
    ratio: '9:16',
    photoCount: 4,
    previewUrl: previewImg('mt01'),
    backgroundId: 'blush-pink',
    backgroundConfig: { mode: 'solid', solidColor: '#FAD9E2' },
    previewTint: '#F8CCD8',
    buildLayers: (empty) => [
      makePhoto('顶部大图', 'tp-pink-cafe.webp', 540, 330, 1080, 660, { filter: 'cream' }, empty),
      makePhoto('底部大图', 'tp-pink-cup.webp', 540, 1590, 1080, 660, { filter: 'cream' }, empty),
      makeProp('粉底黑波点蕾丝横幅', propAsset('prop-pink-dot-lace-band.webp'), 540, 960, 1080, 680, 0, true),
      makeFrame('pol-classic-square', 330, 955, 470, ['tp-pink-cafe.webp'], -12, empty, 'cream'),
      makeFrame('cam-pink-ccd', 785, 935, 440, ['tp-pink-cup.webp'], 11, empty, 'warm'),
      makeProp('粉雾棒球帽', realSticker('ml-pink-cap.webp'), 145, 760, 175, 118, -14),
      makeProp('巴洛克珍珠耳饰', realSticker('ml-pearl-earrings.webp'), 865, 1145, 130, 120, 8),
      makeProp('樱花粉火漆印', realSticker('sw-wax-seal-pink.webp'), 560, 1165, 115, 115, -6),
    ],
  },

  // =========================================================================
  // MT02: 街拍色卡灵感 Plog (CR33 同款风格 · 4:5 · 1屏 · 2图)
  // =========================================================================
  {
    id: 'mt02',
    code: 'MT02',
    name: '街拍色卡灵感 Plog',
    author: 'MOTIA Studio',
    category: 'film',
    tag: 'OOTD 色卡街拍',
    screens: 1,
    ratio: '4:5',
    photoCount: 2,
    previewUrl: previewImg('mt02'),
    backgroundId: 'cream-oat',
    backgroundConfig: { mode: 'solid', solidColor: '#E5E0D6' },
    previewTint: '#EFE39C',
    buildLayers: (empty) => [
      makePhoto('全身街拍主图', 'tp-street-ootd.webp', 540, 675, 1080, 1350, { filter: 'film' }, empty),
      makeProp('奶黄潘通色卡', propAsset('prop-pantone-butter.webp'), 230, 465, 255, 342, 0, true),
      makeProp('暖白潘通色卡', propAsset('prop-pantone-ivory.webp'), 210, 875, 255, 342, 0, true),
      makeProp('Moments 气泡', findStickerSrc('ios-bubble-moments'), 865, 555, 235, 86, 0, true),
      makeFrame('pol-classic-square', 905, 1095, 420, ['tp-street-detail.webp'], -22, empty, 'warm'),
    ],
  },

  // =========================================================================
  // MT03: 复古酒红波点蕾丝画报 (CR32 同款风格 · 4:5 · 1屏 · 5图)
  // =========================================================================
  {
    id: 'mt03',
    code: 'MT03',
    name: '复古酒红波点蕾丝画报',
    author: 'MOTIA Studio',
    category: 'sweet',
    tag: '撞色波点蕾丝',
    screens: 1,
    ratio: '4:5',
    photoCount: 5,
    previewUrl: previewImg('mt03'),
    backgroundId: 'red-plaid',
    backgroundConfig: { mode: 'material', materialId: 'mat-dots-burgundy-cream' },
    previewTint: '#5E151C',
    buildLayers: (empty) => [
      makeProp('左半奶油红波点拼纸', propAsset('prop-cream-reddot-sheet.webp'), 215, 675, 430, 1350, 0, true),
      makePhoto('左侧竖列图 1', 'tp-vintage-room.webp', 215, 315, 266, 300, { borderRadius: 14, shadow: true, filter: 'warm' }, empty),
      makePhoto('左侧竖列图 2', 'tp-vintage-table.webp', 215, 665, 266, 300, { borderRadius: 14, shadow: true, filter: 'warm' }, empty),
      makePhoto('左侧竖列图 3', 'tp-autumn-walk.webp', 215, 1015, 266, 300, { borderRadius: 14, shadow: true, filter: 'warm' }, empty),
      makeFrame('frm-lace-rect', 748, 390, 560, ['tp-vintage-room.webp'], 0, empty, 'warm'),
      makeFrame('frm-lace-rect', 722, 955, 575, ['tp-vintage-table.webp'], 0, empty, 'warm'),
      makeProp('古典粉玫瑰', realSticker('fl-pink-rose.webp'), 510, 185, 155, 175, -24),
      makeProp('油画感花束', realSticker('sw-pink-roses.webp'), 945, 1185, 175, 175, 12),
    ],
  },

  // =========================================================================
  // MT04: 摩卡波点双拍立得秋日手记 (CR34 同款风格 · 4:5 · 1屏 · 2图)
  // =========================================================================
  {
    id: 'mt04',
    code: 'MT04',
    name: '摩卡波点双拍立得手记',
    author: 'MOTIA Studio',
    category: 'film',
    tag: '美拉德秋日',
    screens: 1,
    ratio: '4:5',
    photoCount: 2,
    previewUrl: previewImg('mt04'),
    backgroundId: 'cocoa-latte',
    backgroundConfig: { mode: 'material', materialId: 'mat-dots-cocoa-white' },
    previewTint: '#593A26',
    buildLayers: (empty) => [
      makeProp('双侧全高白蕾丝花边', propAsset('prop-vertical-lace-pair.webp'), 540, 675, 1080, 1350, 0, false),
      makeFrame('pol-instax-wide', 455, 390, 640, ['tp-autumn-park.webp'], -2, empty, 'warm'),
      makeFrame('pol-instax-wide', 625, 945, 640, ['tp-autumn-walk.webp'], 2, empty, 'warm'),
      makeProp('秋日红枫叶', realSticker('au-maple.webp'), 875, 235, 155, 155, 16),
      makeProp('年轮原木片', realSticker('au-wood-slice.webp'), 190, 1085, 165, 165, -8),
    ],
  },

  // =========================================================================
  // MT05: 苍山蓝染 · 3屏无缝胶片长卷 (CR22 同款风格 · 3:4 × 3屏 · 5图)
  // =========================================================================
  {
    id: 'mt05',
    code: 'MT05',
    name: '苍山蓝染 · 3屏无缝长卷',
    author: 'MOTIA Studio',
    category: 'scroll',
    tag: '3屏无缝长卷',
    screens: 3,
    ratio: '3:4',
    photoCount: 5,
    previewUrl: previewImg('mt05'),
    backgroundId: 'glacier-blue',
    backgroundConfig: { mode: 'material', materialId: 'mat-indigo-cyanotype' },
    previewTint: '#1D4356',
    buildLayers: (empty) => [
      // Screen 1
      makeFrame('film-120-portra', 300, 415, 520, ['tp-blue-sea.webp'], 0, empty, 'film'),
      makeText('◆ 旅途手记：\n蓝得漂亮，理性里掺着松泛。', 845, 395, {
        fontFamily: 'serif',
        fontSize: 42,
        color: '#ECF5F9',
        align: 'left',
        width: 580,
      }),
      makeFrame('frm-lined-stamp', 445, 965, 380, ['tp-celadon-garden.webp'], -4, empty, 'film'),
      makeProp('海鸥蓝天斜撕片', realSticker('ci-scrap-seagull.webp'), 215, 1215, 235, 235, -8),
      // Bridge Screen 1 -> Screen 2
      makePhoto('跨屏扎染长图', 'tp-indigo-fabric.webp', 1090, 895, 760, 960, { shadow: true, filter: 'film' }, empty),
      makeProp('波斯菊花朵', realSticker('fl-tulip.webp'), 535, 1280, 175, 175, 10),
      // Bridge Screen 2 -> Screen 3
      makePhoto('跨屏深海晴空', 'tp-blue-sea.webp', 2040, 355, 940, 520, { shadow: true, filter: 'film' }, empty),
      makeText('眼底的琥珀透着海风的澄澈', 2410, 685, {
        fontFamily: 'hand',
        fontSize: 54,
        color: '#E6F2F8',
        width: 820,
      }),
      // Screen 3
      makeFrame('film-120-portra', 2710, 1040, 660, ['tp-indigo-fabric.webp'], 0, empty, 'film'),
      makeProp('尤加利叶标本', realSticker('fl-eucalyptus.webp'), 1620, 1185, 230, 230, -12),
      {
        id: uid('ddl'),
        type: 'doodle',
        name: '手绘枯枝线条',
        x: 2260,
        y: 1120,
        width: 220,
        height: 380,
        rotation: 0,
        opacity: 0.9,
        visible: true,
        locked: false,
        strokeColor: '#EEF6FA',
        strokeWidth: 6,
        dashed: false,
        points: [
          { x: 2235, y: 1390 },
          { x: 2240, y: 1170 },
          { x: 2165, y: 1030 },
          { x: 2105, y: 955 },
          { x: 2165, y: 1030 },
          { x: 2240, y: 1170 },
          { x: 2335, y: 1030 },
          { x: 2405, y: 945 },
        ],
      },
    ],
  },

  // =========================================================================
  // MT06: 千禧甜酷黑胶 CCD · 3屏长卷 (CR14 同款风格 · 3:4 × 3屏 · 6图)
  // =========================================================================
  {
    id: 'mt06',
    code: 'MT06',
    name: '千禧甜酷暗黑 CCD · 3屏长卷',
    author: 'MOTIA Studio',
    category: 'scroll',
    tag: '3屏千禧辣妹',
    screens: 3,
    ratio: '3:4',
    photoCount: 6,
    previewUrl: previewImg('mt06'),
    backgroundId: 'cream-oat',
    backgroundConfig: { mode: 'material', materialId: 'mat-film-dust-black' },
    previewTint: '#232520',
    buildLayers: (empty) => [
      // Screen 1
      makeProp('左侧绿底星星条', propAsset('prop-olive-star-sheet.webp'), 115, 720, 240, 1440, 0, false),
      makeProp('活页英文诗歌手帐纸', propAsset('prop-spiral-poem-page.webp'), 430, 625, 690, 820, 0, true),
      makeProp('拼贴字母 E', findStickerSrc('cutout-letter-e'), 85, 225, 130, 130, -8),
      makeProp('拼贴字母 N', findStickerSrc('cutout-letter-n'), 210, 235, 135, 135, 4),
      makeProp('拼贴字母 D', findStickerSrc('cutout-letter-d'), 335, 225, 135, 135, -5),
      makeFrame('cam-black-ccd', 535, 645, 560, ['tp-y2k-flash.webp'], 12, empty, 'film'),
      makePhoto('左下细节特写', 'tp-street-detail.webp', 355, 1135, 430, 300, { borderMode: 'white', borderWidth: 6, shadow: true }, empty),
      makeText('Carpe\nDiem', 155, 1275, {
        fontFamily: 'caveat',
        fontSize: 78,
        color: '#F5E456',
        bold: true,
        rotation: -10,
        width: 320,
      }),
      // Bridge Screen 1 -> 2
      makeFrame('y2k-postage-heart', 980, 385, 430, ['tp-pink-cafe.webp'], 4, empty, 'warm'),
      // Screen 2
      makeProp('跨屏橄榄绿星星拼纸', propAsset('prop-olive-star-sheet.webp'), 2120, 1020, 590, 820, 0, true),
      makeFrame('pol-classic-square', 1660, 560, 580, ['tp-street-ootd.webp'], 2, empty, 'film'),
      makeText("i'm your\nfav\nreference", 1320, 425, {
        fontFamily: 'sans',
        fontSize: 30,
        color: '#1D2214',
        bgColor: '#A3BE4C',
        rotation: -8,
        width: 240,
        height: 180,
        bold: true,
      }),
      // Bridge Screen 2 -> 3
      makeFrame('cam-silver-ccd', 2110, 1085, 560, ['tp-autumn-park.webp'], -9, empty, 'film'),
      // Screen 3
      makePhoto('右屏闪光灯合拍', 'tp-y2k-flash.webp', 2740, 430, 650, 670, { shadow: true, filter: 'film' }, empty),
      makeFrame('dig-macos-window', 2800, 1030, 610, ['tp-street-ootd.webp'], -16, empty, 'warm'),
      makeProp('千禧黑胶唱片', realSticker('yk-vinyl.webp'), 1240, 1130, 290, 290, 0),
    ],
  },

  // =========================================================================
  // MT07: 暮色紫罗兰黑胶幻梦 · 2屏连图 (CR01 同款风格 · 3:4 × 2屏 · 4图)
  // =========================================================================
  {
    id: 'mt07',
    code: 'MT07',
    name: '暮色紫罗兰黑胶 · 2屏连图',
    author: 'MOTIA Studio',
    category: 'scroll',
    tag: '2屏梦幻黑胶',
    screens: 2,
    ratio: '3:4',
    photoCount: 4,
    previewUrl: previewImg('mt07'),
    backgroundId: 'grad-blush',
    backgroundConfig: { mode: 'material', materialId: 'mat-glitter-purple' },
    previewTint: '#8C629E',
    buildLayers: (empty) => [
      // Screen 1
      makePhoto('暮色海滩竖图', 'tp-purple-sunset.webp', 360, 910, 580, 820, { shadow: true, filter: 'vintage' }, empty),
      makeFrame('pol-aurora-pastel', 760, 495, 660, ['tp-lilac-flowers.webp'], 2, empty, 'cream'),
      makeProp('黑胶唱片', realSticker('yk-vinyl.webp'), 835, 1110, 420, 420, 15),
      makeProp('玫瑰粉手撕褶皱纸', realSticker('rm-paper-rose.webp'), 185, 420, 250, 200, -14),
      makeProp('薄荷音符点缀', findStickerSrc('mint-music-notes'), 540, 1150, 260, 130, -6),
      // Screen 2
      makePhoto('紫罗兰花丛大图', 'tp-lilac-flowers.webp', 1735, 620, 690, 940, { shadow: true, filter: 'cream' }, empty),
      makeFrame('pol-instax-mini', 1295, 585, 600, ['tp-purple-sunset.webp'], -3, empty, 'warm'),
      makeProp('古典植物百合', realSticker('va-botanical-rose.webp'), 1530, 1190, 270, 270, -8),
      makeProp('拼贴字母 F', findStickerSrc('cutout-letter-f'), 1755, 1235, 105, 105, -5),
      makeProp('拼贴字母 O', findStickerSrc('cutout-letter-o'), 1855, 1245, 100, 100, 6),
      makeProp('拼贴字母 R', findStickerSrc('cutout-letter-r'), 1950, 1235, 105, 105, -4),
      makeProp('拼贴字母 U', findStickerSrc('cutout-letter-u'), 2048, 1248, 105, 105, 5),
    ],
  },

  // =========================================================================
  // MT08: 午夜灯芯绒冬日手帐本 (CR39 同款风格 · 4:5 · 1屏 · 4图)
  // =========================================================================
  {
    id: 'mt08',
    code: 'MT08',
    name: '午夜灯芯绒冬日手帐本',
    author: 'MOTIA Studio',
    category: 'festive',
    tag: '冬日手帐书页',
    screens: 1,
    ratio: '4:5',
    photoCount: 4,
    previewUrl: previewImg('mt08'),
    backgroundId: 'green-plaid',
    backgroundConfig: { mode: 'material', materialId: 'mat-corduroy-navy' },
    previewTint: '#162B4C',
    buildLayers: (empty) => [
      makeText('The perfect 2026', 530, 250, {
        fontFamily: 'caveat',
        fontSize: 72,
        color: '#F6F2EA',
        bold: true,
        width: 680,
      }),
      makeProp('圣诞星闪红玻璃球', realSticker('xm-ornament.webp'), 160, 155, 150, 165, -12),
      makeProp('摊开双页手帐本', propAsset('prop-open-journal.webp'), 540, 705, 950, 670, 0, true),
      makePhoto('左页手帐图 1', 'tp-winter-cozy.webp', 310, 515, 255, 165, { borderRadius: 6, filter: 'warm' }, empty),
      makePhoto('左页手帐图 2', 'tp-pink-cup.webp', 360, 695, 210, 145, { borderRadius: 6, filter: 'warm' }, empty),
      makePhoto('左页手帐图 3', 'tp-vintage-room.webp', 315, 875, 255, 165, { borderRadius: 6, filter: 'warm' }, empty),
      makeFrame('xmas-tartan-polaroid', 735, 705, 430, ['tp-winter-tree.webp'], 0, empty, 'warm'),
      makeProp('冰拿铁热饮杯', realSticker('ml-iced-coffee.webp'), 925, 145, 155, 200, 14),
      makeProp('红白圣诞拐杖糖', realSticker('xm-candycane.webp'), 815, 1175, 140, 210, 22),
      makeProp('鎏金雪花 1', findStickerSrc('xmas-snowflake'), 205, 1165, 150, 150, 0),
      makeProp('金黄酥皮肉桂卷', realSticker('au-cinnamon-roll.webp'), 440, 1215, 130, 130, -12),
    ],
  },

  // =========================================================================
  // MT09: 蜜桃黑波点私信日常拼图 (CR35 同款风格 · 4:5 · 1屏 · 2图)
  // =========================================================================
  {
    id: 'mt09',
    code: 'MT09',
    name: '蜜桃黑波点私信日常拼图',
    author: 'MOTIA Studio',
    category: 'sweet',
    tag: '上下撞色私信',
    screens: 1,
    ratio: '4:5',
    photoCount: 2,
    previewUrl: previewImg('mt09'),
    backgroundId: 'blush-pink',
    backgroundConfig: { mode: 'solid', solidColor: '#F7DAE0' },
    previewTint: '#F4C8D2',
    buildLayers: (empty) => [
      makePhoto('上半屏穿搭氛围照', 'tp-winter-cozy.webp', 540, 360, 1080, 720, { filter: 'warm' }, empty),
      makeProp('Send message 互动栏', propAsset('prop-ig-dm-bar.webp'), 540, 635, 760, 86, 0, false),
      makeProp('下半屏粉底黑波点', propAsset('prop-pink-dot-half.webp'), 540, 1035, 1080, 630, 0, false),
      makePhoto('下半屏随身好物平铺', 'tp-flatlay-desk.webp', 540, 1035, 650, 420, { shadow: true, filter: 'cream' }, empty),
      makeProp('无线耳机盒', realSticker('ml-airpods.webp'), 175, 840, 155, 155, -14),
      makeProp('真丝褶皱发圈', realSticker('ml-scrunchie.webp'), 905, 1215, 155, 155, 12),
    ],
  },

  // =========================================================================
  // MT10: 海盐蓝条纹黄铜夹人生三格 (CR36 同款风格 · 4:5 · 1屏 · 3图)
  // =========================================================================
  {
    id: 'mt10',
    code: 'MT10',
    name: '海盐蓝条纹黄铜夹三连拍',
    author: 'MOTIA Studio',
    category: 'sweet',
    tag: '黄铜夹人生三格',
    screens: 1,
    ratio: '4:5',
    photoCount: 3,
    previewUrl: previewImg('mt10'),
    backgroundId: 'glacier-blue',
    backgroundConfig: { mode: 'material', materialId: 'mat-stripe-sky-cream' },
    previewTint: '#BFD5E5',
    buildLayers: (empty) => [
      makeFrame(
        'frm-brass-clip-3slot',
        540,
        685,
        1020,
        ['tp-street-ootd.webp', 'tp-pink-cafe.webp', 'tp-autumn-walk.webp'],
        0,
        empty,
        'cream'
      ),
      makeProp('3D 薄荷胖星星', realSticker('mt-puffy-star.webp'), 210, 310, 130, 130, -16),
      makeProp('樱花粉火漆印', realSticker('sw-wax-seal-pink.webp'), 865, 480, 125, 125, 12),
      makeProp('玫瑰粉手撕纸签', realSticker('rm-paper-rose.webp'), 220, 995, 185, 150, -10),
      makeProp('薄荷陶瓷爱心扣', realSticker('mt-heart-button.webp'), 855, 960, 135, 135, 15),
    ],
  },

  // =========================================================================
  // MT11: 天青烟雨 · 新中式瓷韵画报 (CR37 同款风格 · 3:4 · 1屏 · 2图)
  // =========================================================================
  {
    id: 'mt11',
    code: 'MT11',
    name: '天青烟雨 · 新中式瓷韵画报',
    author: 'MOTIA Studio',
    category: 'film',
    tag: '新中式清冷感',
    screens: 1,
    ratio: '3:4',
    photoCount: 2,
    previewUrl: previewImg('mt11'),
    backgroundId: 'matcha-mint',
    backgroundConfig: { mode: 'material', materialId: 'mat-celadon-rice' },
    previewTint: '#CBE0D8',
    buildLayers: (empty) => [
      makePhoto('右下意境副图', 'tp-blue-sea.webp', 745, 965, 520, 560, { shadow: true, filter: 'cream' }, empty),
      makeProp('宋锦暗纹米白衬框', propAsset('prop-brocade-mat.webp'), 425, 520, 660, 730, 0, true),
      makePhoto('主视觉国风人像', 'tp-celadon-garden.webp', 425, 520, 500, 570, { shadow: false, filter: 'film' }, empty),
      makeProp('馆藏欧洲古董瓷瓶', realSticker('va-porcelain-vase.webp'), 755, 1055, 390, 440, 0),
      makeProp('浅粉单枝鲜花', realSticker('fl-pink-rose.webp'), 175, 860, 210, 250, -18),
      makeProp('馆藏植物图谱花卉', realSticker('va-botanical-rose.webp'), 865, 295, 250, 250, 12),
      makeText('天青色等烟雨 · 岁岁常欢愉', 350, 1295, {
        fontFamily: 'serif',
        fontSize: 30,
        color: '#344943',
        width: 560,
      }),
    ],
  },

  // =========================================================================
  // MT12: 雪豹纹四宫格甜酷杂志页 (雪豹四宫格 + 千禧实拍单品 · 3:4 · 1屏 · 4图)
  // =========================================================================
  {
    id: 'mt12',
    code: 'MT12',
    name: '雪豹纹四宫格甜酷大片',
    author: 'MOTIA Studio',
    category: 'y2k',
    tag: '雪豹纹四宫格',
    screens: 1,
    ratio: '3:4',
    photoCount: 4,
    previewUrl: previewImg('mt12'),
    backgroundId: 'cream-oat',
    backgroundConfig: { mode: 'material', materialId: 'mat-paper-ivory' },
    previewTint: '#EAE5DC',
    buildLayers: (empty) => [
      makeProp('暗红手撕衬底纸', realSticker('rm-paper-crimson.webp'), 215, 310, 290, 360, -11),
      makeProp('蜜桃粉揉皱衬底纸', realSticker('rm-paper-blush.webp'), 860, 1120, 320, 260, 9),
      makeFrame(
        'y2k-snow-leopard-4slot',
        540,
        735,
        920,
        ['tp-street-ootd.webp', 'tp-y2k-flash.webp', 'tp-pink-cafe.webp', 'tp-street-detail.webp'],
        0,
        empty,
        'film'
      ),
      makeProp('银灰头戴式耳机', realSticker('ml-headphones.webp'), 885, 275, 245, 245, 16),
      makeProp('TDK 复古磁带', realSticker('rm-cassette.webp'), 215, 1215, 265, 175, -12),
      makeText('WILD & SOFT · ISSUE 12', 540, 108, {
        fontFamily: 'serif',
        fontSize: 42,
        color: '#292A27',
        bold: true,
        width: 780,
      }),
    ],
  },
]
