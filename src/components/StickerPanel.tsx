import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Upload } from 'lucide-react'
import {
  ALL_STICKERS,
  FEATURED_STICKERS,
  STICKER_CATEGORIES,
  loadRecentStickerIds,
  pushRecentStickerId,
  type StickerCategoryId,
  type StickerItem,
} from '../assets/stickerLibrary'
import type { CustomStickerAsset } from '../utils/storage'
import { JELLY_HOVER, JELLY_TAP } from '../utils/motion'

interface StickerPanelProps {
  customStickers: CustomStickerAsset[]
  onSelectSticker: (src: string, name: string) => void
  onUploadCustomSticker: (e: React.ChangeEvent<HTMLInputElement>) => void
  onDeleteCustomSticker?: (id: string) => void
}

type TopStickerTab = 'mine' | 'recent' | 'featured' | 'library'

export const StickerPanel: React.FC<StickerPanelProps> = ({
  customStickers,
  onSelectSticker,
  onUploadCustomSticker,
  onDeleteCustomSticker,
}) => {
  const [topTab, setTopTab] = useState<TopStickerTab>('library')
  const [activeCat, setActiveCat] = useState<StickerCategoryId>('cutout-letters')
  const [recentIds, setRecentIds] = useState<string[]>(() => loadRecentStickerIds())

  const visibleStickers = useMemo<StickerItem[]>(() => {
    if (topTab === 'featured') return FEATURED_STICKERS
    if (topTab === 'recent') {
      const map = new Map(ALL_STICKERS.map((s) => [s.id, s]))
      return recentIds.map((id) => map.get(id)).filter(Boolean) as StickerItem[]
    }
    return ALL_STICKERS.filter((s) => s.category === activeCat)
  }, [topTab, activeCat, recentIds])

  const handlePickOfficial = (item: StickerItem) => {
    setRecentIds(pushRecentStickerId(item.id))
    onSelectSticker(item.src, item.name)
  }

  return (
    <div className="space-y-3">
      {/* Row 1: Top-Level Tabs (我的 | 最近 | 精选 | 贴纸库) */}
      <div className="flex items-center gap-1 rounded-full border border-[#E5E0D5] bg-[#F2EFE7] p-1">
        {(
          [
            ['mine', `我的`],
            ['recent', '最近'],
            ['featured', '精选'],
            ['library', '贴纸库'],
          ] as [TopStickerTab, string][]
        ).map(([id, label]) => {
          const active = topTab === id
          return (
            <button
              key={id}
              onClick={() => setTopTab(id)}
              className={`flex-1 whitespace-nowrap rounded-full py-1.5 text-[11px] font-medium transition ${
                active
                  ? 'bg-[#292A27] text-[#FAF8F3] shadow-2xs'
                  : 'text-[#6C6B66] hover:text-[#292A27]'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Row 2: Horizontal Scrollable 13-Category Strip (when in 贴纸库) */}
      {topTab === 'library' && (
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {STICKER_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                  active
                    ? 'border-[#292A27] bg-[#292A27] text-[#FAF8F3]'
                    : 'border-[#E5E0D5] bg-[#FDFCF9] text-[#5E5A54] hover:border-[#292A27]/40'
                }`}
              >
                <span className="text-[11px]">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* TAB: 我的 (Custom Uploaded & Saved Cutout Stickers) */}
      {topTab === 'mine' ? (
        <div className="space-y-3">
          <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#BFB5A4] bg-[#FDFCF9] py-3 text-xs font-medium text-[#292A27] transition hover:border-[#292A27]">
            <Upload className="h-3.5 w-3.5" />
            上传透明 PNG 贴纸（存入我的贴纸）
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onUploadCustomSticker}
            />
          </label>

          {customStickers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#DFD8CA] bg-[#FAF8F3] py-8 text-center text-[11px] text-[#8E8A82]">
              还没有自定义贴纸
              <br />
              可点击上方上传，或用 AI 抠图后点「存入收藏」
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 md:grid-cols-3">
              {customStickers.map((st) => (
                <div
                  key={st.id}
                  className="group relative flex aspect-square items-center justify-center rounded-xl border border-[#E5E0D5] bg-[#EAE5DC]/75 p-1.5"
                >
                  <motion.button
                    whileHover={JELLY_HOVER}
                    whileTap={JELLY_TAP}
                    onClick={() => onSelectSticker(st.src, st.name)}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={st.src}
                      alt={st.name}
                      className="max-h-full max-w-full object-contain drop-shadow-xs"
                    />
                  </motion.button>
                  {onDeleteCustomSticker && (
                    <button
                      onClick={() => onDeleteCustomSticker(st.id)}
                      title="删除贴纸"
                      className="absolute right-1 top-1 hidden rounded-full bg-[#292A27]/80 p-1 text-white group-hover:flex"
                    >
                      <Trash2 className="h-2.5 w-2.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : visibleStickers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFD8CA] bg-[#FAF8F3] py-8 text-center text-[11px] text-[#8E8A82]">
          还没有最近使用过的贴纸，去「贴纸库」挑几枚吧 ✦
        </div>
      ) : (
        /* Sticker Grid (Soft warm neutral tiles so white lace, 3D buttons & gems pop crisply!) */
        <div className="grid grid-cols-4 gap-2 md:grid-cols-3">
          {visibleStickers.map((st) => (
            <motion.button
              key={st.id}
              title={st.name}
              whileHover={JELLY_HOVER}
              whileTap={JELLY_TAP}
              onClick={() => handlePickOfficial(st)}
              className="flex aspect-square items-center justify-center rounded-xl border border-[#E5E0D5] bg-[#E8E3D9]/70 p-2 transition hover:border-[#292A27]/45 hover:bg-[#E2DCCE]"
            >
              <img
                src={st.src}
                alt={st.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain drop-shadow-[0_3px_5px_rgba(41,42,39,0.16)]"
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
