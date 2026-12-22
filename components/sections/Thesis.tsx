"use client";

import Reveal from "@/components/Reveal";

const cells: { lines: [string, string]; text: string }[] = [
  { lines: ["Integrated Digital", "Ecosystem"], text: "Strategy, tech, creative and execution aligned." },
  { lines: ["Marketplace", "Expertise"], text: "Hands-on experience across major marketplaces." },
  { lines: ["Strategy-First", "Execution"], text: "Decisions driven by business goals, not noise." },
  { lines: ["Performance-Focused", "Solutions"], text: "Built around measurable outcomes." },
];

export default function Thesis() {
  return (
    <section className="relative overflow-hidden py-[clamp(110px,22vh,240px)]">
      <div className="container-shell">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#22D3EE] sm:text-[15px]">Why MayaVerse</p>
          <h2 className="mt-7 font-[family-name:var(--font-sora)] text-[clamp(2.9rem,10vw,11rem)] font-bold leading-[0.88] tracking-[-0.05em] text-[#eef0f3]">
            <span className="block">One Partner.</span>
            <span className="silver-text block pb-[0.08em] text-right">Every Growth Lever.</span>
          </h2>
          <p className="mt-12 max-w-[30ch] text-[22px] leading-[1.3] tracking-[-0.01em] text-[#c5cad2] sm:text-[28px] lg:text-[34px]">
            Most businesses struggle with disconnected vendors, unclear strategy, and inconsistent execution.{" "}
            <span className="text-white">MayaVerse brings it together - with a team that thinks in systems and moves with intent.</span>
          </p>
        </Reveal>

        <div className="relative mt-20 grid md:grid-cols-2 lg:mt-28">
          <span aria-hidden="true" className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:block" />
          <span aria-hidden="true" className="absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-[2] -ml-[5px] -mt-[5px] hidden h-[11px] w-[11px] rounded-full bg-[#7DD3FC] shadow-[0_0_18px_rgba(14,127,214,0.9),0_0_4px_rgba(14,127,214,0.8)] md:block"
          />
          {cells.map((cell, i) => (
            <Reveal key={cell.lines.join(" ")} delay={i * 0.06} className="relative z-[1]">
              <div className={`flex h-full flex-col gap-6 px-2 py-10 sm:px-6 lg:py-14 ${i % 2 === 0 ? "lg:items-end lg:text-right" : ""}`}>
                <h3 className="font-[family-name:var(--font-sora)] text-[clamp(2.2rem,4.4vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white">
                  <span className="block">{cell.lines[0]}</span>
                  <span className="silver-text block pb-[0.06em]">{cell.lines[1]}</span>
                </h3>
                <p className="max-w-[34ch] text-[17px] leading-[1.5] text-[#b4bac3] sm:text-lg">{cell.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-24 flex flex-col gap-10 lg:mt-36">
            <p className="max-w-[17ch] font-[family-name:var(--font-sora)] text-[clamp(2rem,5.6vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#eef0f3]">
              Dedicated support. Long-term partnerships.
            </p>
            <p className="silver-text ml-auto max-w-[24ch] text-right font-[family-name:var(--font-sora)] text-[clamp(1.5rem,2.6vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.02em]">
              One partner. Multiple solutions. Measurable growth.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
