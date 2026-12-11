import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BrandIcon } from '../data/icons'
import { IMAGES } from '../data/images'
import { QR_CONNECT } from '../data/qrCode'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './HangingIdCard.module.css'

const CARD_STATS = [
  { emoji: '🏆', value: '3×', label: 'Hackathon Wins', tone: 'gold' },
  { emoji: '💡', value: '1×', label: 'Ideathon Win', tone: 'coral' },
  { emoji: '⭐', value: '8+', label: 'Achievements', tone: 'ivory' },
]

const PASS_LINKS = [
  {
    id: 'github',
    label: 'github.com/hmcommits',
    href: 'https://github.com/hmcommits',
    external: true,
    iconType: 'brand',
  },
  {
    id: 'linkedin',
    label: 'linkedin.com/in/harsh-mayekar',
    href: 'https://www.linkedin.com/in/harsh-mayekar/',
    external: true,
    iconType: 'brand',
  },
  {
    id: 'gmail',
    label: 'hvpharsh0801@gmail.com',
    href: 'mailto:hvpharsh0801@gmail.com',
    external: false,
    iconType: 'brand',
  },
  {
    id: 'whatsapp',
    label: '+91 93729 72446 · WhatsApp',
    href: 'https://wa.me/919372972446',
    external: true,
    iconType: 'brand',
  },
  {
    id: 'resume',
    label: 'Download Resume (PDF)',
    href: '/assets/Harsh_Mayekar_Resume.pdf',
    download: 'Harsh_Mayekar_Resume.pdf',
    iconType: 'download',
  },
]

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

/* Crimson folded strap + brushed gunmetal keeper clamp, D-ring, swivel & lobster clasp */
function LanyardHardware() {
  return (
    <div className={styles.claspAssembly} aria-hidden="true">
      <svg className={styles.claspSvg} viewBox="0 0 56 76" fill="none">
        <defs>
          {/* Folded crimson twill ribbon end */}
          <linearGradient id="cuffCrimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#420609" />
            <stop offset="14%" stopColor="#7b1015" />
            <stop offset="50%" stopColor="#a81c23" />
            <stop offset="86%" stopColor="#7b1015" />
            <stop offset="100%" stopColor="#420609" />
          </linearGradient>
          <pattern id="cuffRibs" width="26" height="3" patternUnits="userSpaceOnUse">
            <rect width="26" height="1" fill="rgba(255,255,255,0.08)" />
            <rect y="1" width="26" height="2" fill="rgba(12,0,2,0.34)" />
          </pattern>

          {/* Brushed gunmetal / dark silver chrome gradients */}
          <linearGradient id="gunmetalHoriz" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#272a30" />
            <stop offset="16%" stopColor="#6b7280" />
            <stop offset="44%" stopColor="#e5e7eb" />
            <stop offset="62%" stopColor="#9ca3af" />
            <stop offset="84%" stopColor="#4b5563" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>
          <linearGradient id="gunmetalDiag" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e5e7eb" />
            <stop offset="25%" stopColor="#9ca3af" />
            <stop offset="56%" stopColor="#4b5563" />
            <stop offset="84%" stopColor="#1f2937" />
            <stop offset="100%" stopColor="#6b7280" />
          </linearGradient>
          <linearGradient id="gunmetalVert" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3f4f6" />
            <stop offset="35%" stopColor="#9ca3af" />
            <stop offset="72%" stopColor="#4b5563" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>
          <radialGradient id="steelRivet" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#9ca3af" />
            <stop offset="100%" stopColor="#272a30" />
          </radialGradient>
        </defs>

        {/* Brushed gunmetal D-ring emerging from folded crimson strap */}
        <path
          d="M15.5 14.5 H40.5 V21.5 C40.5 28.4 34.4 33 28 33 C21.6 33 15.5 28.4 15.5 21.5 Z"
          stroke="url(#gunmetalDiag)"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M16.8 21.6 C16.8 27.6 22 31.8 28 31.8 C34 31.8 39.2 27.6 39.2 21.6"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Folded crimson strap loop */}
        <rect x="15" y="0" width="26" height="17" rx="1.5" fill="url(#cuffCrimson)" />
        <rect x="15" y="0" width="26" height="17" rx="1.5" fill="url(#cuffRibs)" />
        <line x1="18.5" y1="0" x2="18.5" y2="17" stroke="rgba(255,128,118,0.22)" strokeWidth="0.8" strokeDasharray="2 1.5" />
        <line x1="37.5" y1="0" x2="37.5" y2="17" stroke="rgba(255,128,118,0.22)" strokeWidth="0.8" strokeDasharray="2 1.5" />

        {/* Brushed gunmetal horizontal keeper clamp with 2 circular rivets */}
        <rect
          x="13.5"
          y="4.2"
          width="29"
          height="8"
          rx="2"
          fill="url(#gunmetalVert)"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="0.65"
        />
        <line x1="14.5" y1="5.2" x2="41.5" y2="5.2" stroke="rgba(255,255,255,0.45)" strokeWidth="0.6" />
        <circle cx="23.5" cy="8.2" r="1.7" fill="#1f2937" />
        <circle cx="23.5" cy="8.2" r="1.2" fill="url(#steelRivet)" />
        <circle cx="32.5" cy="8.2" r="1.7" fill="#1f2937" />
        <circle cx="32.5" cy="8.2" r="1.2" fill="url(#steelRivet)" />

        {/* Stepped gunmetal swivel head & collar */}
        <rect x="24.5" y="30.8" width="7" height="3.2" rx="1.2" fill="url(#gunmetalHoriz)" />
        <rect
          x="21"
          y="33.5"
          width="14"
          height="5.2"
          rx="2"
          fill="url(#gunmetalHoriz)"
          stroke="rgba(255,255,255,0.36)"
          strokeWidth="0.6"
        />
        <rect x="22.5" y="38.5" width="11" height="2.8" rx="1" fill="url(#gunmetalHoriz)" />

        {/* Sculpted brushed gunmetal lobster clasp housing + right-side thumb lever */}
        <path
          d="M22.5 41 H33.5 L36.4 49.8 C36.8 51.3 35.7 52.8 34.1 52.8 H21.9 C20.3 52.8 19.2 51.3 19.6 49.8 Z"
          fill="url(#gunmetalDiag)"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="0.7"
        />
        <path
          d="M24 42.4 H32 L33.8 49 H22.2 Z"
          fill="rgba(255, 255, 255, 0.08)"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="0.5"
        />
        {/* Recessed clasp pivot pin */}
        <circle cx="28" cy="47.2" r="2.6" fill="#1f2937" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
        <circle cx="28" cy="47.2" r="1.5" fill="url(#steelRivet)" />

        {/* Thumb trigger tab sticking out on right */}
        <path
          d="M35.2 46 H40.5 C42 46 43 47 43 48.5 C43 50 42 51 40.5 51 H34.8 Z"
          fill="url(#gunmetalDiag)"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="0.6"
        />

        {/* Curved J-hook & split spring gate wrapping neatly into pill slot */}
        <path
          d="M32.2 52.6 C35.8 56.4 35.8 66.2 30.2 69.8 C26 72.4 20.5 70.6 19.4 66.2 C18.6 63 20.2 59.8 23 58.5"
          stroke="url(#gunmetalDiag)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M21.8 52.6 L19.4 61.5"
          stroke="url(#gunmetalHoriz)"
          strokeWidth="3.3"
          strokeLinecap="round"
        />
        {/* Crisp metallic rim highlights */}
        <path
          d="M33.2 55.8 C35.1 59.6 34.4 66 29.8 68.7"
          stroke="rgba(255, 255, 255, 0.65)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M21.5 53.6 L19.8 60"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function QrBadge({ qr, label }) {
  return (
    <div className={styles.qrTile} title={label}>
      <svg
        className={styles.qrSvg}
        viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <path d={qr.path} fill="#120303" />
      </svg>
    </div>
  )
}

export default function HangingIdCard({ className = '' }) {
  const reducedMotion = useReducedMotion()
  const { flipSignal } = usePortfolio()
  const [isFlipped, setIsFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (flipSignal > 0) setIsFlipped((f) => !f)
  }, [flipSignal])
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  )
  const [canDrag, setCanDrag] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true
  )

  const pointerStartRef = useRef(null)
  const didDragRef = useRef(false)

  const strapLen = isCompact ? 26 : 740
  const strapLenMv = useMotionValue(strapLen)
  const enableDrag = canDrag && !isCompact && !reducedMotion

  // Drag position relative to rest clip point
  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)

  useEffect(() => {
    const compactMq = window.matchMedia('(max-width: 1024px)')
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)')

    const sync = () => {
      const compact = compactMq.matches
      setIsCompact(compact)
      setCanDrag(hoverMq.matches)
      strapLenMv.set(compact ? 26 : 740)
    }

    sync()
    compactMq.addEventListener('change', sync)
    hoverMq.addEventListener('change', sync)
    return () => {
      compactMq.removeEventListener('change', sync)
      hoverMq.removeEventListener('change', sync)
    }
  }, [strapLenMv])

  // Dynamic lanyard strap rotation & length so strap stays locked to folded cuff during drag
  const strapTop = useTransform(strapLenMv, (len) => -49 - len)
  const strapRotate = useTransform([dragX, dragY, strapLenMv], ([cx, cy, len]) =>
    (Math.atan2(-cx, len + cy) * 180) / Math.PI
  )
  const strapHeight = useTransform([dragX, dragY, strapLenMv], ([cx, cy, len]) =>
    Math.hypot(cx, len + cy)
  )

  // Card pendulum sway lagging subtly behind horizontal drag
  const rawSwing = useTransform(dragX, [-110, 0, 110], [10, 0, -10])
  const cardSwing = useSpring(rawSwing, { stiffness: 190, damping: 14, mass: 0.9 })

  // Subtle 3D tilt & specular glare on mouse hover
  const tiltX = useSpring(0, { stiffness: 250, damping: 24 })
  const tiltY = useSpring(0, { stiffness: 250, damping: 24 })
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(25)
  const glareBackX = useTransform(glareX, (v) => 100 - v)
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.14), rgba(255, 102, 89, 0.06) 35%, transparent 65%)`
  const glareBackBg = useMotionTemplate`radial-gradient(circle at ${glareBackX}% ${glareY}%, rgba(255, 255, 255, 0.14), rgba(255, 102, 89, 0.06) 35%, transparent 65%)`

  const handlePointerMove = (e) => {
    if (!canDrag || reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    tiltX.set((0.5 - py) * 10)
    tiltY.set((px - 0.5) * 12)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const handlePointerLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
    glareX.set(50)
    glareY.set(25)
  }

  const handlePointerDown = (e) => {
    didDragRef.current = false
    pointerStartRef.current = { x: e.clientX, y: e.clientY }
  }

  const handleCardClick = (e) => {
    if (e.target.closest('a, button')) return
    if (didDragRef.current) {
      didDragRef.current = false
      pointerStartRef.current = null
      return
    }

    if (pointerStartRef.current) {
      const moved = Math.hypot(
        e.clientX - pointerStartRef.current.x,
        e.clientY - pointerStartRef.current.y
      )
      pointerStartRef.current = null
      if (moved > 6) return
    }
    setIsFlipped((f) => !f)
  }

  const toggleFlip = (e) => {
    e.stopPropagation()
    setIsFlipped((f) => !f)
  }

  const dropOffset = isCompact ? -150 : -420
  const dropSwing = isCompact ? -8 : -13
  const dropShift = isCompact ? -14 : -30

  return (
    <div className={`${styles.stage} ${className}`}>
      <motion.div
        className={styles.pendulumRig}
        initial={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: dropOffset, x: dropShift, rotate: dropSwing }
        }
        animate={
          reducedMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: [dropOffset, 14, -6, 3, -1, 0],
                x: [dropShift, 14, -7, 3, -1, 0],
                rotate: [dropSwing, 6.5, -3.2, 1.4, -0.5, 0],
              }
        }
        transition={
          reducedMotion
            ? { duration: 0.25 }
            : {
                opacity: { duration: 0.22 },
                duration: 1.45,
                times: [0, 0.3, 0.52, 0.72, 0.87, 1],
                ease: 'easeOut',
              }
        }
      >
        {/* Flat ribbed red woven lanyard strap anchored above the viewport */}
        <motion.div
          className={styles.lanyardStrap}
          aria-hidden="true"
          style={{
            top: strapTop,
            height: strapHeight,
            rotate: strapRotate,
          }}
        />

        {/* Draggable elastic carrier */}
        <motion.div
          className={`${styles.dragAnchor} ${enableDrag ? '' : styles.noDrag}`}
          style={{ x: dragX, y: dragY }}
          drag={enableDrag}
          dragConstraints={{ top: -20, bottom: 42, left: -70, right: 70 }}
          dragElastic={0.28}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 250, bounceDamping: 16 }}
          onDragStart={() => {
            didDragRef.current = true
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleCardClick}
        >
          <motion.div
            className={styles.swingLayer}
            style={{ rotateZ: reducedMotion ? 0 : cardSwing }}
          >
            {/* Crimson strap fold + gunmetal clamp, D-ring, swivel & lobster clasp */}
            <LanyardHardware />

            <motion.div
              className={styles.tiltLayer}
              style={reducedMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
            >
              <motion.div
                className={styles.flipper}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 210, damping: 24, mass: 0.9 }
                }
              >
                {/* ─── FRONT FACE (Full photo + 3 achievement cards, no QR) ─── */}
                <div
                  className={`${styles.cardFace} ${isFlipped ? styles.faceInactive : ''}`}
                  aria-hidden={isFlipped}
                >
                  <div className={styles.slotPunch} aria-hidden="true" />
                  <div className={styles.cardTexture} aria-hidden="true" />
                  {!reducedMotion && <div className={styles.periodicShine} aria-hidden="true" />}
                  {!reducedMotion && (
                    <motion.div
                      className={styles.glare}
                      aria-hidden="true"
                      style={{ background: glareBg }}
                    />
                  )}

                  <div className={styles.cardHeader}>
                    <div className={styles.brandCluster}>
                      <span className={styles.monogram} aria-hidden="true">HM</span>
                      <span className={styles.passCode}>ID // 2026</span>
                    </div>
                    <button
                      type="button"
                      className={styles.flipBtn}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={toggleFlip}
                      aria-label="Flip ID card to view QR code and connect links"
                      tabIndex={isFlipped ? -1 : 0}
                    >
                      <span>Flip</span>
                      <FlipIcon />
                    </button>
                  </div>

                  <div className={styles.photoBox}>
                    <img
                      src={IMAGES.profile}
                      alt="Harsh Prakash Mayekar"
                      className={styles.photo}
                      style={{ display: imgError ? 'none' : 'block' }}
                      onError={() => setImgError(true)}
                      loading="eager"
                      fetchPriority="high"
                      draggable={false}
                      width="800"
                      height="1022"
                    />
                    <span className={styles.cornerTL} aria-hidden="true" />
                    <span className={styles.cornerTR} aria-hidden="true" />
                    <span className={styles.cornerBL} aria-hidden="true" />
                    <span className={styles.cornerBR} aria-hidden="true" />
                    {imgError && (
                      <div className={styles.photoPlaceholder}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                        <span>Profile photo unavailable</span>
                      </div>
                    )}
                  </div>

                  <div className={styles.identityRow}>
                    <div className={styles.identityMeta}>
                      <span className={styles.cardName}>Harsh Mayekar</span>
                      <span className={styles.cardRole}>Full-Stack &amp; AI Engineer · DMCE</span>
                    </div>
                  </div>

                  <div className={styles.statsDivider} aria-hidden="true">
                    <span className={styles.statNotchL} />
                    <span className={styles.statPerfLine} />
                    <span className={styles.statNotchR} />
                  </div>

                  <div className={styles.statsGrid}>
                    {CARD_STATS.map((stat) => (
                      <div key={stat.label} className={`${styles.statTile} ${styles[`stat_${stat.tone}`]}`}>
                        <div className={styles.statTopRow}>
                          <span className={styles.statEmoji} aria-hidden="true">{stat.emoji}</span>
                          <span className={styles.statValue}>{stat.value}</span>
                        </div>
                        <span className={styles.statLabel}>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ─── BACK FACE (Connect links + QR code) ─── */}
                <div
                  className={`${styles.cardFace} ${styles.cardBack} ${!isFlipped ? styles.faceInactive : ''}`}
                  aria-hidden={!isFlipped}
                >
                  <div className={styles.slotPunch} aria-hidden="true" />
                  <div className={styles.cardTexture} aria-hidden="true" />
                  {!reducedMotion && <div className={styles.periodicShine} aria-hidden="true" />}
                  {!reducedMotion && (
                    <motion.div
                      className={styles.glare}
                      aria-hidden="true"
                      style={{ background: glareBackBg }}
                    />
                  )}

                  <div className={styles.cardHeader}>
                    <div className={styles.brandCluster}>
                      <span className={styles.monogram} aria-hidden="true">HM</span>
                      <span className={styles.passCode}>CONNECT</span>
                    </div>
                    <button
                      type="button"
                      className={styles.flipBtn}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={toggleFlip}
                      aria-label="Flip ID card back to portrait"
                      tabIndex={isFlipped ? 0 : -1}
                    >
                      <span>Front</span>
                      <FlipIcon />
                    </button>
                  </div>

                  <div className={styles.backIntro}>
                    <span className={styles.backName}>Harsh Prakash Mayekar</span>
                    <span className={styles.backDegree}>B.E. Computer Engineering · DMCE</span>
                    <span className={styles.backLocation}>Mumbai, India · Batch of 2028</span>
                  </div>

                  <div className={styles.backLinks}>
                    {PASS_LINKS.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        download={item.download}
                        tabIndex={isFlipped ? 0 : -1}
                        className={styles.backLink}
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        <span className={styles.backLinkLeft}>
                          {item.iconType === 'download' ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                          ) : (
                            <BrandIcon name={item.id} />
                          )}
                          <span className={styles.backLinkText}>{item.label}</span>
                        </span>
                        <svg className={styles.backLinkArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {item.download ? (
                            <path d="M12 5v14M5 12l7 7 7-7" />
                          ) : (
                            <path d="M7 17 17 7M7 7h10v10" />
                          )}
                        </svg>
                      </a>
                    ))}
                  </div>

                  <div className={styles.backFooter}>
                    <QrBadge qr={QR_CONNECT} label="QR code for Harsh Mayekar LinkedIn" />
                    <div className={styles.backQrText}>
                      <span className={styles.scanLabel}>Scan to connect</span>
                      <span className={styles.scanSub}>LinkedIn · Verified Profile</span>
                      <span className={styles.scanHint}>PASS ID · HM-2026</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <span className={styles.hint}>
        <span className={styles.hintDot} aria-hidden="true" />
        {enableDrag
          ? 'Drag to swing · Click to flip'
          : isCompact || !canDrag
            ? 'Tap badge to flip'
            : 'Click badge to flip'}
      </span>
    </div>
  )
}
