import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ALL_PROJECTS, CATEGORY_META, PROJECTS } from '../data/projects'
import { TECH_ICONS, BrandIcon } from '../data/icons'
import { getFeaturedProjectsForTech, getProjectsForTech } from '../data/techUsage'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './Projects.module.css'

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
      className={`${styles.pill} ${isHighlighted ? styles.pillHighlighted : ''}`}
      onClick={() => onToggle(techKey)}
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
  const cat = CATEGORY_META[project.categoryKey] || CATEGORY_META.other

  // Parallax ref for the image panel
  const blockRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: blockRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  const gradients = [
    'linear-gradient(135deg, #d32f2f 0%, #ff6659 100%)',
    'linear-gradient(135deg, #ff4081 0%, #ff6b9d 100%)',
    'linear-gradient(135deg, #ffd166 0%, #ff9e00 100%)',
    'linear-gradient(135deg, #6c63ff 0%, #00d4ff 100%)',
  ]
  const panelGradient = gradients[index % gradients.length]

  return (
    <article
      id={`project-${project.id}`}
      ref={blockRef}
      className={`${styles.projectBlock} ${isReversed ? styles.reversed : ''} ${
        hasMatches && isMatch ? styles.projectMatched : ''
      } ${isDimmed ? styles.projectDimmed : ''}`}
    >
      {/* Visual Panel */}
      <a
        href={cardHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.visualColumn}
        aria-label={`Open ${project.title}`}
      >
        <div className={styles.mockupContainer} style={{ background: panelGradient }}>
          <div className={styles.mockupGlow} />
          <motion.img
            style={{ y }}
            src={project.image}
            alt={project.title}
            className={styles.mockupImage}
            loading="lazy"
          />
        </div>
      </a>

      {/* Editorial Content */}
      <div className={styles.contentColumn}>
        <div className={styles.metaRow}>
          <span className={styles.projectNumber}>{(index + 1).toString().padStart(2, '0')}</span>
          <div className={styles.divider} />
          <span
            className={styles.projectCategoryBadge}
            style={{
              color: cat.color,
              background: cat.bg,
              borderColor: cat.border,
            }}
          >
            {cat.label}
          </span>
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
      </div>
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

  return (
    <section className={styles.section} id="projects">
      {/* Header */}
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
          Selected Works
        </div>
        <h2 className={styles.sectionTitle}>
          Editorial <span className={styles.sectionTitleGrad}>Case Studies</span>
        </h2>

        <AnimatePresence>
          {selectedTech && allMatches.length > 0 && (
            <motion.div
              className={styles.filterBanner}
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
                    Highlighting <strong>{featuredMatches.length}</strong> featured
                    {allMatches.length > featuredMatches.length && (
                      <> ({allMatches.length} total across portfolio)</>
                    )}{' '}
                    using <strong>{activeTechInfo?.label || selectedTech}</strong>
                  </>
                ) : (
                  <>
                    <strong>{allMatches.length}</strong>{' '}
                    {allMatches.length === 1 ? 'project' : 'projects'} in archive using{' '}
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
                  Open {allMatches.length} in /projects →
                </button>
                <button
                  type="button"
                  className={styles.filterJumpBtn}
                  onClick={() =>
                    document.getElementById('techstack')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Inspect Stack ↑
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

      {/* View All Projects CTA -> Separate /projects Page */}
      <motion.div
        className={styles.viewAllWrap}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.viewAllCard}>
          <div className={styles.viewAllInfo}>
            <span className={styles.viewAllEyebrow}>FULL ARCHIVE · {ALL_PROJECTS.length} SHIPPED BUILDS</span>
            <h3 className={styles.viewAllHeading}>Explore Every Hackathon Win, Finalist &amp; Client Build</h3>
            <p className={styles.viewAllSub}>
              Browse all {ALL_PROJECTS.length} projects including FINSHEILD, PowerAudit-AI, Sahayak, YatraSarthi, MuleNet, LifeOS, Varna, and more — filterable by category and technology.
            </p>
          </div>
          <a
            href="/projects"
            className={styles.viewAllBtn}
            onClick={(e) => {
              e.preventDefault()
              navigateToProjects({ category: 'all', tech: null })
            }}
          >
            <span>View All {ALL_PROJECTS.length} Projects</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
