"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { platforms } from "@/lib/site";
import { SectionIntro } from "@/components/motion";
import Reveal from "@/components/Reveal";

export default function PlatformShowcase() {
  const items = [...platforms, ...platforms];
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-20">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            eyebrow="Platform expertise"
            title={<>Built for the marketplaces where <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#22D3EE]">brands scale.</span></>}
            description="We help businesses grow across leading e-commerce ecosystems with platform-specific strategy, optimization, and execution."
          />
          <Link href="/platforms" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#d6dae5] transition hover:text-white">
            View all platforms <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080A10] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080A10] to-transparent sm:w-32" />
        <div className="marquee-track gap-4 sm:gap-5">
          {items.map((p, i) => (
            <Link
              key={`${p.slug}-${i}`}
              href={p.href}
              aria-hidden={i >= platforms.length}
              tabIndex={i >= platforms.length ? -1 : 0}
              className="group flex w-[170px] shrink-0 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-5 transition-all duration-300 hover:border-[#7C3AED]/35 hover:bg-white/[0.05] sm:w-[210px]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] p-2 grayscale transition duration-300 group-hover:grayscale-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt="" className="max-h-7 w-auto max-w-full object-contain" loading="lazy" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">{p.name}</p>
                <p className="mt-0.5 text-[11px] text-[#7f8798]">Marketplace</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container-shell">
        <p className="mt-6 text-[11px] leading-relaxed text-[#666e80]">
          Platform names and logos are used for identification purposes only. MayaVerse Infotech is not claiming official partnership unless explicitly stated.
        </p>
      </div>
    </section>
  );
}
