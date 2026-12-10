import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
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

  return (
    <section className={styles.hero} id="hero">
      {/* ── LEFT ── */}
      <motion.div
        className={styles.left}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div className={styles.badge} variants={fadeDown} transition={{ duration: 0.5 }}>
          <span className={styles.badgeDot} />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1 className={styles.name} variants={fadeDown} transition={{ duration: 0.55 }}>
          Hi, I am<br />
          <span className={styles.nameHighlight}>Harsh Prakash<br />Mayekar</span>
        </motion.h1>

        {/* Typewriter — decorative for screen readers; static list provided instead */}
        <motion.div className={styles.typewriterRow} variants={fadeDown} transition={{ duration: 0.55 }}>
          <span className="sr-only">I am a {WORDS.join(', ')}.</span>
          <span className={styles.typewriterPrefix} aria-hidden="true">I am a&nbsp;</span>
          <span className={styles.typewriterWord} aria-hidden="true">{typedWord}</span>
          <span className={styles.typewriterCursor} aria-hidden="true">|</span>
        </motion.div>

        {/* About */}
        <motion.div className={`${styles.aboutCard} glass-card`} variants={fadeUp} transition={{ duration: 0.6 }}>
          <div className={styles.aboutGlow} aria-hidden="true" />
          <p className={styles.aboutText}>
            I am a third-year Computer Engineering student at <strong>Datta Meghe College of Engineering</strong> specializing in scalable full-stack applications and AI-integrated systems.<br /><br />
            I focus on bridging the gap between complex backend architecture and seamless, user-centered design to build impactful digital products. I specialize in deploying robust solutions under tight deadlines. Whether competing solo or as a team leader for cross-functional teams.<br /><br />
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

        {/* Social bar (magnetic proximity dock) */}
        <motion.div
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
              const itemDelay = 0.45 + idx * 0.1
              return (
                <MagneticDockItem
                  key={s.id}
                  mouseAxis={dockMouseX}
                  mouseCross={dockMouseY}
                  axis="x"
                  maxScale={1.28}
                  radius={108}
                  pullOut={-6}
                  nudgeMax={3.5}
                >
                  <motion.a
                    href={s.href}
                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`${styles.socialIcon} ${styles[s.cls]}`}
                    initial={{ opacity: 0, y: 20, scale: 0.5, rotate: -14 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                      ...(reducedMotion
                        ? {}
                        : {
                            boxShadow: [
                              '0 0 0 rgba(0,0,0,0)',
                              `0 6px 22px ${s.brandGlow}`,
                              `0 6px 22px ${s.brandGlow}`,
                              '0 0 0 rgba(0,0,0,0)',
                            ],
                          }),
                    }}
                    transition={{
                      opacity: { duration: 0.3, delay: itemDelay },
                      y: { type: 'spring', stiffness: 320, damping: 17, delay: itemDelay },
                      scale: { type: 'spring', stiffness: 320, damping: 17, delay: itemDelay },
                      rotate: { type: 'spring', stiffness: 320, damping: 17, delay: itemDelay },
                      boxShadow: { duration: 1.45, times: [0, 0.14, 0.72, 1], delay: itemDelay },
                    }}
                    whileTap={{ scale: 0.94 }}
                  >
                    {!reducedMotion && (
                      <motion.span
                        className={styles.socialEntranceFill}
                        aria-hidden="true"
                        style={{ background: s.brandColor }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.45, times: [0, 0.14, 0.72, 1], delay: itemDelay }}
                      />
                    )}
                    <motion.span
                      className={styles.socialGlyph}
                      initial={reducedMotion ? false : { color: '#8892b0' }}
                      animate={
                        reducedMotion
                          ? undefined
                          : { color: ['#8892b0', '#ffffff', '#ffffff', '#8892b0'] }
                      }
                      transition={{ duration: 1.45, times: [0, 0.14, 0.72, 1], delay: itemDelay }}
                    >
                      <BrandIcon name={s.id} />
                    </motion.span>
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
