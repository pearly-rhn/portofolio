import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailEnvelopeIcon,
} from './CuteIcons'
import { PROFILE } from '../data/portfolioData'

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative overflow-hidden bg-[#3D1A26] text-[#FFF1E4] border-t-4 border-[#CB7087]">
      {/* prp 1.jpg overlaid on the dark plum footer at balanced visibility */}
      <img
        src={encodeURI(PROFILE.noteBackdrop)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.24] pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#3D1A26]/55 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand & professional summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('home', 'home')
              }}
              className="font-display text-3xl text-[#FFD6DC] hover:text-[#FFF1E4] transition-colors inline-block"
            >
              {PROFILE.fullName}
            </a>
            <p className="mt-2.5 text-sm text-[#FFF1E4]/90 leading-relaxed max-w-sm">
              {PROFILE.roleTitle} at {PROFILE.education.university}. Designing warm, responsive web interfaces and connecting with communities through clear storytelling.
            </p>
            <p className="mt-4 text-xs font-semibold text-[#FFD6DC]">
              {PROFILE.location} | Open for Internships &amp; Collaborations
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFD6DC] mb-3.5">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', page: 'home', section: 'home' },
                { label: 'Selected Projects', page: 'home', section: 'projects' },
                { label: 'Tech Stack', page: 'home', section: 'tech' },
                { label: 'Beyond Code', page: 'home', section: 'beyond' },
                { label: 'Documentation Gallery', page: 'documentation', section: null },
                { label: 'Certificates', page: 'certificates', section: null },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.section || link.page}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(link.page, link.section)
                    }}
                    className="inline-flex items-center min-h-[36px] text-[#FFF1E4]/95 hover:text-[#FFD6DC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Social & Contact */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFD6DC] mb-3.5">
              Connect Directly
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.social.email}`}
                  className="inline-flex items-center gap-2.5 text-[#FFF1E4]/95 hover:text-[#FFD6DC] transition-colors"
                >
                  <MailEnvelopeIcon className="w-4 h-4 text-[#FFD6DC] shrink-0" />
                  <span>{PROFILE.social.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FFF1E4]/95 hover:text-[#FFD6DC] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#FFD6DC] shrink-0" />
                  <span>Instagram: {PROFILE.social.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FFF1E4]/95 hover:text-[#FFD6DC] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 text-[#FFD6DC] shrink-0" />
                  <span>LinkedIn: {PROFILE.social.linkedinLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FFF1E4]/95 hover:text-[#FFD6DC] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-[#FFD6DC] shrink-0" />
                  <span>{PROFILE.social.githubHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFF1E4]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF1E4]/85">
          <p>&copy; 2026 {PROFILE.fullName}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 min-h-[44px] rounded-xl border border-[#FFD6DC]/55 bg-[#3D1A26]/65 text-[#FFF1E4] font-semibold hover:bg-[#CB7087] hover:border-[#CB7087] transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  )
}
