import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ALL_PROJECTS, CATEGORY_META } from '../data/projects'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './CommandPalette.module.css'

const EMAIL = 'hvpharsh0801@gmail.com'
const PHONE = '+91 9372972446'

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(ta)
  return ok
}

function downloadResume() {
  const link = document.createElement('a')
  link.href = '/assets/Harsh_Mayekar_Resume.pdf'
  link.download = 'Harsh_Mayekar_Resume.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)

  const inputRef = useRef(null)
  const triggerRef = useRef(null)
  const itemRefs = useRef([])
  const restoreFocusRef = useRef(null)

  const {
    route,
    navigateToHome,
    navigateToProjects,
    wireframeMode,
    toggleWireframe,
    triggerConfetti,
    triggerHeroFlip,
    setSelectedTech,
    toast,
    showToast,
  } = usePortfolio()

  const goSection = useCallback(
    (id) => {
      if (route !== 'home') {
        navigateToHome(id)
      } else {
        scrollToId(id)
      }
    },
    [route, navigateToHome]
  )

  const isMac = useMemo(
    () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent),
    []
  )
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl K'

  const closePalette = useCallback(() => {
    setOpen(false)
    setQuery('')
    requestAnimationFrame(() => {
      restoreFocusRef.current?.focus?.()
    })
  }, [])

  const openPalette = useCallback(() => {
    restoreFocusRef.current = document.activeElement
    setQuery('')
    setActiveIdx(0)
    setOpen(true)
  }, [])

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => {
          if (prev) {
            setQuery('')
            requestAnimationFrame(() => restoreFocusRef.current?.focus?.())
            return false
          }
          restoreFocusRef.current = document.activeElement
          setQuery('')
          setActiveIdx(0)
          return true
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Focus input & lock body scroll when open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      cancelAnimationFrame(id)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const commands = useMemo(
    () => [
      // Navigation
      {
        id: 'nav-hero',
        group: 'Navigation',
        label: 'Go to Home & Hero ID',
        hint: '#hero',
        icon: '⌂',
        keywords: 'home hero intro badge id card',
        run: () => goSection('hero'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Go to Featured Projects',
        hint: '#projects',
        icon: '◈',
        keywords: 'projects case studies work',
        run: () => goSection('projects'),
      },
      {
        id: 'nav-all-projects',
        group: 'Navigation',
        label: 'View All Projects Page',
        hint: '/projects',
        icon: '⊞',
        keywords: 'all projects archive finsheild poweraudit sahayak yatrasarthi mulenet lifeos varna peakform fitme medicare',
        run: () => navigateToProjects({ category: 'all', tech: null }),
      },
      {
        id: 'nav-techstack',
        group: 'Navigation',
        label: 'Inspect Tech Stack',
        hint: '#techstack',
        icon: '</>',
        keywords: 'skills arsenal inspect tech stack frameworks vercel cloudflare ollama',
        run: () => {
          setSelectedTech('mediapipe')
          goSection('techstack')
          showToast('Inspecting MediaPipe across projects', '</>')
        },
      },
      {
        id: 'nav-certs',
        group: 'Navigation',
        label: 'Open Certificates & Hackathon Wins',
        hint: '#achievements',
        icon: '🏆',
        keywords: 'achievements hackathon certificates awards recognition wins top 50 coral',
        run: () => goSection('achievements'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Go to Experience',
        hint: '#experience',
        icon: '💼',
        keywords: 'experience career internship mindopiia',
        run: () => goSection('experience'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Go to Contact',
        hint: '#contact',
        icon: '✉',
        keywords: 'contact message form email',
        run: () => goSection('contact'),
      },

      // All 16 Projects
      ...ALL_PROJECTS.map((p) => {
        const cat = CATEGORY_META[p.categoryKey]
        return {
          id: `proj-${p.id}`,
          group: 'Projects',
          label: p.title,
          hint: cat?.shortLabel || p.category,
          icon: '↗',
          keywords: `${p.title} ${p.category} ${p.techKeys.join(' ')} project`,
          run: () => {
            if (p.featured && route === 'home') {
              scrollToId(`project-${p.id}`)
            } else if (p.featured) {
              navigateToHome(`project-${p.id}`)
            } else {
              navigateToProjects({ category: 'all', tech: null, projectId: p.id })
            }
          },
        }
      }),

      // Connect & Resume
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: EMAIL,
        icon: '⎘',
        keywords: 'copy email mail hvpharsh0801 gmail',
        run: async () => {
          await copyToClipboard(EMAIL)
          showToast(`Copied email: ${EMAIL}`, '✉')
        },
      },
      {
        id: 'copy-phone',
        group: 'Quick Actions',
        label: 'Copy Phone Number',
        hint: '+91 93729 72446',
        icon: '⎘',
        keywords: 'copy phone number whatsapp mobile call',
        run: async () => {
          await copyToClipboard(PHONE)
          showToast('Copied phone: +91 93729 72446', '☎')
        },
      },
      {
        id: 'download-resume',
        group: 'Quick Actions',
        label: 'Download Harsh_Mayekar_Resume.pdf',
        hint: 'PDF',
        icon: '↓',
        keywords: 'resume cv download pdf harsh mayekar',
        run: () => {
          downloadResume()
          showToast('Downloading Harsh_Mayekar_Resume.pdf', '↓')
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'hmcommits',
        icon: '⌥',
        keywords: 'github code repos hmcommits',
        run: () => window.open('https://github.com/hmcommits', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'harsh-mayekar',
        icon: 'in',
        keywords: 'linkedin connect profile',
        run: () => window.open('https://www.linkedin.com/in/harsh-mayekar/', '_blank', 'noopener,noreferrer'),
      },

      // Easter Eggs & Developer Tools
      {
        id: 'egg-wireframe',
        group: 'Easter Eggs',
        label: wireframeMode ? 'Exit Wireframe Mode' : 'Switch to Wireframe Mode',
        hint: wireframeMode ? 'Active' : 'Blueprint',
        icon: '⊞',
        keywords: 'wireframe blueprint devtools xray grid layout easter egg',
        run: () => toggleWireframe(),
      },
      {
        id: 'egg-confetti',
        group: 'Easter Eggs',
        label: 'Drop Confetti on Hackathon Wins',
        hint: 'Celebrate',
        icon: '🎉',
        keywords: 'confetti party celebrate hackathon wins easter egg',
        run: () => {
          goSection('achievements')
          setTimeout(() => triggerConfetti(), 260)
        },
      },
      {
        id: 'egg-flip-id',
        group: 'Easter Eggs',
        label: 'Flip Hero ID Card',
        hint: '3D Flip',
        icon: '↻',
        keywords: 'flip id card lanyard badge hero',
        run: () => {
          goSection('hero')
          setTimeout(() => triggerHeroFlip(), 240)
        },
      },
    ],
    [
      route,
      goSection,
      navigateToHome,
      navigateToProjects,
      wireframeMode,
      toggleWireframe,
      triggerConfetti,
      triggerHeroFlip,
      setSelectedTech,
      showToast,
    ]
  )

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!terms.length) return commands
    return commands.filter((cmd) => {
      const hay = `${cmd.label} ${cmd.group} ${cmd.hint} ${cmd.keywords}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [commands, query])

  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((cmd, idx) => {
      if (!map.has(cmd.group)) map.set(cmd.group, [])
      map.get(cmd.group).push({ ...cmd, flatIdx: idx })
    })
    return Array.from(map.entries())
  }, [filtered])

  const clampedIdx = filtered.length ? Math.min(activeIdx, filtered.length - 1) : 0

  const execute = (cmd) => {
    if (!cmd) return
    closePalette()
    cmd.run()
  }

  const onInputKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      closePalette()
      return
    }
    if (!filtered.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (clampedIdx + 1) % filtered.length
      setActiveIdx(next)
      itemRefs.current[next]?.scrollIntoView({ block: 'nearest' })
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (clampedIdx - 1 + filtered.length) % filtered.length
      setActiveIdx(next)
      itemRefs.current[next]?.scrollIntoView({ block: 'nearest' })
    } else if (e.key === 'Enter') {
      e.preventDefault()
      execute(filtered[clampedIdx])
    }
  }

  return (
    <>
      {/* Top-right subtle Cmd+K pill & optional wireframe indicator */}
      <div
        data-tech-filter-keep="true"
        className={`${styles.cornerDock} ${route === 'projects' ? styles.cornerDockTopBar : ''}`}
      >
        {wireframeMode && (
          <button
            type="button"
            className={styles.wireframeBadge}
            onClick={toggleWireframe}
            title="Exit Wireframe Mode"
          >
            <span className={styles.wireframeDot} aria-hidden="true" />
            Wireframe ×
          </button>
        )}
        <button
          ref={triggerRef}
          type="button"
          className={styles.cornerPill}
          onClick={openPalette}
          aria-label={`Open quick command menu (${shortcutLabel})`}
        >
          <svg className={styles.pillIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className={styles.pillText}>Commands</span>
          <kbd className={styles.kbd}>{shortcutLabel}</kbd>
        </button>
      </div>

      {/* Cmd+K Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.backdrop}
            onClick={closePalette}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <motion.div
              data-tech-filter-keep="true"
              className={styles.palette}
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: -14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            >
              <div className={styles.searchBar}>
                <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  className={styles.input}
                  placeholder="Search sections, projects, or actions…"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setActiveIdx(0)
                  }}
                  onKeyDown={onInputKeyDown}
                  aria-label="Search commands"
                />
                <button type="button" className={styles.escKey} onClick={closePalette} aria-label="Close command palette">ESC</button>
              </div>

              <div className={styles.list} role="listbox" aria-label="Commands">
                {grouped.length === 0 ? (
                  <div className={styles.empty}>No commands matching &ldquo;{query}&rdquo;</div>
                ) : (
                  grouped.map(([groupName, items]) => (
                    <div key={groupName} className={styles.group}>
                      <div className={styles.groupTitle}>{groupName}</div>
                      {items.map((cmd) => {
                        const selected = cmd.flatIdx === clampedIdx
                        return (
                          <button
                            key={cmd.id}
                            ref={(el) => {
                              itemRefs.current[cmd.flatIdx] = el
                            }}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            className={`${styles.item} ${selected ? styles.itemActive : ''}`}
                            onMouseEnter={() => setActiveIdx(cmd.flatIdx)}
                            onClick={() => execute(cmd)}
                          >
                            <span className={styles.itemLeft}>
                              <span className={styles.itemIcon} aria-hidden="true">{cmd.icon}</span>
                              <span className={styles.itemLabel}>{cmd.label}</span>
                            </span>
                            <span className={styles.itemHint}>{cmd.hint}</span>
                          </button>
                        )
                      })}
                    </div>
                  ))
                )}
              </div>

              <div className={styles.footer}>
                <span><kbd>↑↓</kbd> navigate</span>
                <span><kbd>↵</kbd> run</span>
                <span><kbd>{shortcutLabel}</kbd> toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <div className={styles.toastWrap} aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className={styles.toast}
              role="status"
              initial={{ opacity: 0, y: -14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            >
              <span className={styles.toastIcon} aria-hidden="true">{toast.icon}</span>
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
