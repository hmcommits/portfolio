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

/* Premium crimson-gold stitched cuff, beveled ruby-titanium D-ring, knurled swivel & faceted clasp */
function RedLanyardHardware() {
  return (
    <div className={styles.claspAssembly} aria-hidden="true">
      <svg className={styles.claspSvg} viewBox="0 0 52 76" fill="none">
        <defs>
          {/* Folded satin/twill ribbon cuff gradient */}
          <linearGradient id="cuffFabricRed" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3c0306" />
            <stop offset="14%" stopColor="#851015" />
            <stop offset="32%" stopColor="#a81920" />
            <stop offset="50%" stopColor="#65090e" />
            <stop offset="68%" stopColor="#a81920" />
            <stop offset="86%" stopColor="#851015" />
            <stop offset="100%" stopColor="#3c0306" />
          </linearGradient>
          <pattern id="cuffRibs" width="32" height="3" patternUnits="userSpaceOnUse">
            <rect width="32" height="1" fill="rgba(255,255,255,0.08)" />
            <rect y="1" width="32" height="2" fill="rgba(0,0,0,0.34)" />
          </pattern>

          {/* Machined anodized ruby-titanium metal gradients */}
          <linearGradient id="rubyMetalDiag" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffb3ac" />
            <stop offset="22%" stopColor="#e53935" />
            <stop offset="55%" stopColor="#8c1116" />
            <stop offset="82%" stopColor="#460508" />
            <stop offset="100%" stopColor="#9e191e" />
          </linearGradient>
          <linearGradient id="rubyMetalVert" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2e0305" />
            <stop offset="22%" stopColor="#a8181f" />
            <stop offset="46%" stopColor="#ff9a91" />
            <stop offset="62%" stopColor="#d32f2f" />
            <stop offset="84%" stopColor="#66080d" />
            <stop offset="100%" stopColor="#2a0204" />
          </linearGradient>
          <linearGradient id="rubyBevelEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffc7c2" />
            <stop offset="50%" stopColor="#d32f2f" />
            <stop offset="100%" stopColor="#52060a" />
          </linearGradient>
          <radialGradient id="rubyRivet" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffd8d4" />
            <stop offset="40%" stopColor="#d32f2f" />
            <stop offset="100%" stopColor="#330306" />
          </radialGradient>
        </defs>

        {/* Beveled anodized ruby-crimson D-ring with inner highlight channel */}
        <path
          d="M13 14.5 H39 V22 C39 29.2 33.2 33.8 26 33.8 C18.8 33.8 13 29.2 13 22 Z"
          stroke="url(#rubyMetalDiag)"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M14.2 21.8 C14.2 28.2 19.4 32.6 26 32.6 C32.6 32.6 37.8 28.2 37.8 21.8"
          stroke="rgba(255, 200, 195, 0.45)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Folded nylon ribbon keeper cuff + double gold-thread bar-tack stitch + keeper rivet */}
        <rect x="10" y="0" width="32" height="18" rx="2" fill="url(#cuffFabricRed)" />
        <rect x="10" y="0" width="32" height="18" rx="2" fill="url(#cuffRibs)" />
        {/* Edge fold creases */}
        <line x1="15" y1="0" x2="15" y2="18" stroke="rgba(255, 209, 102, 0.35)" strokeWidth="0.8" strokeDasharray="2 1.5" />
        <line x1="37" y1="0" x2="37" y2="18" stroke="rgba(255, 209, 102, 0.35)" strokeWidth="0.8" strokeDasharray="2 1.5" />
        {/* Bar-tack hem seam & gold stitch */}
        <line x1="10" y1="12.2" x2="42" y2="12.2" stroke="#220103" strokeWidth="1.6" />
        <line x1="11" y1="13.8" x2="41" y2="13.8" stroke="rgba(255, 209, 102, 0.65)" strokeWidth="0.9" strokeDasharray="2.2 1.4" />
        {/* Mini ruby-gold engraved keeper plate on cuff */}
        <rect x="20" y="3.5" width="12" height="5.5" rx="1.6" fill="url(#rubyMetalVert)" stroke="#ffd166" strokeOpacity="0.45" strokeWidth="0.6" />
        <circle cx="22.4" cy="6.25" r="0.8" fill="#ffd166" opacity="0.7" />
        <circle cx="29.6" cy="6.25" r="0.8" fill="#ffd166" opacity="0.7" />

        {/* Stepped knurled swivel collar & flange */}
        <rect x="22.5" y="31.5" width="7" height="3.2" rx="1.2" fill="url(#rubyMetalVert)" />
        <rect x="18.8" y="34.2" width="14.4" height="5.4" rx="2.2" fill="url(#rubyMetalVert)" stroke="#ffb3ac" strokeOpacity="0.4" strokeWidth="0.6" />
        {/* Fine knurled lines on swivel cylinder */}
        <line x1="22" y1="34.8" x2="22" y2="39" stroke="rgba(30,0,2,0.45)" strokeWidth="0.8" />
        <line x1="26" y1="34.8" x2="26" y2="39" stroke="rgba(255,220,215,0.45)" strokeWidth="0.8" />
        <line x1="30" y1="34.8" x2="30" y2="39" stroke="rgba(30,0,2,0.45)" strokeWidth="0.8" />
        <rect x="20.5" y="39.4" width="11" height="2.8" rx="1" fill="url(#rubyMetalVert)" />

        {/* Sculpted faceted lobster clasp housing + right-side ridged thumb lever */}
        <path
          d="M20.5 41.8 H31.5 L34.6 50.6 C35 52.1 33.9 53.6 32.3 53.6 H19.7 C18.1 53.6 17 52.1 17.4 50.6 Z"
          fill="url(#rubyMetalDiag)"
          stroke="url(#rubyBevelEdge)"
          strokeWidth="0.8"
        />
        {/* Inner beveled facet highlight on clasp housing */}
        <path
          d="M22 43.2 H30 L32 49.6 H20 Z"
          fill="rgba(255, 255, 255, 0.08)"
          stroke="rgba(255, 200, 195, 0.25)"
          strokeWidth="0.5"
        />
        {/* Recessed metallic pivot rivet in housing center */}
        <circle cx="26" cy="47.8" r="2.6" fill="#2a0204" stroke="#ff9a91" strokeOpacity="0.45" strokeWidth="0.6" />
        <circle cx="26" cy="47.8" r="1.5" fill="url(#rubyRivet)" />

        {/* Ergonomic ridged thumb trigger tab on right */}
        <path
          d="M33.2 46.5 H38.8 C40.4 46.5 41.5 47.6 41.5 49.1 C41.5 50.6 40.4 51.7 38.8 51.7 H32.8 Z"
          fill="url(#rubyMetalDiag)"
          stroke="#ffb3ac"
          strokeOpacity="0.4"
          strokeWidth="0.65"
        />
        <line x1="37" y1="47.4" x2="37" y2="50.8" stroke="rgba(255, 220, 215, 0.4)" strokeWidth="0.7" />
        <line x1="39" y1="47.7" x2="39" y2="50.5" stroke="rgba(40, 0, 2, 0.5)" strokeWidth="0.7" />

        {/* Hinged left spring gate + curved J-hook passing through card eyelet */}
        <path
          d="M30.2 53.4 C34 57.2 34 66.8 28.4 70.4 C24.2 73 18.6 71.2 17.5 66.8 C16.7 63.6 18.3 60.2 21.1 58.9"
          stroke="url(#rubyMetalDiag)"
          strokeWidth="3.9"
          strokeLinecap="round"
        />
        <path
          d="M19.8 53.4 L17.3 62.2"
          stroke="url(#rubyMetalVert)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* Bright metallic catchlights along hook curve */}
        <path
          d="M31.2 56.6 C33.2 60.4 32.4 66.8 28 69.4"
          stroke="rgba(255, 215, 210, 0.62)"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M19.5 54.4 L17.7 60.8"
          stroke="rgba(255, 215, 210, 0.45)"
          strokeWidth="0.85"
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

  const strapLen = isCompact ? 56 : 740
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
      strapLenMv.set(compact ? 56 : 740)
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
            {/* All-red cuff, D-ring, swivel & lobster clasp hooked through punch hole */}
            <RedLanyardHardware />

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
                  <div className={styles.punchHole} aria-hidden="true" />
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
                    <span className={styles.statusPill}>
                      <span className={styles.statusDot} aria-hidden="true" />
                      Open
                    </span>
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
                </div>

                {/* ─── BACK FACE (Connect links + QR code) ─── */}
                <div
                  className={`${styles.cardFace} ${styles.cardBack} ${!isFlipped ? styles.faceInactive : ''}`}
                  aria-hidden={!isFlipped}
                >
                  <div className={styles.punchHole} aria-hidden="true" />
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
        {enableDrag
          ? 'Drag to swing · Click to flip'
          : canDrag
            ? 'Click badge to flip'
            : 'Tap badge to flip'}
      </span>
    </div>
  )
}
