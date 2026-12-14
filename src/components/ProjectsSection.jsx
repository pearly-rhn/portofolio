import { useEffect, useState } from 'react'
import { BinderClipIcon, GitHubIcon, NotebookIcon, RibbonBowIcon } from './CuteIcons'
import { PROJECTS } from '../data/portfolioData'

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'web', label: 'Front-End & Web' },
  { id: 'mobile', label: 'Mobile App' },
]

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [failedImages, setFailedImages] = useState({})

  const markImageFailed = (projectId) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }))
  }

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter))

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-16 sm:py-22 bg-[#FFD6DC] border-b-2 border-[#CB7087]/40"
    >
      {/* Custom vector groovy wavy pastel ribbons inspired by procase.jpg (no image asset) */}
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
        {/* Lower-left complementary wavy ribbons */}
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
        {/* Cute editorial header + interactive filter bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-1">
              <RibbonBowIcon className="w-7 h-7" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
                Selected Work
              </p>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-[#3D1A26]">
              Projects &amp; Case Studies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3D1A26]/85 max-w-xl leading-relaxed">
              Design-driven web and mobile builds shaped by user research, clean structure, and warm visual details.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((tab) => {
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
                    : 'bg-[#FFF1E4] text-[#3D1A26] border-[#3D1A26]/35 hover:border-[#3D1A26] hover:bg-[#EDBECA]'
                    }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Empty state (R-27) */}
        {filteredProjects.length === 0 ? (
          <div className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-2xl p-10 text-center">
            <p className="font-display text-2xl text-[#3D1A26]">No projects in this category yet</p>
            <p className="mt-2 text-sm text-[#3D1A26]/80">
              Switch back to All Projects to view Shafa&apos;s complete work list.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-5 px-5 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-sm font-bold hover:bg-[#8F3B52] transition-colors"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project, idx) => {
              const isLead = filter === 'all' && idx === 0
              return (
                <article
                  key={project.id}
                  className={`tactile-card relative bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl overflow-hidden flex flex-col shadow-[6px_6px_0_#CB7087] ${isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                    }`}
                >
                  {/* Visual preview panel */}
                  <div
                    className={`overflow-hidden border-b-2 border-[#3D1A26] flex flex-col ${project.previewImage && !failedImages[project.id]
                        ? 'bg-white'
                        : 'photo-placeholder-bg'
                      } ${isLead
                        ? 'md:col-span-5 md:border-b-0 md:border-r-2 min-h-[260px]'
                        : project.previewImage && !failedImages[project.id]
                          ? ''
                          : 'min-h-[220px]'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#FFF1E4] border-b-2 border-[#3D1A26] text-xs font-bold text-[#3D1A26] shrink-0">
                      <span className="bg-[#FFD6DC] border border-[#3D1A26] px-2.5 py-1 rounded-lg">
                        {project.categoryLabel}
                      </span>
                      <span className="bg-[#FFF1E4] border border-[#3D1A26]/30 px-2.5 py-1 rounded-lg text-[#8F3B52]">
                        {project.codeName}
                      </span>
                    </div>

                    {project.previewImage && !failedImages[project.id] ? (
                      isLead ? (
                        <div className="relative flex-1 min-h-[200px] bg-white overflow-hidden">
                          <img
                            src={project.previewImage}
                            alt={`${project.title} preview`}
                            width="1280"
                            height="640"
                            onError={() => markImageFailed(project.id)}
                            className={`absolute inset-0 w-full h-full object-cover block ${project.previewPosition || 'object-center'
                              }`}
                          />
                        </div>
                      ) : (
                        <div className="w-full bg-white overflow-hidden">
                          <img
                            src={project.previewImage}
                            alt={`${project.title} preview`}
                            width="1280"
                            height="640"
                            onError={() => markImageFailed(project.id)}
                            className="w-full h-auto block"
                          />
                        </div>
                      )
                    ) : (
                      <div className="flex-1 p-6 flex flex-col items-center justify-center text-center gap-2.5">
                        <NotebookIcon className="w-11 h-11" />
                        <p className="text-xs font-bold text-[#3D1A26] bg-[#FFF1E4] px-3.5 py-1.5 rounded-xl border border-[#3D1A26]/30">
                          {project.placeholderLabel}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Content panel */}
                  <div className={`p-6 sm:p-7 flex flex-col flex-1 ${isLead ? 'md:col-span-7' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl sm:text-[26px] text-[#3D1A26] leading-snug">
                        {project.title}
                      </h3>
                      <BinderClipIcon className="w-8 h-7 shrink-0 hidden sm:block" accent="#EDBECA" />
                    </div>

                    <p className="mt-2.5 text-sm text-[#3D1A26]/85 leading-relaxed flex-1">
                      {project.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t-2 border-dashed border-[#EDBECA] space-y-2.5">
                      <p className="text-xs text-[#3D1A26]/90">
                        <strong className="text-[#8F3B52]">Role:</strong> {project.role}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="bg-[#FFD6DC]/75 border border-[#3D1A26]/25 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#3D1A26]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-xs sm:text-sm font-bold hover:bg-[#8F3B52] active:translate-y-px transition-colors"
                      >
                        Read Project Brief
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-xs sm:text-sm font-bold text-[#3D1A26] hover:bg-[#EDBECA] active:translate-y-px transition-colors"
                        >
                          <span>Visit Website</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#FFD6DC] border-2 border-[#3D1A26] text-xs sm:text-sm font-bold text-[#3D1A26] hover:bg-[#EDBECA] active:translate-y-px transition-colors"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>View on GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#3D1A26]/75 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#FFF1E4] border-2 border-[#3D1A26] rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-[8px_8px_0_#CB7087] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#8F3B52]">{selectedProject.categoryLabel}</p>
                <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl text-[#3D1A26] mt-0.5">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project brief"
                className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-[#3D1A26] bg-[#FFD6DC] text-[#3D1A26] font-bold hover:bg-[#EDBECA] flex items-center justify-center shrink-0"
              >
                ✕
              </button>
            </div>

            {selectedProject.previewImage && !failedImages[selectedProject.id] && (
              <div className="mt-4 rounded-2xl overflow-hidden border-2 border-[#3D1A26] bg-white shadow-[4px_4px_0_#CB7087]">
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} preview`}
                  width="1280"
                  height="640"
                  onError={() => markImageFailed(selectedProject.id)}
                  className="w-full h-auto block object-contain"
                />
              </div>
            )}

            <p className="mt-4 text-sm text-[#3D1A26]/90 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="mt-5 bg-[#FFD6DC]/55 border-2 border-[#3D1A26]/20 rounded-2xl p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8F3B52]">
                Key Deliverables
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#3D1A26]/90">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#CB7087] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#EDBECA]/65 border border-[#3D1A26]/25 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#3D1A26]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-xs font-bold hover:bg-[#8F3B52] transition-colors"
                  >
                    <span>Visit Website</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#3D1A26] text-[#FFF1E4] text-xs font-bold hover:bg-[#8F3B52] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>Open Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
