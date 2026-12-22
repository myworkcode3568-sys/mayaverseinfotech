"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/content";

const filters = ["All", "Marketplace", "Website", "Branding", "Marketing"] as const;
type Filter = (typeof filters)[number];

export default function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? caseStudies : caseStudies.filter((s) => s.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies by category">
        {filters.map((f) => {
          const isActive = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] ${
                isActive
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : "border border-[var(--line)] bg-[var(--card)] text-[var(--foreground-2)] hover:border-[var(--accent-text)]/50 hover:text-[var(--foreground)]"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-[var(--muted-foreground)]" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "case study" : "case studies"}
        {filter !== "All" ? ` in ${filter}` : ""}. Case studies include confidential engagements; some business metrics are intentionally omitted.
      </p>

      <div key={filter} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((study, i) => (
          <Reveal key={study.slug} delay={Math.min(i * 0.05, 0.2)}>
            <Link
              href={`/portfolio/${study.slug}`}
              className="group block h-full overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] dark:hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)]"
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  {study.category}
                </span>
              </span>
              <span className="block p-6">
                <span className="block font-[family-name:var(--font-sora)] text-xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{study.title}</span>
                <span className="mt-3 block text-sm leading-relaxed text-[var(--muted-foreground)]">{study.summary}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground-2)] transition-colors group-hover:text-[var(--accent-text)]">
                  View case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
