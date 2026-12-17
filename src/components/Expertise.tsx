import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  LayoutTemplate,
  Server,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILL_FILTER_TABS,
  type SkillCategory,
  type SkillDomainGroup,
} from '../data/portfolio';

const CATEGORY_ICONS: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  sparkles: Cpu,
  brain: BrainCircuit,
  wrench: Wrench,
};

interface SkillCardProps {
  category: SkillCategory;
  spanClass: string;
}

function SkillCard({ category, spanClass }: SkillCardProps) {
  const Icon = CATEGORY_ICONS[category.icon];
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-180);
  const mouseY = useMotionValue(-180);
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 28 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left - 180);
    mouseY.set(event.clientY - rect.top - 180);
    if (!hovered) setHovered(true);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] glass-panel p-7 transition-colors duration-200 hover:border-[#3B82F6]/35 ${spanClass}`}
    >
      {/* Subtle interactive spotlight */}
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="card-spotlight pointer-events-none absolute left-0 top-0 h-[360px] w-[360px] rounded-full"
        />
      ) : null}

      <div
        aria-hidden="true"
        className="top-specular absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs tabular-nums text-slate-400">
              {category.index}
            </span>
            <Icon
              className="h-5 w-5 text-slate-400 transition-colors duration-200 group-hover:text-[#60A5FA]"
              aria-hidden="true"
            />
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
            {category.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {category.summary}
          </p>
        </div>

        {/* Clean unboxed architectural skill items (no pill boxes or invented percentages) */}
        <ul className="divide-y divide-white/[0.06] border-t border-white/[0.08]">
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:text-white"
            >
              <span>{skill}</span>
              <span
                aria-hidden="true"
                className="h-px w-4 origin-right bg-white/15 transition-transform duration-200 group-hover:scale-x-150 group-hover:bg-[#3B82F6]/60"
              />
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Expertise() {
  const [activeGroup, setActiveGroup] = useState<SkillDomainGroup>('all');

  const filteredCategories =
    activeGroup === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <section id="expertise" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header + interactive segmented filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs tabular-nums text-[#60A5FA] mb-3">
              02. Technical Expertise
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Technologies across the stack.
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Core languages, web frameworks, relational databases, and Generative AI foundations.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter technical expertise by domain"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.025] p-1"
          >
            {SKILL_FILTER_TABS.map((tab) => {
              const isSelected = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="expertise-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.1] border border-white/[0.1]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 ${
            activeGroup === 'all'
              ? 'lg:grid-cols-12'
              : filteredCategories.length === 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => (
              <SkillCard
                key={category.id}
                category={category}
                spanClass={activeGroup === 'all' ? category.spanClass : 'lg:col-span-1'}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
