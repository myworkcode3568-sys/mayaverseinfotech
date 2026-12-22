import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Magnetic from "@/components/motion/Magnetic";

export function GlowCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`light-sweep group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at 0px 0px, rgba(139, 92, 246, 0.15), transparent 80%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
      {children}
    </span>
  );
}

export function PrimaryLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={
          light
            ? "inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-shadow hover:shadow-lg hover:shadow-white/25"
            : "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-lg hover:shadow-primary/25"
        }
      >
        {children} <ArrowRight className="h-4 w-4" />
      </Link>
    </Magnetic>
  );
}

export function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Magnetic>
      <Link
        href={href}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
      >
        {children} <ArrowRight className="h-4 w-4" />
      </Link>
    </Magnetic>
  );
}

export function CTASection({
  title = "Ready to scale your brand?",
  description = "Your competition is growing. Let's make sure you grow faster.",
  primary = "Schedule Free Strategy Call",
  secondary = "Start Your Growth Journey",
}: {
  title?: string;
  description?: string;
  primary?: string;
  secondary?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-center sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white sm:text-lg">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <PrimaryLink href="/contact" light>
                  {primary}
                </PrimaryLink>
                <Link
                  href="/services"
                  className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  {secondary}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
