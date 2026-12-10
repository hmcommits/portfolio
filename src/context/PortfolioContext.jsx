import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const PortfolioContext = createContext(null)

function readInitialRoute() {
  if (typeof window === 'undefined') return 'home'
  if (window.location.pathname === '/projects' || window.location.pathname === '/projects/') {
    return 'projects'
  }
  if (window.location.hash.startsWith('#/projects')) {
    return 'projects'
  }
  return 'home'
}

export function PortfolioProvider({ children }) {
  const [route, setRoute] = useState(readInitialRoute)
  const [projectCategory, setProjectCategory] = useState('all')
  const [focusedProjectId, setFocusedProjectId] = useState(null)
  const [selectedTech, setSelectedTech] = useState(null)
  const [wireframeMode, setWireframeMode] = useState(false)
  const [confettiBurstId, setConfettiBurstId] = useState(0)
  const [flipSignal, setFlipSignal] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message, icon = '✦') => {
    setToast({ id: Date.now(), message, icon })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const syncFromLocation = () => {
      setRoute(readInitialRoute())
    }
    window.addEventListener('popstate', syncFromLocation)
    window.addEventListener('hashchange', syncFromLocation)
    return () => {
      window.removeEventListener('popstate', syncFromLocation)
      window.removeEventListener('hashchange', syncFromLocation)
    }
  }, [])

  useEffect(() => {
    document.title =
      route === 'projects'
        ? 'All Projects | Harsh Prakash Mayekar'
        : 'Harsh Prakash Mayekar | Full-Stack Developer & AI Engineer'
  }, [route])

  useEffect(() => {
    const root = document.documentElement
    if (wireframeMode) {
      root.setAttribute('data-wireframe', 'true')
    } else {
      root.removeAttribute('data-wireframe')
    }
  }, [wireframeMode])

  const navigateToProjects = useCallback((opts = {}) => {
    const { category = 'all', tech = undefined, projectId = null } = opts
    if (tech !== undefined) setSelectedTech(tech)
    setProjectCategory(category)
    setFocusedProjectId(projectId)
    if (typeof window !== 'undefined' && window.location.pathname !== '/projects') {
      window.history.pushState({ route: 'projects' }, '', '/projects')
    }
    setRoute('projects')
    requestAnimationFrame(() => {
      if (projectId) {
        setTimeout(() => {
          document.getElementById(`all-project-${projectId}`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
        }, 120)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
  }, [])

  const navigateToHome = useCallback((sectionId = null) => {
    setFocusedProjectId(null)
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({ route: 'home' }, '', sectionId ? `/#${sectionId}` : '/')
    }
    setRoute('home')
    requestAnimationFrame(() => {
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 90)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
  }, [])

  const toggleTech = useCallback((key) => {
    setSelectedTech((prev) => (prev === key ? null : key))
  }, [])

  const toggleWireframe = useCallback(() => {
    setWireframeMode((prev) => {
      const next = !prev
      showToast(next ? 'Wireframe blueprint mode enabled' : 'Wireframe blueprint mode off', '⌘')
      return next
    })
  }, [showToast])

  const triggerConfetti = useCallback(() => {
    setConfettiBurstId((n) => n + 1)
    showToast('Celebrating hackathon wins!', '🏆')
  }, [showToast])

  const triggerHeroFlip = useCallback(() => {
    setFlipSignal((n) => n + 1)
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        route,
        projectCategory,
        setProjectCategory,
        focusedProjectId,
        setFocusedProjectId,
        navigateToProjects,
        navigateToHome,
        selectedTech,
        setSelectedTech,
        toggleTech,
        wireframeMode,
        toggleWireframe,
        confettiBurstId,
        triggerConfetti,
        flipSignal,
        triggerHeroFlip,
        toast,
        showToast,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return ctx
}
