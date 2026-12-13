import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MaskedReveal } from './MotionPrimitives'
import { CATEGORY_META, PROJECTS } from '../data/projects'
import { TECH_ICONS, BrandIcon } from '../data/icons'
import { getFeaturedProjectsForTech, getProjectsForTech } from '../data/techUsage'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './Projects.module.css'

const BENTO_PREVIEWS = [
  {
    id: 'finsheild',
    title: 'FINSHEILD',
    catKey: 'winning',
    stack: 'Python · FastAPI · TreeSHAP',
  },
  {
    id: 'poweraudit-ai',
    title: 'PowerAudit-AI',
    catKey: 'winning',
    stack: 'React · Node.js · Gemini',
  },
  {
    id: 'mulenet',
    title: 'MuleNet',
    catKey: 'finalist',
    stack: 'GraphSAGE · FastAPI · Vercel',
  },
  {
    id: 'varna',
    title: 'Varna Store',
    catKey: 'freelance',
    stack: 'Next.js · TypeScript · MongoDB',
  },
]

const AMBIENT_GLOWS = [
  'rgba(255, 102, 89, 0.22)',
  'rgba(211, 47, 47, 0.24)',
  'rgba(255, 209, 102, 0.18)',
  'rgba(56, 189, 248, 0.2)',
]

/* ── SVG icons for action buttons ── */
const GithubIcon = () => <BrandIcon name="github" />
const DemoIcon = () => <BrandIcon name="youtube" />
const LiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

/* ── Interactive clickable tech metadata pill (syncs with TechStack) ── */
function TechPill({ techKey, selectedTech, onToggle }) {
  const tech = TECH_ICONS[techKey]
  const label = tech ? tech.label : techKey
  const isHighlighted = selectedTech === techKey

  return (
    <button
      type="button"
      data-tech-pill="true"
      className={`${styles.pill} ${isHighlighted ? styles.pillHighlighted : ''}`}
      onClick={() => onToggle(techKey, 'projects')}
      aria-pressed={isHighlighted}
      title={`Filter & inspect ${label}`}
    >
      {tech && (
        <span className={styles.pillIcon} style={{ color: tech.color }}>
          {tech.svg}
        </span>
      )}
      <span>{label}</span>
    </button>
  )
}

function ActionLink({ href, Icon, label }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.actionLink}>
      <Icon />
      <span>{label}</span>
      <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  )
}

/* ── Individual Project Editorial Block ── */
function ProjectBlock({ project, index, selectedTech, hasMatches, onToggleTech }) {
  const cardHref = project.live || project.demo || project.github || '#'
  const isReversed = index % 2 !== 0
  const isMatch = !hasMatches || project.techKeys.includes(selectedTech)
  const isDimmed = hasMatches && !isMatch

  const prefersReduced = useReducedMotion()
  const blockRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: blockRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const contentY = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.42, 1, 1, 0.42])

  const ambientColor = AMBIENT_GLOWS[index % AMBIENT_GLOWS.length]
  const hostSlug = project.live
    ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/hmcommits/${project.title}`

  return (
    <article
      id={`project-${project.id}`}
      ref={blockRef}
      className={`${styles.projectBlock} ${isReversed ? styles.reversed : ''} ${
        hasMatches && isMatch ? styles.projectMatched : ''
      } ${isDimmed ? styles.projectDimmed : ''}`}
    >
      {/* Frosted-Glass Browser Bezel + Soft Ambient Radial Backlight */}
      <a
        href={cardHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.visualColumn}
        aria-label={`Open ${project.title}`}
      >
        <motion.div
          className={styles.ambientBacklight}
          style={{
            background: `radial-gradient(circle at 50% 50%, ${ambientColor} 0%, transparent 70%)`,
            opacity: prefersReduced ? 0.85 : glowOpacity,
          }}
          aria-hidden="true"
        />
        <div className={styles.mockupContainer}>
          <div className={styles.browserHeader} aria-hidden="true">
            <span className={styles.browserDots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.browserSlug}>{hostSlug}</span>
          </div>
          <div className={styles.screenViewport}>
            <motion.img
              style={prefersReduced ? undefined : { y: imageY }}
              src={project.image}
              alt={project.title}
              className={styles.mockupImage}
              loading="lazy"
            />
          </div>
        </div>
      </a>

      {/* Editorial Content */}
      <motion.div
        className={styles.contentColumn}
        style={prefersReduced ? undefined : { y: contentY }}
      >
        <div className={styles.metaRow}>
          <span className={styles.projectNumber}>{(index + 1).toString().padStart(2, '0')}</span>
          <div className={styles.divider} />
          <span className={styles.projectCategory}>Featured Project</span>
          {hasMatches && isMatch && (
            <span className={styles.matchTag}>
              Uses {TECH_ICONS[selectedTech]?.label || selectedTech}
            </span>
          )}
        </div>

        <h3 className={styles.projectTitle}>
          <a href={cardHref} target="_blank" rel="noopener noreferrer" className={styles.titleLink}>
            {project.title}
          </a>
        </h3>
        <p className={styles.projectDesc}>{project.description}</p>

        <div className={styles.pillContainer}>
          {project.techKeys.map((k) => (
            <TechPill
              key={k}
              techKey={k}
              selectedTech={selectedTech}
              onToggle={onToggleTech}
            />
          ))}
        </div>

        <div className={styles.actionLinks}>
          {project.live && <ActionLink href={project.live} Icon={LiveIcon} label="View Live Site" />}
          {project.demo && (
            <ActionLink href={project.demo} Icon={DemoIcon} label={project.demoLabel || 'Watch Demo'} />
          )}
          {project.github && <ActionLink href={project.github} Icon={GithubIcon} label="Source Code" />}
        </div>
      </motion.div>
    </article>
  )
}

/* ══════════════════════════════════════════════
   Main Projects component
   ══════════════════════════════════════════════ */
export default function Projects() {
  const { selectedTech, toggleTech, setSelectedTech, navigateToProjects } = usePortfolio()
  const featuredMatches = selectedTech ? getFeaturedProjectsForTech(selectedTech) : []
  const allMatches = selectedTech ? getProjectsForTech(selectedTech) : []
  const hasMatches = featuredMatches.length > 0
  const activeTechInfo = selectedTech ? TECH_ICONS[selectedTech] : null
  const bentoRef = useRef(null)
  const isBentoInView = useInView(bentoRef, { once: false, amount: 0.35 })

  return (
    <section className={styles.section} id="projects">
      <div className={styles.inner}>
        {/* Left-Aligned Editorial Header with subtle index + hairline rule */}
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className={styles.headerTopRow}>
            <span className={styles.headerIndex} aria-hidden="true">01</span>
            <span className={styles.sectionTag}>Selected Works</span>
            <div className={styles.headerRule} aria-hidden="true" />
          </div>
          <h2 className={styles.sectionTitle}>
            <MaskedReveal>Editorial</MaskedReveal>{' '}
            <MaskedReveal delay={0.07}>
              <em className={styles.sectionTitleSerif}>Case Studies</em>
            </MaskedReveal>
          </h2>

          <AnimatePresence>
            {selectedTech && allMatches.length > 0 && (
              <motion.div
                className={styles.filterBanner}
                data-tech-filter-keep="true"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className={styles.filterLabel}>
                  {activeTechInfo && (
                    <span className={styles.pillIcon} style={{ color: activeTechInfo.color }}>
                      {activeTechInfo.svg}
                    </span>
                  )}
                  {hasMatches ? (
                    <>
                      Highlighting featured work using{' '}
                      <strong>{activeTechInfo?.label || selectedTech}</strong>
                    </>
                  ) : (
                    <>
                      Filtered archive matches using{' '}
                      <strong>{activeTechInfo?.label || selectedTech}</strong>
                    </>
                  )}
                </span>
                <div className={styles.filterActions}>
                  <button
                    type="button"
                    className={styles.filterArchiveBtn}
                    onClick={() => navigateToProjects({ tech: selectedTech })}
                  >
                    Open in /projects →
                  </button>
                  <button
                    type="button"
                    className={styles.filterJumpBtn}
                    onClick={() => {
                      setSelectedTech(selectedTech, 'techstack')
                      document.getElementById('techstack')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Open in Stack ↓
                  </button>
                  <button
                    type="button"
                    className={styles.filterClearBtn}
                    onClick={() => setSelectedTech(null)}
                  >
                    Clear ×
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Project Stack */}
        <div className={styles.projectStack}>
          {PROJECTS.map((project, i) => (
            <ProjectBlock
              key={project.id}
              project={project}
              index={i}
              selectedTech={selectedTech}
              hasMatches={hasMatches}
              onToggleTech={toggleTech}
            />
          ))}
        </div>

        {/* Dark Obsidian Bento Banner with Peeking Tilted Cards -> /projects */}
        <motion.div
          className={styles.viewAllWrap}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div
            ref={bentoRef}
            className={styles.bentoBanner}
            data-bento-open={isBentoInView ? 'true' : 'false'}
          >
            <div className={styles.bentoLeft}>
              <span className={styles.viewAllEyebrow}>FULL ARCHIVE · SHIPPED BUILDS</span>
              <h3 className={styles.viewAllHeading}>
                Explore the Complete <em className={styles.headingSerif}>Project Index</em>
              </h3>
              <p className={styles.viewAllSub}>
                More hackathon wins, finalists, freelance launches, and AI systems waiting inside—filterable by tier and tech stack.
              </p>
              <a
                href="/projects"
                className={styles.viewAllBtn}
                onClick={(e) => {
                  e.preventDefault()
                  navigateToProjects({ category: 'all', tech: null })
                }}
              >
                <span>View All Projects</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div
              className={styles.bentoPreviewStage}
              onClick={() => navigateToProjects({ category: 'all', tech: null })}
              role="presentation"
            >
              {BENTO_PREVIEWS.map((item, idx) => {
                const cat = CATEGORY_META[item.catKey]
                return (
                  <div
                    key={item.id}
                    className={`${styles.peekCard} ${styles[`peekCard${idx}`]}`}
                    style={{ '--peek-hue': cat.color }}
                  >
                    <div className={styles.peekTop}>
                      <span
                        className={styles.peekDot}
                        style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                        aria-hidden="true"
                      />
                      <span className={styles.peekCat} style={{ color: cat.color }}>
                        {cat.shortLabel}
                      </span>
                      <span className={styles.peekArrow} aria-hidden="true">↗</span>
                    </div>
                    <p className={styles.peekTitle}>{item.title}</p>
                    <p className={styles.peekStack}>{item.stack}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
