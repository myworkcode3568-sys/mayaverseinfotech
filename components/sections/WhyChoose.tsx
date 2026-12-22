"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";

const points = [
  "Integrated Digital Ecosystem",
  "Marketplace Specialists",
  "Strategy-First Execution",
  "Performance-Focused Team",
  "Built for Startups & Scaling Brands",
];

export default function WhyChoose() {
  return (
    <section className="section-pad bg-[var(--card)]">
      <div className="container-shell">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">Why Us</p>
              <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">Why MayaVerse?</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                We don&apos;t just advise — we implement, manage, and optimize. One partner. Multiple solutions. Measurable growth.
              </p>
              <ul className="mt-8 space-y-4">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 py-4 transition-colors hover:border-[var(--accent-text)]/40">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                    <span className="text-[15px] font-semibold text-[var(--foreground)] sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary group mt-9">
                <span>Book a Strategy Call</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full min-h-[320px] flex-col justify-center rounded-3xl bg-[#141417] p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a78bfa]">Our Mission</p>
              <blockquote className="mt-6 text-balance text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[2rem]">
                To empower businesses to dominate the digital universe with clarity, confidence, and consistent growth.
              </blockquote>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
