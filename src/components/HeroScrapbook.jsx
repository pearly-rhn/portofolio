import { useState } from 'react'
import {
  DiplomaIcon,
  FolderCharmIcon,
  HairClipIcon,
  RibbonBowIcon,
} from './CuteIcons'
import { PROFILE } from '../data/portfolioData'

const NAME_BEADS = [
  { letter: 'S', note: 'Structured, clean component architecture' },
  { letter: 'H', note: 'Human-centered UI/UX curiosity' },
  { letter: 'A', note: 'Accessible, responsive web layouts' },
  { letter: 'F', note: 'Front-end craft built with care' },
  { letter: 'A', note: 'Active speaker & campus communicator' },
]

export default function HeroScrapbook({ onNavigate }) {
  const [activeBead, setActiveBead] = useState(null)
  const [heroImgError, setHeroImgError] = useState(false)
  const [lanyardImgError, setLanyardImgError] = useState(false)

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b-2 border-[#CB7087]/35 hero-dream-bg"
    >
      {/* Groovy wavy pastel ribbons in butter yellow #F9F6C4 mixed with warm cream & sakura blush */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <rect width="1440" height="900" fill="#F9F6C4" />
        <path
          d="M-60 90 C220 260, 560 120, 820 340 C1020 510, 1140 760, 1490 920 L1490 0 L-60 0 Z"
          fill="#FFF8D6"
        />
        <path
          d="M-60 -20 C240 210, 620 60, 880 280 C1080 450, 1210 700, 1490 820 L1490 -40 Z"
          fill="#FFF1E4"
        />
        <path
          d="M110 -40 C380 140, 740 10, 980 210 C1180 380, 1280 590, 1490 710 L1490 -40 Z"
          fill="#F4EA9E"
          fillOpacity="0.65"
        />
        <path
          d="M340 -40 C580 90, 880 -10, 1080 155 C1240 290, 1340 460, 1490 560 L1490 -40 Z"
          fill="#FFE4E9"
          fillOpacity="0.72"
        />
        <path
          d="M620 -40 C820 60, 1020 15, 1180 135 C1310 235, 1390 360, 1490 430 L1490 -40 Z"
          fill="#F9F6C4"
        />
        <path
          d="M940 -40 C1090 40, 1230 85, 1330 200 C1395 275, 1445 335, 1490 365 L1490 -40 Z"
          fill="#FFD6DC"
          fillOpacity="0.58"
        />
        {/* Lower-left complementary wavy ribbons */}
        <path
          d="M-60 310 C160 440, 420 390, 600 570 C730 700, 810 830, 890 940 L-60 940 Z"
          fill="#FFF8D6"
        />
        <path
          d="M-60 450 C140 560, 360 520, 510 690 C610 800, 670 880, 720 940 L-60 940 Z"
          fill="#F4EA9E"
          fillOpacity="0.68"
        />
        <path
          d="M-60 610 C110 700, 290 680, 405 830 C445 880, 475 915, 500 940 L-60 940 Z"
          fill="#FFF1E4"
          fillOpacity="0.85"
        />
        <path
          d="M-60 760 C80 820, 195 825, 275 940 L-60 940 Z"
          fill="#FFD6DC"
          fillOpacity="0.52"
        />
      </svg>

      {/* Top scrapbook folder & aesthetic champagne-cream stationery card */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="relative max-w-4xl mx-auto">
          {/* Peeking pink stationery folder behind the main document */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-6 left-4 right-12 bottom-3 rounded-3xl bg-[#FFD6DC] border-2 border-[#3D1A26]"
          >
            <div className="absolute -top-5 left-6 w-44 h-6 rounded-t-2xl bg-[#EDBECA] border-2 border-b-0 border-[#3D1A26]" />
          </div>

          {/* Main hero document card in warm champagne-cream with fine rose micro-grid */}
          <div className="relative z-10 overflow-hidden envelope-card-texture border-2 border-[#3D1A26] rounded-3xl p-5 sm:p-8 md:p-10 shadow-[6px_6px_0_#CB7087]">
            {/* Subtle dashed inner stationery border */}
            <div
              aria-hidden="true"
              className="absolute inset-2.5 rounded-[18px] border border-dashed border-[#CB7087]/40 pointer-events-none"
            />

            {/* Top-left 2026 round sticker */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute top-5 left-5 z-10 w-13 h-13 rounded-full bg-[#FFD6DC] border-2 border-[#3D1A26] shadow-[3px_3px_0_#CB7087] items-center justify-center -rotate-12"
            >
              <span className="font-display text-sm text-[#3D1A26]">2026</span>
            </div>

            {/* Top-right ribbon charm */}
            <div aria-hidden="true" className="hidden sm:block absolute top-5 right-6 z-10 rotate-12">
              <RibbonBowIcon className="w-10 h-10" />
            </div>

            <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center sm:pt-7">
              {/* Left typography & interactive letter beads */}
              <div className="md:col-span-7 text-center md:text-left">
                <h1 className="font-display text-[clamp(2.5rem,7vw,4.35rem)] leading-[1.06] text-[#CB7087] drop-shadow-[2.5px_2.5px_0_#3D1A26]">
                  Hi, I&apos;m Shafa
                </h1>

                <p className="mt-2.5 text-base sm:text-lg font-bold text-[#3D1A26]">
                  {PROFILE.roleTitle}
                </p>

                {/* Interactive letter beads (S H A F A) */}
                <div className="mt-5 flex flex-col items-center md:items-start">
                  <div
                    className="flex flex-wrap justify-center md:justify-start gap-2"
                    role="group"
                    aria-label="Interactive name beads"
                  >
                    {NAME_BEADS.map((bead, index) => {
                      const isSelected = activeBead === index
                      return (
                        <button
                          key={`${bead.letter}-${index}`}
                          type="button"
                          onClick={() => setActiveBead(isSelected ? null : index)}
                          aria-pressed={isSelected}
                          aria-label={`Letter ${bead.letter}: ${bead.note}`}
                          className={`w-11 h-11 rounded-full border-2 border-[#3D1A26] font-display text-xl flex items-center justify-center transition-transform ${isSelected
                            ? 'bg-[#CB7087] text-[#FFF1E4] -translate-y-1 shadow-[3px_3px_0_#3D1A26]'
                            : 'bg-[#FFD6DC] text-[#3D1A26] shadow-[2px_2px_0_#EDBECA] hover:-translate-y-0.5 hover:bg-[#EDBECA]'
                            }`}
                        >
                          {bead.letter}
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-2.5 min-h-[20px] text-xs sm:text-sm font-semibold text-[#8F3B52]">
                    {activeBead !== null
                      ? NAME_BEADS[activeBead].note
                      : 'Tap a letter bead to see how I approach design and code.'}
                  </p>
                </div>

                <p className="mt-3 text-sm sm:text-base text-[#3D1A26]/90 leading-relaxed max-w-xl mx-auto md:mx-0">
                  {PROFILE.tagline}
                </p>

                <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', 'projects')
                    }}
                    className="inline-flex items-center justify-center px-6 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
                  >
                    View Selected Projects
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('certificates')}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-[#3D1A26] text-sm font-bold hover:bg-[#EDBECA] active:translate-y-px transition-colors"
                  >
                    <DiplomaIcon className="w-5 h-5" />
                    <span>View Certificates</span>
                  </button>
                </div>
              </div>

              {/* Right clipped Polaroid portrait with larger cute pink Archive binder clip */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative pt-10">
                  <img
                    src={encodeURI(PROFILE.stickers.archiveClip)}
                    alt=""
                    aria-hidden="true"
                    width="88"
                    height="88"
                    className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-20 h-20 object-contain drop-shadow-[0_4px_6px_rgba(61,26,38,0.24)] pointer-events-none select-none"
                  />
                  <figure className="tactile-card bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-2xl p-3 pb-4 shadow-[5px_5px_0_#CB7087] rotate-2 hover:rotate-0 w-56 sm:w-64">
                    <div className="aspect-square w-full rounded-xl overflow-hidden border border-[#3D1A26]/25 bg-[#FFD6DC]">
                      {!heroImgError ? (
                        <img
                          src={PROFILE.heroPhoto}
                          alt="Portrait of Shafa Dhiya Raihanah"
                          width="256"
                          height="256"
                          fetchPriority="high"
                          onError={() => setHeroImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full photo-placeholder-bg flex items-center justify-center p-4 text-center text-xs font-bold text-[#3D1A26]">
                          Shafa Portrait
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-2.5 text-center font-display text-base text-[#3D1A26]">
                      {PROFILE.fullName}
                    </figcaption>
                  </figure>
                </div>
                <div aria-hidden="true" className="hidden md:block self-end -mt-3 mr-2 -rotate-12">
                  <HairClipIcon className="w-14 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single-Strap Realistic Woven Lanyard + Floating Tilted ID Card + About Me & Creator Profile */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: About Me & Education card with soft polka-gingham palette texture */}
          <div className="lg:col-span-5 mt-2 lg:mt-20 about-card-texture border-2 border-[#3D1A26] rounded-2xl p-6 sm:p-7 shadow-[5px_5px_0_#EDBECA]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">About Me</p>
            <h2 className="font-display text-3xl text-[#3D1A26] mt-0.5">{PROFILE.fullName}</h2>
            <div className="mt-3.5 space-y-3 text-sm sm:text-[15px] text-[#3D1A26]/90 leading-relaxed">
              {PROFILE.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t-2 border-dashed border-[#CB7087]/50">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
                Education
              </h3>
              <p className="mt-1.5 font-bold text-sm sm:text-base text-[#3D1A26]">
                {PROFILE.education.university}
              </p>
              <p className="text-sm text-[#3D1A26]/85">
                {PROFILE.education.major} ({PROFILE.education.period})
              </p>
              <p className="text-sm font-bold text-[#8F3B52] mt-0.5">
                GPA: {PROFILE.education.gpa}
              </p>
            </div>
          </div>

          {/* Center: Realistic longer double-woven lanyard strap tucked behind the top hero card + brushed metal clasp hooked into the ID card slot */}
          <div className="order-first lg:order-none lg:col-span-3 flex flex-col items-center">
            <svg
              viewBox="0 0 140 265"
              fill="none"
              aria-hidden="true"
              className="w-32 sm:w-36 h-64 sm:h-72 -mt-12 sm:-mt-14 -mb-11 relative z-20 pointer-events-none select-none overflow-visible drop-shadow-[0_6px_8px_rgba(61,26,38,0.18)]"
            >
              <defs>
                <linearGradient id="lanyardBackGrad" x1="34" y1="0" x2="72" y2="196" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C2F44" />
                  <stop offset="50%" stopColor="#A64B63" />
                  <stop offset="100%" stopColor="#84344A" />
                </linearGradient>
                <linearGradient id="lanyardFrontGrad" x1="106" y1="0" x2="64" y2="196" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D98298" />
                  <stop offset="45%" stopColor="#CB7087" />
                  <stop offset="82%" stopColor="#B65A72" />
                  <stop offset="100%" stopColor="#9C445C" />
                </linearGradient>
                <pattern id="lanyardWeave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
                  <line x1="0" y1="2" x2="6" y2="2" stroke="#FFF1E4" strokeOpacity="0.18" strokeWidth="1.1" />
                  <line x1="0" y1="5" x2="6" y2="5" stroke="#3D1A26" strokeOpacity="0.14" strokeWidth="0.9" />
                </pattern>
                <linearGradient id="metalSilverGrad" x1="52" y1="190" x2="88" y2="190" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8E8186" />
                  <stop offset="22%" stopColor="#F5F0F2" />
                  <stop offset="48%" stopColor="#C7BCC0" />
                  <stop offset="76%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#7E7176" />
                </linearGradient>
                <linearGradient id="claspMetalGrad" x1="60" y1="224" x2="80" y2="258" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F7F3F5" />
                  <stop offset="40%" stopColor="#C8BDC1" />
                  <stop offset="75%" stopColor="#EFEAEC" />
                  <stop offset="100%" stopColor="#85787D" />
                </linearGradient>
              </defs>

              {/* Rear woven lanyard strap leg emerging from behind the top hero card */}
              <path
                d="M32 -20 L50 -20 C54 58, 62 128, 71 194 L55 194 C45 128, 37 58, 32 -20 Z"
                fill="url(#lanyardBackGrad)"
                stroke="#3D1A26"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M32 -20 L50 -20 C54 58, 62 128, 71 194 L55 194 C45 128, 37 58, 32 -20 Z"
                fill="url(#lanyardWeave)"
              />
              {/* Soft shadow cast by front strap onto rear strap */}
              <path
                d="M56 150 C61 166, 66 180, 69 194 L60 194 C57 180, 53 166, 51 152 Z"
                fill="#3D1A26"
                fillOpacity="0.22"
              />

              {/* Front woven lanyard strap leg overlapping into the metal clamp */}
              <path
                d="M90 -20 L108 -20 C103 58, 94 128, 85 194 L67 194 C76 128, 85 58, 90 -20 Z"
                fill="url(#lanyardFrontGrad)"
                stroke="#3D1A26"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M90 -20 L108 -20 C103 58, 94 128, 85 194 L67 194 C76 128, 85 58, 90 -20 Z"
                fill="url(#lanyardWeave)"
              />
              {/* Fine edge stitching along both sides of the front strap */}
              <path
                d="M93 -12 C88 58, 79 128, 71 190"
                stroke="#FFF1E4"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                strokeLinecap="round"
              />
              <path
                d="M104 -12 C99 58, 90 128, 81 190"
                stroke="#FFF1E4"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                strokeLinecap="round"
              />

              {/* Folded brushed-silver metal crimp clamp */}
              <rect
                x="53"
                y="190"
                width="34"
                height="13"
                rx="3"
                fill="url(#metalSilverGrad)"
                stroke="#3D1A26"
                strokeWidth="2"
              />
              <line x1="57" y1="194.5" x2="83" y2="194.5" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="57" y1="198.5" x2="83" y2="198.5" stroke="#3D1A26" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />

              {/* Brushed-metal oval D-ring */}
              <rect
                x="61"
                y="203"
                width="18"
                height="11"
                rx="5.5"
                fill="none"
                stroke="#3D1A26"
                strokeWidth="5.2"
              />
              <rect
                x="61"
                y="203"
                width="18"
                height="11"
                rx="5.5"
                fill="none"
                stroke="url(#metalSilverGrad)"
                strokeWidth="2.6"
              />

              {/* Swivel collar & barrel rivet */}
              <rect
                x="65.5"
                y="213"
                width="9"
                height="8"
                rx="2.5"
                fill="url(#metalSilverGrad)"
                stroke="#3D1A26"
                strokeWidth="1.8"
              />
              <circle cx="70" cy="222" r="3.2" fill="#E8E0E3" stroke="#3D1A26" strokeWidth="1.6" />

              {/* Contoured lobster-claw clasp hooked directly through the ID card's punched oval slot */}
              <path
                d="M66 224 C61.5 233, 62 250, 70 256 C77.5 251, 78.5 236, 74 224 L71.2 224 C73.5 234, 73 246, 70 249.5 C67 246, 66.5 234, 68.8 224 Z"
                fill="url(#claspMetalGrad)"
                stroke="#3D1A26"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Spring gate trigger lever */}
              <path d="M75 232 L81 234.5" stroke="#3D1A26" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M75 232 L80.5 234.2" stroke="#EDE6E9" strokeWidth="1" strokeLinecap="round" />
            </svg>

            {/* Floating tilted ID Card hooked cleanly to the lobster clasp */}
            <div className="lanyard-swing relative z-10 -rotate-3 bg-[#FFD6DC] border-2 border-[#3D1A26] rounded-2xl p-3.5 pt-4 w-56 sm:w-60 shadow-[8px_10px_0_#CB7087]">
              <div
                aria-hidden="true"
                className="w-14 h-3.5 mx-auto mb-3 rounded-full bg-[#FFF1E4] border-2 border-[#3D1A26]"
              />
              <div className="aspect-square rounded-xl overflow-hidden border-2 border-[#3D1A26] bg-[#FFF1E4]">
                {!lanyardImgError ? (
                  <img
                    src={PROFILE.lanyardPhoto}
                    alt="Shafa Dhiya R speaking at Google Student Ambassador event"
                    width="216"
                    height="216"
                    onError={() => setLanyardImgError(true)}
                    className="w-full h-full object-cover object-[42%_22%]"
                  />
                ) : (
                  <div className="w-full h-full photo-placeholder-bg flex items-center justify-center text-xs font-bold">
                    Shafa ID Photo
                  </div>
                )}
              </div>
              <div className="mt-3 text-center bg-[#FFF1E4] border border-[#3D1A26]/25 rounded-xl py-2.5 px-2.5">
                <p className="font-display text-lg text-[#3D1A26] leading-tight">Shafa Dhiya R</p>
              </div>
            </div>
          </div>

          {/* Right: Creator Profile & Quick Portfolio Folders */}
          <div className="lg:col-span-4 lg:mt-20 bg-[#FFD6DC]/90 border-2 border-[#3D1A26] rounded-2xl p-6 sm:p-7 shadow-[5px_5px_0_#CB7087]">
            <h2 className="font-display text-2xl sm:text-3xl text-[#3D1A26]">Creator Profile</h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#3D1A26]/90">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                <span>Responsive Front-End Web Interfaces</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                <span>UI/UX Wireframing &amp; Figma Prototyping</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                <span>Public Speaking, Tech Mentoring &amp; Radio Hosting</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                <span>Campus &amp; Tech Community Leadership</span>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t-2 border-dashed border-[#CB7087]/50">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52] mb-3">
                What&apos;s Inside
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Projects', action: () => onNavigate('home', 'projects'), fill: '#FFD6DC' },
                  { label: 'Beyond Code', action: () => onNavigate('home', 'beyond'), fill: '#EDBECA' },
                  { label: 'Documentation', action: () => onNavigate('documentation'), fill: '#FFF1E4' },
                  { label: 'Certificates', action: () => onNavigate('certificates'), fill: '#FFD6DC' },
                ].map((shortcut) => (
                  <button
                    key={shortcut.label}
                    type="button"
                    onClick={shortcut.action}
                    className="flex items-center gap-2 px-3 min-h-[44px] rounded-xl bg-[#FFF1E4] border-2 border-[#3D1A26]/30 text-xs font-bold text-[#3D1A26] hover:bg-[#EDBECA] hover:border-[#3D1A26] active:translate-y-px transition-colors text-left"
                  >
                    <FolderCharmIcon className="w-5 h-5 shrink-0" fill={shortcut.fill} />
                    <span>{shortcut.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
