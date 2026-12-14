import { useEffect, useState } from 'react'
import { FolderCharmIcon } from './CuteIcons'
import { PROFILE } from '../data/portfolioData'

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', type: 'section' },
  { id: 'tech', label: 'Tech Stack', type: 'section' },
  { id: 'beyond', label: 'Beyond Code', type: 'section' },
  { id: 'documentation', label: 'Documentation', type: 'page' },
  { id: 'certificates', label: 'Certificates', type: 'page' },
]

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLinkClick = (item) => {
    setMenuOpen(false)
    if (item.type === 'page') {
      onNavigate(item.id)
    } else {
      onNavigate('home', item.id)
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FFF1E4]/95 backdrop-blur-sm border-b-2 border-[#CB7087]/35">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            setMenuOpen(false)
            onNavigate('home', 'home')
          }}
          className="font-display text-lg sm:text-2xl text-[#3D1A26] hover:text-[#8F3B52] transition-colors inline-flex items-center gap-2 min-h-[44px] whitespace-nowrap"
        >
          <span>{PROFILE.brandMark}</span>
        </a>

        <div className="hidden lg:flex items-center gap-1.5 text-sm font-semibold">
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.type === 'page' && activePage === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(item)
                }}
                className={`px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5 rounded-xl transition-colors ${
                  isCurrent
                    ? 'bg-[#FFD6DC] text-[#3D1A26] border-2 border-[#3D1A26]'
                    : 'text-[#3D1A26] hover:bg-[#FFD6DC]/75'
                }`}
              >
                {item.id === 'documentation' && (
                  <FolderCharmIcon className="w-4 h-4 shrink-0" fill="#EDBECA" />
                )}
                <span>{item.label}</span>
              </a>
            )
          })}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              onNavigate('home', 'contact')
            }}
            className="ml-2 px-5 py-2 min-h-[44px] inline-flex items-center rounded-xl bg-[#3D1A26] text-[#FFF1E4] font-semibold hover:bg-[#8F3B52] active:translate-y-px transition-all"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className="lg:hidden inline-flex items-center gap-2 px-3.5 min-h-[44px] min-w-[44px] rounded-xl border-2 border-[#3D1A26] bg-[#FFD6DC] text-[#3D1A26] text-sm font-bold hover:bg-[#EDBECA] active:translate-y-px transition-colors"
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
            {menuOpen ? (
              <path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <path d="M3 6 H17 M3 10 H17 M3 14 H17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t-2 border-[#CB7087]/35 bg-[#FFF1E4] px-4 sm:px-6 py-4 shadow-md"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isCurrent = item.type === 'page' && activePage === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item)
                  }}
                  className={`px-4 min-h-[44px] flex items-center justify-between rounded-xl text-sm font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-[#FFD6DC] text-[#3D1A26] border-2 border-[#3D1A26]'
                      : 'bg-[#FFD6DC]/40 text-[#3D1A26] border border-[#3D1A26]/20 hover:bg-[#FFD6DC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isCurrent && <span className="text-xs font-bold text-[#8F3B52]">Active</span>}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                onNavigate('home', 'contact')
              }}
              className="mt-1 px-4 min-h-[44px] flex items-center justify-center rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] transition-colors"
            >
              Contact Shafa
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
