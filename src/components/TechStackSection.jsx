import { DiplomaIcon } from './CuteIcons'
import {
  ACADEMIC_HIGHLIGHTS,
  CERTIFICATES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData'

export default function TechStackSection({ onOpenCertificates }) {
  return (
    <section id="tech" className="py-16 sm:py-22 pastel-dot-surface border-b-2 border-[#CB7087]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Academic & Milestones Highlight */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
              Toolkit &amp; Academic Track
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#3D1A26] mt-1 leading-tight">
              Tech Stack &amp; Highlights
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3D1A26]/85 leading-relaxed">
              The front-end frameworks, design tools, databases, and university milestones shaping my growth as a developer and UI/UX enthusiast.
            </p>

            <div className="mt-6 bg-[#FFD6DC]/80 border-2 border-[#3D1A26] rounded-3xl p-6 shadow-[5px_5px_0_#CB7087]">
              <div className="flex items-center gap-3">
                <DiplomaIcon className="w-9 h-9 shrink-0" />
                <div>
                  <h3 className="font-display text-xl text-[#3D1A26]">
                    {PROFILE.education.major}
                  </h3>
                  <p className="text-xs font-bold text-[#8F3B52]">
                    {PROFILE.education.university} | GPA {PROFILE.education.gpa}
                  </p>
                </div>
              </div>

              <ul className="mt-4 pt-4 border-t-2 border-dashed border-[#CB7087]/50 space-y-2.5 text-sm text-[#3D1A26]/90">
                {ACADEMIC_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onOpenCertificates}
                className="mt-5 w-full sm:w-auto px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
              >
                Open All Certificates ({CERTIFICATES.length})
              </button>
            </div>
          </div>

          {/* Right: Structured skill strips aligned with CV & reference */}
          <div className="lg:col-span-7 space-y-4">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.id}
                className={`rounded-3xl border-2 border-[#3D1A26] p-5 sm:p-6 shadow-[4px_4px_0_#EDBECA] ${
                  idx === 1 ? 'bg-[#EDBECA]/65' : 'bg-[#FFD6DC]/65'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-2xl text-[#3D1A26]">{group.label}</h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-lg bg-[#FFF1E4] border border-[#3D1A26]/30 text-[#8F3B52]">
                    {group.tag}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF1E4] border border-[#3D1A26]/25 text-sm font-bold text-[#3D1A26]"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#FFD6DC] text-[#8F3B52]">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
