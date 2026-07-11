import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: "🎤",
    title: "Live Panels & Talks",
    text: "Host your own stage session, Q&A, or join a creator roundtable. Real conversations with your real fans.",
  },
  {
    icon: "📸",
    title: "Meet & Greet Booths",
    text: "Dedicated creator booths where fans can interact, take photos, and grab exclusive merchandise.",
  },
  {
    icon: "🤝",
    title: "Brand Collaborations",
    text: "Connect with top-tier sponsors looking for authentic creator partnerships during the event.",
  },
  {
    icon: "🎮",
    title: "Live Content Challenges",
    text: "Compete in cross-creator content battles, streamed live for the audience and judged by fans.",
  },
  {
    icon: "🌐",
    title: "Global Streaming Reach",
    text: "The entire event is live-streamed to millions worldwide — your content extends far beyond the venue.",
  },
  {
    icon: "🎉",
    title: "Creator After-Party",
    text: "An exclusive closing night celebration — network, celebrate, and create memories off-camera too.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">What Is FanFest 2026</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-4">
            Where Creators <span className="text-red">Meet Their Fans</span>
          </h2>
          <p className="text-muted max-w-xl mb-12">
            Three days of panels, activations, live streams, brand collaborations,
            and unforgettable fan moments — all under one roof.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delayMs={i * 60}>
              <div className="h-full rounded-2xl border border-border bg-surface p-7 hover:border-red/50 transition-colors">
                <span className="text-2xl block mb-4">{f.icon}</span>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
