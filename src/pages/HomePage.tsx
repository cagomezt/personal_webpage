import CareerStrip from '../components/CareerStrip'
import Hero from '../components/Hero'
import PillarGrid from '../components/PillarGrid'

const pillars = [
  {
    title: 'Cost and FinOps',
    text: 'Warehouse tuning, storage cleanup and cost attribution that reaches the invoice.',
    target: '/impact#cost',
  },
  {
    title: 'Reliability and data quality',
    text: 'Alerting with context, quality gates and a test suite that grew from nothing.',
    target: '/impact#reliability',
  },
  {
    title: 'Architecture and reporting',
    text: 'Medallion layers, cross-game views and reporting executives read on their own.',
    target: '/impact#architecture',
  },
]

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section">
        <h2 className="section-title">What I build</h2>
        <p className="section-lead">
          Three problems I keep getting asked about, and what I have already shipped for them.
        </p>
        <PillarGrid pillars={pillars} />
      </section>

      <section className="section section-career" id="career">
        <h2 className="section-title">Career</h2>
        <p className="section-lead">Fourteen years, six roles, one continuous line of work.</p>
        <CareerStrip />
      </section>
    </>
  )
}
