import { useEffect, useRef, useState } from 'react'

const PATH_STEPS = ['🐝 biology', '📚 teaching', '🎧 support', '📐 solutions', '🤝 partnerships', '⚡ engineering']

export default function Hero() {
  const canvasRef = useRef(null)
  const [lit, setLit] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setLit((i) => (i + 1) % PATH_STEPS.length), 900)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, raf
    const resize = () => {
      W = canvas.width = canvas.offsetWidth * devicePixelRatio
      H = canvas.height = canvas.offsetHeight * devicePixelRatio
    }
    resize()
    window.addEventListener('resize', resize)

    const N = window.innerWidth < 700 ? 28 : 60
    const dots = Array.from({ length: N }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
      r: Math.random() * 1.6 + 0.6,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = (dots[i].x - dots[j].x) * W
          const dy = (dots[i].y - dots[j].y) * H
          const d = Math.hypot(dx, dy)
          if (d < W * 0.09) {
            ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - d / (W * 0.09)) * 0.14})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(dots[i].x * W, dots[i].y * H)
            ctx.lineTo(dots[j].x * W, dots[j].y * H)
            ctx.stroke()
          }
        }
      }
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > 1) d.vx *= -1
        if (d.y < 0 || d.y > 1) d.vy *= -1
        ctx.fillStyle = 'rgba(74, 222, 128, 0.5)'
        ctx.beginPath()
        ctx.arc(d.x * W, d.y * H, d.r * devicePixelRatio, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <header>
      <canvas id="hero-canvas" ref={canvasRef} />
      <div className="wrap hero-content">
        <div className="hero-kicker">Boston, MA · Senior Software Engineer @ Klaviyo</div>
        <h1>
          Hi, I'm Connor. I build things that <span className="accent">ship</span>.
        </h1>
        <p className="hero-sub">
          I'm a biologist-turned-engineer. I climbed from support tickets to solutions
          architecture to shipping product at Klaviyo by teaching myself whatever the
          problem demanded next.
        </p>
        <div className="hero-path">
          {PATH_STEPS.map((step, i) => (
            <span key={step} style={{ display: 'contents' }}>
              <span className={`step${i === lit ? ' lit' : ''}`}>{step}</span>
              {i < PATH_STEPS.length - 1 && <span className="arrow">›</span>}
            </span>
          ))}
        </div>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#journey">Follow the path ↓</a>
          <a className="btn btn-ghost" href="https://github.com/cbarley10" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/connor-barley" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="scroll-hint">scroll ↓</div>
    </header>
  )
}
