import React from 'react'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  CreditCard,
  FolderArchive,
  Home,
  LayoutGrid,
  Sparkles,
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
  { id: 'home', label: '探索', short: '首页', icon: Home },
  { id: 'collage', label: '拼贴工作台', short: '拼贴', icon: LayoutGrid },
  { id: 'punch', label: '压花 & 吧唧', short: '压花', icon: Sparkles },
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
      <header className="sticky top-0 z-40 flex h-13.5 shrink-0 items-center justify-between border-b border-[#26262D] bg-[#17171A]/95 px-3 text-[#F3F1EC] backdrop-blur-md sm:px-5">
        <div className="flex items-center gap-2 sm:gap-5">
          {/* Mobile Back button inside editors */}
          {isEditorView && (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="key inline-flex h-8 items-center gap-0.5 px-2.5 text-xs md:hidden"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>返回</span>
            </button>
          )}

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`items-center text-[#F3F1EC] transition-opacity hover:opacity-80 ${
              isEditorView ? 'hidden md:flex' : 'flex'
            }`}
          >
            <MotiaLogo compact />
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden h-13.5 items-center gap-1.5 md:flex">
            {MODES.map((item) => {
              const active = route === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`key-tab relative flex h-8 items-center gap-1 px-3 text-xs ${
                    active ? 'is-on' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'projects' && projectCount > 0 && (
                    <span className="font-mono-tech text-[10px] text-[#8E8E9A]">
                      ({projectCount})
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">{rightSlot}</div>
      </header>

      {/* Mobile Bottom Nav: ONLY shown on non-editor views (Projects) */}
      {!isEditorView && (
        <nav className="fixed inset-x-0 bottom-0 z-40 flex h-12 items-center justify-around border-t border-[#26262D] bg-[#18181C]/96 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
          {MODES.map((item) => {
            const Icon = item.icon
            const active = route === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-[#F3F1EC]' : 'text-[#7C7C88]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.short}</span>
                {active && (
                  <motion.span
                    layoutId="studio-mobile-indicator"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-x-4 top-0 h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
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
