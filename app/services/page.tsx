import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { services } from "@/lib/site";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "E-commerce growth, website development, performance marketing, and creative brand design - built for profitable scale.",
  alternates: { canonical: "/services" },
};

const details: Record<string, { points: string[]; outcome: string }> = {
  "ecommerce-growth": {
    points: ["Marketplace account support", "Listing SEO & catalog structure", "Performance strategy", "Creative direction for listings"],
    outcome: "Built to turn marketplace visibility into profitable growth.",
  },
  "website-development": {
    points: ["Strategy-led UX/UI", "Responsive development", "SEO-ready foundations", "Conversion-focused journeys"],
    outcome: "A digital HQ that works as hard as your business.",
  },
  "performance-marketing": {
    points: ["Paid growth campaigns", "Funnel strategy", "Analytics & tracking", "Continuous optimization"],
    outcome: "Marketing decisions guided by meaningful signals.",
  },
  "creative-brand-design": {
    points: ["Brand identity systems", "Product & listing creatives", "Campaign assets", "Reusable design templates"],
    outcome: "A brand presence that builds trust and drives action.",
  },
};

// Original live-site anchors for each service section.
const serviceAnchors: Record<string, string> = {
  "ecommerce-growth": "ecommerce",
  "website-development": "web",
  "performance-marketing": "marketing",
  "creative-brand-design": "creative",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>Built for scale. <span className="text-[var(--accent-text)]">Designed for results.</span></>}
        description="Every service connects to one goal: profitable growth. We build structured digital systems that turn attention into revenue."
        actions={
          <>
            <Link href="/contact" className="btn-primary"><span>Book a Strategy Call</span><ArrowRight className="h-4 w-4" /></Link>
            <a href="#ecommerce" className="btn-secondary"><span>Explore Services</span><ArrowRight className="h-4 w-4" /></a>
          </>
        }
      />

      <SectionBlock eyebrow="What we do" title="Four growth levers. One integrated team." description="Choose a focused service or combine them into a complete growth system.">
        <div className="space-y-5">
          {services.map((s, i) => {
            const d = details[s.slug];
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <div id={serviceAnchors[s.slug]} className="scroll-mt-28 grid gap-6 rounded-[1.75rem] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[var(--muted-foreground)] uppercase">0{i + 1} / {s.tag}</p>
                    <h2 className="mt-4 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)] sm:text-3xl">{s.title}</h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">{s.short}</p>
                    <p className="mt-4 text-sm font-semibold text-[var(--accent-text)]">{d.outcome}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link href={s.href} className="btn-primary"><span>Explore Service</span><ArrowRight className="h-4 w-4" /></Link>
                      <Link href="/contact" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[var(--foreground-2)] hover:text-[var(--foreground)]">Get a quote <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--section)] p-5 sm:p-6">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[var(--muted-foreground)] uppercase">What&apos;s included</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {d.points.map((p) => (
                        <div key={p} className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                          <span className="text-sm text-[var(--foreground-2)]">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionBlock>

      <SectionBlock eyebrow="Our process" title="A system, not guesswork." description="A clear four-step framework that keeps strategy and execution aligned." className="bg-[var(--section)]">
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step) => (
            <StaggerItem key={step.step}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <span className="font-[family-name:var(--font-sora)] text-3xl font-bold text-[var(--foreground)] opacity-10">{step.step}</span>
                <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[var(--accent-text)] uppercase">Step {step.step}</p>
                <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <CtaBand title="Not sure what you need?" description="We’ll help you identify the right growth levers for your business and build a practical plan." primaryLabel="Book Free Strategy Call" secondaryLabel="Contact Us" secondaryHref="/contact" />
    </>
  );
}
