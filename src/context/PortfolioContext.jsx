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
  const [techState, setTechState] = useState({ key: null, origin: null })
  const selectedTech = techState.key
  const inspectorOrigin = techState.origin
  const [wireframeMode, setWireframeMode] = useState(false)
  const [confettiBurstId, setConfettiBurstId] = useState(0)
  const [flipSignal, setFlipSignal] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)
  const pendingScrollRef = useRef(null)
  const scrollPollTimerRef = useRef(null)

  const clearScrollPoller = useCallback(() => {
    if (scrollPollTimerRef.current) {
      clearTimeout(scrollPollTimerRef.current)
      scrollPollTimerRef.current = null
    }
  }, [])

  const scrollToIdWhenReady = useCallback(
    (elementId, block = 'start') => {
      clearScrollPoller()
      let attempts = 0
      const tryScroll = () => {
        const target = document.getElementById(elementId)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block })
          scrollPollTimerRef.current = null
          return
        }
        attempts += 1
        if (attempts < 24) {
          scrollPollTimerRef.current = setTimeout(tryScroll, 50)
        }
      }
      requestAnimationFrame(tryScroll)
    },
    [clearScrollPoller]
  )

  const flushPendingScroll = useCallback(() => {
    const task = pendingScrollRef.current
    if (!task) return
    pendingScrollRef.current = null
    if (task.type === 'id') {
      scrollToIdWhenReady(task.id, task.block)
    } else if (task.type === 'top') {
      clearScrollPoller()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [clearScrollPoller, scrollToIdWhenReady])

  const showToast = useCallback((message, icon = '✦') => {
    setToast({ id: Date.now(), message, icon })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      clearScrollPoller()
    }
  }, [clearScrollPoller])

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

  const setSelectedTech = useCallback((val, origin = 'techstack') => {
    setTechState({ key: val, origin: val ? origin : null })
  }, [])

  const toggleTech = useCallback((key, origin = 'techstack') => {
    setTechState((prev) => {
      const nextKey = prev.key === key ? null : key
      return { key: nextKey, origin: nextKey ? origin : null }
    })
  }, [])

  const navigateToProjects = useCallback(
    (opts = {}) => {
      const { category = 'all', tech = undefined, projectId = null } = opts
      if (tech !== undefined) setSelectedTech(tech)
      setProjectCategory(category)
      setFocusedProjectId(projectId)
      if (typeof window !== 'undefined' && window.location.pathname !== '/projects') {
        window.history.pushState({ route: 'projects' }, '', '/projects')
      }
      pendingScrollRef.current = projectId
        ? { type: 'id', id: `all-project-${projectId}`, block: 'center' }
        : { type: 'top' }
      const sameRoute = route === 'projects'
      setRoute('projects')
      if (sameRoute) {
        requestAnimationFrame(flushPendingScroll)
      }
    },
    [route, setSelectedTech, flushPendingScroll]
  )

  const navigateToHome = useCallback(
    (sectionId = null) => {
      setFocusedProjectId(null)
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.history.pushState({ route: 'home' }, '', sectionId ? `/#${sectionId}` : '/')
      }
      pendingScrollRef.current = sectionId
        ? { type: 'id', id: sectionId, block: 'start' }
        : { type: 'top' }
      const sameRoute = route === 'home'
      setRoute('home')
      if (sameRoute) {
        requestAnimationFrame(flushPendingScroll)
      }
    },
    [route, flushPendingScroll]
  )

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
        flushPendingScroll,
        selectedTech,
        inspectorOrigin,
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
