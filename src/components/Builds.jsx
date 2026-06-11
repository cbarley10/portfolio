import useInView from './useInView'

const BUILDS = [
  {
    icon: '🕵️',
    bar: 'var(--accent)',
    featured: true,
    title: 'Competitive Intelligence Platform',
    body: "A full-stack app I built for our Sales & CS teams to capture, search, and share competitive intel. I taught myself React, Redux, and a stack of AWS services to build it, then kept it running in production for over three years.",
    metric: '→ 500+ intel entries · 3+ years in production · built solo',
  },
  {
    icon: '🏨',
    bar: 'var(--blue)',
    title: 'Hotel Integrations × 3',
    body: 'Net-new Klaviyo integrations I built for Mews, Guesty, and Cloudbeds, opening the hospitality vertical and proving non-ecommerce could work.',
    metric: '→ 3 platforms, built from zero',
  },
  {
    icon: '🚚',
    bar: 'var(--pink)',
    title: '4-Day Migration App',
    body: "When a platform announced it was killing its email & SMS products, I shipped a migration app in four days so its customers could land safely on Klaviyo.",
    metric: '→ idea to production in 4 days',
  },
  {
    icon: '📊',
    bar: 'var(--violet)',
    title: 'Vertical Dashboards',
    body: 'Customized dashboards I built for restaurant and travel customers, rethinking what "performance" means outside of e-commerce.',
    metric: '→ shipped for 2 new verticals',
  },
  {
    icon: '🏷️',
    bar: 'var(--amber)',
    title: 'GTM Onsite Tracking + WhatsApp',
    body: 'A Google Tag Manager solution I engineered to give vertical customers onsite tracking without code, plus WhatsApp support with a customizable sidebar for our Zendesk integration.',
    metric: '→ GTM server-side: from sales POC to shipped product',
  },
]

function Build({ build }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`build ${build.featured ? 'featured' : ''} ${visible ? 'visible' : ''}`}
      style={{ '--bar': build.bar }}
    >
      <div className="build-icon">{build.icon}</div>
      <h3>{build.title}</h3>
      <p>{build.body}</p>
      <span className="metric">{build.metric}</span>
    </div>
  )
}

export default function Builds() {
  return (
    <section id="builds" className="builds-bg">
      <div className="wrap">
        <div className="section-kicker">Selected Work</div>
        <h2>Things I've built.</h2>
        <p className="section-intro">
          A running theme: I see a gap, learn whatever it takes, and ship something people
          actually use.
        </p>
        <div className="builds">
          {BUILDS.map((b) => (
            <Build key={b.title} build={b} />
          ))}
        </div>
      </div>
    </section>
  )
}
