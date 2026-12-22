import { OFFICIAL_STICKERS } from './assetRegistry'
import {
  ASCII_STICKERS,
  CUTOUT_LETTER_STICKERS,
  NUMBER_STICKERS,
  PUNCTUATION_STICKERS,
  THREE_D_LETTER_STICKERS,
  type StickerCategoryId,
  type StickerItem,
} from './stickerDataAlpha'
import { REAL_PHOTO_STICKERS } from './stickerDataReal'
import {
  AUTUMN_STICKERS,
  COZY_XMAS_STICKERS,
  DIGITAL_STICKERS,
  EURO_XMAS_STICKERS,
  GEM_STICKERS,
  LACE_STICKERS,
  MINT_STICKERS,
  SWEET_STICKERS,
} from './stickerDataThemes'
import {
  CAUTION_STICKERS,
  FLOWER_STICKERS,
  FOOD_STICKERS,
  IOS_DIGITAL_STICKERS,
  JOURNAL_STICKERS,
  MINT_EXTRA_STICKERS,
  ROMANCE_STICKERS,
  TAPE_STICKERS,
  TRAVEL_STICKERS,
  Y2K_STICKERS,
} from './stickerDataExtended'

export type { StickerCategoryId, StickerItem }

export interface StickerCategoryMeta {
  id: StickerCategoryId
  label: string
  emoji: string
}

export const STICKER_CATEGORIES: StickerCategoryMeta[] = [
  { id: 'minimal-life', label: '极简生活', emoji: '🎧' },
  { id: 'collage-items', label: '拼贴物品', emoji: '🌴' },
  { id: 'romance', label: '浪漫', emoji: '❤️' },
  { id: 'sweet', label: '甜美', emoji: '☕' },
  { id: 'mint', label: '薄荷绿', emoji: '⭐️' },
  { id: 'digital', label: '数码', emoji: '📁' },
  { id: 'autumn', label: '秋日', emoji: '🍁' },
  { id: 'flowers', label: '鲜花', emoji: '🌸' },
  { id: 'food', label: '食物', emoji: '🥐' },
  { id: 'gems', label: '宝石', emoji: '💎' },
  { id: 'cutout-letters', label: '拼贴字母', emoji: '🔤' },
  { id: '3d-letters', label: '立体字母', emoji: '🅐' },
  { id: 'numbers', label: '数字', emoji: '🔢' },
  { id: 'y2k', label: 'Y2K', emoji: '📷' },
  { id: 'euro-xmas', label: '欧式圣诞', emoji: '🎄' },
  { id: 'cozy-xmas', label: '温馨圣诞', emoji: '🧸' },
  { id: 'tapes', label: '胶带', emoji: '🩹' },
  { id: 'journal', label: '手帐', emoji: '🗒️' },
  { id: 'lace', label: '蕾丝', emoji: '🤍' },
  { id: 'punctuation', label: '标点符号', emoji: '❝' },
  { id: 'ascii', label: 'Ascii', emoji: '♪' },
  { id: 'travel', label: '旅游', emoji: '✈️' },
  { id: 'caution', label: '警示', emoji: '⚠️' },
]

const LEGACY_TAPES: StickerItem[] = OFFICIAL_STICKERS.filter((s) => s.category === 'tape').map(
  (s) => ({
    id: s.id,
    name: s.name,
    category: 'tapes' as const,
    src: s.src,
  })
)

const LEGACY_STAMPS: StickerItem[] = OFFICIAL_STICKERS.filter((s) => s.category === 'stamp').map(
  (s) => ({
    id: s.id,
    name: s.name,
    category: 'journal' as const,
    src: s.src,
  })
)

export const ALL_STICKERS: StickerItem[] = [
  ...REAL_PHOTO_STICKERS,
  ...IOS_DIGITAL_STICKERS,
  ...DIGITAL_STICKERS,
  ...MINT_STICKERS,
  ...MINT_EXTRA_STICKERS,
  ...SWEET_STICKERS,
  ...ROMANCE_STICKERS,
  ...AUTUMN_STICKERS,
  ...FLOWER_STICKERS,
  ...FOOD_STICKERS,
  ...GEM_STICKERS,
  ...CUTOUT_LETTER_STICKERS,
  ...THREE_D_LETTER_STICKERS,
  ...NUMBER_STICKERS,
  ...Y2K_STICKERS,
  ...EURO_XMAS_STICKERS,
  ...COZY_XMAS_STICKERS,
  ...TAPE_STICKERS,
  ...LEGACY_TAPES,
  ...JOURNAL_STICKERS,
  ...LEGACY_STAMPS,
  ...LACE_STICKERS,
  ...PUNCTUATION_STICKERS,
  ...ASCII_STICKERS,
  ...TRAVEL_STICKERS,
  ...CAUTION_STICKERS,
]

export const FEATURED_STICKERS: StickerItem[] = ALL_STICKERS.filter((s) => s.featured)

const RECENT_KEY = 'motia_recent_stickers_v1'

export function loadRecentStickerIds(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function pushRecentStickerId(id: string): string[] {
  const prev = loadRecentStickerIds().filter((x) => x !== id)
  const next = [id, ...prev].slice(0, 24)
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // ignore quota errors
  }
  return next
}
