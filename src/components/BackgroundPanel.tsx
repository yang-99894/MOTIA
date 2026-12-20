import React, { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  Check,
  ImagePlus,
  Pipette,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react'
import type { BackgroundConfig, GradientDirection } from '../types'
import {
  GRADIENT_PRESETS,
  MATERIAL_PRESETS,
  SOLID_COLORS,
  getMaterialThumbnail,
  gradientToCss,
} from '../assets/backgroundLibrary'
import { readFileAsDataURL } from '../utils/storage'

interface BackgroundPanelProps {
  value: BackgroundConfig
  onChange: (next: BackgroundConfig) => void
}

type BgTab = 'custom' | 'solid' | 'gradient' | 'material'

const DIRECTIONS: { id: GradientDirection; label: string; css: string }[] = [
  { id: 'to-bottom', label: '上下', css: 'linear-gradient(to bottom, #FFFFFF, #2B2B2B)' },
  { id: 'to-bottom-right', label: '左上右下', css: 'linear-gradient(135deg, #FFFFFF, #2B2B2B)' },
  { id: 'to-bottom-left', label: '右上左下', css: 'linear-gradient(225deg, #FFFFFF, #2B2B2B)' },
  { id: 'to-right', label: '左右', css: 'linear-gradient(to right, #FFFFFF, #2B2B2B)' },
  {
    id: 'conic',
    label: '炫光',
    css: 'conic-gradient(from 90deg, #FFFFFF 0%, #2B2B2B 50%, #FFFFFF 100%)',
  },
]

export const BackgroundPanel: React.FC<BackgroundPanelProps> = ({ value, onChange }) => {
  const [tab, setTab] = useState<BgTab>(value.mode || 'solid')
  const [editingCustomGradient, setEditingCustomGradient] = useState(false)

  const currentSolid = value.solidColor || '#F2EFE7'
  const currentGrad = value.gradient || {
    color1: '#0A8577',
    color2: '#FAD4E1',
    direction: 'to-bottom' as GradientDirection,
    transition: 80,
  }

  // Generate material thumbnails lazily once when Material tab is opened
  const materialThumbs = useMemo(() => {
    if (tab !== 'material') return new Map<string, string>()
    const map = new Map<string, string>()
    for (const m of MATERIAL_PRESETS) {
      map.set(m.id, getMaterialThumbnail(m.id))
    }
    return map
  }, [tab])

  const pickWithEyeDropper = async (onPicked: (hex: string) => void) => {
    const win = window as unknown as {
      EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
    }
    if (win.EyeDropper) {
      try {
        const dropper = new win.EyeDropper()
        const res = await dropper.open()
        if (res?.sRGBHex) onPicked(res.sRGBHex)
        return
      } catch {
        // User cancelled eyedropper
        return
      }
    }
    // Fallback: trigger hidden native color picker
    const input = document.createElement('input')
    input.type = 'color'
    input.value = currentSolid
    input.oninput = (ev) => onPicked((ev.target as HTMLInputElement).value)
    input.click()
  }

  const handleUploadCustomImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await readFileAsDataURL(file)
    onChange({
      ...value,
      mode: 'custom',
      customImageUrl: url,
      customBlur: value.customBlur ?? 0,
    })
    e.target.value = ''
  }

  return (
    <div className="space-y-3.5">
      {/* 4-Tab Pill Header: 自定义 | 纯色 | 渐变色 | 材质 */}
      <div className="flex items-center gap-1 rounded-full border border-[#E5E0D5] bg-[#F2EFE7] p-1">
        {(
          [
            ['custom', '自定义'],
            ['solid', '纯色'],
            ['gradient', '渐变色'],
            ['material', '材质'],
          ] as [BgTab, string][]
        ).map(([id, label]) => {
          const active = tab === id
          return (
            <button
              key={id}
              onClick={() => {
                setTab(id)
                setEditingCustomGradient(false)
              }}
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

      {/* =========================================================
          TAB 1: 自定义图片背景
         ========================================================= */}
      {tab === 'custom' && (
        <div className="space-y-3.5">
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#C7BFB0] bg-[#FDFCF9] px-3 py-6 text-center transition hover:border-[#292A27]">
            <ImagePlus className="h-5 w-5 text-[#292A27]" />
            <span className="text-xs font-medium text-[#292A27]">上传自定义背景图片</span>
            <span className="font-mono-tech text-[10px] text-[#8E8A82]">
              JPG / PNG / WEBP · 自动铺满画布
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUploadCustomImage}
            />
          </label>

          {value.customImageUrl && (
            <div className="space-y-3 rounded-2xl border border-[#E5E0D5] bg-[#FDFCF9] p-3">
              <div className="flex items-center gap-3">
                <img
                  src={value.customImageUrl}
                  alt="自定义底图"
                  className="h-14 w-14 rounded-xl border border-black/10 object-cover"
                  style={{ filter: value.customBlur ? `blur(${Math.min(6, value.customBlur / 4)}px)` : undefined }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#292A27]">当前自定义背景</div>
                  <button
                    onClick={() =>
                      onChange({ ...value, mode: 'custom', customImageUrl: value.customImageUrl })
                    }
                    className="mt-0.5 text-[10px] text-[#5B82C4] hover:underline"
                  >
                    应用到画布
                  </button>
                </div>
                <button
                  onClick={() =>
                    onChange({
                      mode: 'solid',
                      solidColor: '#F2EFE7',
                      customImageUrl: undefined,
                      customBlur: 0,
                    })
                  }
                  title="移除背景图"
                  className="rounded-full p-1.5 text-[#C85A4B] hover:bg-[#F7E5E2]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] text-[#5A534B]">
                  <span>背景模糊度（氛围虚化）</span>
                  <span className="font-mono-tech">{value.customBlur || 0}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={value.customBlur || 0}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      mode: 'custom',
                      customBlur: Number(e.target.value),
                    })
                  }
                  className="studio-slider w-full"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          TAB 2: 纯色（自定义方案：吸管 + 彩虹色盘 | 配色方案：54 色圆点）
         ========================================================= */}
      {tab === 'solid' && (
        <div className="space-y-4">
          {/* 自定义方案 */}
          <div>
            <div className="mb-2 text-[11px] font-semibold text-[#5A534B]">自定义方案</div>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  pickWithEyeDropper((hex) =>
                    onChange({ ...value, mode: 'solid', solidColor: hex })
                  )
                }
                title="吸管取色"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D2C5] bg-[#FDFCF9] text-[#292A27] shadow-2xs transition hover:border-[#292A27]"
              >
                <Pipette className="h-4 w-4" />
              </button>

              <label
                title="色盘自定义取色"
                className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 shadow-2xs transition hover:scale-105"
                style={{
                  background:
                    'conic-gradient(from 0deg, #ff3b30, #ffcc00, #34c759, #00c7be, #007aff, #af52de, #ff2d55, #ff3b30)',
                }}
              >
                <span className="h-3.5 w-3.5 rounded-full bg-white/80 blur-[2px]" />
                <input
                  type="color"
                  value={currentSolid}
                  onChange={(e) =>
                    onChange({ ...value, mode: 'solid', solidColor: e.target.value })
                  }
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>

              <span className="font-mono-tech text-[11px] uppercase text-[#7A7268]">
                {currentSolid}
              </span>
            </div>
          </div>

          {/* 配色方案（6列圆形色卡） */}
          <div>
            <div className="mb-2 text-[11px] font-semibold text-[#5A534B]">配色方案</div>
            <div className="grid grid-cols-6 gap-2.5">
              {SOLID_COLORS.map((c) => {
                const active =
                  value.mode === 'solid' &&
                  value.solidColor?.toLowerCase() === c.hex.toLowerCase()
                return (
                  <button
                    key={c.hex}
                    title={c.name}
                    onClick={() => onChange({ ...value, mode: 'solid', solidColor: c.hex })}
                    className={`aspect-square w-full rounded-full border transition ${
                      active
                        ? 'scale-108 border-2 border-[#E2B53B] ring-2 ring-[#292A27]/15'
                        : 'border-black/12 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 3: 渐变色（12 款预设 + 完整自定义渐变色编辑器）
         ========================================================= */}
      {tab === 'gradient' && (
        <div className="space-y-3.5">
          {!editingCustomGradient ? (
            <>
              <button
                onClick={() => {
                  setEditingCustomGradient(true)
                  onChange({ ...value, mode: 'gradient', gradient: currentGrad })
                }}
                className="flex w-full items-center justify-between rounded-xl border border-[#DFD7C9] bg-[#FDFCF9] px-3 py-2 text-xs font-medium text-[#292A27] transition hover:border-[#292A27]"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{
                      background: gradientToCss(
                        currentGrad.color1,
                        currentGrad.color2,
                        currentGrad.direction,
                        currentGrad.transition
                      ),
                    }}
                  />
                  自定义渐变色（调颜色 / 方向 / 过渡）
                </span>
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#7A7268]" />
              </button>

              <div className="grid grid-cols-4 gap-2">
                {GRADIENT_PRESETS.map((g) => {
                  const active =
                    value.mode === 'gradient' &&
                    value.gradient?.color1.toLowerCase() === g.color1.toLowerCase() &&
                    value.gradient?.color2.toLowerCase() === g.color2.toLowerCase()
                  return (
                    <button
                      key={g.id}
                      title={g.name}
                      onClick={() =>
                        onChange({
                          ...value,
                          mode: 'gradient',
                          gradient: {
                            color1: g.color1,
                            color2: g.color2,
                            direction: g.direction,
                            transition: g.transition,
                          },
                        })
                      }
                      className={`relative aspect-square w-full rounded-xl border transition ${
                        active
                          ? 'border-2 border-[#292A27] shadow-sm'
                          : 'border-black/10 hover:scale-[1.03]'
                      }`}
                      style={{
                        background: gradientToCss(g.color1, g.color2, g.direction, g.transition),
                      }}
                    >
                      {active && (
                        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#8AD638] text-[#1E1B18] shadow-xs">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            /* Custom Gradient Editor (Matching screenshots 6-9!) */
            <div className="space-y-4 rounded-2xl border border-[#E5E0D5] bg-[#FDFCF9] p-3.5">
              <div className="flex items-center justify-between border-b border-[#EAE2D6] pb-2">
                <span className="text-xs font-semibold text-[#292A27]">自定义渐变色</span>
                <button
                  onClick={() => setEditingCustomGradient(false)}
                  className="rounded-full bg-[#F2EFE7] px-2.5 py-0.5 text-[11px] font-medium text-[#292A27]"
                >
                  返回预设
                </button>
              </div>

              {/* 颜色组合 + 一键互换 */}
              <div className="flex items-center justify-between gap-2">
                <span className="shrink-0 text-[11px] font-medium text-[#5A534B]">颜色组合</span>
                <div className="flex items-center gap-2">
                  <label
                    className="relative flex h-9 w-16 cursor-pointer items-center justify-center rounded-lg border border-black/12 shadow-2xs"
                    style={{ backgroundColor: currentGrad.color1 }}
                  >
                    <Pipette className="h-3.5 w-3.5 text-white drop-shadow-xs" />
                    <input
                      type="color"
                      value={currentGrad.color1}
                      onChange={(e) =>
                        onChange({
                          ...value,
                          mode: 'gradient',
                          gradient: { ...currentGrad, color1: e.target.value },
                        })
                      }
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>

                  <button
                    onClick={() =>
                      onChange({
                        ...value,
                        mode: 'gradient',
                        gradient: {
                          ...currentGrad,
                          color1: currentGrad.color2,
                          color2: currentGrad.color1,
                        },
                      })
                    }
                    title="互换两个颜色"
                    className="rounded-full p-1.5 text-[#5A534B] transition hover:bg-[#F2EFE7] hover:text-[#292A27]"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>

                  <label
                    className="relative flex h-9 w-16 cursor-pointer items-center justify-center rounded-lg border border-black/12 shadow-2xs"
                    style={{ backgroundColor: currentGrad.color2 }}
                  >
                    <Pipette className="h-3.5 w-3.5 text-white drop-shadow-xs" />
                    <input
                      type="color"
                      value={currentGrad.color2}
                      onChange={(e) =>
                        onChange({
                          ...value,
                          mode: 'gradient',
                          gradient: { ...currentGrad, color2: e.target.value },
                        })
                      }
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>
                </div>
              </div>

              {/* 渐变方向（5种方向可视化选块） */}
              <div>
                <div className="mb-2 text-[11px] font-medium text-[#5A534B]">渐变方向</div>
                <div className="grid grid-cols-5 gap-2">
                  {DIRECTIONS.map((dir) => {
                    const active = currentGrad.direction === dir.id
                    return (
                      <button
                        key={dir.id}
                        title={dir.label}
                        onClick={() =>
                          onChange({
                            ...value,
                            mode: 'gradient',
                            gradient: { ...currentGrad, direction: dir.id },
                          })
                        }
                        className={`relative aspect-square w-full rounded-lg border transition ${
                          active ? 'border-2 border-[#292A27]' : 'border-black/12'
                        }`}
                        style={{ background: dir.css }}
                      >
                        {active && (
                          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#8AD638] text-[#1E1B18] shadow-xs">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 渐变过渡滑块 */}
              <div>
                <div className="mb-1.5 flex justify-between text-[11px] text-[#5A534B]">
                  <span>渐变过渡</span>
                  <span className="font-mono-tech">{currentGrad.transition}</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={currentGrad.transition}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      mode: 'gradient',
                      gradient: { ...currentGrad, transition: Number(e.target.value) },
                    })
                  }
                  className="studio-slider w-full"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          TAB 4: 材质（42 款高清纸张 / 格纹 / 竖条纹 / 胶片 / 闪粉 / 波点）
         ========================================================= */}
      {tab === 'material' && (
        <div className="grid grid-cols-4 gap-2">
          {MATERIAL_PRESETS.map((m) => {
            const active = value.mode === 'material' && value.materialId === m.id
            const thumb = materialThumbs.get(m.id)
            return (
              <button
                key={m.id}
                title={m.name}
                onClick={() => onChange({ ...value, mode: 'material', materialId: m.id })}
                className={`group relative aspect-square w-full overflow-hidden rounded-xl border transition ${
                  active
                    ? 'border-2 border-[#292A27] shadow-sm'
                    : 'border-black/10 hover:scale-[1.03]'
                }`}
              >
                {thumb && (
                  <img
                    src={thumb}
                    alt={m.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                )}
                {active && (
                  <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#8AD638] text-[#1E1B18] shadow-xs">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
