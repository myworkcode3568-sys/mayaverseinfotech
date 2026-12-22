"use client";

import { FaqList } from "@/components/motion";
import Reveal from "@/components/Reveal";
import { serviceDetails } from "@/lib/content";

export default function HomeFaq() {
  const faqs = serviceDetails[0].faqs;

  return (
    <section className="section-pad bg-[var(--background)]">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">FAQ</p>
            <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">
              Common <span className="text-[var(--accent-text)]">questions.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              Straight answers about how engagements usually start, which platforms we support, and how to get going.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqList items={faqs} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
