import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { AppRoute } from '../types'
import { MotiaLogo } from '../components/MotiaLogo'
import { OFFICIAL_STICKERS } from '../assets/assetRegistry'
import {
  JELLY_HOVER,
  JELLY_TAP,
  SPRING_PAPER,
  SPRING_SNAPPY,
  floatingAmbient,
} from '../utils/motion'

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void
  projectCount: number
}

const FourPointStar: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 1 C12.8 8.5 15.5 11.2 23 12 C15.5 12.8 12.8 15.5 12 23 C11.2 15.5 8.5 12.8 1 12 C8.5 11.2 11.2 8.5 12 1 Z" />
  </svg>
)

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  projectCount,
}) => {
  const bowSticker = OFFICIAL_STICKERS.find((s) => s.id === 'decor-cream-bow')
  const tapeSticker = OFFICIAL_STICKERS.find((s) => s.id === 'tape-cream')
  const sparkleSticker = OFFICIAL_STICKERS.find((s) => s.id === 'decor-sparkle')

  return (
    <div className="sunlit-paper-desk relative min-h-screen w-full overflow-hidden text-[#292A27]">
      {/* Soft sunlit window atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-24 -top-24 h-[76vh] w-[52vw] rotate-[-16deg] opacity-45 blur-3xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,254,250,0.95) 0%, rgba(242,239,231,0.3) 55%, transparent 100%)',
          }}
        />
        <div
          className="absolute -right-16 top-16 h-[60vh] w-[42vw] rotate-[12deg] opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(169,201,208,0.45) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Top Brand Navigation */}
      <header className="relative z-20 mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-10">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center transition-opacity hover:opacity-85"
        >
          <MotiaLogo />
        </button>

        <nav className="hidden items-center gap-8 text-[13px] text-[#6C6B66] md:flex">
          <button
            onClick={() => onNavigate('home')}
            className="relative py-1 font-medium text-[#292A27]"
          >
            探索
            <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#292A27]" />
          </button>
          <button
            onClick={() => onNavigate('collage')}
            className="transition hover:text-[#292A27]"
          >
            拼贴工作台
          </button>
          <button
            onClick={() => onNavigate('punch')}
            className="transition hover:text-[#292A27]"
          >
            压花打孔器
          </button>
          <button
            onClick={() => onNavigate('card')}
            className="transition hover:text-[#292A27]"
          >
            双面小卡
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="transition hover:text-[#292A27]"
          >
            项目库{projectCount > 0 ? ` (${projectCount})` : ''}
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <FourPointStar className="hidden h-3.5 w-3.5 text-[#6C6B66] sm:block" />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('collage')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#292A27] px-4 py-2 text-xs font-medium text-[#FAF8F3] shadow-[0_6px_18px_rgba(41,42,39,0.18)] transition hover:bg-[#3E403B]"
          >
            <span>开始创作</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </header>

      {/* Main Living Scrapbook Hero */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-4 sm:px-10">
        <div className="flex flex-col items-center gap-8 lg:min-h-[500px] lg:flex-row lg:gap-4">
          {/* LEFT: MOTIA Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl flex-1"
          >
            {/* Delicate hand-drawn orbit & sparkle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 120"
              fill="none"
              className="pointer-events-none absolute -top-10 left-28 hidden w-60 opacity-55 sm:block"
            >
              <path
                d="M12 96 C46 38, 134 12, 224 22"
                stroke="#4A4A46"
                strokeWidth="1"
              />
            </svg>
            <motion.div
              animate={floatingAmbient(0.2, 4, 4.8)}
              className="pointer-events-none absolute -top-6 left-78 hidden text-[#292A27] sm:block"
            >
              <FourPointStar className="h-5 w-5" />
            </motion.div>

            <h1 className="font-editorial text-[54px] leading-[1.02] tracking-tight text-[#292A27] sm:text-[74px]">
              Make room
              <br />
              for <span className="italic">imagination.</span>
            </h1>

            <p className="mt-4 font-serif-sc text-lg text-[#43433E] sm:text-xl">
              一个让灵感自由生长的数字创意空间。
            </p>
            <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-[#6C6B66]">
              A playground for visual expression. 把日常瞬间拼成你的视觉故事——自由手帐、1~9 屏连图、压花打孔器与双面拍立得小卡。
            </p>

            {/* Official 6-color MOTIA Brand Swatch Strip */}
            <div className="mt-5 flex items-center gap-2">
              {[
                { hex: '#F2EFE7', label: 'Soft Canvas' },
                { hex: '#292A27', label: 'Ink Black' },
                { hex: '#A9B0AF', label: 'Sage Green' },
                { hex: '#D8A18D', label: 'Dusty Coral' },
                { hex: '#E8CD83', label: 'Butter Yellow' },
                { hex: '#A9C9D0', label: 'Powder Blue' },
              ].map((sw) => (
                <span
                  key={sw.hex}
                  title={`${sw.label} ${sw.hex}`}
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
              <span className="ml-1 font-mono-tech text-[10px] tracking-wider text-[#98958E]">
                MOTIA PALETTE
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                onClick={() => onNavigate('collage')}
                className="inline-flex items-center gap-2 rounded-full bg-[#292A27] px-6 py-3 text-sm font-medium text-[#FAF8F3] shadow-[0_10px_24px_rgba(41,42,39,0.2)] transition hover:bg-[#3E403B]"
              >
                <span>Start Creating · 开始创作</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* RIGHT: Richly Layered Interactive Living Scrapbook Collage */}
          <div className="relative flex min-h-[420px] w-full flex-1 items-center justify-center sm:min-h-[480px]">
            {/* 1. Large Torn Vellum / Kraft Paper Backdrop Sheet anchoring the spread */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 inset-y-4 rotate-[-11deg] bg-[#E8E1D3]/65 shadow-[inset_0_0_40px_rgba(255,254,250,0.6)]"
              style={{
                clipPath:
                  'polygon(3% 6%, 95% 2%, 98% 42%, 94% 94%, 6% 97%, 1% 52%)',
              }}
            />

            {/* 2. Sweeping hand-drawn editorial ink loop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 560 440"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            >
              <path
                d="M42 150 C16 260, 125 405, 340 392 C490 382, 540 245, 505 125"
                stroke="#4A4A46"
                strokeWidth="1"
              />
            </svg>

            {/* 3. Butter Yellow Organic Blob (#E8CD83) lower-left */}
            <motion.div
              animate={floatingAmbient(0.5, 5, 6.2)}
              className="pointer-events-none absolute bottom-10 left-4 h-40 w-36 rounded-[48%_52%_58%_42%/44%_56%_44%_56%] bg-[#E8CD83]/80 sm:left-8 sm:h-48 sm:w-42"
            />

            {/* 4. Vintage Monochrome Architecture Photo Strip tucked behind left edge */}
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={{ scale: 1.03, rotate: -13 }}
              transition={SPRING_PAPER}
              className="absolute left-6 top-16 z-10 w-32 cursor-grab -rotate-[11deg] overflow-hidden border border-[#DCD6C8] bg-[#D8D3C8] p-1 shadow-[0_14px_30px_rgba(41,42,39,0.16)] active:cursor-grabbing sm:left-10 sm:top-14 sm:w-40"
            >
              <img
                src={assetUrl('assets/hero/vintage-arch.jpg')}
                alt="Vintage monochrome architecture"
                draggable={false}
                className="aspect-[2/3] w-full object-cover grayscale contrast-105"
              />
            </motion.div>

            {/* 5. Vintage Dusty Coral Postmark Stamp peeking upper-left */}
            <motion.div
              animate={floatingAmbient(0.8, 3, 5.6)}
              className="pointer-events-none absolute left-4 top-6 z-20 -rotate-12 rounded-full border border-[#D8A18D] px-3 py-1.5 text-center text-[#B97B66] opacity-85 sm:left-8"
            >
              <div className="font-mono-tech text-[9px] font-bold tracking-widest">
                MOTIA · NO.16
              </div>
              <div className="font-mono-tech text-[7px] tracking-[0.2em]">VISUAL STUDIO</div>
            </motion.div>

            {/* 6. Back right: Sage Botanical Card */}
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={{ scale: 1.03, rotate: 9 }}
              transition={SPRING_PAPER}
              className="absolute right-4 top-16 z-10 w-32 cursor-grab rotate-[7deg] overflow-hidden border border-[#DCD6C8] bg-[#A9B0AF] shadow-[0_12px_28px_rgba(41,42,39,0.14)] active:cursor-grabbing sm:right-6 sm:w-38"
            >
              <img
                src={assetUrl('assets/hero/botanical-card.jpg')}
                alt="Botanical pressed flower"
                draggable={false}
                className="aspect-[3/4] w-full object-cover"
              />
            </motion.div>

            {/* 7. Center Main Polaroid (Draggable with Paper Physics) */}
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={{ scale: 1.02, rotate: -4 }}
              whileDrag={{ scale: 1.05, rotate: -1, zIndex: 40 }}
              transition={SPRING_PAPER}
              className="relative z-20 w-[245px] cursor-grab -rotate-[5.5deg] bg-[#FAF8F3] p-3.5 pb-12 shadow-[0_2px_6px_rgba(41,42,39,0.08),0_24px_54px_rgba(41,42,39,0.18)] ring-1 ring-[#E5E0D5] active:cursor-grabbing sm:w-[295px] sm:p-4 sm:pb-14"
            >
              {tapeSticker && (
                <img
                  src={tapeSticker.src}
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute -top-4 left-8 w-24 -rotate-8 opacity-90"
                />
              )}

              <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#A9C9D0]/30">
                <img
                  src={assetUrl('assets/hero/sea-polaroid.jpg')}
                  alt="MOTIA Polaroid"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1 font-caveat text-base text-[#6C6B66]">
                <span>everyday story</span>
                <span className="font-mono-tech text-[10px] opacity-70">MOTIA</span>
              </div>

              {bowSticker && (
                <motion.img
                  src={bowSticker.src}
                  alt="Ribbon bow"
                  draggable={false}
                  whileHover={JELLY_HOVER}
                  whileTap={JELLY_TAP}
                  className="absolute -right-7 bottom-18 w-22 cursor-pointer drop-shadow-[0_6px_12px_rgba(41,42,39,0.18)] sm:w-26"
                />
              )}
            </motion.div>

            {/* 8. Mini Serrated Postage-Stamp Photo overlapping lower-left Polaroid & Yellow Blob */}
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={JELLY_HOVER}
              transition={SPRING_PAPER}
              className="absolute bottom-14 left-12 z-30 w-22 cursor-grab rotate-[11deg] border-2 border-dashed border-[#DFD8CA] bg-[#FAF8F3] p-1.5 shadow-[0_12px_26px_rgba(41,42,39,0.18)] active:cursor-grabbing sm:bottom-16 sm:left-16 sm:w-26"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#A9C9D0]/40">
                <img
                  src={assetUrl('assets/hero/sea-polaroid.jpg')}
                  alt="Mini stamp photo"
                  draggable={false}
                  className="h-full w-full scale-125 object-cover object-top"
                />
              </div>
            </motion.div>

            {/* 9. Torn Note: "Dream Bigger ♡" pinned upper-right */}
            <motion.div
              drag
              dragSnapToOrigin
              animate={floatingAmbient(0.3, 4, 5.2)}
              whileHover={JELLY_HOVER}
              className="absolute right-4 top-6 z-30 cursor-grab rotate-3 border border-[#E5E0D5] bg-[#FAF8F3] px-4 py-3 shadow-[0_10px_24px_rgba(41,42,39,0.12)] active:cursor-grabbing sm:right-10 sm:top-8"
            >
              <div className="font-caveat text-2xl leading-none text-[#292A27]">
                Dream
                <br />
                Bigger ♡
              </div>
            </motion.div>

            {/* 10. Saturn Sketch Card lower-right */}
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={JELLY_HOVER}
              transition={SPRING_PAPER}
              className="absolute bottom-8 right-6 z-30 flex h-24 w-32 cursor-grab rotate-[4deg] flex-col items-center justify-center border border-[#E2DCCE] bg-[#FAF8F3] p-2 shadow-[0_10px_24px_rgba(41,42,39,0.12)] active:cursor-grabbing sm:right-12"
            >
              <svg viewBox="0 0 120 70" className="w-22 text-[#3F403C]">
                <circle cx="60" cy="35" r="15" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <ellipse
                  cx="60"
                  cy="35"
                  rx="46"
                  ry="11"
                  transform="rotate(-14 60 35)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </motion.div>

            {/* 11. Powder Blue Washi Tape Accent + Sparkle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-24 top-4 z-10 h-5 w-16 rotate-[28deg] bg-[#A9C9D0]/55"
            />
            {sparkleSticker && (
              <motion.img
                src={sparkleSticker.src}
                alt=""
                draggable={false}
                animate={floatingAmbient(1.0, 4, 4.6)}
                className="pointer-events-none absolute bottom-12 left-6 z-20 w-8 opacity-85"
              />
            )}
          </div>
        </div>

        {/* Bottom 3 Soft-Arch Studio Feature Cards (matching MOTIA Brand Mockup) */}
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {/* Card 1: Collage Freely */}
          <motion.button
            whileHover={{ y: -3 }}
            transition={SPRING_SNAPPY}
            onClick={() => onNavigate('collage')}
            className="group flex items-center gap-4 rounded-[28px] border border-[#E5E0D5] bg-[#FAF8F3]/85 p-5 text-left transition hover:border-[#292A27]/35 hover:bg-[#FAF8F3]"
          >
            <div className="relative h-20 w-20 shrink-0 -rotate-3 overflow-hidden border-4 border-white bg-[#A9C9D0]/30 shadow-md">
              <img
                src={assetUrl('assets/hero/sea-polaroid.jpg')}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-[#292A27]">
                自由拼贴 · Collage Freely
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6B66]">
                1~9 屏连图、AI 抠图贴纸、流体小组件与一键模板。
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#292A27] group-hover:translate-x-1 transition-transform">
                进入画布 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 2: Stylish Punch */}
          <motion.button
            whileHover={{ y: -3 }}
            transition={SPRING_SNAPPY}
            onClick={() => onNavigate('punch')}
            className="group flex items-center gap-4 rounded-[28px] border border-[#E5E0D5] bg-[#FAF8F3]/85 p-5 text-left transition hover:border-[#292A27]/35 hover:bg-[#FAF8F3]"
          >
            <div className="flex h-20 w-20 shrink-0 rotate-2 overflow-hidden border-4 border-white shadow-md">
              <div className="flex-1 bg-[#292A27] flex items-center justify-center text-[#A9C9D0] text-xs">
                ★
              </div>
              <div className="flex-1 bg-[#A9C9D0] flex items-center justify-center text-[#292A27] text-xs">
                ★
              </div>
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-[#292A27]">
                压花打孔 · Stylish Punch
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6B66]">
                独立波点互换与半幅色纸压花，一键随机配方。
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#292A27] group-hover:translate-x-1 transition-transform">
                打开打孔器 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 3: Creative Double Card */}
          <motion.button
            whileHover={{ y: -3 }}
            transition={SPRING_SNAPPY}
            onClick={() => onNavigate('card')}
            className="group flex items-center gap-4 rounded-[28px] border border-[#E5E0D5] bg-[#FAF8F3]/85 p-5 text-left transition hover:border-[#292A27]/35 hover:bg-[#FAF8F3]"
          >
            <div className="flex h-20 w-20 shrink-0 -rotate-2 items-center justify-center border-4 border-white bg-[#E8CD83]/45 shadow-md">
              <div className="h-12 w-12 rounded-full bg-[#292A27] flex items-center justify-center">
                <div className="h-3.5 w-3.5 rounded-full bg-[#D8A18D]" />
              </div>
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-[#292A27]">
                双面小卡 · Creative Cards
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6B66]">
                3D 翻转拍立得背面写手写日记、盖日期邮戳导出。
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#292A27] group-hover:translate-x-1 transition-transform">
                制作双面卡 <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </motion.button>
        </section>
      </main>
    </div>
  )
}
