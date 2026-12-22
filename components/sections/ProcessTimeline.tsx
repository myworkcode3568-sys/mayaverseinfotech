"use client";

import { processSteps } from "@/lib/content";
import { SectionIntro } from "@/components/motion";
import Reveal from "@/components/Reveal";

export default function ProcessTimeline() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionIntro
                  eyebrow="Our process"
                  title={<>A clear system behind <span className="text-[var(--accent-text)]">every result.</span></>}
                  description="We don’t rely on guesswork. Our process brings structure to growth — from first audit to long-term scale."
                />
              </Reveal>
              <Reveal delay={0.08}>
                <div className="pointer-events-none relative mt-12 hidden h-40 lg:block" aria-hidden="true">
                  <div className="absolute left-0 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-[var(--accent-text)]/30" />
                  <div className="absolute left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border border-[var(--accent-text)]/20" />
                  <div className="absolute left-[4.5rem] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--accent-text)]" />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} y={16} delay={i * 0.04}>
                <div className="group relative grid gap-3 py-9 sm:grid-cols-[96px_1fr] sm:gap-6">
                  <span className="font-[family-name:var(--font-sora)] text-5xl font-bold leading-none tracking-tight text-[var(--foreground)]/[0.08] transition-colors duration-500 ease-industrial group-hover:text-[var(--accent-text)]/80">
                    {step.step}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--accent-text)]">Step {step.step}</p>
                    <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{step.title}</h3>
                    <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[var(--muted-foreground)]">{step.description}</p>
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
