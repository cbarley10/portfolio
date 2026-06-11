import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div id="progress" style={{ width: `${progress}%` }} />
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-inner">
          <a className="nav-logo" href="https://github.com/cbarley10" target="_blank" rel="noopener noreferrer">
            <span>~/</span>cbarley10
          </a>
          <div className="nav-links">
            <a href="#journey">Journey</a>
            <a href="#builds">Things I've Built</a>
            <a href="#photos">Photos</a>
            <a href="#beyond">Beyond Code</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>
    </>
  )
}
