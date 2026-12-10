import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import Lightbox from './Lightbox'
import styles from './Achievements.module.css'
import { IMAGES } from '../data/images'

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
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2">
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

/* Keyboard activation for card-as-button pattern (Enter + Space) */
const pressKeys = (fn) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

/* ════════════════════════════════════════════
   UNIFIED 5 ACHIEVEMENT CARDS (Including Coral Top 50)
   ════════════════════════════════════════════ */
const ACHIEVEMENT_PASSES = [
  {
    id: 'rocketride',
    passNo: '01',
    roleTag: 'TEAM LEADER',
    medal: '🥈',
    rank: '1st Runner Up (Team Lead)',
    rankClass: 'rankGold',
    title: 'RocketRide × HackwithIndia Hackathon',
    org: 'BVUDET NM Chapter, Navi Mumbai',
    image: IMAGES.rocketride,
    imageWidth: 1599,
    imageHeight: 899,
    desc: 'Secured 1st Runner-Up at a hackathon organized by RocketRide, Devnovate, and HackwithIndia, hosted at Bharati Vidyapeeth University, Navi Mumbai. Pitched directly to RocketRide founders Rod Christensen and Ryan Christensen.',
  },
  {
    id: 'nhitm',
    passNo: '02',
    roleTag: 'TEAM LEADER',
    medal: '🥈',
    rank: '2nd Position (Team Lead)',
    rankClass: 'rankGold',
    title: 'Pitch-Perfect Ideathon',
    org: 'NHITM — IIC & R&D Cell, Navi Mumbai',
    image: IMAGES.nhitm,
    imageWidth: 1536,
    imageHeight: 1089,
    desc: 'Secured 2nd Position at Pitch-Perfect, organized by New Horizon Institute of Technology & Management. Pitched NeelKavach — a blockchain-based verification platform eliminating ghost-forest claims in mangrove restoration.',
  },
  {
    id: 'unsaid',
    passNo: '03',
    roleTag: 'SOLO',
    medal: '🥈',
    rank: '1st Runner Up (Solo)',
    rankClass: 'rankGold',
    title: 'AttentionX Hackathon',
    org: 'by UnsaidTalks',
    image: IMAGES.unsaidtalkshackathon,
    imageWidth: 1400,
    imageHeight: 990,
    desc: 'Built AttentionX — an autonomous AI video repurposing engine converting hours of podcasts and keynotes into sharp 60-second vertical Shorts with speaker framing and kinetic captions.',
  },
  {
    id: 'devlynix',
    passNo: '04',
    roleTag: 'SOLO',
    medal: '🥉',
    rank: '2nd Runner Up (Solo)',
    rankClass: 'rankSilver',
    title: 'Devlynix Buildathon',
    org: 'by Devlynix',
    image: IMAGES.devlynixhackathon,
    imageWidth: 1400,
    imageHeight: 992,
    desc: 'Competed against strong teams in an intensive rapid buildathon sprint and secured 2nd Runner Up, engineering and shipping a complete solution end-to-end under strict time limits.',
  },
  {
    id: 'coral',
    passNo: '05',
    roleTag: 'GLOBAL TOP 50',
    medal: '🌊',
    rank: 'Top 50 Internationally',
    rankClass: 'rankOcean',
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
    image: IMAGES.aiacmegrade,
    imageWidth: 1400,
    imageHeight: 1068,
    issuerColor: '#1b4f72',
  },
]

// Held-in-hand fan parameters when user has not entered / has left the section
const HAND_ANGLES = [-12, -6, 0, 6, 12]
const HAND_Y = [22, 7, 0, 7, 22]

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

function SubLabel({ children, certStyle }) {
  return (
    <p className={`${styles.subLabel} ${certStyle ? styles.subLabelCert : ''}`}>
      {children}
    </p>
  )
}

/* ══════════════════════════════════════════
   Collectible Metallic Pass Stub (Held in Hand <-> Scattered)
   ══════════════════════════════════════════ */
function AchievementPassCard({
  pass,
  index,
  isScattered,
  isCompact,
  onOpen,
}) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const reducedMotion = useReducedMotion()

  const openCert = () => onOpen(pass.image, pass.title)

  // Hand-gathered vs Separate scattered target transform (pure GPU transform, zero reflow)
  const gatheredTarget = isCompact
    ? {
        x: 0,
        y: (2 - index) * 28,
        rotate: [-3, 1.5, 0, -1.5, 3][index] ?? 0,
        scale: 0.94,
      }
    : {
        x: `${(2 - index) * 86}%`,
        y: HAND_Y[index] ?? 0,
        rotate: HAND_ANGLES[index] ?? 0,
        scale: 0.94,
      }

  const scatteredTarget = {
    x: isCompact ? 0 : '0%',
    y: isHovered && !isCompact ? -10 : 0,
    rotate: 0,
    scale: isHovered && !isCompact ? 1.03 : 1,
  }

  const targetTransform = reducedMotion || isScattered ? scatteredTarget : gatheredTarget

  return (
    <motion.div
      className={styles.passSlot}
      style={{
        zIndex: isHovered ? 30 : isScattered ? 2 : index + 2,
      }}
      animate={targetTransform}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : {
              type: 'spring',
              stiffness: 185,
              damping: 22,
              mass: 0.85,
              delay: isHovered ? 0 : (isScattered ? index * 0.045 : (4 - index) * 0.025),
            }
      }
      onMouseEnter={() => { if (!isCompact) setIsHovered(true) }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.passPerspective}>
        <motion.div
          className={styles.passFlipper}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={
            reducedMotion
              ? { duration: 0.12 }
              : { type: 'spring', stiffness: 210, damping: 24, mass: 0.9 }
          }
        >
          {/* ─── FRONT PASS FACE ─── */}
          <article
            className={`${styles.passFace} ${isHovered ? styles.passActive : ''} ${isFlipped ? styles.faceInactive : ''}`}
            aria-hidden={isFlipped}
            onClick={openCert}
            role="button"
            tabIndex={isFlipped ? -1 : 0}
            onKeyDown={pressKeys(openCert)}
            title="Click to inspect certificate"
          >
            <div className={styles.slotPunch} aria-hidden="true" />
            <div className={styles.passGridTex} aria-hidden="true" />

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
              />
              <span className={styles.cornerTL} aria-hidden="true" />
              <span className={styles.cornerTR} aria-hidden="true" />
              <span className={styles.cornerBL} aria-hidden="true" />
              <span className={styles.cornerBR} aria-hidden="true" />
              <span className={styles.zoomHint}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                Cert
              </span>
            </div>

            {/* Perforated ticket stub divider + semicircular die-cut notches */}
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
                <span className={styles.stubCode}>HM · 2026</span>
              </div>
            </div>
          </article>

          {/* ─── BACK PASS FACE ─── */}
          <div
            className={`${styles.passFace} ${styles.passBack} ${!isFlipped ? styles.faceInactive : ''}`}
            aria-hidden={!isFlipped}
          >
            <div className={styles.slotPunch} aria-hidden="true" />
            <div className={styles.passGridTex} aria-hidden="true" />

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

            <div className={styles.backStoryWrap}>
              <div className={styles.hackRankRow}>
                <span className={styles.hackMedal}>{pass.medal}</span>
                <span className={`${styles.hackRank} ${styles[pass.rankClass]}`}>{pass.rank}</span>
              </div>
              <h3 className={styles.backPassTitle}>{pass.title}</h3>
              <p className={styles.hackOrg}>{pass.org}</p>
              <p className={styles.backPassDesc}>{pass.desc}</p>
            </div>

            <div className={styles.perforation}>
              <span className={styles.notchLeft} aria-hidden="true" />
              <span className={styles.perfLine} aria-hidden="true" />
              <span className={styles.notchRight} aria-hidden="true" />
            </div>

            <div className={styles.backCtaWrap}>
              <button
                type="button"
                className={styles.expandCertBtn}
                onClick={(e) => {
                  e.stopPropagation()
                  openCert()
                }}
                tabIndex={isFlipped ? 0 : -1}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                Inspect Certificate
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════
   Certification Card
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
        <span className={styles.certBadge}>
          <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor">
            <circle cx="3" cy="3" r="3" />
          </svg>
          {cert.badge}
        </span>
        <h3 className={styles.certTitle}>{cert.title}</h3>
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
      </div>
    </motion.article>
  )
}

/* ══════════════════════════════════════════
   Main Component
   ══════════════════════════════════════════ */
export default function Achievements() {
  const [lightbox, setLightbox] = useState(null)
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  )

  const sectionRef = useRef(null)
  const deckRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)')
    const sync = () => setIsCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Observe the 5-card deck itself so users watch the fanned hand scatter open
  // when entering the cards and re-gather smoothly when scrolling out of view
  const isDesktopDeckInView = useInView(deckRef, { once: false, amount: 0.42 })
  const isMobileDeckInView = useInView(deckRef, { once: false, amount: 0.06 })
  const isScattered = isCompact ? isMobileDeckInView : isDesktopDeckInView

  const openLightbox = useCallback((src, alt) => setLightbox({ src, alt }), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <section ref={sectionRef} className={styles.section} id="achievements">
      <Lightbox item={lightbox} onClose={closeLightbox} />

      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <div className={styles.sectionTag}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <circle cx="5" cy="5" r="5" />
          </svg>
          Recognition
        </div>
        <h2 className={styles.sectionTitle}>
          Achievements &amp; <span className={styles.titleGrad}>Certifications</span>
        </h2>
        <p className={styles.sectionDesc}>
          Hackathon wins, global Top 50 finish, and professional certifications that mark my journey as a developer.
        </p>
      </motion.div>

      {/* ── Unified 5-Card Collectible Deck (Gathers in Hand / Scatters in View) ── */}
      <SubLabel>Hackathon Wins &amp; Global Rankings</SubLabel>
      <p className={styles.deckHint}>
        {isCompact
          ? 'Tap a pass to view certificate · Flip for story'
          : 'Click any pass to open certificate · Flip for full story'}
      </p>

      <div ref={deckRef} className={styles.hackDeck} data-scattered={isScattered ? 'true' : 'false'}>
        {ACHIEVEMENT_PASSES.map((pass, i) => (
          <AchievementPassCard
            key={pass.id}
            pass={pass}
            index={i}
            isScattered={isScattered}
            isCompact={isCompact}
            onOpen={openLightbox}
          />
        ))}
      </div>

      {/* ── Certifications ── */}
      <SubLabel certStyle>Certifications</SubLabel>
      <motion.div
        className={styles.certsGrid}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {CERTS.map((c) => (
          <CertCard key={c.id} cert={c} onOpen={openLightbox} />
        ))}
      </motion.div>
    </section>
  )
}
