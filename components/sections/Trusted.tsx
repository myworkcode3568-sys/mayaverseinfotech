import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { platforms } from "@/lib/site";

/** Per-logo optical scale: compensates for differing canvas padding inside each file. */
const logoScale: Record<string, number> = {
  amazon: 1,
  etsy: 1.15,
  walmart: 1.05,
  ebay: 1.55,
  meesho: 1.4,
  flipkart: 1.35,
};

function LogoTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {platforms.map((p) => (
        <span key={p.slug} className="flex items-center">
          <Link
            href={p.href}
            tabIndex={hidden ? -1 : undefined}
            aria-label={hidden ? undefined : `${p.name} platform services`}
            className="group flex w-[168px] shrink-0 flex-col items-center justify-center gap-2.5 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-text)] sm:w-[196px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.logo}
              alt={hidden ? "" : `${p.name} logo`}
              loading="lazy"
              style={{ transform: `scale(${logoScale[p.slug] ?? 1})` }}
              className="h-[42px] w-[132px] object-contain opacity-65 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:h-[50px] sm:w-[152px]"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--foreground)]">
              {p.name}
            </span>
          </Link>
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-[var(--accent-text)]" />
        </span>
      ))}
    </div>
  );
}

export default function Trusted() {
  return (
    <section aria-label="Platforms we work across" className="bg-[var(--background)] py-14 sm:py-16">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Platforms we work across</p>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                Marketplace experience across leading commerce ecosystems.
              </h2>
            </div>
            <Link
              href="/platforms"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)]"
            >
              Explore platforms
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.06}>
        <div className="relative mt-10 overflow-hidden bg-[var(--section)] py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--section)] to-transparent sm:w-28" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--section)] to-transparent sm:w-28" aria-hidden="true" />
          <div className="marquee-track" style={{ animationDuration: "48s" }}>
            <LogoTrack />
            <LogoTrack hidden />
          </div>
        </div>
      </Reveal>

      <p className="container-shell mt-6 text-center text-xs text-[var(--muted-foreground)]">
        Platform names and logos are used for identification purposes only. No official partnership is implied.
      </p>
    </section>
  );
}
