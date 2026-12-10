import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ALL_PROJECTS, CATEGORY_META } from '../data/projects'
import { TECH_ICONS, BrandIcon } from '../data/icons'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './AllProjectsPage.module.css'

const FILTER_TABS = [
  { key: 'all', label: 'All Projects', count: ALL_PROJECTS.length, meta: null },
  {
    key: 'winning',
    label: CATEGORY_META.winning.label,
    count: ALL_PROJECTS.filter((p) => p.categoryKey === 'winning').length,
    meta: CATEGORY_META.winning,
  },
  {
    key: 'finalist',
    label: CATEGORY_META.finalist.label,
    count: ALL_PROJECTS.filter((p) => p.categoryKey === 'finalist').length,
    meta: CATEGORY_META.finalist,
  },
  {
    key: 'freelance',
    label: CATEGORY_META.freelance.label,
    count: ALL_PROJECTS.filter((p) => p.categoryKey === 'freelance').length,
    meta: CATEGORY_META.freelance,
  },
  {
    key: 'other',
    label: 'Other Projects',
    count: ALL_PROJECTS.filter((p) => p.categoryKey === 'other').length,
    meta: CATEGORY_META.other,
  },
]

const LiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

export default function AllProjectsPage() {
  const {
    projectCategory,
    setProjectCategory,
    focusedProjectId,
    setFocusedProjectId,
    selectedTech,
    toggleTech,
    setSelectedTech,
    navigateToHome,
  } = usePortfolio()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return ALL_PROJECTS.filter((proj) => {
      if (projectCategory !== 'all' && proj.categoryKey !== projectCategory) return false
      if (selectedTech && !proj.techKeys.includes(selectedTech)) return false
      if (!terms.length) return true
      const techNames = proj.techKeys.map((k) => TECH_ICONS[k]?.label || k).join(' ')
      const hay = `${proj.title} ${proj.category} ${proj.description} ${techNames}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [projectCategory, selectedTech, search])

  const activeTechInfo = selectedTech ? TECH_ICONS[selectedTech] : null

  return (
    <main id="main" className={styles.page}>
      <div className={styles.inner}>
        {/* Top Bar */}
        <header className={styles.topBar}>
          <a
            href="/"
            className={styles.backBtn}
            onClick={(e) => {
              e.preventDefault()
              navigateToHome('projects')
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to Portfolio</span>
          </a>

          <span className={styles.archiveSlug}>ALL PROJECTS // {ALL_PROJECTS.length} SHIPPED BUILDS</span>
        </header>

        {/* Hero Title */}
        <motion.section
          className={styles.hero}
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className={styles.title}>
            Complete <span className={styles.titleAccent}>Project Index</span>
          </h1>
          <p className={styles.subtitle}>
            Every hackathon win, finalist sprint, freelance launch, and engineering experiment — filterable by tier and technology stack.
          </p>

          {/* Search + Active Tech Reset */}
          <div className={styles.controlsRow}>
            <div className={styles.searchWrap}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project name, problem, or stack…"
                className={styles.searchInput}
                aria-label="Search all projects"
              />
              {search && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {selectedTech && (
              <div className={styles.techActivePill}>
                {activeTechInfo && (
                  <span
                    className={styles.techBadgeMiniIcon}
                    style={{ background: activeTechInfo.bg, color: activeTechInfo.color }}
                  >
                    {activeTechInfo.svg}
                  </span>
                )}
                <span>Tech: {activeTechInfo?.label || selectedTech}</span>
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  className={styles.clearTechBtn}
                  aria-label="Clear technology filter"
                >
                  Clear ×
                </button>
              </div>
            )}
          </div>

          {/* Color-coded Category Tabs */}
          <div className={styles.tabsRow} role="tablist" aria-label="Filter projects by category">
            {FILTER_TABS.map((tab) => {
              const isActive = projectCategory === tab.key
              const tabStyle =
                isActive && tab.meta
                  ? {
                      color: tab.meta.color,
                      background: tab.meta.bg,
                      borderColor: tab.meta.border,
                      boxShadow: `0 0 22px ${tab.meta.glow}`,
                    }
                  : undefined
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                  style={tabStyle}
                  onClick={() => {
                    setFocusedProjectId(null)
                    setProjectCategory(tab.key)
                  }}
                >
                  {tab.meta && (
                    <span
                      className={styles.tabDot}
                      style={{ background: tab.meta.color }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{tab.label}</span>
                  <span className={styles.tabCount}>{tab.count}</span>
                </button>
              )
            })}
          </div>
        </motion.section>

        {/* Results Count */}
        <div className={styles.resultsBar}>
          <span>
            Showing <strong>{filtered.length}</strong> of {ALL_PROJECTS.length} projects
          </span>
          {(projectCategory !== 'all' || selectedTech || search) && (
            <button
              type="button"
              className={styles.resetAllBtn}
              onClick={() => {
                setProjectCategory('all')
                setSelectedTech(null)
                setFocusedProjectId(null)
                setSearch('')
              }}
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No projects match the current filter combination.</p>
            <button
              type="button"
              className={styles.resetAllBtn}
              onClick={() => {
                setProjectCategory('all')
                setSelectedTech(null)
                setSearch('')
              }}
            >
              Show all {ALL_PROJECTS.length} projects
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((proj, idx) => {
              const cat = CATEGORY_META[proj.categoryKey] || CATEGORY_META.other
              const isFocused = focusedProjectId === proj.id
              return (
                <article
                  key={proj.id}
                  id={`all-project-${proj.id}`}
                  className={`${styles.card} ${isFocused ? styles.cardFocused : ''}`}
                >
                  <div
                    className={styles.cardTopAccent}
                    style={{ background: cat.accentGradient }}
                    aria-hidden="true"
                  />

                  {proj.image && (
                    <div className={styles.cardThumbWrap}>
                      <img
                        src={proj.image}
                        alt={proj.title}
                        width={proj.imageWidth}
                        height={proj.imageHeight}
                        loading="lazy"
                        className={styles.cardThumb}
                      />
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <div className={styles.cardHeader}>
                      <span
                        className={styles.categoryBadge}
                        style={{
                          color: cat.color,
                          background: cat.bg,
                          borderColor: cat.border,
                        }}
                      >
                        <span
                          className={styles.badgeDot}
                          style={{ background: cat.color }}
                          aria-hidden="true"
                        />
                        {cat.label}
                      </span>
                      <span className={styles.indexNum}>#{(idx + 1).toString().padStart(2, '0')}</span>
                    </div>

                    <h2 className={styles.cardTitle}>{proj.title}</h2>
                    <p className={styles.cardDesc}>{proj.description}</p>

                    <div className={styles.techRow}>
                      {proj.techKeys.map((k) => {
                        const tech = TECH_ICONS[k]
                        const active = selectedTech === k
                        return (
                          <button
                            key={k}
                            type="button"
                            className={`${styles.techChip} ${active ? styles.techChipActive : ''}`}
                            onClick={() => toggleTech(k)}
                            title={`Filter projects using ${tech?.label || k}`}
                          >
                            {tech && (
                              <span
                                className={styles.chipIcon}
                                style={{ background: tech.bg, color: tech.color }}
                              >
                                {tech.svg}
                              </span>
                            )}
                            <span>{tech?.label || k}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div className={styles.linksRow}>
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${styles.linkBtn} ${styles.linkPrimary}`}
                        >
                          <LiveIcon />
                          <span>Live App</span>
                        </a>
                      )}
                      {proj.demo && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkBtn}
                        >
                          <BrandIcon name="youtube" />
                          <span>{proj.demoLabel || 'YouTube'}</span>
                        </a>
                      )}
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkBtn}
                        >
                          <BrandIcon name="github" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
