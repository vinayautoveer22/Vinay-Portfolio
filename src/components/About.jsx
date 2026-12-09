import { Film, Globe2, Target } from 'lucide-react'
import SectionHeader from './SectionHeader'

const pillars = [
  {
    number: '01',
    title: 'Paid Media & Lead Funnels',
    description: 'Meta and Google campaigns built around clear audience intent, useful reporting, and qualified lead follow-up.',
    icon: Target,
  },
  {
    number: '02',
    title: 'AI Creatives & Short Video',
    description: 'Fast creative exploration with ChatGPT, Claude, Gemini, Google Flow, ElevenLabs, and CapCut.',
    icon: Film,
  },
  {
    number: '03',
    title: 'Landing Pages & CRO',
    description: 'WordPress and landing-page improvements that make the path from ad click to inquiry easier.',
    icon: Globe2,
  },
]

const clientBrands = [
  'Nissan',
  'Bajaj',
  'Ashok Leyland',
  'Tafe',
  'Choudhary Tractor',
  'AutoVeer Group',
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / ABOUT"
          title="Strategy, media, and"
          highlight="creative that converts."
          description="A hands-on marketer combining performance campaigns and relevant creative for real-world growth."
        />

        <div className="about-bento-grid">
          <article className="bento-card about-story-card">
            <div className="card-overline">
              <span className="mono">THE APPROACH</span>
              <span className="mono">DELHI, IN</span>
            </div>
            <h3>Make the message sharper. Make the next step easier.</h3>
            <p>
              I work across automotive and regional dealership growth, multi-brand social media,
              lead funnels, and AI-assisted creative workflows. From campaign setup to daily
              performance checks, I focus on practical work that helps teams turn attention into
              conversations.
            </p>
            <div className="brand-list" aria-label="Brands and industries">
              {clientBrands.map((brand) => <span key={brand}>{brand}</span>)}
            </div>
            <div className="about-tool-note">
              <span className="mono">WORKFLOW</span>
              <span>ChatGPT · Claude · Gemini · Google Flow · ElevenLabs · CapCut</span>
            </div>
          </article>

          <div className="about-pillars-grid">
            {pillars.map(({ number, title, description, icon: Icon }) => (
              <article className="bento-card pillar-card" key={number}>
                <div className="pillar-topline">
                  <span className="mono">{number}</span>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
