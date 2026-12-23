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
  const [activeCat, setActiveCat] = useState<StickerCategoryId>('minimal-life')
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
      <div className="seg-track flex items-center gap-1 p-1">
        {(
          [
            ['mine', '我的'],
            ['recent', '最近'],
            ['featured', '精选'],
            ['library', '贴纸库'],
          ] as [TopStickerTab, string][]
        ).map(([id, label]) => {
          const active = topTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTopTab(id)}
              className={`flex-1 whitespace-nowrap py-1.5 text-[11px] font-medium transition ${
                active ? 'seg-on' : 'text-[#8E8E9A] hover:text-[#EAE8E3]'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {topTab === 'library' && (
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {STICKER_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2.5 py-1 text-[11px] ${
                  active ? 'key-chip is-on' : 'key-chip'
                }`}
              >
                <span className="text-[11px]">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>
      )}

      {topTab === 'mine' ? (
        <div className="space-y-3">
          <label className="key flex cursor-pointer items-center justify-center gap-1.5 py-2.5 text-xs">
            <Upload className="h-3.5 w-3.5" />
            <span>上传透明 PNG 贴纸</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onUploadCustomSticker}
            />
          </label>

          {customStickers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#30303A] bg-[#1F1F25] py-8 text-center text-[11px] text-[#8E8E9A]">
              还没有自定义贴纸
              <br />
              可点击上方上传，或用 AI 抠图后存入收藏
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 md:grid-cols-3">
              {customStickers.map((st) => (
                <div
                  key={st.id}
                  className="group relative flex aspect-square items-center justify-center rounded-xl border border-[#2F2F38] bg-[#25252C] p-1.5"
                >
                  <motion.button
                    type="button"
                    whileHover={JELLY_HOVER}
                    whileTap={JELLY_TAP}
                    onClick={() => onSelectSticker(st.src, st.name)}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={st.src}
                      alt={st.name}
                      className="max-h-full max-w-full object-contain drop-shadow-sm"
                    />
                  </motion.button>
                  {onDeleteCustomSticker && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustomSticker(st.id)}
                      title="删除贴纸"
                      className="absolute right-1 top-1 hidden rounded-md bg-black/75 p-1 text-white group-hover:flex"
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
        <div className="rounded-xl border border-dashed border-[#30303A] bg-[#1F1F25] py-8 text-center text-[11px] text-[#8E8E9A]">
          还没有最近使用过的贴纸，去「贴纸库」挑几枚吧
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 md:grid-cols-3">
          {visibleStickers.map((st) => (
            <motion.button
              key={st.id}
              type="button"
              title={st.name}
              whileHover={JELLY_HOVER}
              whileTap={JELLY_TAP}
              onClick={() => handlePickOfficial(st)}
              className="flex aspect-square items-center justify-center rounded-xl border border-[#2F2F38] bg-[#26262E] p-2 transition hover:border-[var(--accent)] hover:bg-[#2E2E37]"
            >
              <img
                src={st.src}
                alt={st.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.42)]"
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
