import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, BarChart3, ChevronDown, MoreHorizontal, MousePointerClick, Search, Target } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { portfolioData } from '../data/portfolioData'

const numberFormat = new Intl.NumberFormat('en-IN')
const moneyFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})
const campaignFilters = ['All', 'Automotive', 'Hiring', 'Low CPL']
const automotiveCampaignPattern = /nissan|bajaj|wheeler|ashok leyland|tafe|euler|autoveer|gravite|tekton|magnite/i
const hiringCampaignPattern = /hiring|sales executive|technician|housekeeping|recruiter|video editor/i

function matchesCampaignFilter(campaign, filter) {
  if (filter === 'Automotive') return automotiveCampaignPattern.test(campaign.name)
  if (filter === 'Hiring') return hiringCampaignPattern.test(campaign.name)
  if (filter === 'Low CPL') return campaign.objective === 'Lead generation' && campaign.costPerResult <= 50
  return true
}

function costContext(campaign) {
  if (campaign.objective === 'Reach') return 'Per 1,000 people reached'
  if (campaign.objective === 'Messaging') return 'Per conversation started'
  if (campaign.objective === 'Calls') return 'Per call placed'
  return 'Per lead'
}

function MetricCard({ label, value, detail, icon: Icon, accent }) {
  return (
    <div className="metric-card rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-3">{label}</span>
        <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={15} />
        </span>
      </div>
      <p className="metric-card-value mt-5 min-w-0 whitespace-nowrap text-[2.35rem] font-bold tabular-nums text-ink sm:text-[2.7rem]">{value}</p>
      <p className="mt-2 text-sm text-ink-3">{detail}</p>
    </div>
  )
}

export default function CampaignPerformance() {
  const campaigns = portfolioData.campaignSnapshots
  const [selectedId, setSelectedId] = useState('nissan-tekton-lead')
  const [campaignMenuOpen, setCampaignMenuOpen] = useState(false)
  const [campaignFilter, setCampaignFilter] = useState('All')
  const [campaignQuery, setCampaignQuery] = useState('')
  const campaignMenuRef = useRef(null)
  const selected = campaigns.find((campaign) => campaign.id === selectedId) || campaigns[0]
  const leadCampaigns = useMemo(
    () => campaigns
      .filter((campaign) => campaign.objective === 'Lead generation' && !campaign.leadReport)
      .sort((a, b) => b.results - a.results)
      .slice(0, 6),
    [campaigns]
  )

  useEffect(() => {
    if (!campaignMenuOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!campaignMenuRef.current?.contains(event.target)) setCampaignMenuOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setCampaignMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [campaignMenuOpen])

  if (!campaigns.length || !selected) return null

  const otherClicks = Math.max(0, selected.allClicks - selected.linkClicks)
  const linkShare = selected.allClicks ? selected.linkClicks / selected.allClicks : 0
  const maxLeads = Math.max(...leadCampaigns.map((campaign) => campaign.results), 1)
  const visibleCampaigns = campaigns.filter((campaign) => (
    matchesCampaignFilter(campaign, campaignFilter) &&
    campaign.name.toLowerCase().includes(campaignQuery.trim().toLowerCase())
  ))

  return (
    <section id="campaign-results" className="section-pad">
      <div className="orb -left-44 top-32 h-[440px] w-[440px] bg-brand-500/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Campaign Results"
          title="The numbers behind"
          highlight="the campaigns."
          description="Selected Meta Ads results across automotive, hospitality and hiring campaigns."
        />

        <div className="campaign-dashboard glass ring-gradient mt-12 min-w-0 overflow-visible rounded-[30px] p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white p-1.5">
                <img src="./icons/metaads.webp" alt="" aria-hidden="true" className="h-full w-full rounded-full object-contain" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">Meta Ads campaign results</p>
              </div>
            </div>
            <div ref={campaignMenuRef} className="relative z-20 flex flex-col gap-2 sm:min-w-[280px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-3">Explore a campaign</span>
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={campaignMenuOpen}
                onClick={() => setCampaignMenuOpen((open) => !open)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#18181b] px-3.5 py-3 text-left text-sm font-medium text-white outline-none transition hover:border-emerald-300/40 focus:border-emerald-300/60"
              >
                <span className="truncate">{selected.name}</span>
                <ChevronDown size={16} className={`shrink-0 text-slate-300 transition-transform ${campaignMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {campaignMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Choose a campaign"
                  className="absolute left-0 right-0 top-full mt-2 max-h-64 overflow-y-auto rounded-xl border border-white/15 bg-[#17191e] p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.65)] ring-1 ring-black/40"
                >
                  {campaigns.map((campaign) => {
                    const isSelected = campaign.id === selectedId
                    return (
                      <button
                        key={campaign.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedId(campaign.id)
                          setCampaignMenuOpen(false)
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${isSelected ? 'bg-emerald-400/10 text-emerald-200' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`}
                      >
                        <span className="truncate">{campaign.name}</span>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          Snapshot
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div key={selected.id} className="mt-6 fade-up">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-ink">{selected.name}</span>
              <span className="chip !px-2.5 !py-1 text-[10px]">Reported snapshot</span>
            </div>

            {selected.leadReport ? (
              <>
                <div className="mb-4">
                  <span className="chip chip-brand uppercase tracking-[0.14em] text-[10px]">Euler Smart Solution · Meta Lead Campaign Report</span>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  {selected.leadReport.ads.map((ad) => (
                    <div key={ad.name} className="rounded-2xl border border-white/[0.08] bg-[#101216]/55 p-5 sm:p-6">
                      <h4 className="text-base font-semibold text-ink">{ad.name}</h4>
                      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                        <div><dt className="text-xs text-ink-3">Amount spent</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{moneyFormat.format(ad.amountSpent)}</dd></div>
                        <div><dt className="text-xs text-ink-3">Genuine leads</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{numberFormat.format(ad.genuineLeads)}</dd></div>
                        <div><dt className="text-xs text-ink-3">Cost per genuine lead</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{moneyFormat.format(ad.costPerGenuineLead)}</dd></div>
                        <div><dt className="text-xs text-ink-3">Messaging conversations</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{numberFormat.format(ad.messagingConversations)}</dd></div>
                        <div><dt className="text-xs text-ink-3">Link clicks</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{numberFormat.format(ad.linkClicks)}</dd></div>
                        <div><dt className="text-xs text-ink-3">All clicks</dt><dd className="mt-1 font-semibold tabular-nums text-ink">{numberFormat.format(ad.allClicks)}</dd></div>
                      </dl>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="campaign-metrics-grid grid grid-cols-2 gap-3 lg:grid-cols-4">
                <MetricCard label={selected.resultType} value={numberFormat.format(selected.results)} detail="Reported results" icon={Target} accent="bg-emerald-400/10 text-emerald-200" />
                <MetricCard label="Reach" value={numberFormat.format(selected.reach)} detail={`Frequency ${selected.frequency.toFixed(2)}`} icon={Activity} accent="bg-emerald-400/10 text-emerald-200" />
                <MetricCard label="Impressions" value={numberFormat.format(selected.impressions)} detail={`${numberFormat.format(selected.linkClicks)} link clicks`} icon={BarChart3} accent="bg-white/[0.06] text-slate-300" />
                <MetricCard label="Cost per result" value={moneyFormat.format(selected.costPerResult)} detail={costContext(selected)} icon={MousePointerClick} accent="bg-white/[0.06] text-slate-300" />
              </div>
            )}
          </div>

          <details className="campaign-details mt-5 rounded-2xl border border-white/[0.08] bg-[#101216]/55">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-ink marker:hidden">
              <span>View campaign charts and click breakdown</span>
              <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-ink-2 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-4 border-t border-line p-4 sm:p-5 lg:grid-cols-[1.4fr_0.8fr]">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101216]/75 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink">Lead results by campaign</p>
                  <p className="mt-1 text-xs text-ink-3">Highest reported lead counts· select a bar to inspect</p>
                </div>
                <BarChart3 size={18} className="shrink-0 text-emerald-300" />
              </div>
              <div className="mt-6 space-y-4">
                {leadCampaigns.map((campaign, index) => (
                  <button
                    key={campaign.id}
                    type="button"
                    onClick={() => setSelectedId(campaign.id)}
                    className="group block w-full text-left"
                    aria-label={`Inspect ${campaign.name}: ${campaign.results} leads`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-4 text-xs">
                      <span className={`truncate transition-colors ${campaign.id === selectedId ? 'text-emerald-300' : 'text-ink-2 group-hover:text-white'}`}>
                        {campaign.name}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums text-ink">{numberFormat.format(campaign.results)}</span>
                    </div>
                    <span className="block h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <span
                        className={`block h-full rounded-full bg-emerald-400 transition-[width] duration-[1200ms] ease-out ${campaign.id === selectedId ? 'brightness-125' : ''}`}
                        style={{
                          width: `${Math.max(3, (campaign.results / maxLeads) * 100)}%`,
                          transitionDelay: `${index * 90}ms`,
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#101216]/75 p-5 sm:p-6">
              <div>
                <p className="text-sm font-semibold text-ink">Click breakdown</p>
                <p className="mt-1 text-xs text-ink-3">{selected.name}</p>
              </div>
              <div className="my-4 flex flex-1 items-center justify-center">
                <div className="campaign-chart-ring relative h-44 w-44">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90 overflow-visible">
                    <circle cx="60" cy="60" r="44" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="12" />
                    <circle
                      cx="60" cy="60" r="44" fill="none" stroke="url(#click-share-gradient)" strokeWidth="12" strokeLinecap="round"
                      strokeDasharray={`${276.46 * linkShare} 276.46`}
                      className="transition-[stroke-dasharray] duration-[1400ms] ease-out"
                    />
                    <defs>
                      <linearGradient id="click-share-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="campaign-chart-value text-3xl font-bold tabular-nums text-ink">{Math.round(linkShare * 100)}%</span>
                    <span className="campaign-chart-label mt-1 text-[10px] uppercase tracking-[0.12em] text-ink-3">link clicks</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex items-center gap-2 text-ink-2"><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Link clicks</span>
                  <span className="font-semibold tabular-nums text-ink">{numberFormat.format(selected.linkClicks)}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex items-center gap-2 text-ink-2"><i className="h-2.5 w-2.5 rounded-full bg-white/20" /> Other clicks</span>
                  <span className="font-semibold tabular-nums text-ink">{numberFormat.format(otherClicks)}</span>
                </div>
                <p className="pt-1 text-[10px] leading-4 text-ink-3">Other clicks = all clicks minus link clicks, from the supplied report.</p>
              </div>
            </div>
            </div>
          </details>

          <details className="group mt-5 rounded-2xl border border-white/[0.08] bg-[#101216]/55">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-ink marker:hidden">
              <span>Explore all {campaigns.length} campaign snapshots</span>
              <MoreHorizontal size={20} aria-hidden="true" className="shrink-0 text-emerald-300" />
            </summary>
            <div className="campaign-browser-toolbar">
              <div className="campaign-filter-tabs" role="group" aria-label="Filter campaign snapshots">
                {campaignFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={campaignFilter === filter}
                    onClick={() => setCampaignFilter(filter)}
                    className="campaign-filter-button"
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <label className="campaign-search">
                <Search size={16} aria-hidden="true" />
                <span className="sr-only">Search campaigns</span>
                <input
                  type="search"
                  value={campaignQuery}
                  onChange={(event) => setCampaignQuery(event.target.value)}
                  placeholder="Search campaigns"
                />
              </label>
              <span className="mono campaign-count">
                {visibleCampaigns.length} / {campaigns.length}
              </span>
            </div>
            <div className="campaign-data-grid">
              {visibleCampaigns.map((campaign) => (
                <button
                  type="button"
                  key={campaign.id}
                  onClick={() => setSelectedId(campaign.id)}
                  aria-pressed={campaign.id === selectedId}
                  className="campaign-row-card"
                >
                  <span className="mono campaign-objective">{campaign.objective}</span>
                  <h4>{campaign.name}</h4>
                  <dl>
                    <div><dt>Results</dt><dd>{numberFormat.format(campaign.results)} <span>{campaign.resultType}</span></dd></div>
                    <div><dt>Reach</dt><dd>{campaign.reach == null ? '—' : numberFormat.format(campaign.reach)}</dd></div>
                    <div><dt>Impressions</dt><dd>{campaign.impressions == null ? '—' : numberFormat.format(campaign.impressions)}</dd></div>
                    <div><dt>Link clicks</dt><dd>{numberFormat.format(campaign.linkClicks)}</dd></div>
                    <div className="campaign-cost"><dt>Cost / result</dt><dd>{moneyFormat.format(campaign.costPerResult)}</dd></div>
                  </dl>
                </button>
              ))}
              {visibleCampaigns.length === 0 && (
                <p className="campaign-empty-state">
                  No campaigns match that search. Try another term or filter.
                </p>
              )}
            </div>
          </details>

          <p className="mt-5 text-[11px] leading-5 text-ink-3">
            Campaign-level figures are transcribed from the supplied reports. Reporting periods vary by campaign; campaign totals are not added across campaigns.
          </p>
        </div>
      </div>
    </section>
  )
}
