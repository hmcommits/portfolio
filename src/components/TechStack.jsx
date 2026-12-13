import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion, useDragControls, useInView, useReducedMotion } from 'framer-motion'
import { MaskedReveal } from './MotionPrimitives'
import { TECH_ICONS, BrandIcon } from '../data/icons'
import { CATEGORY_META } from '../data/projects'
import { TECH_USAGE, getProjectsForTech } from '../data/techUsage'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './TechStack.module.css'

/* ════════════════════════════════════════════════════════
   Complete Tech Categories — synchronized across all 16 builds
   ════════════════════════════════════════════════════════ */
const TECH_CATEGORIES = [
  {
    label: 'Frontend & Mobile',
    keys: [
      'react',
      'nextjs',
      'typescript',
      'javascript',
      'tailwind',
      'framermotion',
      'reactnative',
      'flutter',
      'streamlit',
    ],
  },
  {
    label: 'Backend & APIs',
    keys: ['nodejs', 'express', 'python', 'fastapi'],
  },
  {
    label: 'Databases, Auth & Cloud',
    keys: ['mongodb', 'firebase', 'jwt', 'vercel', 'cloudflare', 'render', 'railway'],
  },
  {
    label: 'AI & Computer Vision',
    keys: ['gemini', 'ollama', 'opencv', 'mediapipe', 'pydirectinput'],
  },
  {
    label: 'Libraries & Design',
    keys: ['zustand', 'zod', 'excalidraw', 'sandpack', 'figma'],
  },
]

/* ════════════════════════════════════════════════════════
   Tools I Use (Edge-faded horizontal marquee, zero orphan)
   ════════════════════════════════════════════════════════ */
const TOOLS = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    desc: 'AI Coding Agent',
    bg: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    border: 'rgba(211,47,47,0.45)',
    color: '#ff6659',
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ag-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8ab4f8" />
            <stop offset="100%" stopColor="#d32f2f" />
          </linearGradient>
        </defs>
        <path
          fill="url(#ag-grad)"
          d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z"
        />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude Code',
    desc: 'AI by Anthropic',
    bg: 'linear-gradient(135deg, #1a1108, #231500)',
    border: 'rgba(217,119,87,0.45)',
    color: '#d97757',
    icon: <BrandIcon name="claude" />,
  },
  {
    id: 'github',
    name: 'GitHub',
    desc: 'Version Control Host',
    bg: 'linear-gradient(135deg, #161b22, #0d1117)',
    border: 'rgba(200,200,200,0.2)',
    color: '#e6edf3',
    icon: <BrandIcon name="github" />,
  },
  {
    id: 'git',
    name: 'Git',
    desc: 'Source Control',
    bg: 'linear-gradient(135deg, #2d1b00, #3d1f00)',
    border: 'rgba(240,60,46,0.45)',
    color: '#f03c2e',
    icon: <BrandIcon name="git" />,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    desc: 'Code Editor',
    bg: 'linear-gradient(135deg, #001833, #002b5c)',
    border: 'rgba(0,122,204,0.45)',
    color: '#007acc',
    icon: <BrandIcon name="vscode" />,
  },
  {
    id: 'postman',
    name: 'Postman',
    desc: 'API Testing',
    bg: 'linear-gradient(135deg, #2d1400, #3d1c00)',
    border: 'rgba(255,108,55,0.45)',
    color: '#ff6c37',
    icon: <BrandIcon name="postman" />,
  },
  {
    id: 'codex',
    name: 'Codex',
    desc: 'OpenAI Codex',
    bg: 'linear-gradient(135deg, #0a0a0a, #111)',
    border: 'rgba(16,163,127,0.45)',
    color: '#10a37f',
    icon: <BrandIcon name="openai" />,
  },
]

const morphSpring = { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }

function jumpToElement(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

/* ── Fixed-cell interactive pill (no per-pill layout prop -> zero row-reflow overlap) ── */
function TechPill({ techKey, selectedTech, onToggle, hintGlow, pillIndex }) {
  const tech = TECH_ICONS[techKey]
  if (!tech) return null
  const isSelected = selectedTech === techKey
  const isDimmed = Boolean(selectedTech) && !isSelected
  const matches = getProjectsForTech(techKey)

  return (
    <motion.button
      type="button"
      data-tech-pill="true"
      className={`${styles.techPill} ${isSelected ? styles.techPillActive : ''} ${
        isDimmed ? styles.techPillDimmed : ''
      } ${hintGlow && !selectedTech ? styles.techPillPromptGlow : ''}`}
      style={{
        '--pill-hue': tech.accent || '#ff6659',
        '--hint-delay': `${pillIndex * 34}ms`,
      }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onToggle(techKey)}
      aria-pressed={isSelected}
      title={
        matches.length
          ? `Inspect ${tech.label} projects`
          : `Inspect ${tech.label}`
      }
    >
      <span
        className={styles.techPillIcon}
        style={{ background: tech.bg, color: tech.color }}
      >
        {tech.svg}
      </span>
      <span className={styles.techPillName}>{tech.label}</span>
    </motion.button>
  )
}

/* ── Signature Hue-Tinted Curved Inspector Window ── */
function TechInspectorWindow({
  selectedTech,
  onClear,
  onOpenAllWithTech,
  onJumpToProject,
  onDragStartHandle,
}) {
  const tech = selectedTech ? TECH_ICONS[selectedTech] : null
  if (!tech) return null

  const matchedProjects = getProjectsForTech(selectedTech)
  const usageNote = TECH_USAGE[selectedTech]
  const hue = tech.accent || '#ff6659'

  return (
    <motion.div
      key={selectedTech}
      data-tech-inspector="true"
      className={styles.inspectorWindow}
      style={{ '--inspector-hue': hue }}
      role="region"
      aria-label={`${tech.label} project inspector`}
      initial={onDragStartHandle ? { opacity: 0, y: 8 } : { opacity: 0, x: 28, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit={onDragStartHandle ? { opacity: 0, y: 8 } : { opacity: 0, x: 22, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 27 }}
    >
      <div className={styles.inspectorTopGlowLine} aria-hidden="true" />

      {onDragStartHandle && (
        <div
          className={styles.sheetHandleZone}
          onPointerDown={onDragStartHandle}
          aria-hidden="true"
        >
          <span className={styles.sheetHandlePill} />
        </div>
      )}

      {/* Curved Window Chrome Header */}
      <div
        className={styles.windowChrome}
        style={onDragStartHandle ? { touchAction: 'none', cursor: 'grab' } : undefined}
        onPointerDown={(e) => {
          if (!onDragStartHandle) return
          if (e.target instanceof Element && e.target.closest('button')) return
          onDragStartHandle(e)
        }}
      >
        <div className={styles.windowDots} aria-hidden="true">
          <span className={styles.dotHue} />
          <span className={styles.dotMuted} />
          <span className={styles.dotMuted} />
        </div>
        <span className={styles.windowLabel}>INSPECT // {tech.label.toUpperCase()}</span>
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClear}
          aria-label="Close tech inspector"
          title="Close"
        >
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
            <path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5" />
          </svg>
        </button>
      </div>

      {/* Identity & Role */}
      <div className={styles.inspectorHeader}>
        <div className={styles.inspectorIdentity}>
          <span
            className={styles.inspectorIcon}
            style={{ background: tech.bg, color: tech.color }}
          >
            {tech.svg}
          </span>
          <div>
            <h3 className={styles.spotlightTitle}>{tech.label}</h3>
            <p className={styles.spotlightMeta}>
              {matchedProjects.length > 0
                ? `Used across portfolio builds`
                : 'Portfolio & Engineering Workflow'}
            </p>
          </div>
        </div>

        {matchedProjects.length > 0 && (
          <button
            type="button"
            className={styles.viewMatchesBtn}
            onClick={() => onOpenAllWithTech(selectedTech)}
          >
            View in /projects ↗
          </button>
        )}
      </div>

      {usageNote && <p className={styles.spotlightDesc}>{usageNote}</p>}

      {/* Matching Projects List */}
      <div className={styles.inspectorProjectsWrap}>
        {matchedProjects.length > 0 ? (
          <div className={styles.inspectorProjectList}>
            {matchedProjects.map((proj) => {
              const cat = CATEGORY_META[proj.categoryKey] || CATEGORY_META.other
              return (
                <div key={proj.id} className={styles.inspectorProjCard}>
                  <div className={styles.inspectorProjTop}>
                    <button
                      type="button"
                      className={styles.inspectorProjTitleBtn}
                      onClick={() => onJumpToProject(proj)}
                    >
                      <span>{proj.title}</span>
                      <span className={styles.projArrow} aria-hidden="true">↗</span>
                    </button>
                    <span
                      className={styles.catBadge}
                      style={{
                        color: cat.color,
                        background: cat.bg,
                        borderColor: cat.border,
                      }}
                    >
                      {cat.label}
                    </span>
                  </div>

                  <p className={styles.inspectorProjDesc}>{proj.description}</p>

                  <div className={styles.inspectorProjLinks}>
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.miniLink}
                      >
                        Live App ↗
                      </a>
                    )}
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.miniLink}
                      >
                        {proj.demoLabel || 'Demo'} ↗
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.miniLink}
                      >
                        GitHub ↗
                      </a>
                    )}
                    <button
                      type="button"
                      className={styles.miniActionBtn}
                      onClick={() => onJumpToProject(proj)}
                    >
                      {proj.featured ? 'Case Study →' : 'Inspect →'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className={styles.fallbackActions}>
            <button
              type="button"
              className={styles.jumpChip}
              onClick={() => jumpToElement('experience')}
            >
              <span>See Mindopiia Experience</span>
              <span aria-hidden="true">↗</span>
            </button>
            <button
              type="button"
              className={styles.jumpChip}
              onClick={() => onOpenAllWithTech(null)}
            >
              <span>Browse All Projects</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ── Single tool card for ticker ── */
function ToolCard({ tool }) {
  return (
    <div
      className={styles.toolCard}
      style={{
        background: tool.bg,
        borderColor: tool.border,
      }}
    >
      <div className={styles.toolIcon} style={{ color: tool.color }}>{tool.icon}</div>
      <div className={styles.toolInfo}>
        <span className={styles.toolName}>{tool.name}</span>
        <span className={styles.toolDesc}>{tool.desc}</span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   Main TechStack component
   ══════════════════════════════════════════════ */
export default function TechStack() {
  const { selectedTech, inspectorOrigin, toggleTech, setSelectedTech, navigateToProjects } = usePortfolio()
  const reducedMotion = useReducedMotion()
  const sheetDragControls = useDragControls()
  const stackGridRef = useRef(null)
  const isStackInView = useInView(stackGridRef, { once: false, amount: 0.16 })
  const [hintGlow, setHintGlow] = useState(false)
  const [isNarrow, setIsNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)')
    const sync = () => setIsNarrow(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Glow tech stack button borders briefly when user enters section to encourage clicking
  useEffect(() => {
    if (reducedMotion || !isStackInView || selectedTech) {
      setHintGlow(false)
      return
    }
    setHintGlow(true)
    const timer = window.setTimeout(() => setHintGlow(false), 2400)
    return () => window.clearTimeout(timer)
  }, [isStackInView, reducedMotion, selectedTech])

  // Close explainer window when clicking/tapping anywhere on background (excluding tech pills & inspector)
  useEffect(() => {
    if (!selectedTech) return
    const onDocClick = (e) => {
      const target = e.target
      if (!(target instanceof Element)) return
      if (target.closest('[data-tech-inspector], [data-tech-pill], [data-tech-filter-keep]')) return
      setSelectedTech(null)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedTech(null)
    }
    document.addEventListener('click', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedTech, setSelectedTech])

  const isSplitDesktop = Boolean(selectedTech) && !isNarrow && inspectorOrigin === 'techstack'
  const showFloatingInspector = Boolean(selectedTech) && (isNarrow || inspectorOrigin === 'projects')

  const handleJumpToProject = (proj) => {
    if (proj.featured && document.getElementById(`project-${proj.id}`)) {
      if (inspectorOrigin === 'projects' || isNarrow) {
        setSelectedTech(null)
      }
      jumpToElement(`project-${proj.id}`)
    } else {
      navigateToProjects({ projectId: proj.id, tech: selectedTech })
    }
  }

  return (
    <section className={styles.section} id="techstack">
      <div className={styles.inner}>
        {/* ── Section header ── */}
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className={styles.sectionTag}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <circle cx="5" cy="5" r="5" />
            </svg>
            Arsenal
          </div>
          <h2 className={styles.sectionTitle}>
            <MaskedReveal>My</MaskedReveal>{' '}
            <MaskedReveal delay={0.07}>
              <em className={styles.sectionTitleSerif}>Tech Stack</em>
            </MaskedReveal>
          </h2>
          <p className={styles.sectionDesc}>
            Technologies powering my production builds, hackathon wins, and AI systems.
          </p>
          <div className={styles.interactivePromptPill}>
            <span className={styles.promptDot} aria-hidden="true" />
            <span>Select any tech below to morph &amp; inspect its projects</span>
            <span className={styles.promptArrow} aria-hidden="true">↓</span>
          </div>
        </motion.div>

        {/* ── Unified Morphing Container (strict grid columns -> zero pill crossing jitter) ── */}
        <LayoutGroup id="techstack-workbench">
          <div
            ref={stackGridRef}
            className={`${styles.workbench} ${isSplitDesktop ? styles.workbenchSplit : ''}`}
          >
            <motion.div
              layout={reducedMotion ? false : 'position'}
              transition={morphSpring}
              className={`${styles.stackColumn} ${isSplitDesktop ? styles.stackColumnLeft : ''}`}
            >
              {(() => {
                let runningIdx = 0
                return TECH_CATEGORIES.map((cat) => (
                  <div key={cat.label} className={styles.categoryGroup}>
                    <p className={`${styles.categoryTitle} ${isSplitDesktop ? styles.categoryTitleLeft : ''}`}>
                      {cat.label}
                    </p>
                    <div className={styles.pillGrid}>
                      {cat.keys.map((k) => (
                        <TechPill
                          key={k}
                          techKey={k}
                          selectedTech={selectedTech}
                          onToggle={toggleTech}
                          hintGlow={hintGlow}
                          pillIndex={runningIdx++}
                        />
                      ))}
                    </div>
                  </div>
                ))
              })()}
            </motion.div>

            {/* Right Sticky Curved Inspector Window (Desktop inside TechStack) */}
            {!isNarrow && (
              <AnimatePresence mode="wait">
                {selectedTech && inspectorOrigin === 'techstack' && (
                  <aside className={styles.rightColumn} aria-live="polite">
                    <TechInspectorWindow
                      selectedTech={selectedTech}
                      onClear={() => setSelectedTech(null)}
                      onOpenAllWithTech={(t) => navigateToProjects({ tech: t })}
                      onJumpToProject={handleJumpToProject}
                    />
                  </aside>
                )}
              </AnimatePresence>
            )}
          </div>
        </LayoutGroup>

        {/* Contextual Floating Inspector Portal (All viewports when triggered from Projects, plus Mobile sheets) */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {showFloatingInspector && (
                <motion.div
                  className={isNarrow ? styles.mobileSheetBackdrop : styles.projectFloatBackdrop}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedTech(null)}
                >
                  <motion.div
                    className={isNarrow ? styles.mobileSheetWrap : styles.projectFloatWrap}
                    initial={isNarrow ? { y: 48, opacity: 0 } : { x: 36, opacity: 0, scale: 0.97 }}
                    animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    exit={isNarrow ? { y: 72, opacity: 0 } : { x: 28, opacity: 0, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    drag={isNarrow ? 'y' : false}
                    dragListener={false}
                    dragControls={sheetDragControls}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={{ top: 0.04, bottom: 0.7 }}
                    onDragEnd={(_, info) => {
                      if (isNarrow && (info.offset.y > 75 || info.velocity.y > 380)) {
                        setSelectedTech(null)
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <TechInspectorWindow
                      selectedTech={selectedTech}
                      onClear={() => setSelectedTech(null)}
                      onOpenAllWithTech={(t) => navigateToProjects({ tech: t })}
                      onJumpToProject={handleJumpToProject}
                      onDragStartHandle={isNarrow ? (e) => sheetDragControls.start(e) : undefined}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

        {/* ── Divider ── */}
        <div className={styles.divider} />

        {/* ── Tools subsection: Edge-faded continuous horizontal ticker (eliminates orphan pill) ── */}
        <div className={styles.toolsHeader}>
          <h3 className={styles.toolsTitle}>
            Tools I <em className={styles.toolsTitleSerif}>Use</em>
          </h3>
          <p className={styles.toolsDesc}>My daily-driver dev environment and productivity tools.</p>
        </div>

        <div className={styles.toolsTickerWrap}>
          <div className={styles.toolsTrack}>
            {TOOLS.map((tool) => (
              <ToolCard key={`t1-${tool.id}`} tool={tool} />
            ))}
            {TOOLS.map((tool) => (
              <ToolCard key={`t2-${tool.id}`} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
