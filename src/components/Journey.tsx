import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/portfolio';

export function Journey() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky-feel heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
              04. Professional Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              From foundations to applied AI.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              A focused progression from Computer Science fundamentals into Full Stack Python development and Generative AI engineering.
            </p>
          </motion.div>

          {/* Right vertical timeline */}
          <div ref={timelineRef} className="relative pl-9 sm:pl-12 lg:col-span-8">
            {/* Base vertical hairline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-3 top-2 w-px bg-white/[0.1] sm:left-4"
            />
            {/* Scroll-linked illuminated progress rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: shouldReduceMotion ? 1 : lineScale }}
              className="absolute bottom-2 left-3 top-2 w-px origin-top bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] sm:left-4"
            />

            <ol className="flex flex-col gap-6">
              {JOURNEY_MILESTONES.map((milestone, index) => {
                const isGoal = index === JOURNEY_MILESTONES.length - 1;
                return (
                  <motion.li
                    key={milestone.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Minimal geometric timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-9 top-8 flex h-6 w-6 items-center justify-center rounded-full border bg-[#080B14] sm:-left-12 sm:h-8 sm:w-8 ${
                        isGoal ? 'border-[#22D3EE]/70' : 'border-[#3B82F6]/50'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isGoal ? 'bg-[#22D3EE]' : 'bg-[#3B82F6]'
                        }`}
                      />
                    </span>

                    {/* Milestone surface */}
                    <div
                      className={`rounded-2xl border p-6 sm:p-8 transition-colors duration-200 ${
                        isGoal
                          ? 'border-[#3B82F6]/30 bg-gradient-to-br from-[#10182E]/90 to-[#0C1120]/90'
                          : 'border-white/[0.08] glass-panel hover:border-white/[0.16]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-[#60A5FA]">
                          {milestone.step}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span>{milestone.phase}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
