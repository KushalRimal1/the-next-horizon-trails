import Link from 'next/link'

const STEPS = [
  {
    num: '01',
    title: 'Tell Us Your Plans',
    text: 'Share your travel dates, group size, and the routes or experiences you are dreaming about.',
  },
  {
    num: '02',
    title: 'Receive a Custom Quote',
    text: 'Our Kathmandu planners reply within 24 hours with a tailored itinerary and clear USD pricing.',
  },
  {
    num: '03',
    title: 'Explore With Local Experts',
    text: 'Permits, flights, teahouses, and licensed Nepali guides are handled from arrival to departure.',
  },
]

export function HowItWorks() {
  return (
    <section className="hiw-section" aria-labelledby="hiw-heading">
      <div className="wrap">
        <div className="hiw-head">
          <div>
            <span className="section-kicker">Simple &amp; stress-free</span>
            <h2 id="hiw-heading">How Your Journey Works</h2>
          </div>
          <Link href="/contact#inquiry-form" className="hiw-cta">
            Start Planning →
          </Link>
        </div>

        <div className="hiw-grid">
          {STEPS.map((step, idx) => (
            <div key={step.num} className="hiw-card">
              <div className="hiw-num-wrap">
                <span className="hiw-num">{step.num}</span>
                {idx < STEPS.length - 1 ? <span className="hiw-connector" aria-hidden="true" /> : null}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
