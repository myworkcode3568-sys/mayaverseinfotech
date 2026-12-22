"use client";

import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const t = testimonials[0];
  const initials = t.role.split(" ").map((w) => w[0]).slice(0, 2).join("");

  return (
    <section className="relative flex items-center py-24 sm:py-28">
      <h2 className="sr-only">What our clients say</h2>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-5 text-center sm:px-8">
        <Reveal>
          <div aria-hidden="true" className="mb-[-0.35em] font-[family-name:var(--font-sora)] text-[clamp(100px,14vw,200px)] font-bold leading-[0.8] text-[var(--accent-text)]">
            &ldquo;
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <blockquote className="max-w-4xl text-balance font-[family-name:var(--font-sora)] text-[clamp(26px,3.4vw,54px)] font-medium leading-[1.18] tracking-[-0.025em] text-[var(--foreground)]">
            {t.quote}
          </blockquote>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="flex items-center gap-4 text-left">
            <span aria-hidden="true" className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[var(--line)] text-[15px] font-semibold tracking-[0.04em] text-[var(--foreground)]">
              {initials}
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[17px] font-semibold text-[var(--foreground)]">{t.name}</span>
              <span className="text-sm text-[var(--muted-foreground)]">
                {t.role} · {t.type}
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
