import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "";
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignCls}`}>
      {eyebrow ? <Eyebrow className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow> : null}
      <h2 className="display-section text-balance text-[var(--foreground)]">{title}</h2>
      {description ? <p className={`max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg ${align === "center" ? "mx-auto" : ""}`}>{description}</p> : null}
    </div>
  );
}

export function PrimaryLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn-primary ${className}`}>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function SecondaryLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn-secondary ${className}`}>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground-2)]">{children}</span>;
}

export function GlowCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-[var(--line)] bg-[var(--card)] ${className}`}>{children}</div>;
}

export function CTASection({
  title = "Ready to scale your brand?",
  description = "Let's turn your digital presence into a revenue powerhouse.",
  primary = "Start Your Growth Journey Today",
  secondary = "Explore Our Services",
}: {
  title?: string;
  description?: string;
  primary?: string;
  secondary?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="rounded-3xl bg-[#141417] px-8 py-12 sm:px-12 lg:px-16 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <h2 className="display-section text-balance text-white">{title}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">{description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/contact" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141417] transition-colors hover:bg-[#7C3AED] hover:text-white">
                <span>{primary}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60">
                <span>{secondary}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
