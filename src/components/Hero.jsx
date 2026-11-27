import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Eye, Sparkles, Target, TrendingUp } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import PdfPreview from './PdfPreview'
import { portfolioData } from '../data/portfolioData'

/**
 * Hero Component
 * Introduction, primary calls to action, key stats and portrait.
 */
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
      <section className="portfolio-hero relative overflow-hidden">
        <div className="portfolio-hero-glow" aria-hidden="true" />
        <div className="portfolio-hero-shell relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="portfolio-hero-grid grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left column */}
          <div className="portfolio-hero-copy lg:col-span-7 fade-up">
            <span className="status-pill portfolio-hero-status">Available for selected freelance projects</span>

            <h1 className="portfolio-hero-title mt-7 font-extrabold text-ink">
              Hi, I'm <span className="portfolio-hero-name text-gradient">{portfolioData.name}</span>
            </h1>

            <p className="portfolio-hero-role mt-6 font-semibold text-ink font-display">
              {portfolioData.heroTitle}
            </p>

            <p className="portfolio-hero-tagline hero-tagline mt-3 font-medium leading-relaxed">
              {portfolioData.tagline}
            </p>

            <p className="portfolio-hero-summary hero-summary mt-5 text-ink-2 leading-relaxed max-w-2xl">
              {portfolioData.summary}
            </p>

            <div className="portfolio-hero-actions mt-10 flex flex-wrap gap-3">
              <a href="#ai-creative" className="btn btn-primary px-7 py-4">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </a>
              <button type="button" onClick={() => setIsCvPreviewOpen(true)} className="btn btn-glass px-7 py-4">
                <Eye size={16} />
                <span>Preview CV</span>
              </button>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass px-7 py-4">
                <WhatsAppIcon size={18} color="#25D366" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="portfolio-hero-visual-wrap lg:col-span-5 fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="portfolio-hero-visual hero-character-stage relative w-full aspect-square">
              <div className="portfolio-hero-halo" aria-hidden="true" />
              <img
                src="./character.webp"
                alt="Vinay Kumar"
                width="880"
                height="880"
                fetchPriority="high"
                className="portfolio-hero-character hero-character relative w-full h-full object-contain"
              />
            </div>
            <div className="portfolio-hero-notes">
              <div className="portfolio-hero-note portfolio-hero-note--roi">
                <span className="icon-tile w-10 h-10 rounded-xl">
                  <TrendingUp size={18} />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-ink-3">Paid Media ROI</div>
                  <div className="text-sm font-semibold text-ink whitespace-nowrap">Meta & Google Ads</div>
                </div>
              </div>

              <div className="portfolio-hero-note portfolio-hero-note--content">
                <span className="icon-tile w-10 h-10 rounded-xl">
                  <Sparkles size={18} />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-ink-3">AI Content</div>
                  <div className="text-sm font-semibold text-ink whitespace-nowrap">Reels & Creatives</div>
                </div>
              </div>

              <div className="portfolio-hero-note portfolio-hero-note--leads">
                <Target size={16} className="text-accent" />
                <span className="text-xs font-semibold text-ink whitespace-nowrap">Lead Generation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <dl className="portfolio-hero-stats">
          {portfolioData.stats.map((item) => (
            <div className="portfolio-hero-stat" key={item.label}>
              <dt className="portfolio-hero-stat-label">{item.label}</dt>
              <dd className="portfolio-hero-stat-value">{item.value}</dd>
              <dd className="portfolio-hero-stat-hint">{item.hint}</dd>
            </div>
          ))}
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
