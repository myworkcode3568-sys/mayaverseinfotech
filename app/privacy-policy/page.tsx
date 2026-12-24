import type { Metadata } from "next";
import { PageHero, SectionBlock } from "@/components/page";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How MayaVerse Infotech collects, uses and protects information shared through this website, including contact form submissions.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How MayaVerse Infotech collects, uses, and protects information shared through this website." />
      <SectionBlock>
        <Reveal>
          <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-[#c2c9d8] sm:text-base">
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Information we collect</h2><p className="mt-3 text-[var(--muted-foreground)]">When you submit our contact form, we may collect your name, business name, email address, phone number, website, service interest, budget range, and project details. We use this information to respond to your enquiry and discuss potential services.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">How we use information</h2><p className="mt-3 text-[var(--muted-foreground)]">We use submitted information to respond to enquiries, evaluate project needs, communicate about services, and improve our business operations. We do not sell your personal information.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Data handling</h2><p className="mt-3 text-[var(--muted-foreground)]">We take reasonable measures to protect information shared with us. Website form submissions may be processed through our hosting and communication systems.</p></div>
            <div><h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Contact</h2><p className="mt-3 text-[var(--muted-foreground)]">For privacy-related questions, contact us at <a className="text-[var(--accent-text)] hover:text-[var(--foreground)]" href={`mailto:${site.email}`}>{site.email}</a>.</p></div>
            <p className="text-xs text-[var(--muted-foreground)]">Last updated: 2026. This page is a general website privacy notice and does not constitute legal advice.</p>
          </div>
        </Reveal>
      </SectionBlock>
    </>
  );
}
