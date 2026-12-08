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
import { QR_CONNECT, QR_PORTFOLIO } from '../data/qrCode'
import styles from './HangingIdCard.module.css'

const CARD_STATS = [
  { emoji: '🏆', value: '3×', label: 'Hackathon Winner' },
  { emoji: '💡', value: '1×', label: 'Ideathon Winner' },
  { emoji: '⭐', value: '8+', label: 'Achievements' },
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
  const [isFlipped, setIsFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)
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
  const strapLen = isCompact ? 76 : 640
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
      strapLenMv.set(compact ? 76 : 640)
    }

    sync()
    compactMq.addEventListener('change', sync)
    hoverMq.addEventListener('change', sync)
    return () => {
      compactMq.removeEventListener('change', sync)
      hoverMq.removeEventListener('change', sync)
    }
  }, [strapLenMv])

  // Dynamic lanyard strap rotation & length so strap stays locked to swivel clip during drag
  const strapTop = useTransform(strapLenMv, (len) => 12 - len)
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
    // Let links and explicit flip buttons handle their own clicks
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

  return (
    <div className={`${styles.stage} ${className}`}>
      <motion.div
        className={styles.pendulumRig}
        initial={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: isCompact ? -24 : -72, rotate: isCompact ? -2 : -5 }
        }
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={
          reducedMotion
            ? { duration: 0.3 }
            : { type: 'spring', stiffness: 105, damping: 11, mass: 1.15, delay: 0.12 }
        }
      >
        {/* Woven lanyard ribbon anchored above the viewport */}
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
          onDragStart={() => { didDragRef.current = true }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleCardClick}
        >
          {/* Metal swivel clasp pinned right to the slot punch */}
          <div className={styles.claspAssembly} aria-hidden="true">
            <div className={styles.crimpCollar} />
            <div className={styles.swivelPin} />
            <div className={styles.claspHook} />
          </div>

          <motion.div
            className={styles.swingLayer}
            style={{ rotateZ: reducedMotion ? 0 : cardSwing }}
          >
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
                {/* ─── FRONT FACE ─── */}
                <div
                  className={`${styles.cardFace} ${isFlipped ? styles.faceInactive : ''}`}
                  aria-hidden={isFlipped}
                >
                  <div className={styles.slotPunch} aria-hidden="true" />
                  <div className={styles.cardTexture} aria-hidden="true" />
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
                      aria-label="Flip ID card to view credentials and links"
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
                    {imgError && (
                      <div className={styles.photoPlaceholder}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                        <span>Profile photo unavailable</span>
                      </div>
                    )}
                    <div className={styles.photoVignette} aria-hidden="true" />
                    <div className={styles.statusPill}>
                      <span className={styles.statusDot} aria-hidden="true" />
                      Open to Work
                    </div>
                  </div>

                  <div className={styles.highlightRow}>
                    <div className={styles.highlightChip}>
                      <span aria-hidden="true">🏆</span>
                      <span className={styles.highlightNum}>3×</span>
                      <span>Hackathons</span>
                    </div>
                    <div className={styles.highlightChip}>
                      <span aria-hidden="true">⭐</span>
                      <span className={styles.highlightNum}>8+</span>
                      <span>Achievements</span>
                    </div>
                  </div>

                  <div className={styles.identityFooter}>
                    <div className={styles.identityMeta}>
                      <span className={styles.cardName}>Harsh Mayekar</span>
                      <span className={styles.cardRole}>Full-Stack &amp; AI Engineer</span>
                      <span className={styles.cardOrg}>DMCE · MUMBAI</span>
                    </div>
                    <QrBadge qr={QR_PORTFOLIO} label="QR code for Harsh Mayekar portfolio" />
                  </div>
                </div>

                {/* ─── BACK FACE ─── */}
                <div
                  className={`${styles.cardFace} ${styles.cardBack} ${!isFlipped ? styles.faceInactive : ''}`}
                  aria-hidden={!isFlipped}
                >
                  <div className={styles.slotPunch} aria-hidden="true" />
                  <div className={styles.cardTexture} aria-hidden="true" />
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
                      <span className={styles.passCode}>CREDENTIALS</span>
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

                  <div className={styles.statsGrid}>
                    {CARD_STATS.map((stat) => (
                      <div key={stat.label} className={styles.statTile}>
                        <span className={styles.statEmoji} aria-hidden="true">{stat.emoji}</span>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{stat.label}</span>
                      </div>
                    ))}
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
                      <span className={styles.scanSub}>VERIFIED · DMCE · 2028</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <span className={styles.hint}>
        {enableDrag
          ? 'Drag to swing · Click to flip'
          : canDrag
            ? 'Click badge to flip'
            : 'Tap badge to flip'}
      </span>
    </div>
  )
}
