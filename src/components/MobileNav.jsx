import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useActiveSection, { SECTIONS } from '../hooks/useActiveSection'
import styles from './MobileNav.module.css'

const ICONS = {
  hero: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3" />
    </svg>
  ),
  techstack: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 8-5 4 5 4M16 8l5 4-5 4M13 5l-2 14" />
    </svg>
  ),
  achievements: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4" />
    </svg>
  ),
  experience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
}

/* Floating bottom pill navigation — mobile / tablet only (≤1024px), hidden at opening until scrolled */
export default function MobileNav() {
  const activeSection = useActiveSection()
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY >= 56 : false
  )

  useEffect(() => {
    let raf = 0
    const checkScroll = () => {
      raf = 0
      setVisible(window.scrollY >= 56)
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(checkScroll)
    }
    checkScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <nav
      className={`${styles.nav} ${visible ? styles.navVisible : styles.navHidden}`}
      aria-label="Section navigation"
      aria-hidden={!visible}
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeSection === id
        return (
          <a
            key={id}
            href={`#${id}`}
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            aria-label={label}
            aria-current={isActive ? 'true' : undefined}
            tabIndex={visible ? 0 : -1}
          >
            {isActive && (
              <motion.span
                layoutId="activeMobilePill"
                className={styles.activePillBg}
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }}
              />
            )}
            <span className={styles.icon}>{ICONS[id]}</span>
            <span className={styles.label}>{label}</span>
          </a>
        )
      })}
    </nav>
  )
}
