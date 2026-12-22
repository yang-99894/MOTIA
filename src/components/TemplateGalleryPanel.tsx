import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownToLine,
  ChevronLeft,
  Columns3,
  ImagePlus,
  Maximize2,
  Plus,
  Sparkles,
} from 'lucide-react'
import {
  OFFICIAL_TEMPLATES,
  TEMPLATE_CATEGORIES,
  type CollageTemplate,
  type TemplateCategoryId,
} from '../assets/templates'
import { SPRING_SNAPPY } from '../utils/motion'

interface TemplateGalleryPanelProps {
  activeTemplateId?: string | null
  replaceableSlotCount: number
  onApplyTemplate: (tpl: CollageTemplate, emptySlots?: boolean) => void
  onTriggerBatchReplace: () => void
  onClearToPlusSlots: () => void
}

const fullSpreadUrl = (id: string) =>
  `${import.meta.env.BASE_URL}assets/template-previews/${id}-full.webp`

const PanoramaPreviewCard: React.FC<{
  tpl: CollageTemplate
}> = ({ tpl }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [page, setPage] = useState(0)

  if (tpl.screens <= 1) {
    return (
      <div className="relative w-full overflow-hidden bg-[#1B1B1E]">
        <img
          src={tpl.previewUrl}
          alt={tpl.name}
          loading="lazy"
          className="block w-full object-cover"
        />
      </div>
    )
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || el.clientWidth === 0) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    setPage(Math.max(0, Math.min(tpl.screens - 1, idx)))
  }

  const jumpToScreen = (idx: number) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' })
    setPage(idx)
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#1B1B1E]">
      <div className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono-tech text-[10px] text-white/90 backdrop-blur-sm">
        <Columns3 className="h-3 w-3" />
        <span>左右滑动 · {page + 1}/{tpl.screens}屏无缝长卷</span>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        <div
          className="relative flex shrink-0"
          style={{ width: `${tpl.screens * 100}%` }}
        >
          <img
            src={fullSpreadUrl(tpl.id)}
            alt={tpl.name}
            loading="lazy"
            className="block h-auto w-full select-none object-cover"
          />
          {/* Invisible snap targets for each screen */}
          <div className="pointer-events-none absolute inset-0 flex">
            {Array.from({ length: tpl.screens }).map((_, i) => (
              <div key={i} className="h-full flex-1 snap-start" />
            ))}
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 backdrop-blur-xs">
        {Array.from({ length: tpl.screens }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => jumpToScreen(i)}
            aria-label={`第 ${i + 1} 屏`}
            className={`h-1.5 rounded-full transition-all ${
              page === i ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export const TemplateGalleryPanel: React.FC<TemplateGalleryPanelProps> = ({
  activeTemplateId,
  replaceableSlotCount,
  onApplyTemplate,
  onTriggerBatchReplace,
  onClearToPlusSlots,
}) => {
  const [category, setCategory] = useState<TemplateCategoryId>('all')
  const [showcaseOpen, setShowcaseOpen] = useState(false)
  const [focusedTplId, setFocusedTplId] = useState<string | null>(null)
  const modalCardRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const filteredTemplates = useMemo(() => {
    if (category === 'all') return OFFICIAL_TEMPLATES
    if (category === 'scroll') return OFFICIAL_TEMPLATES.filter((t) => t.screens > 1)
    return OFFICIAL_TEMPLATES.filter((t) => t.category === category)
  }, [category])

  useEffect(() => {
    if (!showcaseOpen || !focusedTplId) return
    const timer = window.setTimeout(() => {
      const node = modalCardRefs.current[focusedTplId]
      node?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [showcaseOpen, focusedTplId])

  const openShowcaseAt = (tplId?: string) => {
    setFocusedTplId(tplId || null)
    setShowcaseOpen(true)
  }

  return (
    <div className="space-y-3">
      {/* Header Row */}
      <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-2">
        <div>
          <span className="font-serif-sc text-sm font-bold text-[#292A27]">创作者模板</span>
          <span className="ml-1.5 font-mono-tech text-[10px] text-[#8A8177]">
            {OFFICIAL_TEMPLATES.length} 套精装
          </span>
        </div>
        <button
          type="button"
          onClick={() => openShowcaseAt(activeTemplateId || undefined)}
          className="inline-flex items-center gap-1 rounded-full bg-[#292A27] px-2.5 py-1 text-[10px] font-medium text-[#FAF8F3] shadow-xs transition hover:bg-[#3D3E3A]"
        >
          <Maximize2 className="h-2.5 w-2.5" />
          <span>大图广场</span>
        </button>
      </div>

      {/* Quick Photo Swap Banner once any template / photo slots exist on canvas */}
      {replaceableSlotCount > 0 && (
        <div className="space-y-1.5 rounded-xl border border-[#DFD5C5] bg-[#F7F3EA] p-2.5">
          <div className="flex items-center justify-between text-[10px] text-[#6E665D]">
            <span className="font-semibold text-[#292A27]">
              当前画布含 {replaceableSlotCount} 个照片位
            </span>
            <span>保留全部贴纸与排版</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onTriggerBatchReplace}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#292A27] px-2 py-1.5 text-[11px] font-medium text-[#FAF8F3] transition hover:bg-[#3D3E3A]"
            >
              <ImagePlus className="h-3 w-3 shrink-0" />
              <span className="truncate">批量换我的图</span>
            </button>
            <button
              type="button"
              onClick={onClearToPlusSlots}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#D4CBBBE0] bg-[#FDFCF9] px-2 py-1.5 text-[11px] font-medium text-[#3C3630] transition hover:border-[#292A27]"
            >
              <Plus className="h-3 w-3 shrink-0" />
              <span className="truncate">变空白 + 框</span>
            </button>
          </div>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {TEMPLATE_CATEGORIES.map((cat) => {
          const active = category === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                active
                  ? 'bg-[#292A27] text-[#FAF8F3]'
                  : 'border border-[#E2DACB] bg-[#FDFCF9] text-[#5E574F] hover:border-[#292A27]'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* 2-Column Editorial Waterfall / Masonry Grid (ProCCD Creator Gallery Style) */}
      <div className="columns-2 gap-2.5 space-y-2.5">
        {filteredTemplates.map((tpl) => {
          const isCurrent = activeTemplateId === tpl.id
          return (
            <div
              key={tpl.id}
              className={`group break-inside-avoid overflow-hidden rounded-xl border bg-[#19191C] text-[#F5F2EB] shadow-sm transition ${
                isCurrent
                  ? 'border-[#C85A4B] ring-1 ring-[#C85A4B]'
                  : 'border-[#2B2B30] hover:border-[#52525B]'
              }`}
            >
              {/* Rendered Template Cover */}
              <div
                onClick={() => openShowcaseAt(tpl.id)}
                className="relative cursor-pointer overflow-hidden bg-[#222226]"
                title="点击查看高清大图与跨屏预览"
              >
                <img
                  src={tpl.previewUrl}
                  alt={tpl.name}
                  loading="lazy"
                  className="block w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />

                {tpl.screens > 1 && (
                  <>
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-black/70 px-1.5 py-0.5 font-mono-tech text-[9px] font-semibold text-white backdrop-blur-xs">
                      {tpl.screens}屏长卷
                    </span>
                    <div className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/45 px-1.5 py-0.5">
                      {Array.from({ length: tpl.screens }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1 w-1 rounded-full ${
                            idx === 0 ? 'bg-white' : 'bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Card Metadata + 1-Click Use */}
              <div className="space-y-1.5 p-2">
                <div className="truncate text-[11px] font-medium text-[#F4F1EA]">
                  {tpl.name}
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate font-mono-tech text-[9px] text-[#A1A1AA]">
                    {tpl.code} · {tpl.ratio} · {tpl.photoCount}图
                  </span>
                  <button
                    type="button"
                    onClick={() => onApplyTemplate(tpl, false)}
                    className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white transition hover:bg-white hover:text-[#18181B]"
                  >
                    <ArrowDownToLine className="h-2.5 w-2.5" />
                    <span>使用</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Full-Screen Immersive Creator Template Showcase Modal (Matches ProCCD Feed 1:1, 100% Free) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showcaseOpen && (
              <motion.div
                key="creator-template-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-50 flex flex-col bg-[#111113] text-[#F5F2EB]"
              >
                {/* Top Dark Studio Navigation Bar */}
                <div className="mx-auto flex w-full max-w-2xl shrink-0 items-center justify-between px-4 pb-2.5 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setShowcaseOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-[#A1A1AA] transition hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>返回工作台</span>
                  </button>

                  <div className="font-serif-sc text-base font-bold tracking-wide text-white">
                    创作者模板
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                    <Sparkles className="h-2.5 w-2.5" />
                    全站免费
                  </span>
                </div>

                {/* Editorial Double-Dash Divider (= = = = =) */}
                <div
                  aria-hidden="true"
                  className="mx-auto w-full max-w-2xl shrink-0 overflow-hidden px-4 pb-2 text-center font-mono-tech text-[10px] tracking-[0.45em] text-white/20 select-none"
                >
                  = = = = = = = = = = = = = = = = = = = = = = = = = =
                </div>

                {/* Category Filter Bar inside Modal */}
                <div className="mx-auto flex w-full max-w-2xl shrink-0 items-center gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
                  {TEMPLATE_CATEGORIES.map((cat) => {
                    const active = category === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-medium transition ${
                          active
                            ? 'bg-white text-[#121214]'
                            : 'border border-white/15 bg-white/5 text-[#B4B4BE] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {cat.label}
                      </button>
                    )
                  })}
                </div>

                {/* Scrollable Full-Bleed Editorial Feed */}
                <div className="studio-scroll flex-1 overflow-y-auto pb-12">
                  <div className="mx-auto max-w-xl space-y-8 px-3 sm:px-4">
                    {filteredTemplates.map((tpl) => (
                      <motion.div
                        key={tpl.id}
                        ref={(el) => {
                          modalCardRefs.current[tpl.id] = el
                        }}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={SPRING_SNAPPY}
                        className="overflow-hidden rounded-2xl border border-white/10 bg-[#18181B] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                      >
                        {/* Artwork (Single or Swipeable Multi-Screen Panorama) */}
                        <PanoramaPreviewCard tpl={tpl} />

                        {/* Creator Metadata & Action Row (Exact ProCCD Feed Footer) */}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/12 font-editorial text-[11px] font-bold text-white italic">
                                M
                              </span>
                              <span className="truncate text-xs font-semibold text-white">
                                {tpl.name}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center gap-2.5 font-mono-tech text-[11px] text-[#9CA3AF]">
                              <span>{tpl.code}</span>
                              <span>·</span>
                              <span>比例 {tpl.ratio}</span>
                              <span>·</span>
                              <span>{tpl.photoCount} 张照片位</span>
                              <span>·</span>
                              <span>{tpl.screens} 屏</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onApplyTemplate(tpl, true)
                                setShowcaseOpen(false)
                              }}
                              title="套用模板并将所有照片位变为空白 + 号，方便逐一点选填图"
                              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition hover:border-white/45 hover:bg-white/10"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>空框套用</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onApplyTemplate(tpl, false)
                                setShowcaseOpen(false)
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white px-4 py-1.5 text-xs font-semibold text-[#121214] shadow-sm transition hover:bg-[#F4EFE6]"
                            >
                              <ArrowDownToLine className="h-3.5 w-3.5" />
                              <span>使用</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
