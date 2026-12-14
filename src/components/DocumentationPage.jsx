import { useEffect, useState } from 'react'
import {
  BinderClipIcon,
  CameraStickerIcon,
  CharmByName,
  PaperclipIcon,
  PushpinIcon,
  WashiTapeIcon,
} from './CuteIcons'
import { BEYOND_CODE_ITEMS, PROFILE } from '../data/portfolioData'

const DOC_FILTERS = [
  { id: 'all', label: 'All Moments' },
  { id: 'speaking', label: 'Tech & Speaking' },
  { id: 'leadership', label: 'Campus Leadership' },
  { id: 'broadcast', label: 'Radio & Broadcast' },
]

function PinDecoration({ pin }) {
  if (pin === 'paperclip') {
    return (
      <div className="absolute -top-5 right-5 z-10 rotate-12 pointer-events-none">
        <PaperclipIcon className="w-6 h-11" accent="#EDBECA" />
      </div>
    )
  }
  if (pin === 'pushpin') {
    return (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <PushpinIcon className="w-8 h-9" accent="#CB7087" />
      </div>
    )
  }
  if (pin === 'tape') {
    return (
      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 -rotate-2 pointer-events-none">
        <WashiTapeIcon className="w-24 h-7" accent="#EDBECA" />
      </div>
    )
  }
  return (
    <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
      <BinderClipIcon className="w-10 h-9" accent="#FFD6DC" />
    </div>
  )
}

export default function DocumentationPage({ highlightId, onBackHome }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [lightboxPhoto, setLightboxPhoto] = useState(null)
  const [failedImages, setFailedImages] = useState({})

  useEffect(() => {
    if (highlightId) {
      const target = document.getElementById(`doc-${highlightId}`)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, [highlightId])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filteredItems = BEYOND_CODE_ITEMS.filter((item) => {
    const matchesCategory = filter === 'all' || item.docCategory.includes(filter)
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.fullDesc.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })

  return (
    <div className="fade-rise relative overflow-hidden bg-[#FFF1E4] min-h-[75vh]">
      {/* Semi-blurred concentric pastel hearts backdrop matching the Beyond Code showcase box */}
      <div
        aria-hidden="true"
        className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0"
      >
        <svg
          viewBox="0 0 800 500"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full scale-110 blur-[3px] opacity-90"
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
        {/* Clean page header with cute Archive clip accent */}
        <div className="relative bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-6 sm:p-9 shadow-[6px_6px_0_#CB7087] mb-10">
          <img
            src={encodeURI(PROFILE.stickers.archiveClip)}
            alt=""
            aria-hidden="true"
            width="84"
            height="84"
            className="hidden sm:block absolute -top-43 right-95 w-70 h-70 object-contain drop-shadow-[0_4px_6px_rgba(61,26,38,0.24)] pointer-events-none select-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-xs sm:text-sm font-bold text-[#3D1A26] hover:bg-[#EDBECA] transition-colors"
            >
              <span>Back to Home</span>
            </button>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8F3B52]">
              <CameraStickerIcon className="w-7 h-7" />
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl text-[#3D1A26] leading-tight">
            Moments &amp; Documentation
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#3D1A26]/85 max-w-2xl leading-relaxed">
            A visual diary of campus leadership, tech workshops, coding classes, and live radio sessions. Select any polaroid frame to view the full photo up close.
          </p>

          {/* Filter tabs + search */}
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[#CB7087]/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter documentation stories">
              {DOC_FILTERS.map((tab) => {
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
              <label htmlFor="doc-search" className="block text-xs font-bold text-[#8F3B52] mb-1">
                Search moments
              </label>
              <input
                id="doc-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search event, role, or campus..."
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#3D1A26]/30 bg-[#FFD6DC]/35 text-sm text-[#3D1A26] placeholder:text-[#3D1A26]/55 focus:border-[#3D1A26] focus:bg-[#FFF1E4]"
              />
            </div>
          </div>
        </div>

        {/* Empty state (R-27) */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-10 text-center">
            <CameraStickerIcon className="w-12 h-12 mx-auto mb-3" />
            <h2 className="font-display text-2xl text-[#3D1A26]">No matching moments found</h2>
            <p className="mt-1.5 text-sm text-[#3D1A26]/80">
              Try clearing your search keyword or switching back to All Moments.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all')
                setQuery('')
              }}
              className="mt-5 px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                id={`doc-${item.id}`}
                className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_#CB7087] scroll-mt-24"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 mb-3">
                      <CharmByName name={item.charm} className="w-9 h-9 shrink-0" />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#FFD6DC] border border-[#3D1A26] px-2.5 py-0.5 rounded-lg text-xs font-bold text-[#3D1A26]">
                          {item.period}
                        </span>
                        <span className="text-xs font-bold text-[#8F3B52]">{item.roleType}</span>
                      </div>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl text-[#3D1A26] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#3D1A26]/85 leading-relaxed">
                      {item.fullDesc}
                    </p>
                    <p className="mt-4 inline-block text-xs font-bold text-[#3D1A26] bg-[#FFD6DC]/75 px-3.5 py-1.5 rounded-lg border border-[#3D1A26]/25">
                      Location: {item.location}
                    </p>
                  </div>

                  {/* Ratio-matched pinned polaroid cards */}
                  <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 pt-4 items-start">
                    {item.photos.map((photo, photoIdx) => {
                      const tiltClass = (idx + photoIdx) % 2 === 0 ? '-rotate-1' : 'rotate-1'
                      const isThirdSpan = item.photos.length === 3 && photoIdx === 2
                      const imgSrc = encodeURI(photo.src)
                      const hasFailed = failedImages[photo.id]

                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            setLightboxPhoto({
                              ...photo,
                              eventTitle: item.title,
                              period: item.period,
                            })
                          }
                          className={`tactile-card relative bg-[#FFD6DC]/65 border-2 border-[#3D1A26] rounded-2xl p-3 pb-4 shadow-[4px_4px_0_#3D1A26] text-left hover:rotate-0 ${tiltClass} ${isThirdSpan ? 'sm:col-span-2 sm:max-w-md sm:mx-auto w-full' : 'w-full'
                            }`}
                        >
                          <PinDecoration pin={photo.pin} />
                          <div
                            className={`${photo.aspect} w-full rounded-xl border border-[#3D1A26]/25 overflow-hidden bg-[#FFF1E4] flex items-center justify-center`}
                          >
                            {!hasFailed ? (
                              <img
                                src={imgSrc}
                                alt={photo.caption}
                                width={photo.width}
                                height={photo.height}
                                loading="lazy"
                                onError={() =>
                                  setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                                }
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full photo-placeholder-bg flex flex-col items-center justify-center p-4 text-center gap-2">
                                <CameraStickerIcon className="w-8 h-8" />
                                <span className="text-xs font-bold text-[#3D1A26]">
                                  Unable to load {photo.caption}
                                </span>
                              </div>
                            )}
                          </div>
                          <p className="font-display text-base text-center text-[#3D1A26] mt-3">
                            {photo.caption}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal displaying full aspect-accurate photo */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#3D1A26]/80 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-5 sm:p-6 max-w-3xl w-full shadow-[8px_8px_0_#CB7087] max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold text-[#8F3B52]">{lightboxPhoto.period}</p>
                <h3 id="lightbox-title" className="font-display text-2xl text-[#3D1A26]">
                  {lightboxPhoto.caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-[#3D1A26] bg-[#FFD6DC] text-[#3D1A26] font-bold hover:bg-[#EDBECA] flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl border-2 border-[#3D1A26]/25 overflow-hidden bg-[#FFD6DC]/45 flex items-center justify-center p-2">
              <img
                src={encodeURI(lightboxPhoto.src)}
                alt={lightboxPhoto.caption}
                width={lightboxPhoto.width}
                height={lightboxPhoto.height}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>

            <p className="mt-3 text-xs font-bold text-[#8F3B52]">
              Event: {lightboxPhoto.eventTitle}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
