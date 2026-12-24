import type { Metadata } from "next";
import { PageHero, SectionBlock } from "@/components/page";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions for using the MayaVerse Infotech website, including intellectual property and service information.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="The basic terms governing use of the MayaVerse Infotech website." />
      <SectionBlock>
        <Reveal>
          <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-[#c2c9d8] sm:text-base">
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Website use</h2><p className="mt-3 text-[var(--muted-foreground)]">This website is provided for general information about MayaVerse Infotech and its services. By using this site, you agree to use it lawfully and respectfully.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Intellectual property</h2><p className="mt-3 text-[var(--muted-foreground)]">Website content, branding, design, and materials are owned by MayaVerse Infotech unless otherwise stated. Third-party trademarks and logos belong to their respective owners and are used for identification purposes only.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">No guarantees</h2><p className="mt-3 text-[var(--muted-foreground)]">Any examples, case studies, or illustrative metrics on this website are provided for informational purposes. Business results vary based on many factors and no specific outcomes are guaranteed.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Contact</h2><p className="mt-3 text-[var(--muted-foreground)]">For questions about these terms, contact <a className="text-[var(--accent-text)] hover:text-[var(--foreground)]" href={`mailto:${site.email}`}>{site.email}</a>.</p></div>
            <p className="text-xs text-[var(--muted-foreground)]">Last updated: 2026. This page is a general website notice and does not constitute legal advice.</p>
          </div>
        </Reveal>
      </SectionBlock>
    </>
  );
}
