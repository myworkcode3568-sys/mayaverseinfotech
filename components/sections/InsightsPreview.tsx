"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insights } from "@/lib/content";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";

export default function InsightsPreview() {
  return (
    <section className="section-pad bg-[var(--card)]">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Insights</p>
              <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">
                Thinking behind the <span className="text-[var(--accent-text)]">work.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                Practical perspectives on marketplaces, websites, marketing, and building digital systems that scale.
              </p>
            </div>
            <Link href="/insights" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--foreground)]">
              View all insights
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.map((post) => (
            <StaggerItem key={post.slug}>
              <Link
                href={`/insights/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)]"
              >
                <span className="relative block aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 32vw, 100vw"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
                    <span className="text-[var(--accent-text)]">{post.category}</span>
                    <span className="normal-case tracking-normal text-[var(--muted-foreground)]">{post.readTime}</span>
                  </span>
                  <span className="mt-4 block text-lg font-bold leading-snug tracking-tight text-[var(--foreground)]">{post.title}</span>
                  <span className="mt-2.5 block flex-1 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</span>
                  <span className="mt-6 flex items-center justify-between border-t border-[#ececea] pt-4 text-sm text-[var(--muted-foreground)]">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </time>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--foreground)]">
                      Read
                      <ArrowRight className="h-4 w-4 text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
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
