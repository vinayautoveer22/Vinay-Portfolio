import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Clapperboard, Eye, Images, MapPin, Sparkles } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import PdfPreview from './PdfPreview'
import { portfolioData } from '../data/portfolioData'

const statIcons = [Sparkles, BriefcaseBusiness, Images, Clapperboard]

export default function Hero() {
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false)
  const previewHistoryKey = useRef(null)
  const cvUrl = './Vinay%20Kumar%20Resume.pdf'
  const whatsappUrl = `https://wa.me/${portfolioData.contact.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(portfolioData.contact.whatsappMessage)}`

  useEffect(() => {
    if (!isCvPreviewOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsCvPreviewOpen(false)
    }
    const closeOnBack = () => {
      previewHistoryKey.current = null
      setIsCvPreviewOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    const historyKey = `cv-preview-${Date.now()}`
    previewHistoryKey.current = historyKey
    window.history.pushState(
      { ...window.history.state, portfolioPreviewKey: historyKey },
      '',
      window.location.href
    )
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('popstate', closeOnBack)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('popstate', closeOnBack)
      if (previewHistoryKey.current === historyKey) {
        previewHistoryKey.current = null
        if (window.history.state?.portfolioPreviewKey === historyKey) window.history.back()
      }
    }
  }, [isCvPreviewOpen])

  return (
    <>
      <section id="top" className="hero-section section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-bento-grid">
            <article className="bento-card hero-main-card">
              <div className="hero-kicker">
                <span className="status-dot" />
                <span>Performance marketing · Delhi, India</span>
                <span className="mono hero-index">01 / 06</span>
              </div>

              <p className="mono hero-overline">GROWTH, BUILT ON SIGNAL.</p>
              <h1 className="hero-title">
                Vinay Kumar
                <span>Performance that moves business forward.</span>
              </h1>
              <p className="hero-role">
                Performance Marketer <span>·</span> Paid Media Specialist <span>·</span> AI Creative Strategist
              </p>
              <p className="hero-copy">
                I turn paid media, strong creative, and conversion-focused landing pages into practical growth systems.
                2.5+ years across Meta Ads, Google Ads, lead generation, WordPress, and AI-assisted content.
              </p>

              <div className="hero-tags" aria-label="Specialties">
                <span>Meta Ads</span>
                <span>Google Ads</span>
                <span>Lead funnels</span>
                <span>AI workflows</span>
              </div>

              <div className="hero-actions">
                <a href="#campaign-results" className="btn btn-primary">
                  View campaign results
                  <ArrowDownRight size={17} />
                </a>
                <button type="button" onClick={() => setIsCvPreviewOpen(true)} className="btn btn-glass">
                  <Eye size={16} />
                  Preview CV
                </button>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                  <WhatsAppIcon size={17} color="#10B981" />
                  Chat on WhatsApp
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>

            <aside className="bento-card hero-status-card">
              <div className="card-overline">
                <span className="mono">CURRENT STATUS</span>
                <span className="live-pill"><span className="status-dot" /> Open to opportunities</span>
              </div>

              <div className="hero-status-copy">
                <p className="mono">AVAILABLE FOR</p>
                <h2>Performance &amp; growth roles</h2>
                <p>Freelance projects · Paid media · Lead generation</p>
              </div>

              <div className="hero-location">
                <MapPin size={16} />
                <span>Delhi, India</span>
                <span className="location-separator">/</span>
                <span>Remote-ready</span>
              </div>

              <div className="signal-card" aria-label="Marketing focus areas">
                <div className="signal-card-heading">
                  <span className="mono">FOCUS AREAS</span>
                  <span className="mono">2026</span>
                </div>
                {[
                  ['Paid media', 'Meta · Google'],
                  ['Lead engine', 'Reach · Intent · CRM'],
                  ['Creative testing', 'Concept · Iterate'],
                ].map(([label, detail], index) => (
                  <div className="signal-row" key={label}>
                    <span className="mono signal-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="signal-label">{label}</span>
                    <span className="signal-detail">{detail}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="hero-status-link">
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </aside>
          </div>

          <dl className="hero-stats-grid">
            {portfolioData.stats.map((stat, index) => {
              const Icon = statIcons[index] || Sparkles
              return (
                <div className="bento-card stat-card" key={stat.label}>
                  <div className="stat-topline">
                    <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <dd className="mono stat-value">{stat.value}</dd>
                  <dt className="stat-label">{stat.label}</dt>
                  <p className="stat-hint">{stat.hint}</p>
                </div>
              )
            })}
          </dl>
        </div>
      </section>

      {isCvPreviewOpen && createPortal(
        <div
          className="fixed inset-0 z-[10010] flex flex-col bg-[#08090b]/80 p-2 backdrop-blur-md sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsCvPreviewOpen(false)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="CV Preview"
        >
          <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#11111b] shadow-2xl sm:rounded-2xl">
            <PdfPreview
              file={cvUrl}
              title="Vinay Kumar Resume"
              viewer
              onClose={() => setIsCvPreviewOpen(false)}
            />
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
