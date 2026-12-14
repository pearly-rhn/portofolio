/* Hand-crafted duotone stationery & scrapbook SVG icons tailored to Shafa's palette. */

export function BinderClipIcon({ className = 'w-10 h-9', accent = '#FFD6DC' }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="14" r="9.5" stroke="#3D1A26" strokeWidth="2.4" fill="#FFF1E4" />
      <circle cx="32" cy="14" r="3.5" fill="#3D1A26" />
      <path
        d="M12 26 C12 22 15.5 20 19.5 20 H44.5 C48.5 20 52 22 52 26 V46 C52 48.5 50 50 47.5 50 H16.5 C14 50 12 48.5 12 46 Z"
        fill={accent}
        stroke="#3D1A26"
        strokeWidth="2.4"
      />
      <path d="M15 42.5 H49" stroke="#3D1A26" strokeWidth="2" strokeDasharray="3.5 3" strokeLinecap="round" />
    </svg>
  )
}

export function PaperclipIcon({ className = 'w-6 h-12', accent = '#EDBECA' }) {
  return (
    <svg viewBox="0 0 36 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 18 V52 C12 58 24 58 24 52 V14 C24 6 10 6 10 14 V48 C10 52 18 52 18 48 V20"
        stroke="#3D1A26"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M12 18 V52 C12 58 24 58 24 52 V14 C24 6 10 6 10 14 V48 C10 52 18 52 18 48 V20"
        stroke={accent}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PushpinIcon({ className = 'w-8 h-9', accent = '#CB7087' }) {
  return (
    <svg viewBox="0 0 44 48" fill="none" className={className} aria-hidden="true">
      <ellipse cx="22" cy="10" rx="10.5" ry="5.5" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2.2" />
      <path d="M15 12 L13 24 H31 L29 12" fill={accent} stroke="#3D1A26" strokeWidth="2.2" />
      <ellipse cx="22" cy="25" rx="13.5" ry="5.5" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2.2" />
      <path d="M22 30.5 V44" stroke="#3D1A26" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function WashiTapeIcon({ className = 'w-20 h-7', accent = '#EDBECA' }) {
  return (
    <svg viewBox="0 0 96 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 3 L92 3 L88 10 L93 17 L89 25 L5 25 L8 17 L3 10 Z"
        fill={accent}
        fillOpacity="0.88"
        stroke="#3D1A26"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 14 H82" stroke="#FFF1E4" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
    </svg>
  )
}

export function RibbonBowIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 23 C19 14 9 12 7 18 C5 24 14 28 24 25 Z"
        fill="#FFD6DC"
        stroke="#3D1A26"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M24 23 C29 14 39 12 41 18 C43 24 34 28 24 25 Z"
        fill="#EDBECA"
        stroke="#3D1A26"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M21 26 L13 40 L19 37 L22 41 L24 27"
        fill="#CB7087"
        stroke="#3D1A26"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M27 26 L35 40 L29 37 L26 41 L24 27"
        fill="#CB7087"
        stroke="#3D1A26"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="4.5" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="2.2" />
    </svg>
  )
}

export function HairClipIcon({ className = 'w-12 h-8' }) {
  return (
    <svg viewBox="0 0 64 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 15 C6 9 18 6 52 10 C56 10.5 58 13 58 16 C58 19 56 21.5 52 22 C18 26 6 23 6 17 Z"
        fill="#FFF1E4"
        stroke="#3D1A26"
        strokeWidth="2.2"
      />
      <rect x="14" y="13.5" width="32" height="5" rx="2.5" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="1.8" />
    </svg>
  )
}

export function PostageStampIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="7" width="34" height="34" rx="4" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="2.2" strokeDasharray="4 2.5" />
      <rect x="12" y="12" width="24" height="24" rx="2.5" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2" />
      <path d="M16 30 L22 22 L27 27 L30 23 L34 30 Z" fill="#CB7087" stroke="#3D1A26" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="29" cy="18" r="2.5" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="1.6" />
    </svg>
  )
}

export function CassetteIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="5" y="11" width="38" height="26" rx="5" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2.2" />
      <rect x="10" y="16" width="28" height="11" rx="2.5" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="1.8" />
      <circle cx="17" cy="21.5" r="3" fill="#CB7087" stroke="#3D1A26" strokeWidth="1.6" />
      <circle cx="31" cy="21.5" r="3" fill="#CB7087" stroke="#3D1A26" strokeWidth="1.6" />
      <path d="M14 37 L17 31 H31 L34 37" fill="#EDBECA" stroke="#3D1A26" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function StudioMicIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="17" y="7" width="14" height="20" rx="7" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2.2" />
      <path d="M20 13 H28 M20 17 H28 M20 21 H28" stroke="#3D1A26" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 22 C12 29 17 33 24 33 C31 33 36 29 36 22" stroke="#3D1A26" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 33 V40 M17 40 H31" stroke="#3D1A26" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function NotebookIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="7" width="28" height="34" rx="4" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="2.2" />
      <path d="M17 7 V41" stroke="#CB7087" strokeWidth="2" />
      <path d="M8 14 H13 M8 22 H13 M8 30 H13 M8 36 H13" stroke="#3D1A26" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M22 17 H33 M22 23 H31 M22 29 H29" stroke="#3D1A26" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function MedalSealIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M17 28 L13 42 L20 38 L24 42 L24 30" fill="#EDBECA" stroke="#3D1A26" strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 28 L35 42 L28 38 L24 42 L24 30" fill="#CB7087" stroke="#3D1A26" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="19" r="11" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="2.2" />
      <circle cx="24" cy="19" r="6.5" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="1.8" />
    </svg>
  )
}

export function CameraStickerIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 16 C8 13.8 9.8 12 12 12 H16 L19 8 H29 L32 12 H36 C38.2 12 40 13.8 40 16 V34 C40 36.2 38.2 38 36 38 H12 C9.8 38 8 36.2 8 34 Z"
        fill="#FFD6DC"
        stroke="#3D1A26"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="25" r="7.5" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="2.2" />
      <circle cx="24" cy="25" r="3.5" fill="#CB7087" />
      <circle cx="34" cy="17.5" r="1.8" fill="#3D1A26" />
    </svg>
  )
}

export function DiplomaIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="36" height="24" rx="4" fill="#FFF1E4" stroke="#3D1A26" strokeWidth="2.2" />
      <path d="M13 18 H29 M13 24 H24" stroke="#3D1A26" strokeWidth="2" strokeLinecap="round" />
      <circle cx="33" cy="27" r="5.5" fill="#CB7087" stroke="#3D1A26" strokeWidth="2" />
      <path d="M30.5 32 L29 41 L33 38.5 L37 41 L35.5 32" fill="#FFD6DC" stroke="#3D1A26" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  )
}

export function FolderCharmIcon({ className = 'w-6 h-6', fill = '#FFD6DC' }) {
  return (
    <svg viewBox="0 0 32 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 7 C3 5.3 4.3 4 6 4 H12.5 L15 7 H26 C27.7 7 29 8.3 29 10 V22 C29 23.7 27.7 25 26 25 H6 C4.3 25 3 23.7 3 22 Z"
        fill={fill}
        stroke="#3D1A26"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10.5 V16.5 M8 7.5 V7.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 16.5 V10.5 M12 12.8 C12 11.2 13.3 10.3 14.7 10.3 C16 10.3 16.8 11.1 16.8 12.7 V16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MailEnvelopeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M4 7 L12 13 L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.5 C7.3 3.5 3.5 7.2 3.5 11.8 C3.5 13.5 4 15.1 4.9 16.4 L3.8 20.5 L8 19.4 C9.2 20 10.6 20.3 12 20.3 C16.7 20.3 20.5 16.6 20.5 11.8 C20.5 7.2 16.7 3.5 12 3.5 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 9.2 C9.2 8.7 8.9 8.7 8.6 8.7 C8.4 8.7 8 8.9 7.8 9.2 C7.5 9.6 7.3 10.4 7.7 11.3 C8.2 12.5 9.4 14 11.2 14.8 C12.6 15.4 13.5 15.4 14.2 15.1 C14.8 14.8 15.3 14.2 15.4 13.6 C15.5 13.3 15.4 13 15.1 12.9 L13.8 12.3 C13.5 12.2 13.3 12.3 13.1 12.5 L12.6 13.1 C12.4 13.3 12.1 13.4 11.8 13.2 C11.1 12.9 10.3 12.2 9.9 11.4 C9.8 11.1 9.9 10.9 10.1 10.7 L10.5 10.2 C10.6 10 10.7 9.8 10.6 9.5 L10 8.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 19 C4.5 20.2 4.5 16.8 3 16.2 M15 21 V17.5 C15 16.4 14.6 15.7 14 15.2 C17 14.9 20 13.8 20 8.9 C20 7.5 19.5 6.4 18.6 5.5 C18.8 5 19.2 3.7 18.5 2 C18.5 2 17.4 1.7 15 3.3 C13.9 3 12.7 2.8 11.5 2.8 C10.3 2.8 9.1 3 8 3.3 C5.6 1.7 4.5 2 4.5 2 C3.8 3.7 4.2 5 4.4 5.5 C3.5 6.4 3 7.5 3 8.9 C3 13.8 6 14.9 9 15.2 C8.4 15.7 8.1 16.4 8.1 17.5 V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CharmByName({ name, className = 'w-8 h-8' }) {
  switch (name) {
    case 'ribbon':
      return <RibbonBowIcon className={className} />
    case 'stamp':
      return <PostageStampIcon className={className} />
    case 'cassette':
      return <CassetteIcon className={className} />
    case 'mic':
      return <StudioMicIcon className={className} />
    case 'notebook':
      return <NotebookIcon className={className} />
    case 'medal':
      return <MedalSealIcon className={className} />
    default:
      return <CameraStickerIcon className={className} />
  }
}
