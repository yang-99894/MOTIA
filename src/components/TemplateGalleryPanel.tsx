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
          <div className="pointer-events-none absolute inset-0 flex">
            {Array.from({ length: tpl.screens }).map((_, i) => (
              <div key={i} className="h-full flex-1 snap-start" />
            ))}
          </div>
        </div>
      </div>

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
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[14px] font-bold text-[#F5F2EB]">创作者模板</span>
          <span className="ml-1.5 text-[11px] text-[#7E7E8A]">
            {OFFICIAL_TEMPLATES.length} 套
          </span>
        </div>
        <button
          type="button"
          onClick={() => openShowcaseAt(activeTemplateId || undefined)}
          className="key inline-flex h-7 items-center gap-1 px-2.5 text-[11px]"
        >
          <Maximize2 className="h-3 w-3" />
          <span>广场</span>
        </button>
      </div>

      {/* Quick Photo Swap Banner once any template / photo slots exist on canvas */}
      {replaceableSlotCount > 0 && (
        <div className="space-y-2 rounded-xl border border-[#2D2D36] bg-[#202026] p-2.5">
          <div className="flex items-center justify-between text-[10px] text-[#8E8E9A]">
            <span className="font-semibold text-[#EAE8E3]">
              已含 {replaceableSlotCount} 个照片位
            </span>
            <span>保留全部装饰图层</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onTriggerBatchReplace}
              className="key-tinted inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] transition"
            >
              <ImagePlus className="h-3 w-3 shrink-0" />
              <span className="truncate">批量换我的图</span>
            </button>
            <button
              type="button"
              onClick={onClearToPlusSlots}
              className="key inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px]"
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
              className={`shrink-0 whitespace-nowrap px-2.5 py-1 text-[11.5px] ${
                active ? 'key-chip is-on' : 'key-chip'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* 2-Column Darkroom Gallery Masonry */}
      <div className="columns-2 gap-2.5 space-y-2.5">
        {filteredTemplates.map((tpl) => {
          const isCurrent = activeTemplateId === tpl.id
          return (
            <div
              key={tpl.id}
              onClick={() => onApplyTemplate(tpl, false)}
              className={`group break-inside-avoid cursor-pointer overflow-hidden rounded-[10px] border bg-[#212126] transition ${
                isCurrent
                  ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40'
                  : 'border-[#2E2E37] hover:border-[#4A4A57]'
              }`}
            >
              {/* Rendered Template Cover */}
              <div className="relative overflow-hidden bg-[#18181C]">
                <img
                  src={tpl.previewUrl}
                  alt={tpl.name}
                  loading="lazy"
                  className="block w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />

                {/* Subtle top-left zoom-to-gallery trigger on hover */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openShowcaseAt(tpl.id)
                  }}
                  title="大图预览"
                  className="absolute left-1.5 top-1.5 hidden h-6 w-6 items-center justify-center rounded-md bg-black/60 text-white/90 backdrop-blur-xs transition hover:bg-black/85 group-hover:flex"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>

                {tpl.screens > 1 && (
                  <>
                    <span className="absolute right-1.5 top-1.5 rounded-md bg-black/70 px-1.5 py-0.5 font-mono-tech text-[9px] font-medium text-white/90 backdrop-blur-xs">
                      {tpl.screens}屏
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

              {/* Quiet Editorial Card Footer (no loud repeated pink pills!) */}
              <div className="flex items-center justify-between gap-1.5 px-2 py-1.5">
                <span className="truncate text-[11px] font-medium text-[#EAE8E3]">
                  {tpl.name}
                </span>
                <span className="shrink-0 font-mono-tech text-[9.5px] text-[#8A8A96]">
                  {tpl.ratio}·{tpl.photoCount}图
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Full-Screen Immersive Creator Template Showcase Modal */}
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
                <div className="mx-auto flex w-full max-w-2xl shrink-0 items-center justify-between px-4 pb-2.5 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setShowcaseOpen(false)}
                    className="key inline-flex h-8 items-center gap-1 px-2.5 text-xs"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>返回暗房</span>
                  </button>

                  <div className="text-sm font-bold tracking-wide text-white">
                    创作者模板广场
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-[#D4D4DC]">
                    <Sparkles className="h-2.5 w-2.5" />
                    免费无水印
                  </span>
                </div>

                <div className="no-scrollbar mx-auto flex w-full max-w-2xl shrink-0 items-center gap-2 overflow-x-auto px-4 pb-3 pt-1">
                  {TEMPLATE_CATEGORIES.map((cat) => {
                    const active = category === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`shrink-0 whitespace-nowrap px-3 py-1 text-xs ${
                          active ? 'key-chip is-on' : 'key-chip'
                        }`}
                      >
                        {cat.label}
                      </button>
                    )
                  })}
                </div>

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
                        className="overflow-hidden rounded-2xl border border-[#2C2C34] bg-[#18181C] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      >
                        <PanoramaPreviewCard tpl={tpl} />

                        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-white">
                              {tpl.name}
                            </div>
                            <div className="mt-1 flex items-center gap-2 font-mono-tech text-[11px] text-[#8E8E9A]">
                              <span>{tpl.code}</span>
                              <span>·</span>
                              <span>{tpl.ratio}</span>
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
                              className="key inline-flex h-8 items-center gap-1 px-3 text-xs"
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
                              className="key key-accent inline-flex h-8 items-center gap-1.5 px-4 text-xs"
                            >
                              <ArrowDownToLine className="h-3.5 w-3.5" />
                              <span>套用此模板</span>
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
