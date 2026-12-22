import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import {
  ALL_FRAME_ASSETS,
  FRAME_CATEGORIES,
  loadRecentFrameIds,
  pushRecentFrameId,
  type FrameAssetItem,
  type FrameCategoryId,
} from '../assets/frameLibrary'
import { JELLY_HOVER, JELLY_TAP } from '../utils/motion'

interface FramePanelProps {
  hasSelectedFrame: boolean
  onSelectFrame: (frame: FrameAssetItem, mode: 'replace' | 'add') => void
}

type ActiveFrameTab = 'recent' | FrameCategoryId

export const FramePanel: React.FC<FramePanelProps> = ({
  hasSelectedFrame,
  onSelectFrame,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveFrameTab>('polaroid')
  const [recentIds, setRecentIds] = useState<string[]>(() => loadRecentFrameIds())
  const [insertMode, setInsertMode] = useState<'replace' | 'add'>('replace')

  const visibleFrames = useMemo<FrameAssetItem[]>(() => {
    if (activeTab === 'recent') {
      const map = new Map(ALL_FRAME_ASSETS.map((f) => [f.id, f]))
      return recentIds.map((id) => map.get(id)).filter(Boolean) as FrameAssetItem[]
    }
    return ALL_FRAME_ASSETS.filter((f) => f.category === activeTab)
  }, [activeTab, recentIds])

  const handlePick = (item: FrameAssetItem) => {
    setRecentIds(pushRecentFrameId(item.id))
    onSelectFrame(item, hasSelectedFrame ? insertMode : 'add')
  }

  return (
    <div className="space-y-3">
      {/* Category Pills (Matching ProCCD Screenshots: 最近使用 | 拍立得 | 相机 | 多巴胺千禧 | 胶卷 | 圣诞 | 数码) */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
        <button
          onClick={() => setActiveTab('recent')}
          className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium transition ${
            activeTab === 'recent'
              ? 'border-[#292A27] bg-[#292A27] text-[#FAF8F3]'
              : 'border-[#E5E0D5] bg-[#FDFCF9] text-[#5E5A54] hover:border-[#292A27]/40'
          }`}
        >
          最近使用
        </button>
        {FRAME_CATEGORIES.map((cat) => {
          const active = activeTab === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                active
                  ? 'border-[#292A27] bg-[#292A27] text-[#FAF8F3]'
                  : 'border-[#E5E0D5] bg-[#FDFCF9] text-[#5E5A54] hover:border-[#292A27]/40'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* When a FrameLayer is already selected on canvas: switch in-place vs add another frame */}
      {hasSelectedFrame && (
        <div className="flex items-center justify-between gap-1.5 rounded-xl border border-[#DFD8CA] bg-[#F2EFE7] p-1 text-[11px]">
          <button
            onClick={() => setInsertMode('replace')}
            className={`flex-1 rounded-lg py-1 font-medium transition ${
              insertMode === 'replace'
                ? 'bg-[#292A27] text-[#FAF8F3]'
                : 'text-[#6A635B] hover:text-[#292A27]'
            }`}
          >
            替换当前边框（保留照片）
          </button>
          <button
            onClick={() => setInsertMode('add')}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-1 font-medium transition ${
              insertMode === 'add'
                ? 'bg-[#292A27] text-[#FAF8F3]'
                : 'text-[#6A635B] hover:text-[#292A27]'
            }`}
          >
            <Plus className="h-3 w-3" />
            新增边框
          </button>
        </div>
      )}

      {visibleFrames.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DFD8CA] bg-[#FAF8F3] py-8 text-center text-[11px] text-[#8E8A82]">
          还没有最近使用过的边框，点选上方分类挑一款吧 ✦
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {visibleFrames.map((item) => (
            <motion.button
              key={item.id}
              title={item.name}
              whileHover={JELLY_HOVER}
              whileTap={JELLY_TAP}
              onClick={() => handlePick(item)}
              className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-[#3E4045] bg-[#34363B] p-2.5 transition hover:border-[#C85A4B] hover:bg-[#3B3E44]"
            >
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.38)]"
              />
              {item.slots.length > 1 && (
                <span className="absolute right-1.5 top-1.5 rounded-full bg-black/65 px-1.5 py-0.5 font-mono-tech text-[9px] text-white/90">
                  {item.slots.length}格
                </span>
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
