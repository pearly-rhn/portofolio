import { useState } from 'react'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailEnvelopeIcon,
} from './CuteIcons'
import { PROFILE } from '../data/portfolioData'

export default function ContactSection() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [statusNote, setStatusNote] = useState('')

  const handleSendEmail = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedMessage) {
      setError('Please enter your name and a short message before sending.')
      setStatusNote('')
      return
    }

    setError('')
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`)
    const body = encodeURIComponent(`Hi Shafa,\n\nMy name is ${trimmedName}.\n\n${trimmedMessage}`)
    window.location.href = `mailto:${PROFILE.social.email}?subject=${subject}&body=${body}`
    setStatusNote('Opening your email app with your drafted message.')
  }

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-22 hero-dream-bg">
      {/* Groovy wavy pastel ribbons matching the main hero background (#F9F6C4) */}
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

      {/* Larger hanging retro pink telephone charm on desktop */}
      <img
        src={encodeURI(PROFILE.stickers.pinkPhone)}
        alt=""
        aria-hidden="true"
        width="176"
        height="310"
        className="hidden lg:block absolute -top-2 -right-2 xl:-right-18 z-[5] w-52 xl:w-84 h-auto object-contain drop-shadow-[0_8px_12px_rgba(61,26,38,0.2)] pointer-events-none select-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct social & contact channels (Instagram, LinkedIn, Email, GitHub) */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
              Direct Channels
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#3D1A26] mt-1">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3D1A26]/85 leading-relaxed max-w-lg">
              Open to Front-End Web Developer and UI/UX internships, creative web collaborations, and campus speaking invitations. Reach out through any channel below.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
              <a
                href={PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-card flex items-center gap-3.5 p-4 min-h-[64px] rounded-2xl bg-[#FFD6DC]/80 border-2 border-[#3D1A26] hover:bg-[#EDBECA] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#FFF1E4] border border-[#3D1A26] flex items-center justify-center text-[#8F3B52] shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#8F3B52]">Instagram</p>
                  <p className="text-sm font-bold text-[#3D1A26] truncate">
                    {PROFILE.social.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-card flex items-center gap-3.5 p-4 min-h-[64px] rounded-2xl bg-[#FFD6DC]/80 border-2 border-[#3D1A26] hover:bg-[#EDBECA] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#FFF1E4] border border-[#3D1A26] flex items-center justify-center text-[#8F3B52] shrink-0">
                  <LinkedInIcon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#8F3B52]">LinkedIn</p>
                  <p className="text-sm font-bold text-[#3D1A26] truncate">
                    {PROFILE.social.linkedinLabel}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${PROFILE.social.email}`}
                className="sm:col-span-2 tactile-card flex items-center justify-between gap-3.5 p-4 min-h-[64px] rounded-2xl bg-[#EDBECA]/70 border-2 border-[#3D1A26] hover:bg-[#FFD6DC] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#FFF1E4] border border-[#3D1A26] flex items-center justify-center text-[#8F3B52] shrink-0">
                    <MailEnvelopeIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#8F3B52]">Email</p>
                    <p className="text-sm font-bold text-[#3D1A26] truncate">
                      {PROFILE.social.email}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#8F3B52] shrink-0">Send Email</span>
              </a>

              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 tactile-card flex items-center justify-between gap-3.5 p-4 min-h-[60px] rounded-2xl bg-[#FFD6DC]/65 border-2 border-[#3D1A26] hover:bg-[#EDBECA] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#FFF1E4] border border-[#3D1A26] flex items-center justify-center text-[#8F3B52] shrink-0">
                    <GitHubIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#8F3B52]">GitHub</p>
                    <p className="text-sm font-bold text-[#3D1A26] truncate">
                      {PROFILE.social.githubHandle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#8F3B52] shrink-0">Visit Profile</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Quick Note card with prp 1.jpg at richer opacity + pink email charm */}
          <div className="lg:col-span-6 relative overflow-hidden bg-[#FFD6DC] border-2 border-[#3D1A26] rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_#CB7087]">
            <img
              src={encodeURI(PROFILE.noteBackdrop)}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.70] pointer-events-none select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#FFF1E4]/45 pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#3D1A26]">
                    Send a Quick Note
                  </h3>
                  <p className="mt-1 text-sm text-[#3D1A26]/90 font-medium">
                    Draft your note here and open it directly in your email client.
                  </p>
                </div>
                <img
                  src={encodeURI(PROFILE.stickers.pinkEmail)}
                  alt=""
                  aria-hidden="true"
                  width="56"
                  height="56"
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0 drop-shadow-[0_3px_4px_rgba(61,26,38,0.18)] pointer-events-none select-none"
                />
              </div>

              <form onSubmit={handleSendEmail} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#3D1A26] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full min-h-[44px] px-4 rounded-xl border-2 border-[#3D1A26]/40 bg-[#FFF1E4]/95 text-sm text-[#3D1A26] placeholder:text-[#3D1A26]/55 focus:border-[#3D1A26]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-[#3D1A26] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your message, internship opportunity, or collaboration idea..."
                    className="w-full p-4 rounded-xl border-2 border-[#3D1A26]/40 bg-[#FFF1E4]/95 text-sm text-[#3D1A26] placeholder:text-[#3D1A26]/55 focus:border-[#3D1A26]"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs font-bold text-[#8F3B52] bg-[#FFF1E4] border-2 border-[#CB7087] rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                {statusNote && (
                  <p
                    role="status"
                    className="text-xs font-bold text-[#3D1A26] bg-[#FFF1E4] border-2 border-[#3D1A26]/35 rounded-xl px-3.5 py-2.5"
                  >
                    {statusNote}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
                >
                  <MailEnvelopeIcon className="w-4 h-4" />
                  <span>Send Note via Email</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
