"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { SectionIntro } from "@/components/motion";
import Reveal from "@/components/Reveal";

const oldWay: [string, string][] = [
  ["Disconnected vendors", "A marketplace person, a developer, a marketer and a designer - none of whom talk to each other."],
  ["Unclear strategy", "Decisions driven by noise instead of business goals."],
  ["Inconsistent execution", "Listings and assets that feel fragmented across every channel."],
  ["Vanity metrics", "Reports full of clicks and impressions that don't lead to growth."],
];

const mayaVerseWay: [string, string][] = [
  ["Integrated digital ecosystem", "Strategy, tech, creative and execution aligned."],
  ["Marketplace expertise", "Hands-on experience across major marketplaces."],
  ["Strategy-first execution", "Decisions driven by business goals, not noise."],
  ["Performance-focused solutions", "Built around measurable outcomes."],
  ["Dedicated business support", "Responsive support that stays close to the work."],
  ["Long-term growth partnerships", "Focused on sustainable, compounding growth."],
];

export default function ProblemSolution() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-shell relative">
        <SectionIntro
          eyebrow="Why MayaVerse"
          title={<>One partner. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#22D3EE]">Every growth lever.</span></>}
          description="Most businesses struggle with disconnected vendors, unclear strategy, and inconsistent execution. MayaVerse brings it together - with a team that thinks in systems and moves with intent."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal y={18}>
            <div className="h-full rounded-none border border-white/[0.08] bg-white/[0.02] p-7 sm:p-9">
              <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold uppercase tracking-[0.08em] text-neutral-400">
                The Old Way
              </h3>
              <ul className="mt-8 space-y-6">
                {oldWay.map(([title, text]) => (
                  <li key={title} className="flex gap-4">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400/70" aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-semibold text-neutral-300">{title}</p>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-[#8b93a7]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal y={18} delay={0.06}>
            <div className="relative h-full overflow-hidden rounded-none border border-[#0E7FD6]/35 bg-[#17102e]/70 p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0E7FD6]/15 blur-[80px]" aria-hidden="true" />
              <h3 className="relative font-[family-name:var(--font-sora)] text-xl font-semibold uppercase tracking-[0.08em] text-white">
                The MayaVerse Way
              </h3>
              <ul className="relative mt-8 space-y-5">
                {mayaVerseWay.map(([title, text]) => (
                  <li key={title} className="flex gap-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                    <div>
                      <p className="text-[15px] font-semibold text-white">{title}</p>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-[#a7b0c2]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
