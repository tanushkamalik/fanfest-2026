import Reveal from "./Reveal";

const NICHES = [
  { icon: "📹", label: "YouTubers" },
  { icon: "🎵", label: "TikTokers" },
  { icon: "📸", label: "Instagrammers" },
  { icon: "🎙️", label: "Podcasters" },
  { icon: "🎮", label: "Streamers" },
  { icon: "✍️", label: "Bloggers" },
  { icon: "🎨", label: "Digital Artists" },
  { icon: "💪", label: "Fitness Creators" },
  { icon: "🍳", label: "Food Creators" },
  { icon: "👗", label: "Fashion Creators" },
];

export default function Eligibility() {
  return (
    <section id="who" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">Eligibility</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-4">
            Who Can <span className="text-red">Apply?</span>
          </h2>
          <p className="text-muted max-w-xl mb-12">
            We welcome creators across every niche, platform, and audience
            size. If you create — this is for you.
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {NICHES.map((n) => (
              <a
                key={n.label}
                href="#apply"
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface px-4 py-8 text-center hover:border-red/50 transition-colors"
              >
                <span className="text-3xl">{n.icon}</span>
                <span className="text-sm font-medium">{n.label}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
