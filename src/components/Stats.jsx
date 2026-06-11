import { useEffect, useRef, useState } from 'react'
import useInView from './useInView'

function Counter({ target, prefix = '', suffix = '' }) {
  const [ref, visible] = useInView(0.6)
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!visible || started.current) return
    started.current = true
    const dur = 1400
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, target])

  return (
    <div className="stat-num" ref={ref}>
      {prefix}{value}{suffix}
    </div>
  )
}

const STATS = [
  { target: 1, prefix: '$', suffix: 'MM+', label: 'Influenced MRR in 2024 as Lead SA, Mid-Market' },
  { target: 500, suffix: '+', label: 'Pieces of competitive intel gathered in an app I built & ran for 3+ years' },
  { target: 4, suffix: ' days', label: 'To build a migration app rescuing customers off a sunsetting platform' },
  { target: 7, suffix: '+ yrs', label: 'At Klaviyo across five roles in sales, partnerships & engineering' },
]

export default function Stats() {
  return (
    <div className="stats-section">
      <div className="wrap">
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <Counter target={s.target} prefix={s.prefix} suffix={s.suffix} />
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
