import { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { MaskedReveal } from './MotionPrimitives'
import Lightbox from './Lightbox'
import styles from './Achievements.module.css'
import { IMAGES } from '../data/images'
import { usePortfolio } from '../context/PortfolioContext'

/* ── Safe image — hides on load error ── */
function SafeImg({ src, alt, className, width, height, style }) {
  const [err, setErr] = useState(false)
  if (err) {
    return (
      <div
        className={className}
        style={{
          ...style,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255,255,255,0.03)',
        }}
      >
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      onError={() => setErr(true)}
      loading="lazy"
      decoding="async"
    />
  )
}

const pressKeys = (fn) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

/* ════════════════════════════════════════════
   UNIFIED 6 COLLECTIBLE ACHIEVEMENT PASSES
   ════════════════════════════════════════════ */
const ACHIEVEMENT_PASSES = [
  {
    id: 'supernova',
    passNo: '01',
    roleTag: 'TEAM LEADER',
    medal: '🥈',
    rank: '1st Runner Up · AI/ML Track',
    rankClass: 'rankGold',
    hue: '#ffd166',
    title: 'QuantumHack (Supernova 2.0)',
    org: 'Tolani College, Andheri East · Team Dark Matter',
    image: IMAGES.supernovahackathon,
    imageWidth: 1024,
    imageHeight: 913,
    imagePosition: 'center 22%',
    backImage: IMAGES.supernovatrophy,
    backImageAlt: 'Supernova 2.0 QuantumHack The Nova Honour trophy with FINSHEILD',
    frontLabel: 'Team Photo',
    backLabel: 'Trophy View',
    projectId: 'finsheild',
    desc: 'Secured First Runner-Up in the AI/ML Track at QuantumHack (Supernova 2.0), Tolani College, cracking an imbalanced 8,000-transaction dataset (<10% fraud) scored blind on F1 using leak-free CV, tuned thresholds, and an XGBoost/CatBoost/ExtraTrees ensemble. Turned the pipeline into FINSHEILD—a Next.js & FastAPI XAI console featuring live TreeSHAP attribution, confusion-matrix exploration, and a "Flip Verdict" simulator.',
  },
  {
    id: 'rocketride',
    passNo: '02',
    roleTag: 'TEAM LEADER',
    medal: '🥈',
    rank: '1st Runner Up · Team Lead',
    rankClass: 'rankGold',
    hue: '#ffd166',
    title: 'RocketRide × HackwithIndia Hackathon',
    org: 'BVUDET NM Chapter, Navi Mumbai',
    image: IMAGES.rocketride,
    imageWidth: 1599,
    imageHeight: 899,
    desc: 'Secured 1st Runner-Up at the hackathon organized by RocketRide, Devnovate, and HackwithIndia at Bharati Vidyapeeth University, Navi Mumbai. Pitched directly to RocketRide founders Rod Christensen and Ryan Christensen.',
  },
  {
    id: 'nhitm',
    passNo: '03',
    roleTag: 'TEAM LEADER',
    medal: '🥈',
    rank: '2nd Position · Team Lead',
    rankClass: 'rankGold',
    hue: '#ffd166',
    title: 'Pitch-Perfect Ideathon',
    org: 'NHITM — IIC & R&D Cell, Navi Mumbai',
    image: IMAGES.nhitmphoto,
    imageWidth: 1024,
    imageHeight: 936,
    imagePosition: 'center 16%',
    backImage: IMAGES.nhitm,
    backImageAlt: 'Pitch-Perfect Ideathon 2nd Position Certificate — NHITM',
    frontLabel: 'Award Photo',
    backLabel: 'Certificate View',
    desc: 'Secured 2nd Position at Pitch-Perfect, organized by New Horizon Institute of Technology & Management. Pitched NeelKavach — a blockchain-based verification platform eliminating ghost-forest claims in mangrove restoration.',
  },
  {
    id: 'unsaid',
    passNo: '04',
    roleTag: 'SOLO',
    medal: '🥈',
    rank: '1st Runner Up · Solo',
    rankClass: 'rankGold',
    hue: '#ff6659',
    title: 'AttentionX Hackathon',
    org: 'by UnsaidTalks',
    image: IMAGES.unsaidtalkshackathon,
    imageWidth: 1400,
    imageHeight: 990,
    desc: 'Built AttentionX solo — an autonomous AI video repurposing engine converting hours of podcasts and keynotes into sharp 60-second vertical Shorts with speaker face tracking and kinetic captions.',
  },
  {
    id: 'devlynix',
    passNo: '05',
    roleTag: 'SOLO',
    medal: '🥉',
    rank: '2nd Runner Up · Solo',
    rankClass: 'rankSilver',
    hue: '#e2e8f0',
    title: 'Devlynix Buildathon',
    org: 'by Devlynix',
    image: IMAGES.devlynixhackathon,
    imageWidth: 1400,
    imageHeight: 992,
    desc: 'Competed solo in an intensive rapid buildathon sprint and secured 2nd Runner Up, architecting, building, and shipping a complete end-to-end solution under tight competition deadlines.',
  },
  {
    id: 'coral',
    passNo: '06',
    roleTag: 'GLOBAL TOP 50',
    medal: '🌊',
    rank: 'Top 50 Internationally',
    rankClass: 'rankOcean',
    hue: '#38bdf8',
    title: 'WeMakeDevs × Coral Hackathon',
    org: 'WeMakeDevs × Coral Protocol',
    image: IMAGES.coralhackathon,
    imageWidth: 1400,
    imageHeight: 786,
    desc: 'Placed in the Global Top 50 at the international WeMakeDevs × Coral Protocol Hackathon, engineering coordinated multi-agent workflows benchmarked against worldwide developer submissions.',
  },
]

const CERTS = [
  {
    id: 'jpmorgan',
    badge: 'Certification',
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co.',
    meta: 'Mar 2026 · Verified Credential',
    image: IMAGES.jpmorganjobsim,
    imageWidth: 1400,
    imageHeight: 992,
    issuerColor: '#1a5276',
  },
  {
    id: 'acmegrade',
    badge: 'Training Program',
    title: 'Artificial Intelligence Training',
    issuer: 'Acmegrade',
    meta: 'Verified Completion · AI Track',
    image: IMAGES.aiacmegrade,
    imageWidth: 1400,
    imageHeight: 1068,
    issuerColor: '#1b4f72',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

function FlipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  )
}

function SubLabel({ children, certStyle, action }) {
  return (
    <div className={`${styles.subLabelRow} ${certStyle ? styles.subLabelCert : ''}`}>
      <span className={styles.subLabelLine} aria-hidden="true" />
      <p className={styles.subLabel}>{children}</p>
      <span className={styles.subLabelLine} aria-hidden="true" />
      {action}
    </div>
  )
}

/* ══════════════════════════════════════════
   Large Collectible Metallic Pass Card
   (Table-deal hand gather <-> wide exhibition scatter + 3D glare)
   ══════════════════════════════════════════ */
function AchievementPassCard({
  pass,
  index,
  total,
  handOffset,
  mobileGatherDy,
  isScattered,
  isMobile,
  slotRef,
  onOpenExhibit,
  onViewProject,
}) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const reducedMotion = useReducedMotion()

  // Subtle silky mouse-tracked 3D tilt & specular glare on scattered cards
  const tiltX = useSpring(0, { stiffness: 180, damping: 26, mass: 0.7 })
  const tiltY = useSpring(0, { stiffness: 180, damping: 26, mass: 0.7 })
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(20)
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.14), rgba(255, 209, 102, 0.05) 35%, transparent 65%)`

  const handlePointerMove = (e) => {
    if (isMobile || reducedMotion || !isScattered) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    tiltX.set((0.5 - py) * 7)
    tiltY.set((px - 0.5) * 9)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const resetTilt = () => {
    setIsHovered(false)
    tiltX.set(0)
    tiltY.set(0)
    glareX.set(50)
    glareY.set(20)
  }

  const centerOffset = index - (total - 1) / 2
  const gatheredTarget = isMobile
    ? {
        x: 0,
        y: mobileGatherDy || 0,
        rotate: 0,
        scale: 0.92 + index * 0.02,
      }
    : {
        x: (handOffset?.dx || 0) + centerOffset * 42,
        y: (handOffset?.dy || 0) + Math.pow(centerOffset, 2) * 8,
        rotate: centerOffset * 7,
        scale: 0.88,
      }

  const scatteredTarget = {
    x: 0,
    y: isHovered && !isMobile ? -12 : 0,
    rotate: 0,
    scale: isHovered && !isMobile ? 1.025 : 1,
  }

  const targetTransform = reducedMotion || isScattered ? scatteredTarget : gatheredTarget

  return (
    <motion.div
      ref={slotRef}
      className={styles.passSlot}
      style={{
        zIndex: isHovered ? 35 : isScattered ? 3 + index : 10 + index,
        '--pass-hue': pass.hue,
        '--card-idx': index,
      }}
      animate={targetTransform}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : isHovered
            ? { type: 'spring', stiffness: 190, damping: 24, mass: 0.8 }
            : isMobile
              ? {
                  type: 'spring',
                  stiffness: 92,
                  damping: 19,
                  mass: 1.05,
                  delay: isScattered ? index * 0.075 : (total - 1 - index) * 0.04,
                }
              : {
                  type: 'spring',
                  stiffness: 112,
                  damping: 22,
                  mass: 1.05,
                  delay: isScattered ? index * 0.065 : (total - 1 - index) * 0.035,
                }
      }
      onMouseEnter={() => {
        if (!isMobile) setIsHovered(true)
      }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
    >
      <div
        className={`${styles.passFloatLayer} ${
          isScattered && !reducedMotion && !isHovered && !isFlipped ? styles.passBreathing : ''
        }`}
      >
        <div className={styles.passPerspective}>
          <motion.div
            className={styles.passTiltStage}
            style={reducedMotion || isMobile ? undefined : { rotateX: tiltX, rotateY: tiltY }}
          >
            <motion.div
              className={styles.passFlipper}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.12 }
                  : { type: 'spring', stiffness: 145, damping: 22, mass: 1.0 }
              }
            >
            {/* ─── FRONT PASS FACE ─── */}
            <article
              className={`${styles.passFace} ${isHovered ? styles.passActive : ''} ${
                isFlipped ? styles.faceInactive : ''
              }`}
              aria-hidden={isFlipped}
              onClick={() => onOpenExhibit(index)}
              role="button"
              tabIndex={isFlipped ? -1 : 0}
              onKeyDown={pressKeys(() => onOpenExhibit(index))}
              title={`Open ${pass.title} exhibition drawer`}
            >
              <div className={styles.slotPunch} aria-hidden="true" />
              <div className={styles.passGridTex} aria-hidden="true" />
              <div className={styles.passBreathHalo} aria-hidden="true" />
              {!reducedMotion && (
                <motion.div
                  className={styles.passGlare}
                  style={{ background: glareBg }}
                  aria-hidden="true"
                />
              )}

              <div className={styles.passHeader}>
                <div className={styles.passSerialGroup}>
                  <span className={styles.passId}>PASS #{pass.passNo}</span>
                  <span
                    className={`${styles.roleBadge} ${
                      pass.rankClass === 'rankOcean' ? styles.roleBadgeOcean : ''
                    }`}
                  >
                    {pass.roleTag}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.passFlipBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(true)
                  }}
                  aria-label={`Flip ${pass.title} pass to read details`}
                  tabIndex={isFlipped ? -1 : 0}
                >
                  <span>Flip</span>
                  <FlipIcon />
                </button>
              </div>

              <div className={styles.passPhotoWrap}>
                <SafeImg
                  src={pass.image}
                  alt={pass.title}
                  width={pass.imageWidth}
                  height={pass.imageHeight}
                  className={styles.passImg}
                  style={pass.imagePosition ? { objectPosition: pass.imagePosition } : undefined}
                />
                <span className={styles.cornerTL} aria-hidden="true" />
                <span className={styles.cornerTR} aria-hidden="true" />
                <span className={styles.cornerBL} aria-hidden="true" />
                <span className={styles.cornerBR} aria-hidden="true" />
                <span className={styles.zoomHint}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                  {pass.backImage ? 'Inspect Photo' : 'Inspect Cert'}
                </span>
              </div>

              {/* Perforated tear seam + die-cut side notches */}
              <div className={styles.perforation}>
                <span className={styles.notchLeft} aria-hidden="true" />
                <span className={styles.perfLine} aria-hidden="true" />
                <span className={styles.notchRight} aria-hidden="true" />
              </div>

              <div className={styles.stubFooter}>
                <div className={styles.hackRankRow}>
                  <span className={styles.hackMedal}>{pass.medal}</span>
                  <span className={`${styles.hackRank} ${styles[pass.rankClass]}`}>{pass.rank}</span>
                </div>
                <h3 className={styles.hackTitle}>{pass.title}</h3>
                <p className={styles.hackOrg}>{pass.org}</p>

                <div className={styles.barcodeRow} aria-hidden="true">
                  <div className={styles.barcodeLines} />
                  <span className={styles.stubCode}>HM // 2026</span>
                </div>
              </div>
            </article>

            {/* ─── BACK PASS FACE ─── */}
            <div
              className={`${styles.passFace} ${styles.passBack} ${
                !isFlipped ? styles.faceInactive : ''
              }`}
              aria-hidden={!isFlipped}
            >
              <div className={styles.slotPunch} aria-hidden="true" />
              <div className={styles.passGridTex} aria-hidden="true" />
              <div className={styles.passBreathHalo} aria-hidden="true" />

              <div className={styles.passHeader}>
                <div className={styles.passSerialGroup}>
                  <span className={styles.passId}>LOG #{pass.passNo}</span>
                  <span
                    className={`${styles.roleBadge} ${
                      pass.rankClass === 'rankOcean' ? styles.roleBadgeOcean : ''
                    }`}
                  >
                    {pass.roleTag}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.passFlipBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(false)
                  }}
                  aria-label={`Flip ${pass.title} pass back to front`}
                  tabIndex={isFlipped ? 0 : -1}
                >
                  <span>Front</span>
                  <FlipIcon />
                </button>
              </div>

              {pass.backImage ? (
                <div className={styles.backTrophyStage}>
                  <div className={styles.backTrophyHeader}>
                    <div className={styles.hackRankRow}>
                      <span className={styles.hackMedal}>{pass.medal}</span>
                      <span className={`${styles.hackRank} ${styles[pass.rankClass]}`}>{pass.rank}</span>
                    </div>
                    <h3 className={styles.backTrophyTitle}>{pass.title}</h3>
                  </div>
                  <div className={styles.backTrophyWrap}>
                    <SafeImg
                      src={pass.backImage}
                      alt={pass.backImageAlt || `${pass.title} trophy`}
                      className={styles.backTrophyImg}
                    />
                  </div>
                </div>
              ) : (
                <div className={styles.backStoryWrap}>
                  <div className={styles.hackRankRow}>
                    <span className={styles.hackMedal}>{pass.medal}</span>
                    <span className={`${styles.hackRank} ${styles[pass.rankClass]}`}>{pass.rank}</span>
                  </div>
                  <h3 className={styles.backPassTitle}>{pass.title}</h3>
                  <p className={styles.hackOrg}>{pass.org}</p>
                  <p className={styles.backPassDesc}>{pass.desc}</p>
                </div>
              )}

              <div className={styles.perforation}>
                <span className={styles.notchLeft} aria-hidden="true" />
                <span className={styles.perfLine} aria-hidden="true" />
                <span className={styles.notchRight} aria-hidden="true" />
              </div>

              <div className={styles.backCtaWrap}>
                {pass.projectId ? (
                  <button
                    type="button"
                    className={styles.expandCertBtn}
                    onClick={(e) => {
                      e.stopPropagation()
                      onViewProject(pass.projectId)
                    }}
                    tabIndex={isFlipped ? 0 : -1}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                    View Project
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.expandCertBtn}
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenExhibit(index, true)
                    }}
                    tabIndex={isFlipped ? 0 : -1}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                    Inspect Certificate Drawer
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════
   Collectible Pass Exhibition Drawer / Modal
   (High-res cert left + full story & prev/next pass cycling right)
   ══════════════════════════════════════════ */
function PassExhibitDrawer({ activeIndex, initialBack, isMobile, onChangeIndex, onClose, onViewProject }) {
  const isOpen = activeIndex !== null
  const pass = isOpen ? ACHIEVEMENT_PASSES[activeIndex] : null
  const [showBackMedia, setShowBackMedia] = useState(Boolean(initialBack))
  const dragControls = useDragControls()

  useEffect(() => {
    setShowBackMedia(Boolean(initialBack))
  }, [pass?.id, initialBack])

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % ACHIEVEMENT_PASSES.length)
      else if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + ACHIEVEMENT_PASSES.length) % ACHIEVEMENT_PASSES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, activeIndex, onChangeIndex, onClose])

  const activePhotoSrc = pass?.backImage && showBackMedia ? pass.backImage : pass?.image
  const activePhotoAlt = pass?.backImage && showBackMedia ? (pass.backImageAlt || pass.title) : pass?.title

  return (
    <AnimatePresence>
      {pass && (
        <motion.div
          className={styles.exhibitBackdrop}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${pass.title} exhibition`}
        >
          <motion.div
            key={pass.id}
            className={styles.exhibitDrawer}
            style={{ '--exhibit-hue': pass.hue }}
            onClick={(e) => e.stopPropagation()}
            initial={isMobile ? { opacity: 0, y: 48 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { opacity: 0, y: 64 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 25 }}
            drag={isMobile ? 'y' : false}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.7 }}
            onDragEnd={(_, info) => {
              if (isMobile && (info.offset.y > 75 || info.velocity.y > 380)) {
                onClose()
              }
            }}
          >
            {isMobile && (
              <div
                className={styles.sheetHandleZone}
                onPointerDown={(e) => dragControls.start(e)}
                aria-hidden="true"
              >
                <span className={styles.sheetHandlePill} />
              </div>
            )}
            <div
              className={styles.exhibitTopBar}
              style={isMobile ? { touchAction: 'none' } : undefined}
              onPointerDown={(e) => {
                if (!isMobile) return
                if (e.target instanceof Element && e.target.closest('button')) return
                dragControls.start(e)
              }}
            >
              <div className={styles.passSerialGroup}>
                <span className={styles.passId}>PASS #{pass.passNo}</span>
                <span
                  className={`${styles.roleBadge} ${
                    pass.rankClass === 'rankOcean' ? styles.roleBadgeOcean : ''
                  }`}
                >
                  {pass.roleTag}
                </span>
              </div>
              <button
                type="button"
                className={styles.exhibitCloseBtn}
                onClick={onClose}
                aria-label="Close exhibition drawer"
              >
                Close ×
              </button>
            </div>

            <div className={styles.exhibitGrid}>
              <div className={styles.exhibitMediaCol}>
                <div className={styles.exhibitImgFrame}>
                  <img
                    src={activePhotoSrc}
                    alt={activePhotoAlt}
                    className={styles.exhibitImg}
                  />
                </div>
                {pass.backImage && (
                  <div className={styles.exhibitMediaSwitch} role="group" aria-label="Switch achievement photo">
                    <button
                      type="button"
                      className={`${styles.exhibitMediaBtn} ${!showBackMedia ? styles.exhibitMediaActive : ''}`}
                      onClick={() => setShowBackMedia(false)}
                    >
                      {pass.frontLabel || 'Front Photo'}
                    </button>
                    <button
                      type="button"
                      className={`${styles.exhibitMediaBtn} ${showBackMedia ? styles.exhibitMediaActive : ''}`}
                      onClick={() => setShowBackMedia(true)}
                    >
                      {pass.backLabel || 'Back View'}
                    </button>
                  </div>
                )}
              </div>

              <div className={styles.exhibitBody}>
                <div className={styles.hackRankRow}>
                  <span className={styles.hackMedal}>{pass.medal}</span>
                  <span className={`${styles.hackRank} ${styles[pass.rankClass]}`}>{pass.rank}</span>
                </div>
                <h3 className={styles.exhibitTitle}>{pass.title}</h3>
                <p className={styles.exhibitOrg}>{pass.org}</p>
                <p className={styles.exhibitDesc}>{pass.desc}</p>

                {pass.projectId && (
                  <button
                    type="button"
                    className={styles.exhibitProjectBtn}
                    onClick={() => {
                      onClose()
                      onViewProject(pass.projectId)
                    }}
                  >
                    <span>View Project</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </button>
                )}

                <div className={styles.exhibitNavRow}>
                  <button
                    type="button"
                    className={styles.exhibitNavBtn}
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + ACHIEVEMENT_PASSES.length) % ACHIEVEMENT_PASSES.length)
                    }
                  >
                    ← Prev Pass
                  </button>
                  <span className={styles.exhibitCounter}>
                    {activeIndex + 1} / {ACHIEVEMENT_PASSES.length}
                  </span>
                  <button
                    type="button"
                    className={styles.exhibitNavBtn}
                    onClick={() => onChangeIndex((activeIndex + 1) % ACHIEVEMENT_PASSES.length)}
                  >
                    Next Pass →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ══════════════════════════════════════════
   Compact Horizontal Split Certification Card
   ══════════════════════════════════════════ */
function CertCard({ cert, onOpen }) {
  const open = () => onOpen(cert.image, cert.title)
  return (
    <motion.article
      className={`${styles.certCard} ${styles.clickable}`}
      variants={fadeUp}
      whileHover={{ y: -4 }}
      onClick={open}
      role="button"
      tabIndex={0}
      onKeyDown={pressKeys(open)}
      title="Click to view certificate"
    >
      <div className={styles.certImgWrapper}>
        <SafeImg
          src={cert.image}
          alt={cert.title}
          width={cert.imageWidth}
          height={cert.imageHeight}
          className={styles.certImg}
        />
      </div>

      <div className={styles.certBody}>
        <div className={styles.certTopMeta}>
          <span className={styles.certBadge}>
            <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor">
              <circle cx="3" cy="3" r="3" />
            </svg>
            {cert.badge}
          </span>
          <span className={styles.certDateMeta}>{cert.meta}</span>
        </div>
        <h3 className={styles.certTitle}>{cert.title}</h3>
        <div className={styles.certFooterRow}>
          <p className={styles.certIssuer}>
            <span
              className={styles.certIssuerIcon}
              style={{ background: cert.issuerColor + '33' }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" opacity="0.8">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14H7.5v-1.5h9V16zm0-3H7.5v-1.5h9V13zm0-3H7.5V8.5h9V10z" />
              </svg>
            </span>
            {cert.issuer}
          </p>
          <span className={styles.certInspectHint} aria-hidden="true">View ↗</span>
        </div>
      </div>
    </motion.article>
  )
}

/* ══════════════════════════════════════════
   Main Component
   ══════════════════════════════════════════ */
export default function Achievements() {
  const { navigateToProjects } = usePortfolio()
  const [certLightbox, setCertLightbox] = useState(null)
  const [exhibitIndex, setExhibitIndex] = useState(null)
  const [exhibitStartBack, setExhibitStartBack] = useState(false)
  const [manualGather, setManualGather] = useState(false)
  const [handOffsets, setHandOffsets] = useState([])
  const [slotCentersY, setSlotCentersY] = useState([])
  const [mobileAnchorIdx, setMobileAnchorIdx] = useState(0)
  const [mobileInView, setMobileInView] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)').matches : false
  )

  const sectionRef = useRef(null)
  const deckRef = useRef(null)
  const slotRefs = useRef([])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Measure natural CSS slot positions (unaffected by Framer transforms) so ALL cards gather cleanly into one hand
  const measureOffsets = useCallback(() => {
    const deck = deckRef.current
    if (!deck) return
    const centerX = deck.clientWidth / 2
    const centerY = deck.clientHeight / 2
    const cys = []
    const next = ACHIEVEMENT_PASSES.map((_, i) => {
      const el = slotRefs.current[i]
      if (!el) {
        cys.push(0)
        return { dx: 0, dy: 0 }
      }
      const cy = el.offsetTop + el.offsetHeight / 2
      cys.push(cy)
      return {
        dx: centerX - (el.offsetLeft + el.offsetWidth / 2),
        dy: centerY - cy,
      }
    })
    setSlotCentersY(cys)
    setHandOffsets(next)
  }, [])

  useLayoutEffect(() => {
    measureOffsets()
    const deck = deckRef.current
    if (!deck || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measureOffsets)
    ro.observe(deck)
    return () => ro.disconnect()
  }, [measureOffsets])

  const isDesktopInView = useInView(deckRef, { once: false, amount: 0.16 })

  // Mobile scroll check: keep all 5 cards gathered in a visible top hand until deck crosses 45% viewport height,
  // stay scattered across all 5 passes, and gather back cleanly when leaving top or bottom.
  useEffect(() => {
    if (!isMobile) return
    let raf = 0
    const evaluate = () => {
      raf = 0
      const deck = deckRef.current
      if (!deck) return
      const rect = deck.getBoundingClientRect()
      const triggerY = window.innerHeight * 0.45
      if (rect.top >= triggerY) {
        setMobileAnchorIdx(0)
        setMobileInView(false)
      } else if (rect.bottom <= 150) {
        setMobileAnchorIdx(ACHIEVEMENT_PASSES.length - 1)
        setMobileInView(false)
      } else {
        setMobileInView(true)
      }
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(evaluate)
    }
    evaluate()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isMobile])

  const isInView = isMobile ? mobileInView : isDesktopInView
  const isScattered = isInView && !manualGather

  const handleToggleGather = () => {
    setManualGather((prev) => {
      const nextGather = !prev
      if (nextGather && isMobile && deckRef.current && slotCentersY.length) {
        const rect = deckRef.current.getBoundingClientRect()
        const viewMidInDeck = window.innerHeight * 0.46 - rect.top
        let bestIdx = 0
        let bestDist = Infinity
        slotCentersY.forEach((cy, idx) => {
          const d = Math.abs(cy - viewMidInDeck)
          if (d < bestDist) {
            bestDist = d
            bestIdx = idx
          }
        })
        setMobileAnchorIdx(bestIdx)
      }
      return nextGather
    })
  }

  // Cascade cards vertically so each card's top 48px header strip stays visible stacked upon the next
  const anchorCy = slotCentersY[mobileAnchorIdx] ?? slotCentersY[0] ?? 0
  const mobileGatherDys = slotCentersY.map((cy, i) => anchorCy + (i - mobileAnchorIdx) * 48 - cy)

  const handleViewProject = useCallback(
    (projectId) => {
      navigateToProjects({ category: 'all', tech: null, projectId })
    },
    [navigateToProjects]
  )

  const handleOpenExhibit = useCallback((idx, startBack = false) => {
    setExhibitStartBack(Boolean(startBack))
    setExhibitIndex(idx)
  }, [])

  const handleCloseExhibit = useCallback(() => {
    setExhibitIndex(null)
    setExhibitStartBack(false)
  }, [])

  const openCertLightbox = useCallback((src, alt) => setCertLightbox({ src, alt }), [])
  const closeCertLightbox = useCallback(() => setCertLightbox(null), [])

  return (
    <section ref={sectionRef} className={styles.section} id="achievements">
      <Lightbox item={certLightbox} onClose={closeCertLightbox} />
      <PassExhibitDrawer
        activeIndex={exhibitIndex}
        initialBack={exhibitStartBack}
        isMobile={isMobile}
        onChangeIndex={(nextIdx) => {
          setExhibitStartBack(false)
          setExhibitIndex(nextIdx)
        }}
        onClose={handleCloseExhibit}
        onViewProject={handleViewProject}
      />

      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className={styles.sectionTag}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <circle cx="5" cy="5" r="5" />
          </svg>
          Recognition · {ACHIEVEMENT_PASSES.length} Passes · {CERTS.length} Credentials
        </div>
        <h2 className={styles.sectionTitle}>
          <MaskedReveal>Achievements &amp;</MaskedReveal>{' '}
          <MaskedReveal delay={0.07}>
            <em className={styles.titleSerif}>Certifications</em>
          </MaskedReveal>
        </h2>
        <p className={styles.sectionDesc}>
          Hackathon podiums, global Top 50 finish, and verified industry credentials collected along the journey.
        </p>
        <p className={styles.milestoneCallout}>
          <span className={styles.milestoneNum}>
            4<span className={styles.milestoneX}>x</span>
          </span>{' '}
          <span className={styles.milestoneLabel}>Hackathon +</span>{' '}
          <span className={styles.milestoneNum}>
            1<span className={styles.milestoneX}>x</span>
          </span>{' '}
          <span className={styles.milestoneLabel}>Ideathon Winner,</span>{' '}
          <span className={styles.milestoneRest}>and just getting started</span>
        </p>
      </motion.div>

      {/* ── Large 3+2 Collector Deck Stage ── */}
      <SubLabel
        action={
          <button
            type="button"
            className={styles.dealToggleBtn}
            onClick={handleToggleGather}
            aria-pressed={manualGather}
          >
            {manualGather ? 'Deal Cards ↗' : 'Hold in Hand ↺'}
          </button>
        }
      >
        Hackathon Wins &amp; Global Rankings
      </SubLabel>
      <p className={styles.deckHint}>
        {isMobile
          ? 'Tap any pass to open exhibition drawer · Flip for story'
          : 'Click any pass to inspect exhibition drawer · Flip for story'}
      </p>

      <div
        ref={deckRef}
        className={styles.hackDeck}
        data-scattered={isScattered ? 'true' : 'false'}
      >
        {ACHIEVEMENT_PASSES.map((pass, i) => (
          <AchievementPassCard
            key={pass.id}
            pass={pass}
            index={i}
            total={ACHIEVEMENT_PASSES.length}
            handOffset={handOffsets[i]}
            mobileGatherDy={mobileGatherDys[i]}
            isScattered={isScattered}
            isMobile={isMobile}
            slotRef={(el) => {
              slotRefs.current[i] = el
            }}
            onOpenExhibit={handleOpenExhibit}
            onViewProject={handleViewProject}
          />
        ))}
      </div>

      {/* ── Compact Horizontal Split Certifications ── */}
      <SubLabel certStyle>Certifications</SubLabel>
      <motion.div
        className={styles.certsGrid}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {CERTS.map((c) => (
          <CertCard key={c.id} cert={c} onOpen={openCertLightbox} />
        ))}
      </motion.div>
    </section>
  )
}
