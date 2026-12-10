import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../context/PortfolioContext'

const COLORS = ['#ffd166', '#d32f2f', '#ff6659', '#ff6b9d', '#f0f4ff', '#22c55e']

export default function ConfettiBurst() {
  const { confettiBurstId } = usePortfolio()
  const reducedMotion = useReducedMotion()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!confettiBurstId || reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const onResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    window.addEventListener('resize', onResize)

    const origins = [
      { x: width * 0.28, y: height * 0.42 },
      { x: width * 0.5, y: height * 0.36 },
      { x: width * 0.72, y: height * 0.42 },
    ]

    const pieces = Array.from({ length: 110 }, (_, i) => {
      const origin = origins[i % origins.length]
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.65
      const speed = 6 + Math.random() * 10
      return {
        x: origin.x + (Math.random() - 0.5) * 40,
        y: origin.y + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.24,
        color: COLORS[i % COLORS.length],
        life: 1,
      }
    })

    let rafId = 0
    const start = performance.now()

    const tick = (now) => {
      const elapsed = now - start
      ctx.clearRect(0, 0, width, height)

      let alive = 0
      for (const p of pieces) {
        p.vy += 0.28
        p.vx *= 0.99
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        if (elapsed > 1900) {
          p.life = Math.max(0, p.life - 0.025)
        }
        if (p.life > 0 && p.y < height + 40) {
          alive++
          ctx.save()
          ctx.globalAlpha = p.life
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
          ctx.restore()
        }
      }

      if (alive > 0 && elapsed < 3600) {
        rafId = requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, width, height)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [confettiBurstId, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1500,
      }}
    />
  )
}
