import Reveal from "./Reveal";

const STEPS = [
  {
    num: 1,
    date: "May 15 – Jun 30, 2026",
    title: "Applications Open",
    text: "Submit your creator application form with your details and profile links.",
  },
  {
    num: 2,
    date: "July 1 – July 15, 2026",
    title: "Review & Selection",
    text: "Our team reviews all submissions. Shortlisted creators are contacted directly.",
  },
  {
    num: 3,
    date: "July 20, 2026",
    title: "Confirmation & Onboarding",
    text: "Selected creators receive official confirmation, event details, and onboarding kit.",
  },
  {
    num: 4,
    date: "August 14–16, 2026",
    title: "FanFest 2026 — LIVE",
    text: "Three days of content, connection, and unforgettable fan experiences.",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">Key Dates</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-12">
            Application <span className="text-red">Timeline</span>
          </h2>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[27px] top-2 bottom-2 w-0.5 bg-red opacity-60"
          />
          <div className="flex flex-col">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delayMs={i * 80}>
                <div className="flex gap-6 py-6">
                  <div className="flex-none w-14 h-14 rounded-full bg-red flex items-center justify-center font-display text-lg text-white z-10">
                    {s.num}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-red">
                      {s.date}
                    </span>
                    <h3 className="font-semibold text-lg mt-1 mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted max-w-md">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
