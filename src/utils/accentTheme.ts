export interface AccentPreset {
  id: string
  label: string
  color: string
  ink: string
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'peach', label: '蜜桃', color: '#F5B7C6', ink: '#8E2F45' },
  { id: 'butter', label: '奶油', color: '#F6DE8D', ink: '#7A5A12' },
  { id: 'mint', label: '薄荷', color: '#B9E0C8', ink: '#245C3D' },
  { id: 'sky', label: '天空', color: '#B7D3F2', ink: '#1F4E86' },
  { id: 'lavender', label: '薰衣草', color: '#CDBDF0', ink: '#4B3593' },
  { id: 'tomato', label: '番茄', color: '#E9735F', ink: '#FFFFFF' },
]

const STORAGE_KEY = 'motia-accent'

const hexToRgb = (hex: string) => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

/** Pick a readable text color for a custom accent: white on dark fills, deep same-hue ink on light fills. */
export const deriveAccentInk = (hex: string) => {
  const { r, g, b } = hexToRgb(hex)
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  if (lum < 0.62) return '#FFFFFF'
  const k = 0.42
  const toHex = (v: number) => Math.round(v * k).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export const applyAccent = (color: string, ink?: string) => {
  const root = document.documentElement
  root.style.setProperty('--accent', color)
  root.style.setProperty('--accent-ink', ink || deriveAccentInk(color))
}

export const loadAccent = (): { color: string; ink: string } => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.color) return { color: parsed.color, ink: parsed.ink || deriveAccentInk(parsed.color) }
    }
  } catch {
    // ignore
  }
  return { color: ACCENT_PRESETS[0].color, ink: ACCENT_PRESETS[0].ink }
}

export const saveAccent = (color: string, ink?: string) => {
  const finalInk = ink || deriveAccentInk(color)
  applyAccent(color, finalInk)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ color, ink: finalInk }))
  } catch {
    // ignore
  }
}

export const initAccent = () => {
  const { color, ink } = loadAccent()
  applyAccent(color, ink)
}
