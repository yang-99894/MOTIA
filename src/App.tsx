import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { StudioHeader } from './components/StudioHeader'
import { LandingPage } from './pages/LandingPage'
import { CollageStudio } from './pages/CollageStudio'
import { PunchStudio } from './pages/PunchStudio'
import { DoubleCardStudio } from './pages/DoubleCardStudio'
import { ProjectsPage } from './pages/ProjectsPage'
import type { AppRoute, CollageProject } from './types'
import { deleteProject, listProjects, saveProject } from './utils/storage'
import { WORKSPACE_VARIANTS } from './utils/motion'

export const App: React.FC = () => {
  // Land on the living Editorial Scrapbook Landing Page first
  const [route, setRoute] = useState<AppRoute>('home')
  const [projects, setProjects] = useState<CollageProject[]>([])
  const [activeProject, setActiveProject] = useState<CollageProject | null>(null)
  const [studioKey, setStudioKey] = useState(0)
  const [headerActions, setHeaderActions] = useState<React.ReactNode>(null)

  const refreshProjects = async () => {
    try {
      const list = await listProjects()
      setProjects(list)
    } catch {
      // IndexedDB unavailable
    }
  }

  useEffect(() => {
    refreshProjects()
  }, [])

  const handleSaveProject = useCallback(async (proj: CollageProject) => {
    await saveProject(proj)
    await refreshProjects()
  }, [])

  const handleOpenProject = (proj: CollageProject) => {
    setActiveProject(proj)
    setStudioKey((k) => k + 1)
    setRoute('collage')
  }

  const handleCreateNew = () => {
    setActiveProject(null)
    setStudioKey((k) => k + 1)
    setRoute('collage')
  }

  const handleDeleteProject = async (id: string) => {
    await deleteProject(id)
    await refreshProjects()
  }

  const registerHeaderActions = useCallback((node: React.ReactNode) => {
    setHeaderActions(node)
  }, [])

  return (
    <div
      className={
        route === 'home'
          ? 'min-h-screen bg-[#F2EFE7] text-[#292A27]'
          : 'darkroom-shell min-h-screen bg-[#121214] text-[#F3F1EC]'
      }
    >
      {route !== 'home' && (
        <StudioHeader
          route={route}
          onNavigate={(next) => {
            setHeaderActions(null)
            setRoute(next)
          }}
          projectCount={projects.length}
          rightSlot={headerActions}
        />
      )}

      <AnimatePresence mode="wait">
        {route === 'home' && (
          <motion.div
            key="home"
            variants={WORKSPACE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <LandingPage
              onNavigate={(next) => {
                setHeaderActions(null)
                setRoute(next)
              }}
              projectCount={projects.length}
            />
          </motion.div>
        )}

        {route === 'collage' && (
          <motion.div
            key={`collage-${studioKey}`}
            variants={WORKSPACE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <CollageStudio
              initialProject={activeProject}
              onSaveProject={handleSaveProject}
              onRegisterHeaderActions={registerHeaderActions}
            />
          </motion.div>
        )}

        {route === 'punch' && (
          <motion.div
            key="punch"
            variants={WORKSPACE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <PunchStudio onRegisterHeaderActions={registerHeaderActions} />
          </motion.div>
        )}

        {route === 'card' && (
          <motion.div
            key="card"
            variants={WORKSPACE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <DoubleCardStudio onRegisterHeaderActions={registerHeaderActions} />
          </motion.div>
        )}

        {route === 'projects' && (
          <motion.div
            key="projects"
            variants={WORKSPACE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ProjectsPage
              projects={projects}
              onOpenProject={handleOpenProject}
              onDeleteProject={handleDeleteProject}
              onCreateNew={handleCreateNew}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
