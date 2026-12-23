import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { ACCENT_PRESETS, loadAccent, saveAccent } from '../utils/accentTheme'
import { SPRING_SNAPPY } from '../utils/motion'

export const AccentPicker: React.FC = () => {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(() => loadAccent().color)
  const wrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [open])

  const pick = (color: string, ink?: string) => {
    saveAccent(color, ink)
    setCurrent(color)
  }

  const isPreset = ACCENT_PRESETS.some((p) => p.color.toLowerCase() === current.toLowerCase())

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title="切换工作台主题点缀色"
        className="key inline-flex h-8 items-center gap-1.5 px-2.5 text-xs"
      >
        <span
          className="h-3 w-3 rounded-full border border-black/30"
          style={{ backgroundColor: current }}
        />
        <span className="hidden sm:inline">主题色</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="floating-studio-panel absolute right-0 top-10 z-50 w-[236px] p-3.5"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#EAE8E3]">暗房点缀色</span>
              <span className="font-mono-tech text-[10px] text-[#7E7E8A]">ACCENT</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {ACCENT_PRESETS.map((p) => {
                const on = p.color.toLowerCase() === current.toLowerCase()
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => pick(p.color, p.ink)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                        on
                          ? 'border-white ring-1 ring-white/50'
                          : 'border-white/15 hover:border-white/35'
                      }`}
                      style={{ backgroundColor: p.color }}
                    >
                      {on && <Check className="h-3.5 w-3.5" style={{ color: p.ink }} />}
                    </span>
                    <span className="text-[10px] text-[#9A9AA6]">{p.label}</span>
                  </button>
                )
              })}
              <label className="flex cursor-pointer flex-col items-center gap-1">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                    !isPreset ? 'border-white ring-1 ring-white/50' : 'border-white/15'
                  }`}
                  style={{
                    background: isPreset
                      ? 'conic-gradient(#F2B8C6,#E6C885,#9AD6BE,#9EC5EC,#C4B3EE,#F2B8C6)'
                      : current,
                  }}
                />
                <span className="text-[10px] text-[#9A9AA6]">自定义</span>
                <input
                  type="color"
                  value={current}
                  onChange={(e) => pick(e.target.value)}
                  className="sr-only"
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
