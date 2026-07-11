import Reveal from "./Reveal";

const PERKS = [
  {
    num: "01",
    title: "All-Access Badge",
    text: "Backstage, VIP zones, creator lounge, and all event areas throughout the three days.",
  },
  {
    num: "02",
    title: "Complimentary Accommodation",
    text: "Hotel stay covered for the full duration of the event for verified creators.",
  },
  {
    num: "03",
    title: "Dedicated Creator Stage",
    text: "Your own scheduled time slot on the creator main stage or breakout rooms.",
  },
  {
    num: "04",
    title: "Professional Content Crew",
    text: "On-site videographers and photographers available to document your FanFest moments.",
  },
  {
    num: "05",
    title: "Promotion Package",
    text: "Featured on all official FanFest 2026 social media, website, and email marketing to 500K+ subscribers.",
  },
  {
    num: "06",
    title: "Exclusive Merch Kit",
    text: "Limited-edition FanFest 2026 creator merchandise kit sent to you before the event.",
  },
];

export default function Perks() {
  return (
    <section id="perks" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">Creator Perks</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-4">
            What You <span className="text-red">Get</span>
          </h2>
          <p className="text-muted max-w-xl mb-12">
            Every creator who joins FanFest 2026 gets a full support package
            designed to help you shine.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PERKS.map((p, i) => (
            <Reveal key={p.num} delayMs={i * 50}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-red text-2xl">{p.num}</span>
                <h3 className="font-semibold mt-3 mb-2">{p.title}</h3>
                <p className="text-sm text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
