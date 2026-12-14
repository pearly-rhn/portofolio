import { useState } from 'react'
import { CharmByName, FolderCharmIcon } from './CuteIcons'
import { BEYOND_CODE_ITEMS, PROFILE } from '../data/portfolioData'

/* Contrasting cool & warm pastel stationery folders designed to stand out sharply from the pink-berry gradient */
const FOLDER_STYLES = [
  { body: 'folder-tex-cream', tab: 'bg-[#D6336C] group-hover:bg-[#A82353]' },
  { body: 'folder-tex-blue', tab: 'bg-[#7E92AE] group-hover:bg-[#667B99]' },
  { body: 'folder-tex-sage', tab: 'bg-[#8E9F8B] group-hover:bg-[#778A74]' },
  { body: 'folder-tex-oat', tab: 'bg-[#D6B69C] group-hover:bg-[#C29C7E]' },
  { body: 'folder-tex-stripe', tab: 'bg-[#FF4081] group-hover:bg-[#D6336C]' },
]

export default function BeyondCodeSection({ onOpenDoc }) {
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="beyond"
      className="relative overflow-hidden py-16 sm:py-22 bg-[#FFD6DC] border-b-2 border-[#CB7087]/40"
    >
      {/* Matching groovy wavy pastel ribbons background (same as Projects & Case Studies) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <rect width="1440" height="900" fill="#FFF1E4" />
        <path
          d="M-60 90 C220 260, 560 120, 820 340 C1020 510, 1140 760, 1490 920 L1490 0 L-60 0 Z"
          fill="#FFE4E9"
        />
        <path
          d="M-60 -20 C240 210, 620 60, 880 280 C1080 450, 1210 700, 1490 820 L1490 -40 Z"
          fill="#FFD6DC"
        />
        <path
          d="M110 -40 C380 140, 740 10, 980 210 C1180 380, 1280 590, 1490 710 L1490 -40 Z"
          fill="#EDBECA"
          fillOpacity="0.72"
        />
        <path
          d="M340 -40 C580 90, 880 -10, 1080 155 C1240 290, 1340 460, 1490 560 L1490 -40 Z"
          fill="#FFF1E4"
          fillOpacity="0.82"
        />
        <path
          d="M620 -40 C820 60, 1020 15, 1180 135 C1310 235, 1390 360, 1490 430 L1490 -40 Z"
          fill="#FFD6DC"
        />
        <path
          d="M940 -40 C1090 40, 1230 85, 1330 200 C1395 275, 1445 335, 1490 365 L1490 -40 Z"
          fill="#E5A9BA"
          fillOpacity="0.58"
        />
        <path
          d="M-60 310 C160 440, 420 390, 600 570 C730 700, 810 830, 890 940 L-60 940 Z"
          fill="#FFD6DC"
        />
        <path
          d="M-60 450 C140 560, 360 520, 510 690 C610 800, 670 880, 720 940 L-60 940 Z"
          fill="#EDBECA"
          fillOpacity="0.78"
        />
        <path
          d="M-60 610 C110 700, 290 680, 405 830 C445 880, 475 915, 500 940 L-60 940 Z"
          fill="#FFF1E4"
          fillOpacity="0.88"
        />
        <path
          d="M-60 760 C80 820, 195 825, 275 940 L-60 940 Z"
          fill="#E5A9BA"
          fillOpacity="0.55"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top balanced showcase: custom semi-blurred concentric hearts backdrop inspired by ref bc.jpg */}
        <div className="relative bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0_#3D1A26] mb-10">
          {/* Inner clipped container for the semi-blurred concentric pastel hearts artwork */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[22px] overflow-hidden pointer-events-none select-none"
          >
            <svg
              viewBox="0 0 800 500"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full scale-110 blur-[9px] opacity-70"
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

          {/* Enlarged star wand sticker */}
          <img
            src={encodeURI(PROFILE.stickers.starWand)}
            alt=""
            aria-hidden="true"
            width="120"
            height="170"
            className="hidden md:block absolute -top-6 right-5 z-20 w-24 lg:w-28 h-auto object-contain rotate-12 drop-shadow-[0_4px_6px_rgba(61,26,38,0.2)] pointer-events-none select-none"
          />

          <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex justify-center pt-16 sm:pt-20">
              <div className="relative w-60 sm:w-68 h-64 sm:h-72 rounded-t-full border-2 border-[#3D1A26] bg-[#FFD6DC] shadow-[6px_6px_0_#3D1A26] overflow-visible">
                <div
                  aria-hidden="true"
                  className="absolute inset-2.5 rounded-t-full border-2 border-dashed border-[#CB7087]/65 pointer-events-none"
                />
                {!imgError ? (
                  <img
                    src={encodeURI(PROFILE.beyondPhoto)}
                    alt="Shafa in Universitas Esa Unggul Campus Ambassador blazer"
                    width="360"
                    height="520"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[152%] max-w-none h-[182%] object-contain object-bottom drop-shadow-[0_6px_10px_rgba(61,26,38,0.22)]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs font-bold text-[#3D1A26]">
                    Shafa Campus Portrait
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 text-center md:text-left md:pr-16">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
                Leadership, Speaking &amp; Broadcasting
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#3D1A26] mt-1">
                Beyond Code
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3D1A26]/85 leading-relaxed max-w-xl mx-auto md:mx-0">
                Beyond writing front-end code and crafting screens, I love sharing knowledge on stage, guiding coding beginners, representing Universitas Esa Unggul, and hosting weekly campus radio shows. Choose any folder below to explore the full photo story.
              </p>
              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDoc()}
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
                >
                  <FolderCharmIcon className="w-5 h-5" fill="#FFD6DC" />
                  <span>Open Full Documentation Gallery</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lively textured pastel stationery folders (#EED3D9, #B5C0D0, #CCD3CA, #F5E8DD) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BEYOND_CODE_ITEMS.map((item, idx) => {
            const folderStyle = FOLDER_STYLES[idx % FOLDER_STYLES.length]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenDoc(item.id)}
                className="group text-left relative pt-4 focus-visible:outline-none"
              >
                {/* Matching pastel folder tab */}
                <div
                  aria-hidden="true"
                  className={`w-28 h-5 rounded-t-xl border-2 border-b-0 border-[#3D1A26] transition-colors ${folderStyle.tab}`}
                />
                {/* Textured pastel folder body with high-contrast cream note panel */}
                <div
                  className={`tactile-card rounded-b-2xl rounded-tr-2xl border-2 border-[#3D1A26] p-3.5 shadow-[6px_6px_0_#3D1A26] h-[calc(100%-20px)] ${folderStyle.body}`}
                >
                  <div className="h-full rounded-xl border border-dashed border-[#3D1A26]/35 bg-[#FFF5F8]/88 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <span className="inline-block bg-[#FFF1E4] border border-[#3D1A26] px-2.5 py-0.5 rounded-lg text-xs font-bold text-[#3D1A26]">
                          {item.period}
                        </span>
                        <CharmByName name={item.charm} className="w-8 h-8 shrink-0" />
                      </div>

                      <p className="text-xs font-bold text-[#8F3B52]">{item.roleType}</p>
                      <h3 className="font-display text-xl text-[#3D1A26] mt-1 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#3D1A26]/90 leading-relaxed">
                        {item.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-dashed border-[#3D1A26]/25 flex items-center justify-between text-xs font-bold text-[#8F3B52] group-hover:text-[#3D1A26]">
                      <span>{item.location}</span>
                      <span>Open Gallery</span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
