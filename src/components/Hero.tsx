import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, BrainCircuit, Download, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, PythonMark, ReactMark } from './BrandIcons';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onDownloadResume: () => void;
}

const FLOATING_TECH = [
  {
    id: 'python',
    label: 'Python',
    icon: PythonMark,
    positionClass: '-left-4 top-10 lg:-left-6',
    delay: 0,
    drift: -8,
    accentClass: 'text-[#60A5FA]',
  },
  {
    id: 'react',
    label: 'React.js',
    icon: ReactMark,
    positionClass: '-right-4 top-20 lg:-right-6',
    delay: 0.9,
    drift: 9,
    accentClass: 'text-[#22D3EE]',
  },
  {
    id: 'genai',
    label: 'Generative AI & LLMs',
    icon: BrainCircuit,
    positionClass: '-left-4 bottom-24 lg:-left-6',
    delay: 1.6,
    drift: 7,
    accentClass: 'text-[#A78BFA]',
  },
  {
    id: 'api',
    label: 'FastAPI & REST APIs',
    icon: Terminal,
    positionClass: '-right-4 bottom-14 lg:-right-6',
    delay: 2.2,
    drift: -7,
    accentClass: 'text-slate-200',
  },
] as const;

export function Hero({ onDownloadResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [highlightedRole, setHighlightedRole] = useState(0);
  const [pointerActive, setPointerActive] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -36]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setHighlightedRole((prev) => (prev === 0 ? 1 : 0));
    }, 3600);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left - 340);
    mouseY.set(event.clientY - rect.top - 340);
    if (!pointerActive) setPointerActive(true);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerActive(false)}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 lg:pt-32 lg:pb-12"
    >
      {/* Ambient gradient backdrop & architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-hero-grid absolute inset-0" />
        <div className="ambient-hero-primary animate-ambient-drift absolute -top-44 left-1/4 h-[620px] w-[620px] -translate-x-1/2 rounded-full blur-2xl" />
        <div className="ambient-hero-secondary animate-ambient-drift-reverse absolute -bottom-32 right-0 h-[540px] w-[540px] rounded-full blur-2xl" />
        {!shouldReduceMotion ? (
          <motion.div
            style={{ x: smoothX, y: smoothY }}
            animate={{ opacity: pointerActive ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="hero-spotlight absolute left-0 top-0 h-[680px] w-[680px] rounded-full"
          />
        ) : null}
      </div>

      {/* Main split hero container */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: typographic hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Animated availability indicator (unboxed editorial beacon) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-300"
            >
              <span className="relative inline-flex h-4 w-4 items-center justify-center shrink-0" aria-hidden="true">
                {!shouldReduceMotion ? (
                  <motion.span
                    animate={{ scale: [1, 1.85], opacity: [0.55, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0.5 rounded-full border border-[#22D3EE]"
                  />
                ) : null}
                <span className="h-2 w-2 rounded-full border border-[#22D3EE] bg-[#22D3EE]/35" />
              </span>
              <span>{PROFILE.availability}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">{PROFILE.shortLocation}</span>
            </motion.div>

            {/* Primary headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-[-0.03em] text-white"
            >
              <span className="block text-[clamp(1.25rem,2vw,1.65rem)] font-medium tracking-tight text-slate-300 mb-2">
                {PROFILE.greetingLead}
              </span>
              <span className="block text-[clamp(3.25rem,6.5vw,5.4rem)] leading-[1.01]">
                {PROFILE.heroName}
              </span>
            </motion.h1>

            {/* Animated dual role line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg sm:text-xl font-medium"
            >
              {PROFILE.roles.map((role, index) => {
                const isEmphasized = highlightedRole === index;
                return (
                  <div key={role} className="flex items-center gap-4">
                    <span
                      className={`relative pb-1 transition-colors duration-500 ${
                        isEmphasized ? 'text-accent-gradient' : 'text-slate-300'
                      }`}
                    >
                      {role}
                      {isEmphasized ? (
                        <motion.span
                          layoutId="hero-role-underline"
                          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE]"
                        />
                      ) : null}
                    </span>
                    {index === 0 ? (
                      <span aria-hidden="true" className="hidden sm:inline text-slate-600 font-light">
                        /
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </motion.div>

            {/* Lead statement */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base sm:text-[17px] leading-[1.7] text-slate-300"
            >
              “{PROFILE.headlineQuote}”
            </motion.p>

            {/* Primary CTA, Secondary CTA & Social links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2563EB] hover:-translate-y-0.5 shadow-[0_10px_32px_rgba(59,130,246,0.28)]"
              >
                <span>Hire Me</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="h-4 w-4 text-slate-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-6 w-px bg-white/12 sm:inline-block"
              />

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit S. Sivabalan on GitHub"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/12 bg-white/[0.02] text-slate-300 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with S. Sivabalan on LinkedIn"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/12 bg-white/[0.02] text-slate-300 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: editorial studio portrait + floating tech icons */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <motion.div
              style={{ y: portraitParallaxY }}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] lg:max-w-none"
            >
              {/* Soft back halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[32px] bg-gradient-to-tr from-[#3B82F6]/15 via-[#8B5CF6]/10 to-[#22D3EE]/12 blur-2xl"
              />

              {/* Portrait frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0D1220]">
                <div aria-hidden="true" className="top-specular absolute inset-x-0 top-0 z-10 h-px" />
                <ResilientImage
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  fallbackLabel={PROFILE.fullName}
                  loading="eager"
                  className="h-full w-full object-cover object-[50%_28%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080B14]/90 via-[#080B14]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5 text-xs">
                  <span className="font-medium text-white">{PROFILE.fullName}</span>
                  <span className="text-slate-300">{PROFILE.shortLocation}</span>
                </div>
              </div>

              {/* Minimal floating technology icon tiles on perimeter edges */}
              {FLOATING_TECH.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    title={item.label}
                    aria-label={item.label}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: 1,
                            scale: 1,
                            y: [0, item.drift, 0],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.4, delay: 0.4 }
                        : {
                            opacity: { duration: 0.5, delay: 0.45 + item.delay * 0.1 },
                            scale: { duration: 0.5, delay: 0.45 + item.delay * 0.1 },
                            y: {
                              duration: 5.4 + item.delay * 0.4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: item.delay,
                            },
                          }
                    }
                    className={`glass-panel hidden sm:flex absolute ${item.positionClass} z-20 h-11 w-11 items-center justify-center rounded-xl border border-white/14 ${item.accentClass}`}
                  >
                    <Icon className="h-[19px] w-[19px]" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Elegant animated scroll indicator */}
      <div className="relative z-10 mt-14 flex justify-center lg:mt-10">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-2.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <span
            aria-hidden="true"
            className="relative h-9 w-px overflow-hidden bg-white/15"
          >
            {!shouldReduceMotion ? (
              <motion.span
                animate={{ y: ['-100%', '220%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[#22D3EE] to-[#3B82F6]"
              />
            ) : (
              <span className="absolute inset-x-0 bottom-0 h-3 bg-[#3B82F6]" />
            )}
          </span>
        </a>
      </div>
    </section>
  );
}
