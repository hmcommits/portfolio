import { motion } from 'framer-motion'
import useTypewriter, { WORDS } from '../hooks/useTypewriter'
import { BrandIcon } from '../data/icons'
import HangingIdCard from './HangingIdCard'
import styles from './Hero.module.css'

/* ── animation variants ── */
const fadeDown  = { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0 } }
const fadeUp    = { hidden: { opacity: 0, y:  20 }, show: { opacity: 1, y: 0 } }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const socialBarVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.55,
      delayChildren: 0.72,
      staggerChildren: 0.08,
    },
  },
}

const socialItemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.55, rotate: -12 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 320, damping: 18 },
  },
}

/* ── Social links data ── */
const SOCIALS = [
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919372972446', cls: 'whatsapp' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-mayekar/', cls: 'linkedin' },
  { id: 'gmail', label: 'Email', href: 'mailto:hvpharsh0801@gmail.com', cls: 'email' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@harshmayekar6641', cls: 'youtube' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/hmcommits', cls: 'github' },
]

/* ── Main Hero component ── */
export default function Hero() {
  const typedWord = useTypewriter()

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

        {/* Social bar */}
        <motion.div
          className={`${styles.socialBar} glass-card`}
          variants={socialBarVariants}
          initial="hidden"
          animate="show"
        >
          <span className={styles.socialLabel}>Connect</span>
          <div className={styles.socialIcons}>
            {SOCIALS.map((s) => (
              <motion.a
                key={s.id}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`${styles.socialIcon} ${styles[s.cls]}`}
                variants={socialItemVariants}
                whileHover={{ y: -5, scale: 1.14 }}
                whileTap={{ scale: 0.95 }}
              >
                <BrandIcon name={s.id} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </aside>
    </section>
  )
}
