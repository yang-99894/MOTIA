import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2, ArrowUpRight } from 'lucide-react'
import type { CollageProject } from '../types'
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
    <main className="sunlit-paper-desk min-h-[calc(100vh-52px)] px-4 pb-20 pt-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Archive Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#CFC7B8] pb-5">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8177] uppercase">
              LOCAL ARCHIVE · INDEXEDDB
            </div>
            <h1 className="mt-1 font-editorial text-3xl text-[#1E1B18] italic sm:text-4xl">
              Studio Archive <span className="font-serif-sc text-xl not-italic">· 项目草稿库</span>
            </h1>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onCreateNew}
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#1E1B18] px-4 py-2 text-xs font-medium text-[#FDFCF9] transition hover:bg-[#D1493B]"
          >
            <Plus className="h-3.5 w-3.5" />
            新建空白画布
          </motion.button>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-[#BEB5A6] bg-[#F7F4EE]/80 py-24 text-center">
            <div className="font-editorial text-2xl text-[#3C3630] italic">No spreads yet.</div>
            <p className="mt-1.5 text-xs text-[#857C72]">
              在拼贴画布中添加照片或贴纸后，系统会自动为你保存草稿到这里
            </p>
            <button
              onClick={onCreateNew}
              className="mt-5 inline-flex items-center gap-1.5 border border-[#1E1B18] bg-[#FDFCF9] px-4 py-1.5 text-xs font-medium text-[#1E1B18] transition hover:bg-[#1E1B18] hover:text-[#FDFCF9]"
            >
              <Plus className="h-3.5 w-3.5" />
              进入拼贴工作台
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
                className="group border border-[#D4CCBD] bg-[#F7F4EE] transition hover:border-[#1E1B18]"
              >
                <button
                  onClick={() => onOpenProject(p)}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#DDD6C8] bg-[#EAE5DC] p-4"
                >
                  {p.thumbnail ? (
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="h-full w-full object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#9A9186]">
                      NO PREVIEW
                    </div>
                  )}
                  <span className="absolute left-3 top-3 border border-[#D4CCBD] bg-[#FDFCF9] px-2 py-0.5 font-mono-tech text-[10px] text-[#4E4740]">
                    {p.screens}P · {p.ratio}
                  </span>
                </button>

                <div className="flex items-center justify-between px-4 py-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-[#1E1B18]">
                        {p.title}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9A9186] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D1493B]" />
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[10px] text-[#8A8177]">
                      {new Date(p.updatedAt).toLocaleString('zh-CN', {
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      · {p.layers.length} LAYERS
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteProject(p.id)}
                    title="删除草稿"
                    className="p-1.5 text-[#9A9186] transition hover:bg-[#F5E0DE] hover:text-[#D1493B]"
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
