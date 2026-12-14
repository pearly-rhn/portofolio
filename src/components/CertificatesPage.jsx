import { useEffect, useState } from 'react'
import { DiplomaIcon, MedalSealIcon, RibbonBowIcon } from './CuteIcons'
import { CERTIFICATES, PROFILE } from '../data/portfolioData'

const CERT_FILTERS = [
  { id: 'all', label: 'All Certificates' },
  { id: 'tech', label: 'Tech & Coding' },
  { id: 'leadership', label: 'Leadership & Speaking' },
  { id: 'award', label: 'Competition & Award' },
]

export default function CertificatesPage({ onBackHome }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selectedCert, setSelectedCert] = useState(null)
  const [viewMode, setViewMode] = useState('image')
  const [failedPreviews, setFailedPreviews] = useState({})

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openModal = (cert, mode = 'image') => {
    setSelectedCert(cert)
    setViewMode(mode)
  }

  const filteredCerts = CERTIFICATES.filter((cert) => {
    const matchesCat = filter === 'all' || cert.category === filter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.summary.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })

  return (
    <div className="fade-rise relative overflow-hidden bg-[#FFF1E4] min-h-[75vh]">
      {/* Semi-blurred concentric pastel hearts backdrop matching Documentation & Beyond Code */}
      <div
        aria-hidden="true"
        className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0"
      >
        <svg
          viewBox="0 0 800 500"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full scale-110 blur-[4px] opacity-80"
        >
          <rect width="800" height="500" fill="#F4A8BF" />
          <g transform="translate(400 260)">
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#D6E2BD"
              transform="scale(1.42)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#F7EAE8"
              transform="scale(1.18)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#F5A8C0"
              transform="scale(0.95)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#D6E2BD"
              transform="scale(0.74)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#F7EAE8"
              transform="scale(0.54)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#F5A8C0"
              transform="scale(0.36)"
            />
            <path
              d="M0 240 C-220 120 -420 -40 -360 -210 C-310 -340 -120 -330 0 -170 C120 -330 310 -340 360 -210 C420 -40 220 120 0 240 Z"
              fill="#D6E2BD"
              transform="scale(0.2)"
            />
          </g>
        </svg>
        <div className="absolute inset-0 bg-[#FFF1E4]/55" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="relative bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-6 sm:p-9 shadow-[6px_6px_0_#CB7087] mb-10">
          {/* Cute wand sticker accent on desktop */}
          <img
            src={encodeURI(PROFILE.stickers.starWand)}
            alt=""
            aria-hidden="true"
            width="64"
            height="92"
            className="hidden sm:block absolute -top-5 right-8 w-12 h-auto object-contain rotate-12 drop-shadow-[0_3px_4px_rgba(61,26,38,0.18)] pointer-events-none select-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-xs sm:text-sm font-bold text-[#3D1A26] hover:bg-[#EDBECA] transition-colors"
            >
              <span>Back to Home</span>
            </button>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8F3B52] sm:mr-14">
              <RibbonBowIcon className="w-7 h-7" />
              <span>Verified Documents &amp; Awards</span>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl text-[#3D1A26] leading-tight">
            Certificates &amp; Achievements
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#3D1A26]/85 max-w-2xl leading-relaxed">
            A curated archive of my technical certifications, leadership appointments, speaking recognitions, and competition awards. Click any certificate preview to inspect it up close or open the full PDF document.
          </p>

          <div className="mt-6 pt-5 border-t-2 border-dashed border-[#CB7087]/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by category">
              {CERT_FILTERS.map((tab) => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border-2 transition-colors ${active
                      ? 'bg-[#3D1A26] text-[#FFF1E4] border-[#3D1A26]'
                      : 'bg-[#FFD6DC]/65 text-[#3D1A26] border-[#3D1A26]/30 hover:border-[#3D1A26] hover:bg-[#EDBECA]'
                      }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="w-full lg:w-72">
              <label htmlFor="cert-search" className="block text-xs font-bold text-[#8F3B52] mb-1">
                Search certificates
              </label>
              <input
                id="cert-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search issuer or topic..."
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#3D1A26]/30 bg-[#FFD6DC]/35 text-sm text-[#3D1A26] placeholder:text-[#3D1A26]/55 focus:border-[#3D1A26] focus:bg-[#FFF1E4]"
              />
            </div>
          </div>
        </div>

        {/* Empty state (R-27) */}
        {filteredCerts.length === 0 ? (
          <div className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-10 text-center">
            <DiplomaIcon className="w-12 h-12 mx-auto mb-3" />
            <h2 className="font-display text-2xl text-[#3D1A26]">No certificates match your filter</h2>
            <p className="mt-1.5 text-sm text-[#3D1A26]/80">
              Clear your search query or switch back to All Certificates to view every credential.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all')
                setQuery('')
              }}
              className="mt-5 px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] transition-colors"
            >
              Show All Certificates
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert) => {
              const pdfHref = encodeURI(cert.pdfUrl)
              const previewHref = encodeURI(cert.previewImage)
              const hasFailed = failedPreviews[cert.id]

              return (
                <article
                  key={cert.id}
                  className="tactile-card bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl overflow-hidden shadow-[5px_5px_0_#CB7087] flex flex-col justify-between"
                >
                  <div>
                    {/* Certificate PNG preview thumbnail */}
                    <button
                      type="button"
                      onClick={() => openModal(cert, 'image')}
                      aria-label={`Preview ${cert.title}`}
                      className="block w-full p-3 pb-0 text-left"
                    >
                      <div className="aspect-[16/11] w-full rounded-2xl overflow-hidden border-2 border-[#3D1A26]/25 bg-[#FFD6DC]/45 flex items-center justify-center">
                        {!hasFailed ? (
                          <img
                            src={previewHref}
                            alt={`${cert.title} preview`}
                            width="480"
                            height="330"
                            loading="lazy"
                            onError={() =>
                              setFailedPreviews((prev) => ({ ...prev, [cert.id]: true }))
                            }
                            className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 p-4 text-center">
                            <DiplomaIcon className="w-9 h-9" />
                            <span className="text-xs font-bold text-[#3D1A26]">PDF Available</span>
                          </div>
                        )}
                      </div>
                    </button>

                    <div className="p-5 sm:p-6 pb-4">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-block bg-[#FFD6DC] border border-[#3D1A26] px-2.5 py-0.5 rounded-lg text-xs font-bold text-[#3D1A26]">
                          {cert.year}
                        </span>
                        {cert.category === 'award' ? (
                          <MedalSealIcon className="w-7 h-7 shrink-0" />
                        ) : (
                          <DiplomaIcon className="w-7 h-7 shrink-0" />
                        )}
                      </div>

                      <p className="text-xs font-bold text-[#8F3B52]">{cert.categoryLabel}</p>
                      <h2 className="font-display text-xl sm:text-2xl text-[#3D1A26] mt-1 leading-snug">
                        {cert.title}
                      </h2>
                      <p className="mt-1 text-xs font-bold text-[#3D1A26]/80">
                        Issued by {cert.issuer}
                      </p>
                      <p className="mt-2.5 text-sm text-[#3D1A26]/85 leading-relaxed">
                        {cert.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-4 border-t-2 border-dashed border-[#EDBECA] flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => openModal(cert, 'image')}
                      className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-xs font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
                    >
                      Preview
                    </button>
                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-[#3D1A26] text-xs font-bold hover:bg-[#EDBECA] active:translate-y-px transition-colors"
                    >
                      Open PDF
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* Interactive Preview Modal supporting both Image Preview and Embedded PDF Document */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 bg-[#3D1A26]/80 flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-5 sm:p-7 max-w-4xl w-full shadow-[8px_8px_0_#CB7087] max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold text-[#8F3B52]">
                  {selectedCert.issuer} | {selectedCert.year}
                </p>
                <h3 id="cert-modal-title" className="font-display text-2xl sm:text-3xl text-[#3D1A26] mt-0.5">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-[#3D1A26] bg-[#FFD6DC] text-[#3D1A26] font-bold hover:bg-[#EDBECA] flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Switch between crisp PNG preview and embedded PDF viewer */}
            <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Certificate view mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'image'}
                onClick={() => setViewMode('image')}
                className={`px-4 min-h-[40px] rounded-xl text-xs font-bold border-2 transition-colors ${viewMode === 'image'
                  ? 'bg-[#3D1A26] text-[#FFF1E4] border-[#3D1A26]'
                  : 'bg-[#FFD6DC]/70 text-[#3D1A26] border-[#3D1A26]/30 hover:bg-[#EDBECA]'
                  }`}
              >
                Image Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`px-4 min-h-[40px] rounded-xl text-xs font-bold border-2 transition-colors ${viewMode === 'pdf'
                  ? 'bg-[#3D1A26] text-[#FFF1E4] border-[#3D1A26]'
                  : 'bg-[#FFD6DC]/70 text-[#3D1A26] border-[#3D1A26]/30 hover:bg-[#EDBECA]'
                  }`}
              >
                PDF Document
              </button>
            </div>

            <div className="rounded-2xl border-2 border-[#3D1A26]/30 overflow-hidden bg-[#FFD6DC]/45 p-2 flex items-center justify-center">
              {viewMode === 'image' ? (
                <img
                  src={encodeURI(selectedCert.previewImage)}
                  alt={`${selectedCert.title} full preview`}
                  className="max-h-[62vh] w-auto max-w-full object-contain rounded-xl"
                />
              ) : (
                <iframe
                  src={`${encodeURI(selectedCert.pdfUrl)}#view=FitH`}
                  title={`${selectedCert.title} PDF document`}
                  width="100%"
                  height="520"
                  className="w-full h-[60vh] min-h-[360px] rounded-xl bg-[#FFF1E4]"
                />
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#3D1A26]/85 leading-relaxed max-w-xl">
                {selectedCert.summary}
              </p>
              <a
                href={encodeURI(selectedCert.pdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-xs sm:text-sm font-bold hover:bg-[#8F3B52] shrink-0 transition-colors"
              >
                Open Full PDF Document
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
