import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <section className="bg-[var(--section)] pt-[132px] sm:pt-[144px]">
      <div className="container-shell pb-14 sm:pb-16">
        <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
          <Reveal>
            <p className={`eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
            <h1 className="display-hero mt-5 text-balance text-[var(--foreground)]">{title}</h1>
            <p className={`mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg ${centered ? "mx-auto" : ""}`}>{description}</p>
            {actions ? <div className={`mt-9 flex flex-col gap-3 sm:flex-row ${centered ? "sm:justify-center" : ""}`}>{actions}</div> : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SectionBlock({
  eyebrow,
  title,
  description,
  children,
  className = "",
  id,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const hasHeader = !!(eyebrow || title || description);
  return (
    <section id={id} className={`section-pad ${className}`}>
      <div className="container-shell">
        {hasHeader ? (
          <Reveal>
            <div className="max-w-3xl">
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              {title ? <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">{title}</h2> : null}
              {description ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">{description}</p> : null}
            </div>
          </Reveal>
        ) : null}
        <div className={hasHeader ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  description,
  primaryLabel = "Book a Strategy Call",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <div className="rounded-3xl bg-[#141417] px-8 py-12 sm:px-12 lg:px-16 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <h2 className="display-section text-balance text-white">{title}</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">{description}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href={primaryHref}
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141417] transition-colors hover:bg-[#0E7FD6] hover:text-white"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                {secondaryLabel && secondaryHref ? (
                  <Link
                    href={secondaryHref}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60"
                  >
                    <span>{secondaryLabel}</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
