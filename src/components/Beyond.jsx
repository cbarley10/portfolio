const CARDS = [
  {
    emoji: '🐕',
    title: 'Bailey',
    body: "My dog and the real boss of the household. She runs morning-walk standup, reviews all my pottery from a safe distance, and has never once missed a chance to greet another dog on the block.",
  },
  {
    emoji: '🏺',
    title: 'BostonPots',
    body: (
      <>
        I'm the founder and artist behind a small-batch ceramics studio. It started with
        high-school ceramics class and turned into a full e-commerce pottery business at{' '}
        <a href="https://bostonpots.com" target="_blank" rel="noopener noreferrer">bostonpots.com</a>.
      </>
    ),
  },
  {
    emoji: '⚽',
    title: 'Arsenal & All Things New England',
    body: "I'm a die-hard Arsenal supporter (Saturday mornings are sacred) and a lifelong New England sports fan: Pats, Sox, Celtics, Bruins. Yes, you can be both. No, I will not be taking questions.",
  },
  {
    emoji: '🚣',
    title: 'Retired D1 Coxswain',
    body: 'I spent four years steering a Division 1 boat at GW. Still the best training I ever got for keeping eight stakeholders rowing in the same direction.',
  },
]

export default function Beyond() {
  return (
    <section id="beyond">
      <div className="wrap">
        <div className="section-kicker">Beyond Code</div>
        <h2>When the laptop closes.</h2>
        <p className="section-intro">The same hands that write Python also throw clay.</p>
        <div className="beyond">
          {CARDS.map((c) => (
            <div className="beyond-card" key={c.title}>
              <span className="emoji">{c.emoji}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
