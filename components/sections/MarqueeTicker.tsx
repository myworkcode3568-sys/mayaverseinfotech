import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platforms } from "@/lib/site";

const phrases = [
  "Where Digital Meets Domination",
  "We Scale Them",
  "Marketplaces",
  "Websites",
  "Performance Marketing",
  "Creative & Brand Design",
];

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {phrases.map((phrase, i) => (
        <span key={phrase} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 text-5xl font-bold uppercase leading-none tracking-[-0.02em] sm:px-8 sm:text-7xl ${
              i % 2 === 0 ? "text-stroke-light" : "font-medium italic text-white/85"
            }`}
          >
            {phrase}
          </span>
          <span aria-hidden="true" className="text-2xl text-[#22D3EE] sm:text-3xl">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeTicker() {
  return (
    <section aria-label="MayaVerse highlights">
      <div className="relative flex h-[92px] items-center overflow-hidden bg-white/[0.03] sm:h-[120px]">
        <div className="marquee-track">
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>

      <div className="border-b border-white/[0.06] bg-[#080A10]/70 py-10">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#8b93a7]">Platforms we work across</p>
              <p className="mt-2 text-sm text-[#6f7890]">Marketplace experience across leading commerce ecosystems.</p>
            </div>
            <Link href="/platforms" className="group inline-flex items-center gap-2 text-sm font-medium text-[#cfd5e2] transition hover:text-white">
              Explore platforms
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <nav aria-label="Platforms" className="mt-7 grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-6">
            {platforms.map((p) => (
              <Link key={p.slug} href={p.href} className="group flex h-20 items-center justify-center bg-[#0b0e17] px-4 transition-colors ease-industrial hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#22D3EE]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={p.name} loading="lazy" className="max-h-8 w-auto max-w-full object-contain opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" />
              </Link>
            ))}
          </nav>
          <p className="mt-4 text-[11px] text-[#666e80]">
            Platform names and logos are used for identification purposes only. No official partnership is implied.
          </p>
        </div>
      </div>
    </section>
  );
}
