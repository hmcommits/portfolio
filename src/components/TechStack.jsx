import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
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
   Tools I Use
   ════════════════════════════════════════════════════════ */
const TOOLS = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    desc: 'AI Coding Agent',
    bg: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    border: 'rgba(211,47,47,0.5)',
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

const morphSpring = { type: 'spring', stiffness: 280, damping: 28 }

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
}

function jumpToElement(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

/* ── Interactive cross-highlighting tech pill (morph-ready via layout="position") ── */
function TechPill({ techKey, selectedTech, onToggle, reducedMotion }) {
  const tech = TECH_ICONS[techKey]
  if (!tech) return null
  const isSelected = selectedTech === techKey
  const matches = getProjectsForTech(techKey)

  return (
    <motion.button
      type="button"
      layout={reducedMotion ? false : 'position'}
      transition={morphSpring}
      className={`${styles.techPill} ${isSelected ? styles.techPillActive : ''}`}
      variants={itemVariants}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onToggle(techKey)}
      aria-pressed={isSelected}
      title={
        matches.length
          ? `${tech.label} — used in ${matches.length} ${matches.length === 1 ? 'project' : 'projects'}`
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
      {matches.length > 0 && (
        <span className={styles.techCount} aria-label={`Used in ${matches.length} projects`}>
          {matches.length}
        </span>
      )}
    </motion.button>
  )
}

/* ── Curved Right-Side Inspector Window showing matching projects ── */
function TechInspectorWindow({ selectedTech, onClear, onOpenAllWithTech, onJumpToProject }) {
  const tech = selectedTech ? TECH_ICONS[selectedTech] : null
  if (!tech) return null

  const matchedProjects = getProjectsForTech(selectedTech)
  const usageNote = TECH_USAGE[selectedTech]

  return (
    <motion.div
      key={selectedTech}
      className={styles.inspectorWindow}
      role="region"
      aria-label={`${tech.label} project inspector`}
      initial={{ opacity: 0, x: 32, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    >
      {/* Curved Window Chrome Header */}
      <div className={styles.windowChrome}>
        <div className={styles.windowDots} aria-hidden="true">
          <span className={styles.dotCrimson} />
          <span className={styles.dotGold} />
          <span className={styles.dotMuted} />
        </div>
        <span className={styles.windowLabel}>INSPECT // {tech.label.toUpperCase()}</span>
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClear}
          aria-label="Close tech inspector"
        >
          Close ×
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
                ? `${matchedProjects.length} ${matchedProjects.length === 1 ? 'project' : 'projects'} powered`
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
            All {matchedProjects.length} in /projects ↗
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
              <span>Browse All 16 Projects</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ── Single tool card ── */
function ToolCard({ tool }) {
  return (
    <motion.div
      className={styles.toolCard}
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.04 }}
      style={{
        background: tool.bg,
        borderColor: tool.border,
        boxShadow: `0 0 0 1px ${tool.border}`,
      }}
    >
      <div className={styles.toolIcon} style={{ color: tool.color }}>{tool.icon}</div>
      <div className={styles.toolInfo}>
        <span className={styles.toolName}>{tool.name}</span>
        <span className={styles.toolDesc}>{tool.desc}</span>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════
   Main TechStack component
   ══════════════════════════════════════════════ */
export default function TechStack() {
  const { selectedTech, toggleTech, setSelectedTech, navigateToProjects } = usePortfolio()
  const reducedMotion = useReducedMotion()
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

  const isSplitDesktop = Boolean(selectedTech) && !isNarrow

  const handleJumpToProject = (proj) => {
    if (proj.featured && document.getElementById(`project-${proj.id}`)) {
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
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.sectionTag}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <circle cx="5" cy="5" r="5" />
            </svg>
            Arsenal
          </div>
          <h2 className={styles.sectionTitle}>
            My <span className={styles.sectionTitleGrad}>Tech Stack</span>
          </h2>
          <p className={styles.sectionDesc}>
            Technologies powering my production builds, hackathon wins, and AI systems.
            {' '}<span className={styles.interactiveHint}>Select any tech to morph &amp; inspect its projects.</span>
          </p>
        </motion.div>

        {/* ── Morphing Workbench: shifts left on click, curved inspector opens on right ── */}
        <LayoutGroup id="techstack-workbench">
          <div className={`${styles.workbench} ${isSplitDesktop ? styles.workbenchSplit : ''}`}>
            <motion.div
              layout={reducedMotion ? false : 'position'}
              transition={morphSpring}
              className={`${styles.stackColumn} ${isSplitDesktop ? styles.stackColumnLeft : ''}`}
            >
              {TECH_CATEGORIES.map((cat) => (
                <motion.div
                  key={cat.label}
                  layout={reducedMotion ? false : 'position'}
                  transition={morphSpring}
                  className={styles.categoryGroup}
                >
                  <p className={`${styles.categoryTitle} ${isSplitDesktop ? styles.categoryTitleLeft : ''}`}>
                    {cat.label}
                  </p>
                  <motion.div
                    layout={reducedMotion ? false : 'position'}
                    transition={morphSpring}
                    className={`${styles.pillGrid} ${isSplitDesktop ? styles.pillGridLeft : ''}`}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                  >
                    {cat.keys.map((k) => (
                      <TechPill
                        key={k}
                        techKey={k}
                        selectedTech={selectedTech}
                        onToggle={toggleTech}
                        reducedMotion={reducedMotion}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right Sticky Curved Inspector Window (Desktop) */}
            {!isNarrow && (
              <AnimatePresence mode="wait">
                {selectedTech && (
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

        {/* Mobile / Tablet Curved Floating Inspector Sheet (Portal avoids section z-index trap) */}
        {isNarrow &&
          typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {selectedTech && (
                <motion.div
                  className={styles.mobileSheetBackdrop}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedTech(null)}
                >
                  <motion.div
                    className={styles.mobileSheetWrap}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 40, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <TechInspectorWindow
                      selectedTech={selectedTech}
                      onClear={() => setSelectedTech(null)}
                      onOpenAllWithTech={(t) => navigateToProjects({ tech: t })}
                      onJumpToProject={handleJumpToProject}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

        {/* ── Divider ── */}
        <div className={styles.divider} />

        {/* ── Tools subsection ── */}
        <motion.div
          className={styles.toolsHeader}
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className={styles.toolsTitle}>
            Tools I <span className={styles.toolsTitleGrad}>Use</span>
          </h3>
          <p className={styles.toolsDesc}>My daily-driver dev environment and productivity tools.</p>
        </motion.div>

        <motion.div
          className={styles.toolsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
