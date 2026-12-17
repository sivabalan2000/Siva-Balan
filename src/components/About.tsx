import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TOTAL_TECHNOLOGIES,
} from '../data/portfolio';

interface AnimatedCounterProps {
  target: number;
  pad?: boolean;
}

function AnimatedCounter({ target, pad = true }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, shouldReduceMotion, target]);

  const formatted = pad ? String(display).padStart(2, '0') : String(display);
  return <span ref={ref}>{formatted}</span>;
}

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial heading column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
              01. About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Crafting practical software for the AI era.
            </h2>
            <p className="mt-4 text-sm text-slate-400">
              {PROFILE.location}
            </p>
          </motion.div>

          {/* Right editorial statement column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-xl sm:text-2xl leading-[1.6] font-normal text-slate-200 max-w-3xl">
              {PROFILE.aboutStatement}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Full Stack Python Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Connecting clean React.js interfaces with Flask and FastAPI backends, structured REST APIs, and MySQL relational databases.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Generative AI &amp; RAG Systems
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Working with Large Language Models, Retrieval-Augmented Generation, and prompt engineering to build helpful, context-aware applications.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual animated statistics strip */}
        <motion.dl
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-2 gap-x-8 gap-y-10 border-y border-white/[0.08] py-10 lg:grid-cols-4"
        >
          <div>
            <dd className="font-display text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums text-white">
              <AnimatedCounter target={SKILL_CATEGORIES.length} />
            </dd>
            <dt className="mt-2 text-sm text-slate-400">
              Core technical domains
            </dt>
          </div>

          <div>
            <dd className="font-display text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums text-white">
              <AnimatedCounter target={TOTAL_TECHNOLOGIES} />
            </dd>
            <dt className="mt-2 text-sm text-slate-400">
              Technologies and tools
            </dt>
          </div>

          <div>
            <dd className="font-display text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums text-white">
              <AnimatedCounter target={PROJECTS.length} />
            </dd>
            <dt className="mt-2 text-sm text-slate-400">
              Featured project tracks
            </dt>
          </div>

          <div>
            <dd className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-accent-gradient">
              {PROFILE.degreeShort}
            </dd>
            <dt className="mt-2 text-sm text-slate-400">
              {PROFILE.degreeLabel}
            </dt>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
