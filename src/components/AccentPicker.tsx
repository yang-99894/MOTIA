import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { ACCENT_PRESETS, loadAccent, saveAccent } from '../utils/accentTheme'
import { SPRING_SNAPPY } from '../utils/motion'

const dotBg = (color: string) =>
  `radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1.3px) 0 0 / 6px 6px, ${color}`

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
        title="换个心情色"
        className="key flex h-8 w-8 items-center justify-center"
      >
        <span
          className="h-3.5 w-3.5 rounded-full border-[1.5px] border-[#2A2A2E]"
          style={{ background: current }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="floating-studio-panel absolute right-0 top-10 z-50 w-[244px] overflow-hidden"
          >
            <div className="win-bar">
              <span>♥ color.exe</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="win-dot text-[9px] leading-none"
                aria-label="关闭"
              >
                ×
              </button>
            </div>
            <div className="p-3">
              <div className="mb-2.5 text-[11px] font-bold text-[#5A534B]">换个心情色</div>
              <div className="grid grid-cols-4 gap-x-2 gap-y-2.5">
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
                        className="flex h-9 w-9 items-center justify-center rounded-[10px] border-[1.5px] border-[#2A2A2E] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.9),0_2px_0_#2A2A2E] transition active:translate-y-0.5"
                        style={{
                          background: dotBg(p.color),
                          outline: on ? '2.5px solid #2A2A2E' : 'none',
                          outlineOffset: 2,
                        }}
                      >
                        {on && <Check className="h-4 w-4" style={{ color: p.ink }} />}
                      </span>
                      <span className="text-[10px] text-[#7A7268]">{p.label}</span>
                    </button>
                  )
                })}
                <label className="flex cursor-pointer flex-col items-center gap-1">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border-[1.5px] border-[#2A2A2E] shadow-[0_2px_0_#2A2A2E]"
                    style={{
                      background: isPreset
                        ? 'conic-gradient(#F5B7C6,#F6DE8D,#B9E0C8,#B7D3F2,#CDBDF0,#F5B7C6)'
                        : dotBg(current),
                      outline: !isPreset ? '2.5px solid #2A2A2E' : 'none',
                      outlineOffset: 2,
                    }}
                  />
                  <span className="text-[10px] text-[#7A7268]">自定义</span>
                  <input
                    type="color"
                    value={current}
                    onChange={(e) => pick(e.target.value)}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
