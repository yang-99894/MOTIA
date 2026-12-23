export interface AccentPreset {
  id: string
  label: string
  color: string
  ink: string
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'blush', label: '柔雾粉', color: '#F2B8C6', ink: '#261017' },
  { id: 'champagne', label: '香槟金', color: '#E6C885', ink: '#261D09' },
  { id: 'celadon', label: '青瓷绿', color: '#9AD6BE', ink: '#0E281E' },
  { id: 'glacier', label: '冰川蓝', color: '#9EC5EC', ink: '#0E2036' },
  { id: 'lilac', label: '暮色紫', color: '#C4B3EE', ink: '#1E1438' },
  { id: 'coral', label: '暖珊瑚', color: '#E79D88', ink: '#2A130D' },
]

const STORAGE_KEY = 'motia-darkroom-accent'

const hexToRgb = (hex: string) => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

export const deriveAccentInk = (hex: string) => {
  const { r, g, b } = hexToRgb(hex)
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  if (lum < 0.56) return '#FAF8F5'
  return '#1A181B'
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
      if (parsed?.color) {
        return { color: parsed.color, ink: parsed.ink || deriveAccentInk(parsed.color) }
      }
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
