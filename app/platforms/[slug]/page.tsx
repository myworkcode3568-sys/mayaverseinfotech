import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { FaqList } from "@/components/motion";
import { platformDetails } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return platformDetails.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = platformDetails.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} Management`, description: p.description, alternates: { canonical: `/platforms/${p.slug}` } };
}

export default async function PlatformDetail({ params }: Props) {
  const { slug } = await params;
  const p = platformDetails.find((x) => x.slug === slug);
  if (!p) notFound();
  const siteUrl = "https://www.mayaverseinfotech.com";
  const platformUrl = `${siteUrl}/platforms/${p.slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Platforms", item: `${siteUrl}/platforms` },
      { "@type": "ListItem", position: 3, name: p.name, item: platformUrl },
    ],
  };
  const faqJsonLd = p.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}
      <PageHero
        eyebrow="Platform"
        title={<>{p.heroTitle.split(" ").slice(0, -1).join(" ")} <span className="text-[var(--accent-text)]">{p.heroTitle.split(" ").slice(-1)}</span></>}
        description={p.description}
        actions={
          <>
            <Link href="/contact" className="btn-primary"><span>Get Platform Strategy</span><ArrowRight className="h-4 w-4" /></Link>
            <Link href="/platforms" className="btn-secondary"><span>All Platforms</span><ArrowRight className="h-4 w-4" /></Link>
          </>
        }
      />

      <SectionBlock eyebrow="What we handle" title={`Built for growth on ${p.name}.`} description="Practical support across the areas that matter most for marketplace performance.">
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {p.services.map((s) => (
            <StaggerItem key={s}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><CheckCircle2 className="h-5 w-5" /></div>
                <p className="mt-4 font-[family-name:var(--font-sora)] text-lg font-semibold text-[var(--foreground)]">{s}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">Structured support designed to improve clarity, consistency, and growth readiness.</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="Why it matters" title="A stronger foundation for marketplace scale." description="The right platform strategy turns complexity into a system you can grow." className="bg-[var(--section)]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {p.benefits.map((b, i) => (
            <Reveal key={b} delay={i * 0.04}>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent-text)] uppercase">0{i + 1}</p>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-[var(--foreground)]">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs leading-relaxed text-[var(--muted-foreground)]">* {p.name} is a trademark of its respective owner. Use here is for identification only; no partnership or endorsement is implied.</p>
      </SectionBlock>

      <SectionBlock eyebrow="FAQs" title="Common questions.">
        <div className="max-w-4xl"><FaqList items={p.faqs} /></div>
      </SectionBlock>

      <CtaBand title={`Ready to grow on ${p.name}?`} description="Let's build a marketplace strategy tailored to your products, goals, and operations." primaryLabel="Book a Strategy Call" secondaryLabel="See All Platforms" secondaryHref="/platforms" />
    </>
  );
}