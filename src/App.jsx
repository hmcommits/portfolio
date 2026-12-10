import { MotionConfig } from 'framer-motion'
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
import AllProjectsPage from './components/AllProjectsPage'
import Footer from './components/Footer'

function PortfolioShell() {
  const { route } = usePortfolio()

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

      {route === 'projects' ? (
        <AllProjectsPage />
      ) : (
        <main id="main">
          <Hero />
          <Projects />
          <TechStack />
          <Achievements />
          <Experience />
          <Contact />
        </main>
      )}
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
