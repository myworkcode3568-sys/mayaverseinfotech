import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/page";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected work and case studies showing how MayaVerse builds digital systems for growth across marketplaces, websites, marketing and brand design.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Work built to move <span className="text-[var(--accent-text)]">brands forward.</span></>}
        description="A selection of projects and case studies across marketplace growth, web experiences, performance marketing, and brand systems. Each one is built around clarity, craft, and outcomes."
        actions={<Link href="/contact" className="btn-primary"><span>Start a Project</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
      />

      <section className="section-pad">
        <div className="container-shell">
          <PortfolioGrid />
        </div>
      </section>

      <CtaBand title="Want results like these?" description="Let's talk about your goals and build the right digital growth system for your brand." />
    </>
  );
}
