const releaseBees = () => {
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div')
    b.textContent = '🐝'
    b.style.cssText = `position:fixed; left:${Math.random() * 100}vw; top:100vh; font-size:${16 + Math.random() * 20}px; z-index:200; pointer-events:none; transition: transform ${3 + Math.random() * 3}s ease-out, opacity 1s ease ${3 + Math.random() * 2}s;`
    document.body.appendChild(b)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        b.style.transform = `translate(${(Math.random() - 0.5) * 40}vw, -${110 + Math.random() * 30}vh) rotate(${(Math.random() - 0.5) * 360}deg)`
        b.style.opacity = '0'
      }),
    )
    setTimeout(() => b.remove(), 7000)
  }
}

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let's build something.</h2>
        <p>
          Whether it's a new vertical, a gnarly integration, or just trading pottery tips,
          I'm easy to find.
        </p>
        <div className="footer-links">
          <a className="btn btn-primary" href="mailto:connorwbarley@gmail.com">✉️ Email me</a>
          <a className="btn btn-ghost" href="https://github.com/cbarley10" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/connor-barley" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href="https://bostonpots.com" target="_blank" rel="noopener noreferrer">BostonPots</a>
        </div>
        <div className="colophon">
          built with curiosity (and React) in Boston ·{' '}
          <span className="bee" title="release the bees" onClick={releaseBees}>🐝</span>
        </div>
      </div>
    </footer>
  )
}
