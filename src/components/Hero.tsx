import { ArrowRight } from "lucide-react";

const STATS = [
  { value: "AUG 14–16", label: "Event Dates" },
  { value: "2026", label: "Edition" },
  { value: "50K+", label: "Expected Fans" },
  { value: "200+", label: "Creator Spots" },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 10%, var(--color-red), transparent 45%)",
        }}
      />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="eyebrow mb-6">🎁 Open Applications — Limited Spots</p>

        <h1 className="font-display uppercase text-6xl sm:text-7xl md:text-8xl leading-[0.95] mb-8">
          <span className="block text-white">Create.</span>
          <span className="block text-red">Connect.</span>
          <span className="block text-white">Dominate.</span>
        </h1>

        <p className="text-base md:text-lg text-muted max-w-xl mx-auto mb-10">
          FanFest 2026 is calling on creators like you to be part of the biggest
          fan-powered event of the year. Share your world, grow your audience,
          and make history.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white hover:bg-red-dim transition-colors"
          >
            Apply as a Creator <ArrowRight size={16} />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-bold text-foreground hover:border-muted transition-colors"
          >
            Learn More
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-red text-3xl md:text-4xl">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-wide text-muted-2 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
