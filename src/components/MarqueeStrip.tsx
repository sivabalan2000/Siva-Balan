import { MARQUEE_TERMS } from '../data/portfolio';

export function MarqueeStrip() {
  const repeated = [...MARQUEE_TERMS, ...MARQUEE_TERMS];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-4 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#080B14] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#080B14] to-transparent" />

      <div className="animate-marquee items-center">
        {repeated.map((term, index) => (
          <div key={`${term}-${index}`} className="flex items-center">
            <span className="px-6 text-sm font-medium text-slate-400 whitespace-nowrap">
              {term}
            </span>
            <span className="text-slate-700">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
