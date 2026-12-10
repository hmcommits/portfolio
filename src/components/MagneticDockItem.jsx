import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'

function useFinePointer() {
  const [fine, setFine] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return fine
}

/*
 * macOS-style proximity magnification + subtle cursor magnetism.
 * Measures from stationary `slotRef` while animating only `children` wrapper so
 * bounding rects never feedback-oscillate during scaling. Zero audio.
 */
export function MagneticDockItem({
  mouseAxis,
  mouseCross,
  axis = 'y',
  maxScale = 1.36,
  radius = 120,
  pullOut = 8,
  nudgeMax = 4,
  className = '',
  children,
}) {
  const slotRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const finePointer = useFinePointer()
  const enabled = finePointer && !reducedMotion

  const distance = useTransform(mouseAxis, (val) => {
    if (!enabled || !Number.isFinite(val) || !slotRef.current) return Infinity
    const rect = slotRef.current.getBoundingClientRect()
    const center = axis === 'y' ? rect.top + rect.height / 2 : rect.left + rect.width / 2
    return val - center
  })

  const rawScale = useTransform(distance, (d) => {
    const abs = Math.abs(d)
    if (!Number.isFinite(abs) || abs >= radius) return 1
    const factor = 0.5 * (1 + Math.cos((Math.PI * abs) / radius))
    return 1 + (maxScale - 1) * factor
  })

  const rawPull = useTransform(distance, (d) => {
    const abs = Math.abs(d)
    if (!Number.isFinite(abs) || abs >= radius) return 0
    const factor = 0.5 * (1 + Math.cos((Math.PI * abs) / radius))
    return pullOut * factor
  })

  // Subtle magnetic attraction toward cursor along both axes
  const rawAlong = useTransform(distance, (d) => {
    const abs = Math.abs(d)
    if (!Number.isFinite(abs) || abs >= radius) return 0
    const factor = 0.5 * (1 + Math.cos((Math.PI * abs) / radius))
    return Math.max(-nudgeMax, Math.min(nudgeMax, (d / radius) * nudgeMax * 2.2)) * factor
  })

  const rawCross = useTransform([mouseAxis, mouseCross], ([mainVal, crossVal]) => {
    if (!enabled || !Number.isFinite(mainVal) || !Number.isFinite(crossVal) || !slotRef.current) return 0
    const rect = slotRef.current.getBoundingClientRect()
    const mainCenter = axis === 'y' ? rect.top + rect.height / 2 : rect.left + rect.width / 2
    const abs = Math.abs(mainVal - mainCenter)
    if (abs >= radius) return 0
    const crossCenter = axis === 'y' ? rect.left + rect.width / 2 : rect.top + rect.height / 2
    const delta = crossVal - crossCenter
    const factor = 0.5 * (1 + Math.cos((Math.PI * abs) / radius))
    return Math.max(-nudgeMax, Math.min(nudgeMax, (delta / 40) * nudgeMax)) * factor
  })

  const springCfg = { mass: 0.14, stiffness: 260, damping: 18 }
  const scale = useSpring(rawScale, springCfg)
  const pull = useSpring(rawPull, springCfg)
  const along = useSpring(rawAlong, springCfg)
  const cross = useSpring(rawCross, springCfg)

  const x = useTransform([pull, along, cross], ([p, a, c]) =>
    axis === 'y' ? p + c : a
  )
  const y = useTransform([pull, along, cross], ([p, a, c]) =>
    axis === 'y' ? a : p + c
  )

  return (
    <div ref={slotRef} className={className} style={{ position: 'relative' }}>
      <motion.div
        style={enabled ? { scale, x, y, transformOrigin: 'center center' } : undefined}
      >
        {children}
      </motion.div>
    </div>
  )
}
