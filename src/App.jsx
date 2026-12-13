import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext'
import Background from './components/Background'
import ScrollProgress from './components/ScrollProgress'
import SidebarNav from './components/SidebarNav'
import MobileNav from './components/MobileNav'
import CommandPalette from './components/CommandPalette'
import ConfettiBurst from './components/ConfettiBurst'
import Hero from './components/Hero'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Achievements from './components/Achievements'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const AllProjectsPage = lazy(() => import('./components/AllProjectsPage'))

function PortfolioShell() {
  const { route, flushPendingScroll } = usePortfolio()
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Background />
      <ScrollProgress />
      {route === 'home' && (
        <>
          <SidebarNav />
          <MobileNav />
        </>
      )}
      <CommandPalette />
      <ConfettiBurst />

      <AnimatePresence mode="wait" onExitComplete={flushPendingScroll}>
        {route === 'projects' ? (
          <motion.div
            key="route-projects"
            initial={hasMounted ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={null}>
              <AllProjectsPage />
            </Suspense>
          </motion.div>
        ) : (
          <motion.main
            key="route-home"
            id="main"
            initial={hasMounted ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Hero />
            <Projects />
            <TechStack />
            <Achievements />
            <Experience />
            <Contact />
          </motion.main>
        )}
      </AnimatePresence>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </MotionConfig>
  )
}
