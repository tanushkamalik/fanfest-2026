"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const FAQS = [
  {
    q: "Is there a minimum follower count to apply?",
    a: "There's no hard minimum — we evaluate creators holistically based on content quality, engagement, and audience connection. Even nano-creators with highly engaged communities are welcome.",
  },
  {
    q: "Is travel reimbursement provided?",
    a: "We cover accommodation for all selected creators. Travel reimbursement is offered on a case-by-case basis for international creators. Details are shared in your acceptance letter.",
  },
  {
    q: "Can I apply as a team or co-creators?",
    a: "Yes! You can apply as a duo or small team. Each member should be listed in the application and all relevant social links included.",
  },
  {
    q: "What is the Creator Code of Conduct?",
    a: "FanFest 2026 requires all participating creators to maintain a respectful, inclusive environment for fans and fellow creators. The full CoC is available on our website.",
  },
  {
    q: "Will I be paid to participate?",
    a: "Selected creators receive a comprehensive perks package including accommodation, a dedicated stage slot, and promotional exposure. Paid partnerships are available separately through our brand matching program.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">Frequently Asked Questions</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-12">
            Got <span className="text-red">Questions?</span>
          </h2>
        </Reveal>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={item.q} delayMs={i * 50}>
                <div className="rounded-xl border border-border bg-surface overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                    aria-expanded={open}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`flex-none text-red transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
