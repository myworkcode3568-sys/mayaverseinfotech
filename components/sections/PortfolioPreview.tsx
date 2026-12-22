"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/content";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";

export default function PortfolioPreview() {
  return (
    <section className="section-pad bg-[var(--section)]">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Selected Work</p>
              <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">
                Work built to move <span className="text-[var(--accent-text)]">brands forward.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                A look at the kind of digital systems, experiences, and creative foundations we build. Detailed case studies show the challenge, strategy, and execution.
              </p>
            </div>
            <Link href="/portfolio" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--foreground)]">
              View all work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {caseStudies.map((study) => (
            <StaggerItem key={study.slug}>
              <Link
                href={`/portfolio/${study.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)]"
              >
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 32vw, 100vw"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">{study.category}</span>
                  <span className="mt-3 block text-xl font-bold tracking-tight text-[var(--foreground)]">{study.title}</span>
                  <span className="mt-2.5 block flex-1 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{study.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)]">
                    View case study
                    <ArrowRight className="h-4 w-4 text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
