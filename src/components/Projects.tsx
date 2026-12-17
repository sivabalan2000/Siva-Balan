import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';
import { ResilientImage } from './ResilientImage';

type LinkNotice = 'github' | 'demo' | null;

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [linkNotice, setLinkNotice] = useState<LinkNotice>(null);

  const openProject = (project: ProjectItem, notice: LinkNotice = null) => {
    setSelectedProject(project);
    setLinkNotice(notice);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setLinkNotice(null);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
              03. Featured Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Selected architectural builds.
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Placeholder showcases highlighting core focus areas across Full Stack Python and Generative AI. Repository and live links will be added as each build is published.
            </p>
          </motion.div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            <span>View GitHub profile</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Alternating large editorial project cards */}
        <div className="mt-14 flex flex-col gap-8">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] glass-panel transition-colors duration-300 hover:border-[#3B82F6]/35"
              >
                <div
                  aria-hidden="true"
                  className="top-specular absolute inset-x-0 top-0 z-10 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Visual column */}
                  <div
                    className={`relative overflow-hidden bg-[#070A12] lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Inspect details for ${project.title}`}
                      className="block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-3px]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[380px]">
                        <ResilientImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackLabel={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                  </div>

                  {/* Content column */}
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-[#60A5FA]">
                          Project {project.number}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      {/* Key capabilities list */}
                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5 text-sm text-slate-300">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 shrink-0 bg-[#3B82F6]/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-white/[0.08] pt-6">
                      {/* Clean unboxed technology line */}
                      <p className="text-xs font-medium text-slate-400">
                        {project.technologies.join(' · ')}
                      </p>

                      {/* Quiet transparent placeholder notice */}
                      {project.isPlaceholder ? (
                        <p className="mt-2 text-xs text-slate-400">
                          Placeholder showcase · Repository and live demo links pending
                        </p>
                      ) : null}

                      {/* Working action row */}
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="inline-flex h-10 items-center justify-center rounded-lg bg-white text-[#080B14] px-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-slate-200 cursor-pointer"
                        >
                          View Details
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                          >
                            <GitHubIcon className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openProject(project, 'github')}
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.02] px-4 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                          >
                            <GitHubIcon className="h-4 w-4" />
                            <span>GitHub</span>
                          </button>
                        )}

                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openProject(project, 'demo')}
                            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.02] px-4 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen project detail modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/12 bg-[#0D1220] shadow-2xl"
            >
              <div aria-hidden="true" className="top-specular absolute inset-x-0 top-0 z-20 h-px" />

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080B14]/80 text-slate-200 backdrop-blur-md transition-colors hover:bg-[#080B14] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="max-h-[88vh] overflow-y-auto">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#070A12]">
                  <ResilientImage
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    fallbackLabel={selectedProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-9">
                  <p className="text-xs text-slate-400">
                    <span className="font-mono tabular-nums text-[#60A5FA]">
                      Project {selectedProject.number}
                    </span>{' '}
                    · {selectedProject.category}
                  </p>

                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                  >
                    {selectedProject.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {selectedProject.overview}
                  </p>

                  {/* Honest pending link disclosure */}
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/[0.07] p-4 text-sm text-slate-200">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">
                      {linkNotice === 'github'
                        ? 'A dedicated GitHub repository has not been linked for this placeholder project yet. You can browse S. Sivabalan’s GitHub profile directly for published code.'
                        : linkNotice === 'demo'
                          ? 'A live deployment URL has not been published for this placeholder project yet. This link will go live once the project is deployed.'
                          : 'This entry is a placeholder showcase representing the planned project scope. Actual repository links, screenshots, and implementation notes will replace this placeholder once provided.'}
                    </p>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-7 border-t border-white/[0.08] pt-6 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <h4 className="font-display text-sm font-semibold text-white">
                        Core Scope
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-slate-300">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 shrink-0 bg-[#22D3EE]/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="sm:col-span-5">
                      <h4 className="font-display text-sm font-semibold text-white">
                        Technologies
                      </h4>
                      <ul className="mt-3 divide-y divide-white/[0.06] text-sm text-slate-300">
                        {selectedProject.technologies.map((tech) => (
                          <li key={tech} className="py-2 first:pt-0">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Visit GitHub Profile</span>
                    </a>

                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.06] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
