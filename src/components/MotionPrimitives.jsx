import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/**
 * Masks text inside an overflow-clipped baseline container and slides it up
 * cleanly as the unclipped outer container enters the viewport, compensating
 * for italic overhang and descenders.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.62,
  y = '105%',
  block = false,
  className = '',
  style,
  viewportOnce = true,
  viewportAmount = 0.05,
}) {
  const prefersReduced = useReducedMotion()
  const maskRef = useRef(null)
  const isInView = useInView(maskRef, { once: viewportOnce, amount: viewportAmount })
  const displayMode = block ? 'block' : 'inline-block'

  return (
    <span
      ref={maskRef}
      className={className}
      style={{
        display: displayMode,
        overflow: 'hidden',
        verticalAlign: 'bottom',
        paddingBottom: '0.12em',
        marginBottom: '-0.12em',
        paddingRight: '0.08em',
        marginRight: '-0.08em',
        ...style,
      }}
    >
      <motion.span
        style={{
          display: displayMode,
          willChange: prefersReduced ? undefined : 'transform, opacity',
        }}
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.01, y }}
        animate={
          prefersReduced || isInView
            ? { opacity: 1, y: '0%' }
            : { opacity: 0.01, y }
        }
        transition={
          prefersReduced
            ? { duration: 0.15 }
            : { duration, delay, ease: [0.16, 1, 0.3, 1] }
        }
      >
        {children}
      </motion.span>
    </span>
  )
}
