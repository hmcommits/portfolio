import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { MaskedReveal } from './MotionPrimitives'
import { BrandIcon } from '../data/icons'
import { usePortfolio } from '../context/PortfolioContext'
import styles from './Contact.module.css'

const WEB3FORMS_ACCESS_KEY = ''
const EMAIL = 'hvpharsh0801@gmail.com'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/hmcommits' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-mayekar/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@harshmayekar6641' },
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919372972446' },
]

function formatISTTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  } catch {
    return 'IST'
  }
}

async function copyEmailText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(ta)
  return ok
}

export default function Contact() {
  const { showToast } = usePortfolio()
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [emailCopied, setEmailCopied] = useState(false)
  const [istTime, setIstTime] = useState(formatISTTime)
  const sending = status.state === 'sending'
  const reducedMotion = useReducedMotion()
  const socialRowRef = useRef(null)
  const isSocialInView = useInView(socialRowRef, { once: false, amount: 0.45 })
  const [socialWave, setSocialWave] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatISTTime()), 15000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (reducedMotion || !isSocialInView) {
      setSocialWave(false)
      return
    }
    setSocialWave(true)
    const timer = window.setTimeout(() => setSocialWave(false), 1750)
    return () => window.clearTimeout(timer)
  }, [isSocialInView, reducedMotion])

  const handleCopyEmail = async () => {
    await copyEmailText(EMAIL)
    setEmailCopied(true)
    showToast(`Copied email: ${EMAIL}`, '✉')
    setTimeout(() => setEmailCopied(false), 2200)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    if (data.get('botcheck')) return

    if (!WEB3FORMS_ACCESS_KEY) {
      const subject = data.get('subject')
      const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\nMessage:\n${data.get('message')}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({
        state: 'info',
        message: `Opening your email app… If nothing happens, write directly to ${EMAIL}.`,
      })
      return
    }

    setStatus({ state: 'sending', message: '' })
    try {
      data.append('access_key', WEB3FORMS_ACCESS_KEY)
      data.append('from_name', 'Portfolio Contact Form')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Submission failed')
      form.reset()
      setStatus({ state: 'success', message: "Message sent! I'll get back to you soon." })
    } catch {
      setStatus({
        state: 'error',
        message: `Something went wrong. Please email directly at ${EMAIL}.`,
      })
    }
  }

  return (
    <section className={styles.section} id="contact">
      {/* ── Header ── */}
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
          Dispatch
        </div>
        <h2 className={styles.sectionTitle}>
          <MaskedReveal>Say Hi,</MaskedReveal>{' '}
          <MaskedReveal delay={0.07}>
            <em className={styles.titleSerif}>Don&apos;t Be Shy</em>
          </MaskedReveal>
        </h2>
      </motion.div>

      <div className={styles.container}>
        {/* ── Left Column: Contact Info + Click-to-Copy Email + Live Clock ── */}
        <motion.div
          className={styles.infoPanel}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Click-to-copy Email card with inline micro-feedback */}
          <motion.div className={`${styles.infoCard} ${styles.emailCard}`} variants={fadeUp}>
            <button
              type="button"
              className={styles.copyCardBtn}
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${EMAIL}`}
            >
              <div className={styles.iconWrapper}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className={styles.infoDetails}>
                <div className={styles.labelRow}>
                  <span className={styles.infoLabel}>Email</span>
                  <span className={`${styles.copyFeedback} ${emailCopied ? styles.copyFeedbackActive : ''}`}>
                    {emailCopied ? '✓ Copied' : 'Click to copy'}
                  </span>
                </div>
                <span className={styles.infoValue}>{EMAIL}</span>
              </div>
            </button>
          </motion.div>

          {/* Phone */}
          <motion.a href="tel:+919372972446" className={styles.infoCard} variants={fadeUp}>
            <div className={styles.iconWrapper}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className={styles.infoDetails}>
              <span className={styles.infoLabel}>Phone</span>
              <span className={styles.infoValue}>+91 9372972446</span>
            </div>
          </motion.a>

          {/* Location + Live Pulsing IST Timestamp */}
          <motion.div className={styles.infoCard} variants={fadeUp}>
            <div className={styles.iconWrapper}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className={styles.infoDetails}>
              <span className={styles.infoLabel}>Location &amp; Local Time</span>
              <span className={styles.liveLocationRow}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>Navi Mumbai · {istTime} IST</span>
              </span>
            </div>
          </motion.div>

          {/* Connect With Me (Brand-Color Wave on Scroll -> Settles back to Monochrome Glass) */}
          <motion.div ref={socialRowRef} className={styles.socialSection} variants={fadeUp}>
            <h3 className={styles.socialTitle}>Connect Directly</h3>
            <div className={styles.socialRow}>
              {SOCIALS.map(({ id, label, href }, idx) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.socialBtn} ${styles[id]} ${socialWave ? styles.socialBtnWave : ''}`}
                  style={{ '--wave-delay': `${idx * 100}ms` }}
                  aria-label={label}
                >
                  <span className={styles.socialGlyph}>
                    <BrandIcon name={id} />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right Column: Dispatch Ticket / Transmission Card Form ── */}
        <motion.div
          className={styles.dispatchCard}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.dispatchGridTex} aria-hidden="true" />

          {/* Ticket Header */}
          <div className={styles.dispatchHeader}>
            <div className={styles.dispatchSerial}>
              <span className={styles.dispatchId}>DISPATCH // TX-01</span>
              <span className={styles.dispatchPriority}>DIRECT INBOX</span>
            </div>
            <span className={styles.dispatchClock}>
              <span className={styles.liveDot} aria-hidden="true" />
              {istTime} IST
            </span>
          </div>

          {/* Perforated Ticket Seam with Semicircular Side Notches */}
          <div className={styles.dispatchPerforation} aria-hidden="true">
            <span className={styles.notchLeft} />
            <span className={styles.perfLine} />
            <span className={styles.notchRight} />
          </div>

          <form className={styles.formGrid} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.inputLabel}>Your Name</label>
                <input type="text" id="name" name="name" className={styles.inputField} placeholder="John Doe" autoComplete="name" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.inputLabel}>Your Email</label>
                <input type="email" id="email" name="email" className={styles.inputField} placeholder="john@example.com" autoComplete="email" required />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="subject" className={styles.inputLabel}>Subject</label>
              <input type="text" id="subject" name="subject" className={styles.inputField} placeholder="Project inquiry, internship, or collab…" required />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="message" className={styles.inputLabel}>Message</label>
              <textarea id="message" name="message" className={styles.textArea} placeholder="Write your transmission…" required />
            </div>

            <input type="checkbox" name="botcheck" tabIndex="-1" aria-hidden="true" style={{ display: 'none' }} />

            <button type="submit" className={styles.submitBtn} disabled={sending}>
              {sending ? (
                <>
                  <span className={styles.spinner} aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Send Message
                </>
              )}
            </button>

            {status.message && (
              <p
                className={`${styles.statusMsg} ${styles['status_' + status.state] || ''}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
