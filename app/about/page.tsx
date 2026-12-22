import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "MayaVerse Infotech is a digital growth agency helping ambitious brands build, optimize, and scale across the digital ecosystem.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Clarity over noise", text: "We simplify complexity into focused strategy and clean execution." },
  { title: "Performance with purpose", text: "Every decision should connect to meaningful business outcomes." },
  { title: "Craft matters", text: "Design, technology, and communication should feel premium and intentional." },
  { title: "Partnership mindset", text: "We work as a growth partner, not just a service vendor." },
];

const capabilities = [
  "E-commerce & marketplace growth",
  "Website design & development",
  "Performance marketing strategy",
  "Brand & creative systems",
  "Cross-channel digital execution",
  "Long-term growth support",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MayaVerse"
        title={<>We help brands navigate the <span className="text-[var(--accent-text)]">digital Maya.</span></>}
        description="The digital world is vast, noisy, and constantly changing. MayaVerse Infotech exists to bring clarity — connecting strategy, technology, creative, and execution into one growth system."
        actions={<><Link href="/contact" className="btn-primary"><span>Work With Us</span><ArrowRight className="h-4 w-4" /></Link><Link href="/services" className="btn-secondary"><span>Explore Services</span><ArrowRight className="h-4 w-4" /></Link></>}
      />

      <SectionBlock eyebrow="Our story" title="Built for the new digital reality." description="Businesses don’t need more disconnected services. They need a partner who can see the whole picture.">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--card)]">
              <div className="relative aspect-[4/5]">
                <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop" alt="MayaVerse team planning strategy together" fill className="object-cover" sizes="(min-width:1024px) 40vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="absolute bottom-5 left-5 rounded-xl border border-[var(--line)] bg-black/45 px-4 py-3 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">The philosophy</p>
                <p className="mt-1 text-sm font-medium text-white">Navigate the digital Maya.</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="space-y-5 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              <p><span className="text-[var(--foreground)] font-medium">MayaVerse Infotech</span> was built on a simple idea: the digital world is a kind of Maya — vast, complex, and full of opportunity. The “Verse” represents our ability to navigate that universe and create value across its many layers.</p>
              <p>We combine marketplace expertise, web technology, performance marketing, and creative design to help businesses grow with structure and confidence. Instead of scattered tactics, we build connected systems.</p>
              <p>Based in {site.addressShort}, we work with ambitious brands that want more than a vendor — they want a growth partner.</p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c} className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                  <span className="text-sm text-[var(--foreground-2)]">{c}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </SectionBlock>

      <SectionBlock eyebrow="What we believe" title="Principles that shape our work." className="bg-[var(--section)]">
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {values.map((v, i) => (
            <StaggerItem key={v.title}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <span className="font-[family-name:var(--font-sora)] text-2xl font-bold text-[var(--foreground)] opacity-10">0{i + 1}</span>
                <h3 className="mt-4 font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{v.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="Why MayaVerse" title="Strategy, execution, and growth — under one roof.">
        <Reveal>
          <div className="grid gap-6 rounded-[1.75rem] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">The problem we solve</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">Most businesses juggle multiple vendors — one for ads, one for web, one for marketplace, one for design. The result is noise, inconsistency, and slow growth.</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Our answer</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">MayaVerse brings the core digital growth levers together. We align strategy and execution so every move supports the bigger picture — measurable, sustainable growth.</p>
            </div>
          </div>
        </Reveal>
      </SectionBlock>

      <CtaBand title="Let’s build something that grows." description="If you’re looking for a digital partner who thinks in systems and executes with care, we’d love to talk." primaryLabel="Contact Us" secondaryLabel="See Our Work" secondaryHref="/portfolio" />
    </>
  );
}
