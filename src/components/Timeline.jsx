import { useEffect, useRef, useState } from 'react'
import useInView from './useInView'

const ENTRIES = [
  {
    era: 'Now: Engineering',
    eraIcon: '⚡',
    icon: '🛠',
    size: 'major',
    role: 'Senior Software Engineer',
    org: 'Klaviyo · New Verticals',
    dates: 'Sep 2025 - Present',
    teaser:
      "This is the role my whole path was pointing at: shipping product full-time, helping drive Klaviyo's newest verticals (restaurants and travel) forward with net-new features.",
    bullets: [
      <>I built <strong>customized dashboards</strong> for our restaurant and travel customers, surfacing the metrics that actually matter to those industries.</>,
      <>I engineered a <strong>Google Tag Manager solution</strong> that adds Klaviyo onsite tracking to those customers' websites, no dev team required on their end.</>,
      <>I shipped <strong>WhatsApp support with a customizable sidebar</strong> for our Zendesk integration, extending conversational channels for support teams.</>,
    ],
    tags: ['Python', 'React', 'GTM', 'WhatsApp API', 'Zendesk'],
  },
  {
    era: '2025: Partnerships',
    eraIcon: '🤝',
    icon: '🔌',
    size: 'major',
    role: 'Lead Integrations Architect',
    org: 'Klaviyo · App Ecosystem & New Verticals',
    dates: 'Mar 2025 - Sep 2025',
    teaser:
      'I moved from sales to partnerships to help push Klaviyo beyond e-commerce: advising tech partners on integration strategy while personally shipping the integrations that proved it could work.',
    bullets: [
      <>I built <strong>three net-new hotel integrations</strong> from scratch (<strong>Mews, Guesty, and Cloudbeds</strong>), opening up the hospitality vertical.</>,
      <>I drove and advised <strong>tech partners</strong> on how to architect their integrations into Klaviyo.</>,
      <>When a platform announced it was decommissioning its email & SMS products, I built a <strong>migration app in 4 days</strong> so its customers could land safely on Klaviyo.</>,
    ],
    tags: ['REST APIs', 'OAuth', 'Webhooks', 'Hospitality tech'],
  },
  {
    era: '2019 - 2025: Solutions Architecture',
    eraIcon: '📐',
    icon: '📈',
    size: 'major',
    role: 'Senior → Lead Solution Architect, Mid-Market & Enterprise',
    org: 'Klaviyo',
    dates: 'Jul 2023 - Mar 2025',
    teaser: (
      <>
        I stepped up to Klaviyo's biggest deals as the technical closer for mid-market and
        enterprise, and finished 2024 with over{' '}
        <strong style={{ color: 'var(--text)' }}>$1MM in influenced MRR</strong>.
      </>
    ),
    bullets: [
      <>I was the <strong>technical authority in the room</strong> on our largest, most complex sales cycles.</>,
      <>I was promoted to <strong>Lead Solution Architect</strong> in July 2024 on the strength of deal impact.</>,
      <>I translated ambiguous enterprise requirements into <strong>architectures and proofs of concept</strong> that won deals.</>,
    ],
    badge: '★ $1MM+ influenced MRR · 2024',
  },
  {
    icon: '🧪',
    size: '',
    role: 'Senior Solution Architect, SMB',
    org: 'Klaviyo',
    dates: 'Jul 2021 - Jul 2023',
    teaser:
      'I moved up from entrepreneur-tier to SMB deals, and learned that the fastest way to win over a skeptical customer is to just build the thing.',
    bullets: [
      <>I helped close a <strong>large customer</strong> by building a working proof of concept with <strong>Google Tag Manager Server-Side</strong>, a pattern I'd reach for again years later in engineering.</>,
      <>I kept expanding my toolkit: every deal that needed something new was my excuse to go learn it.</>,
    ],
    tags: ['GTM Server-Side', 'JavaScript', 'Solution design'],
  },
  {
    icon: '🏆',
    size: '',
    role: 'Solution Architect',
    org: 'Klaviyo',
    dates: 'Jul 2019 - Jul 2021',
    teaser:
      'I joined Klaviyo and immediately built beyond the job description: a full-stack competitive intelligence app that our Sales & CS teams ran on for over three years.',
    bullets: [
      <>I designed, built, and operated a <strong>full-stack competitive intel platform</strong> that our Customer Success and Sales teams used daily.</>,
      <>I taught myself <strong>AWS, React, and Redux</strong> to do it. No mandate, no team, just a gap that needed filling. (This site is React too. Old habits.)</>,
      <>Over time we gathered <strong>~500 pieces of competitive intel</strong> across 3+ years in production.</>,
    ],
    badge: '★ Solution Architect of the Year · 2019',
    tags: ['React', 'Redux', 'AWS', 'Full-stack'],
  },
  {
    era: '2017 - 2019: Learning the Craft',
    eraIcon: '🎧',
    icon: '🧡',
    size: 'minor',
    role: 'Support → Design → Developer Support',
    org: 'HubSpot',
    dates: 'Jun 2017 - Jun 2019',
    teaser:
      "Three promotions in two years: I went from answering tickets to fixing customers' HTML/CSS/JS to supporting the developers building on HubSpot's platform.",
    bullets: [
      <>I specialized in <strong>HTML, CSS, JavaScript and HubL</strong> edits, migrating customer templates to the HubSpot CMS.</>,
      <>I finished as a <strong>Developer Support Specialist</strong>, my first job where APIs were the day job.</>,
      <>Nights and weekends I worked through web dev bootcamps and JavaScript and Node.js courses. The pivot was on.</>,
    ],
    tags: ['HTML/CSS', 'JavaScript', 'Node.js', 'HubL'],
  },
  {
    era: '2012 - 2017: Origins',
    eraIcon: '🌱',
    icon: '📚',
    size: 'minor',
    role: 'Teaching Fellow',
    org: "St. Andrew's School, RI",
    dates: '2016 - 2017',
    teaser:
      'I taught 10th-grade biology, coached three sports, and lived in the dorms. I also realized that explaining hard things simply is a superpower worth keeping.',
    bullets: [
      <>I owned a full Biology section: lectures, labs, grading.</>,
      <>I was head coach of JV soccer and assistant coach of varsity lacrosse.</>,
      <>The skill that transferred everywhere after: <strong>making the complex feel obvious</strong>.</>,
    ],
  },
  {
    icon: '🐝',
    size: 'minor',
    role: 'B.S. Biology · Honors Researcher · D1 Coxswain',
    org: 'The George Washington University',
    dates: '2012 - 2016',
    teaser:
      'I studied bumblebee gene expression, steered a Division 1 rowing boat, and learned the scientific method (hypothesis, experiment, iterate) that still drives how I build.',
    bullets: [
      <>I wrote my <strong>honors thesis</strong> on bumblebee worker specialization via qPCR gene-expression analysis and presented it to the full Biology faculty.</>,
      <>I was one of 7 students selected as a <strong>Harlan Undergraduate Research Fellow & Trust Scholar</strong>.</>,
      <>I was a <strong>Division 1 student-athlete</strong> (coxswain). Four years of steering 8 people at 6 AM teaches you a lot about leading from a small seat.</>,
    ],
    tags: ['qPCR', 'Research', 'D1 Rowing'],
  },
]

function Entry({ entry }) {
  const [ref, visible] = useInView()
  const [open, setOpen] = useState(false)

  return (
    <div ref={ref} className={`entry ${entry.size} ${visible ? 'visible' : ''}`}>
      <span className="node">{entry.icon}</span>
      <div className={`card ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        <div className="card-top">
          <div>
            <div className="card-role">{entry.role}</div>
            <div className="card-org">{entry.org}</div>
          </div>
          <div className="card-dates">{entry.dates}</div>
        </div>
        <p className="card-teaser">{entry.teaser}</p>
        <div className="card-more">
          <ul>
            {entry.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {entry.badge && <span className="badge gold">{entry.badge}</span>}
          {entry.tags && (
            <div className="tags">
              {entry.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          )}
        </div>
        <div className="expand-hint">
          <span className="chev">▾</span> details
        </div>
      </div>
    </div>
  )
}

export default function Timeline() {
  const tlRef = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const tl = tlRef.current
      const fill = fillRef.current
      if (!tl || !fill) return
      const r = tl.getBoundingClientRect()
      const done = Math.min(Math.max(window.innerHeight * 0.7 - r.top, 0), r.height)
      fill.style.height = `${done}px`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="journey">
      <div className="wrap">
        <div className="section-kicker">The Journey</div>
        <h2>From bumblebees to big shipping energy.</h2>
        <p className="section-intro">
          No CS degree. No bootcamp-to-FAANG pipeline. Just a habit of finding the hardest
          technical problem in the room and refusing to let it stay unsolved. Click any
          chapter to expand it.
        </p>
        <div className="timeline" ref={tlRef}>
          <div className="timeline-fill" ref={fillRef} />
          {ENTRIES.map((entry, i) => (
            <div key={i}>
              {entry.era && (
                <div className="era-label">
                  <span className="node">{entry.eraIcon}</span>
                  {entry.era}
                </div>
              )}
              <Entry entry={entry} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
