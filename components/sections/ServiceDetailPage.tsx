import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { FaqList } from "@/components/motion";
import type { ServiceDetail } from "@/lib/content";

export default function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const siteUrl = "https://www.mayaverseinfotech.com";
  const serviceUrl = `${siteUrl}/services/${service.slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: serviceUrl,
    provider: { "@id": `${siteUrl}/#organization`, "@type": "Organization", name: "MayaVerse Infotech", url: siteUrl },
    areaServed: ["India", "Worldwide"],
    serviceType: service.title,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
    ],
  };
  const faqJsonLd = service.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}
      <PageHero
        eyebrow={service.eyebrow}
        title={<>{service.heroTitle} <span className="text-[var(--accent-text)]">{service.heroAccent}</span></>}
        description={service.description}
        actions={
          <>
            <Link href="/contact" className="btn-primary"><span>Book a Strategy Call</span><ArrowRight className="h-4 w-4" /></Link>
            <Link href="/services" className="btn-secondary"><span>All Services</span><ArrowRight className="h-4 w-4" /></Link>
          </>
        }
      />

      <SectionBlock eyebrow="What this delivers" title="Built around outcomes that matter." description="A focused service designed to strengthen your digital foundation and support measurable growth.">
        <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {service.outcomes.map((o) => (
            <StaggerItem key={o}>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><CheckCircle2 className="h-5 w-5" /></div>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-[var(--foreground)]">{o}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="What’s included" title="A clear scope, built for execution." description="Everything is structured to move from strategy to action with clarity." className="bg-[var(--section)]">
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {service.deliverables.map((d) => (
            <StaggerItem key={d.title}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <p className="font-[family-name:var(--font-sora)] text-lg font-semibold tracking-[-0.02em] text-[var(--foreground)]">{d.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{d.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="How it works" title="A process designed for momentum." description="Simple, structured, and focused on progress.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {service.process.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <span className="font-[family-name:var(--font-sora)] text-3xl font-bold text-[var(--foreground)] opacity-10">0{i + 1}</span>
                <h3 className="mt-4 font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock eyebrow="FAQs" title="Common questions." description="A few quick answers before we talk." className="bg-[var(--section)]">
        <div className="max-w-4xl">
          <FaqList items={service.faqs} />
        </div>
      </SectionBlock>

      <CtaBand
        title="Let’s build the right growth system for your brand."
        description="Tell us your goals and we’ll recommend the right strategy, scope, and next steps."
        primaryLabel="Book a Strategy Call"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
