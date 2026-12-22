import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { platforms } from "@/lib/site";
import { platformDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "Platforms",
  description: "Marketplace expertise across Amazon, Etsy, Walmart, eBay, Meesho, and Flipkart. Built for visibility, conversion, and scale.",
  alternates: { canonical: "/platforms" },
};

export default function PlatformsPage() {
  return (
    <>
      <PageHero
        eyebrow="Platforms"
        title={<>We help brands grow where <span className="text-[var(--accent-text)]">customers buy.</span></>}
        description="From global marketplaces to fast-growing commerce platforms, MayaVerse builds the strategy, structure, and execution needed to scale with confidence."
        actions={
          <>
            <Link href="/contact" className="btn-primary"><span>Book a Strategy Call</span><ArrowRight className="h-4 w-4" /></Link>
            <Link href="/services" className="btn-secondary"><span>Explore Services</span><ArrowRight className="h-4 w-4" /></Link>
          </>
        }
      />

      <SectionBlock eyebrow="Marketplace expertise" title="One growth partner across major platforms." description="Platform names and logos are used for identification purposes only. No official partnership is implied.">
        <Stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {platformDetails.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href={`/platforms/${p.slug}`} className="group flex h-full flex-col rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-text)]/30 hover:bg-[var(--section)]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt={`${p.name} logo`} className="max-h-8 w-auto max-w-full object-contain" />
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted-foreground)] transition group-hover:border-[var(--accent-text)]/40 group-hover:text-[var(--accent-text)]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <h2 className="mt-6 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{p.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted-foreground)]">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.services.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] text-[var(--foreground-2)]">{s}</span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d8dce6]">
                  <span className="group-hover:text-[var(--foreground)]">Explore {p.name}</span>
                  <span className="h-px w-8 bg-[var(--card)]/20 transition-all duration-300 group-hover:w-12 group-hover:bg-[var(--accent-text)]" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-8 text-xs leading-relaxed text-[var(--muted-foreground)]">
          * Platform names and logos are trademarks of their respective owners and are used here for identification purposes only. MayaVerse Infotech does not claim official partnership or endorsement unless explicitly stated.
        </p>
      </SectionBlock>

      <CtaBand title="Sell smarter across the right platforms." description="We’ll help you choose the right marketplace mix and build a system for sustainable growth." primaryLabel="Get Platform Strategy" secondaryLabel="Talk to Us" secondaryHref="/contact" />
    </>
  );
}
