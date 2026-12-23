import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus, Trash2 } from 'lucide-react'
import type { CollageProject } from '../types'
import { AccentPicker } from '../components/AccentPicker'
import { SPRING_SNAPPY } from '../utils/motion'

interface ProjectsPageProps {
  projects: CollageProject[]
  onOpenProject: (project: CollageProject) => void
  onDeleteProject: (id: string) => void
  onCreateNew: () => void
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  onOpenProject,
  onDeleteProject,
  onCreateNew,
}) => {
  return (
    <main className="darkroom-desk min-h-[calc(100vh-54px)] px-4 pb-24 pt-7 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#282830] pb-5">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#7E7E8A] uppercase">
              DARKROOM ARCHIVE · INDEXEDDB
            </div>
            <h1 className="mt-1 font-editorial text-3xl text-[#F5F2EB] italic sm:text-4xl">
              Studio Archive <span className="font-serif-sc text-xl not-italic">· 项目草稿库</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <AccentPicker />
            <button
              type="button"
              onClick={onCreateNew}
              className="key key-accent inline-flex h-9 items-center gap-1.5 px-4 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>新建空白画布</span>
            </button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="floating-studio-panel mx-auto max-w-lg px-6 py-16 text-center">
            <div className="font-editorial text-2xl text-[#EAE8E3] italic">No spreads yet.</div>
            <p className="mt-1.5 text-xs text-[#8E8E9A]">
              在拼贴工作台中添加照片或套用模板后，系统会自动将草稿保存在本地暗房
            </p>
            <button
              type="button"
              onClick={onCreateNew}
              className="key key-accent mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>进入拼贴工作台</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, idx) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_SNAPPY, delay: idx * 0.04 }}
                className="floating-studio-panel group overflow-hidden transition hover:border-[#42424E]"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(p)}
                  className="relative block aspect-4/3 w-full overflow-hidden border-b border-[#2A2A32] bg-[#141417] p-4"
                >
                  {p.thumbnail ? (
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="h-full w-full object-contain shadow-[0_12px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#6E6E7A]">
                      NO PREVIEW
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-md bg-black/65 px-2 py-0.5 font-mono-tech text-[10px] text-[#E4E2DC] backdrop-blur-xs">
                    {p.screens}P · {p.ratio}
                  </span>
                </button>

                <div className="flex items-center justify-between px-4 py-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-[#F5F2EB]">
                        {p.title}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7E7E8A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[10px] text-[#7E7E8A]">
                      {new Date(p.updatedAt).toLocaleString('zh-CN', {
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      · {p.layers.length} 图层
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteProject(p.id)}
                    title="删除草稿"
                    className="rounded-md p-1.5 text-[#7E7E8A] transition hover:bg-white/5 hover:text-[#E57373]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
