import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import useTypewriter, { WORDS } from '../hooks/useTypewriter'
import { BrandIcon } from '../data/icons'
import HangingIdCard from './HangingIdCard'
import { MagneticDockItem } from './MagneticDockItem'
import styles from './Hero.module.css'

/* ── animation variants ── */
const fadeDown  = { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0 } }
const fadeUp    = { hidden: { opacity: 0, y:  20 }, show: { opacity: 1, y: 0 } }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

/* ── Social links data ── */
const SOCIALS = [
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919372972446', cls: 'whatsapp', brandColor: '#25d366', brandGlow: 'rgba(37, 211, 102, 0.5)' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-mayekar/', cls: 'linkedin', brandColor: '#0a66c2', brandGlow: 'rgba(10, 102, 194, 0.52)' },
  { id: 'gmail', label: 'Email', href: 'mailto:hvpharsh0801@gmail.com', cls: 'email', brandColor: '#ea4335', brandGlow: 'rgba(234, 67, 53, 0.48)' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@harshmayekar6641', cls: 'youtube', brandColor: '#ff0000', brandGlow: 'rgba(255, 0, 0, 0.5)' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/hmcommits', cls: 'github', brandColor: '#333b44', brandGlow: 'rgba(240, 246, 252, 0.35)' },
]

/* ── Main Hero component ── */
export default function Hero() {
  const typedWord = useTypewriter()
  const reducedMotion = useReducedMotion()
  const dockMouseX = useMotionValue(Infinity)
  const dockMouseY = useMotionValue(Infinity)
  const socialBarRef = useRef(null)
  const isConnectInView = useInView(socialBarRef, { once: false, amount: 0.45 })
  const [connectWave, setConnectWave] = useState(false)

  useEffect(() => {
    if (reducedMotion || !isConnectInView) {
      setConnectWave(false)
      return
    }
    // On desktop landing (above the fold), let the card entrance & socialBar fade settle first
    // so the visitor sees the full original-brand-color wave ripple across all 5 logos clearly.
    const atDesktopLanding = typeof window !== 'undefined' && window.scrollY < 40 && window.innerWidth > 1024
    const startDelay = atDesktopLanding ? 520 : 0
    let offTimer = 0
    const startTimer = window.setTimeout(() => {
      setConnectWave(true)
      offTimer = window.setTimeout(() => setConnectWave(false), 2050)
    }, startDelay)
    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(offTimer)
    }
  }, [isConnectInView, reducedMotion])

  return (
    <section className={styles.hero} id="hero">
      {/* ── LEFT ── */}
      <motion.div
        className={styles.left}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Creative non-blinking architectural status tag */}
        <motion.div className={styles.badge} variants={fadeDown} transition={{ duration: 0.5 }}>
          <svg
            className={styles.badgeMark}
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 1.2 9.7 6.3 14.8 8 9.7 9.7 8 14.8 6.3 9.7 1.2 8 6.3 6.3 8 1.2Z"
              fill="url(#badgeSparkGrad)"
            />
            <defs>
              <linearGradient id="badgeSparkGrad" x1="2" y1="2" x2="14" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffd166" />
                <stop offset="100%" stopColor="#ff6659" />
              </linearGradient>
            </defs>
          </svg>
          <span className={styles.badgeRule} aria-hidden="true" />
          <span className={styles.badgeText}>Available for opportunities</span>
        </motion.div>

        {/* Eyebrow + 2-line Display Name */}
        <motion.h1 className={styles.name} variants={fadeDown} transition={{ duration: 0.55 }}>
          <span className={styles.nameEyebrow}>Hi, I am</span>
          <span className={styles.nameHighlight}>
            Harsh Prakash<br />
            Mayekar
          </span>
        </motion.h1>

        {/* Typewriter — decorative for screen readers; static list provided instead */}
        <motion.div className={styles.typewriterRow} variants={fadeDown} transition={{ duration: 0.55 }}>
          <span className="sr-only">I am a {WORDS.join(', ')}.</span>
          <span className={styles.typewriterPrefix} aria-hidden="true">I am a&nbsp;</span>
          <span className={styles.typewriterWord} aria-hidden="true">{typedWord}</span>
          <span className={styles.typewriterCursor} aria-hidden="true">|</span>
        </motion.div>

        {/* About (clean unboxed typography directly on obsidian canvas) */}
        <motion.div className={styles.aboutBody} variants={fadeUp} transition={{ duration: 0.6 }}>
          <p className={styles.aboutText}>
            I am a third-year Computer Engineering student at <strong>Datta Meghe College of Engineering</strong> specializing in scalable full-stack applications and AI-integrated systems.
          </p>
          <p className={styles.aboutText}>
            I focus on bridging complex backend architecture with seamless, user-centered design to build impactful digital products—shipping robust solutions under tight deadlines solo or leading cross-functional teams.
          </p>
          <p className={styles.aboutAvail}>
            Open to <em>internships</em> and <em>collaborations</em>.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div className={styles.ctaRow} variants={fadeUp} transition={{ duration: 0.55 }}>
          <motion.a
            href="#contact"
            className={styles.btnPrimary}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,12 2,6"/>
            </svg>
            Get in Touch
          </motion.a>
          <motion.a
            href="/assets/Harsh_Mayekar_Resume.pdf"
            download="Harsh_Mayekar_Resume.pdf"
            className={styles.btnSecondary}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </motion.a>
          <motion.a
            href="https://github.com/hmcommits"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnGithub}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <BrandIcon name="github" />
            GitHub
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ── RIGHT ── */}
      <aside className={styles.right}>
        {/* Interactive hanging lanyard ID card */}
        <HangingIdCard className={styles.idCardSlot} />

        {/* Social bar (magnetic proximity dock + scroll-in brand wave) */}
        <motion.div
          ref={socialBarRef}
          className={`${styles.socialBar} glass-card`}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
        >
          <span className={styles.socialLabel}>Connect</span>
          <div
            className={styles.socialIcons}
            onMouseMove={(e) => {
              dockMouseX.set(e.clientX)
              dockMouseY.set(e.clientY)
            }}
            onMouseLeave={() => {
              dockMouseX.set(Infinity)
              dockMouseY.set(Infinity)
            }}
          >
            {SOCIALS.map((s, idx) => {
              const itemDelay = 0.28 + idx * 0.06
              return (
                <MagneticDockItem
                  key={s.id}
                  mouseAxis={dockMouseX}
                  mouseCross={dockMouseY}
                  axis="x"
                  maxScale={1.26}
                  radius={104}
                  pullOut={-5}
                  nudgeMax={3}
                >
                  <motion.a
                    href={s.href}
                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`${styles.socialIcon} ${styles[s.cls]} ${connectWave ? styles.socialIconWave : ''}`}
                    style={{ '--wave-delay': `${idx * 100}ms` }}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.85 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      opacity: { duration: 0.28, delay: itemDelay },
                      y: { type: 'spring', stiffness: 320, damping: 22, delay: itemDelay },
                      scale: { type: 'spring', stiffness: 320, damping: 22, delay: itemDelay },
                    }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <span className={styles.socialGlyph}>
                      <BrandIcon name={s.id} />
                    </span>
                  </motion.a>
                </MagneticDockItem>
              )
            })}
          </div>
        </motion.div>
      </aside>
    </section>
  )
}
