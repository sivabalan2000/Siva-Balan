import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye, Info, X } from 'lucide-react';
import {
  JOURNEY_MILESTONES,
  PROFILE,
  PROJECTS,
  RESUME_CONFIG,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface ResumeProps {
  onDownloadResume: () => void;
  previewOpen: boolean;
  onOpenPreview: () => void;
  onClosePreview: () => void;
}

export function Resume({
  onDownloadResume,
  previewOpen,
  onOpenPreview,
  onClosePreview,
}: ResumeProps) {
  useEffect(() => {
    if (!previewOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClosePreview();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewOpen, onClosePreview]);

  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.1] glass-panel p-8 sm:p-12 lg:p-14"
        >
          <div aria-hidden="true" className="top-specular absolute inset-x-0 top-0 h-px" />
          <div
            aria-hidden="true"
            className="ambient-hero-primary pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full opacity-70 blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left copy & CTA */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
                05. Resume
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {RESUME_CONFIG.title}
              </h2>
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
                {RESUME_CONFIG.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2563EB] hover:-translate-y-0.5 shadow-[0_10px_32px_rgba(59,130,246,0.28)] cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenPreview}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-slate-300" aria-hidden="true" />
                  <span>Preview Outline</span>
                </button>
              </div>

              {RESUME_CONFIG.isPlaceholder ? (
                <p className="mt-5 text-xs text-slate-400">
                  Placeholder PDF generated from verified portfolio details until the final resume PDF is attached.
                </p>
              ) : null}
            </div>

            {/* Right structured typographic resume preview */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={onOpenPreview}
                aria-label="Open full resume outline preview"
                className="group block w-full text-left cursor-pointer"
              >
                <div className="rounded-xl border border-white/[0.1] bg-[#080B14]/85 p-6 transition-all duration-300 group-hover:border-[#3B82F6]/40 group-hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-white">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Full Stack Python · Generative AI
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      PDF
                    </span>
                  </div>

                  <dl className="mt-4 divide-y divide-white/[0.06] text-xs">
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-slate-400">Education</dt>
                      <dd className="text-right font-medium text-slate-200">
                        {PROFILE.degreeLabel}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-slate-400">Core Stack</dt>
                      <dd className="text-right font-medium text-slate-200">
                        Python · FastAPI · React · MySQL
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-slate-400">AI Focus</dt>
                      <dd className="text-right font-medium text-slate-200">
                        LLMs · RAG · Prompt Engineering
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-slate-400">Location</dt>
                      <dd className="text-right font-medium text-slate-200">
                        {PROFILE.location}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 border-t border-white/[0.08] pt-3 text-[11px] text-slate-400">
                    Click to inspect full placeholder resume
                  </p>
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Accessible Resume Outline Preview Modal */}
      <AnimatePresence>
        {previewOpen ? (
          <motion.div
            key="resume-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClosePreview}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/12 bg-[#0D1220] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-base font-semibold text-white"
                  >
                    {PROFILE.fullName} — Resume Preview
                  </h3>
                  <p className="text-xs text-slate-400">
                    Placeholder document · Only verified details included
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onDownloadResume}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClosePreview}
                    aria-label="Close resume preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="max-h-[78vh] overflow-y-auto p-6 sm:p-8 space-y-7 text-sm text-slate-300">
                {RESUME_CONFIG.isPlaceholder ? (
                  <div className="flex items-start gap-3 rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/[0.07] p-4 text-xs sm:text-sm text-slate-200">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span>
                      This is a placeholder resume outline awaiting the final PDF. No dates, employers, or project metrics have been fabricated.
                    </span>
                  </div>
                ) : null}

                <div className="border-b border-white/[0.08] pb-5">
                  <h4 className="font-display text-2xl font-semibold text-white">
                    {PROFILE.fullName}
                  </h4>
                  <p className="mt-1 text-slate-300">
                    {PROFILE.roles.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {PROFILE.location} · {PROFILE.email}
                  </p>
                </div>

                <div>
                  <h5 className="font-display text-xs font-semibold text-[#60A5FA] mb-2">
                    Summary
                  </h5>
                  <p className="leading-relaxed">{PROFILE.aboutStatement}</p>
                </div>

                <div>
                  <h5 className="font-display text-xs font-semibold text-[#60A5FA] mb-3">
                    Technical Expertise
                  </h5>
                  <dl className="divide-y divide-white/[0.06]">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div
                        key={cat.id}
                        className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12"
                      >
                        <dt className="font-medium text-white sm:col-span-4">
                          {cat.title}
                        </dt>
                        <dd className="text-slate-300 sm:col-span-8">
                          {cat.skills.join(', ')}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h5 className="font-display text-xs font-semibold text-[#60A5FA] mb-3">
                    Featured Projects (Placeholders)
                  </h5>
                  <div className="space-y-4">
                    {PROJECTS.map((project) => (
                      <div key={project.id} className="border-b border-white/[0.06] pb-3 last:border-b-0">
                        <p className="font-medium text-white">
                          Project {project.number} — {project.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {project.technologies.join(' · ')} · Links pending
                        </p>
                        <p className="mt-1.5 text-slate-300 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-display text-xs font-semibold text-[#60A5FA] mb-3">
                    Education &amp; Journey
                  </h5>
                  <ul className="space-y-2">
                    {JOURNEY_MILESTONES.map((item) => (
                      <li key={item.id}>
                        <span className="font-medium text-white">{item.step}. {item.title}:</span>{' '}
                        <span>{item.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
