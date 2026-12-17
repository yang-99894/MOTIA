import React from 'react'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  Home,
  LayoutGrid,
  Sparkles,
  CreditCard,
  FolderArchive,
} from 'lucide-react'
import type { AppRoute } from '../types'
import { MotiaLogo } from './MotiaLogo'
import { SPRING_SNAPPY } from '../utils/motion'

interface StudioHeaderProps {
  route: AppRoute
  onNavigate: (route: AppRoute) => void
  projectCount: number
  rightSlot?: React.ReactNode
}

const MODES: {
  id: AppRoute
  label: string
  short: string
  icon: React.FC<{ className?: string }>
}[] = [
  { id: 'home', label: '首页', short: '首页', icon: Home },
  { id: 'collage', label: '拼贴工作台', short: '拼贴', icon: LayoutGrid },
  { id: 'punch', label: '压花打孔器', short: '打孔器', icon: Sparkles },
  { id: 'card', label: '双面小卡', short: '双面卡', icon: CreditCard },
  { id: 'projects', label: '项目库', short: '项目', icon: FolderArchive },
]

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  route,
  onNavigate,
  projectCount,
  rightSlot,
}) => {
  const isEditorView = route === 'collage' || route === 'punch' || route === 'card'

  return (
    <>
      <header className="sticky top-0 z-40 flex h-13 shrink-0 items-center justify-between border-b border-[#E5E0D5]/90 bg-[#F2EFE7]/92 px-3 backdrop-blur-md sm:px-4">
        <div className="flex items-center gap-2 sm:gap-5">
          {/* Mobile: ProCCD-style clean Back button inside editors */}
          {isEditorView && (
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-0.5 rounded-full py-1 pr-2 text-xs font-medium text-[#292A27] transition hover:opacity-70 md:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>返回</span>
            </button>
          )}

          {/* Brand Logo (always shown on desktop; shown on mobile when not in editor) */}
          <button
            onClick={() => onNavigate('home')}
            className={`items-center transition-opacity hover:opacity-80 ${
              isEditorView ? 'hidden md:flex' : 'flex'
            }`}
          >
            <MotiaLogo compact />
          </button>

          <div className="hidden h-3.5 w-px bg-[#D8D2C5] md:block" />

          {/* Desktop Navigation Tabs */}
          <nav className="hidden h-13 items-center gap-1 md:flex">
            {MODES.map((item) => {
              const active = route === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative flex h-full items-center gap-1 px-2.5 text-xs font-medium transition-colors ${
                    active ? 'text-[#292A27]' : 'text-[#6C6B66] hover:text-[#292A27]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'projects' && projectCount > 0 && (
                    <span className="font-mono-tech text-[10px] text-[#98958E]">
                      ({projectCount})
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="studio-top-indicator"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#292A27]"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">{rightSlot}</div>
      </header>

      {/* Mobile Bottom Nav: ONLY shown on non-editor views (Projects), never steals space from editors */}
      {!isEditorView && (
        <nav className="fixed inset-x-0 bottom-0 z-40 flex h-12 items-center justify-around border-t border-[#E5E0D5] bg-[#FAF8F3]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
          {MODES.map((item) => {
            const Icon = item.icon
            const active = route === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-[#292A27]' : 'text-[#8C8A83]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.short}</span>
                {active && (
                  <motion.span
                    layoutId="studio-mobile-indicator"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-[#292A27]"
                  />
                )}
              </button>
            )
          })}
        </nav>
      )}
    </>
  )
}
