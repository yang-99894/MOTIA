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
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => setActiveTab('recent')}
          className={`shrink-0 whitespace-nowrap px-2.5 py-1 text-[11px] ${
            activeTab === 'recent' ? 'key-chip is-on' : 'key-chip'
          }`}
        >
          最近使用
        </button>
        {FRAME_CATEGORIES.map((cat) => {
          const active = activeTab === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`shrink-0 whitespace-nowrap px-2.5 py-1 text-[11px] ${
                active ? 'key-chip is-on' : 'key-chip'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {hasSelectedFrame && (
        <div className="seg-track flex items-center justify-between gap-1 p-1 text-[11px]">
          <button
            type="button"
            onClick={() => setInsertMode('replace')}
            className={`flex-1 py-1 font-medium transition ${
              insertMode === 'replace' ? 'seg-on' : 'text-[#8E8E9A] hover:text-[#EAE8E3]'
            }`}
          >
            替换当前框
          </button>
          <button
            type="button"
            onClick={() => setInsertMode('add')}
            className={`inline-flex items-center justify-center gap-1 px-2.5 py-1 font-medium transition ${
              insertMode === 'add' ? 'seg-on' : 'text-[#8E8E9A] hover:text-[#EAE8E3]'
            }`}
          >
            <Plus className="h-3 w-3" />
            新增相框
          </button>
        </div>
      )}

      {visibleFrames.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#30303A] bg-[#1F1F25] py-8 text-center text-[11px] text-[#8E8E9A]">
          暂无最近使用的相框，点选上方分类挑一款吧
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {visibleFrames.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              title={item.name}
              whileHover={JELLY_HOVER}
              whileTap={JELLY_TAP}
              onClick={() => handlePick(item)}
              className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-[#2F2F38] bg-[#24242B] p-2.5 transition hover:border-[var(--accent)] hover:bg-[#2B2B33]"
            >
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
              />
              {item.slots.length > 1 && (
                <span className="absolute right-1.5 top-1.5 rounded-md bg-black/65 px-1.5 py-0.5 font-mono-tech text-[9px] text-white/90">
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
