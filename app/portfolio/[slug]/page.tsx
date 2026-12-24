import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBand } from "@/components/page";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return caseStudies.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.title} | Case Study`, description: c.summary, alternates: { canonical: `/portfolio/${c.slug}` } };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];

  const siteUrl = "https://www.mayaverseinfotech.com";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${siteUrl}/portfolio` },
      { "@type": "ListItem", position: 3, name: c.title, item: `${siteUrl}/portfolio/${c.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <section className="relative overflow-hidden pt-[128px] sm:pt-[140px]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 grid-line-bg opacity-40" />
          <div className="absolute left-[-10%] top-[-10%] h-[30rem] w-[30rem] rounded-full bg-[var(--accent-text)]/16 blur-[130px]" />
          <div className="absolute right-[-5%] top-[10%] h-[24rem] w-[24rem] rounded-full bg-[var(--accent-text)]/10 blur-[120px]" />
        </div>
        <div className="container-shell relative pb-12 sm:pb-16">
          <Reveal>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
            <p className="eyebrow mt-8">{c.category} case study</p>
            <h1 className="display-hero mt-6 max-w-5xl text-balance text-[var(--foreground)]">{c.title}</h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">{c.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-xs text-[var(--foreground-2)]">Client: {c.client}</span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-xs text-[var(--foreground-2)]">Focus: {c.category}</span>
            </div>
          </Reveal>
        </div>
        <div className="container-shell relative pb-10">
          <Reveal delay={0.05}>
            <div className="relative aspect-[16/8] overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--card)]">
              <Image src={c.image} alt={c.title} fill className="object-cover" priority sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6 lg:sticky lg:top-28">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[var(--muted-foreground)] uppercase">Project overview</p>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div><dt className="text-[var(--muted-foreground)]">Client</dt><dd className="mt-1 text-[var(--foreground)]">{c.client}</dd></div>
                    <div><dt className="text-[var(--muted-foreground)]">Category</dt><dd className="mt-1 text-[var(--foreground)]">{c.category}</dd></div>
                    <div><dt className="text-[var(--muted-foreground)]">Deliverables</dt><dd className="mt-2 flex flex-wrap gap-2">{c.deliverables.map((d) => <span key={d} className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] text-[var(--foreground-2)]">{d}</span>)}</dd></div>
                  </dl>
                  {c.outcomeNote ? <p className="mt-6 pt-4 text-xs leading-relaxed text-[var(--muted-foreground)]">{c.outcomeNote}</p> : null}
                </div>
              </Reveal>
            </div>
            <div className="space-y-10 lg:col-span-8">
              <Reveal><div><p className="eyebrow">The challenge</p><h2 className="mt-4 font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">What needed to change.</h2><p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">{c.challenge}</p></div></Reveal>
              <Reveal delay={0.04}><div className="pt-10"><p className="eyebrow">Strategy</p><h2 className="mt-4 font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">The plan.</h2><ul className="mt-5 space-y-3">{c.strategy.map((s) => <li key={s} className="flex gap-3 text-sm leading-relaxed text-[var(--foreground-2)]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />{s}</li>)}</ul></div></Reveal>
              <Reveal delay={0.06}><div className="pt-10"><p className="eyebrow">Execution</p><h2 className="mt-4 font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">What we built.</h2><ul className="mt-5 space-y-3">{c.execution.map((s) => <li key={s} className="flex gap-3 text-sm leading-relaxed text-[var(--foreground-2)]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />{s}</li>)}</ul></div></Reveal>
              <Reveal delay={0.08}><div className="pt-10"><p className="eyebrow">Outcomes</p><h2 className="mt-4 font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">What changed.</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{c.outcomes.map((o) => <div key={o} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"><p className="text-sm leading-relaxed text-[#e4e7ee]">{o}</p></div>)}</div></div></Reveal>
              <div className="pt-10">
                <Link href={`/portfolio/${next.slug}`} className="group inline-flex items-center gap-3 text-sm font-semibold text-[var(--foreground-2)] hover:text-[var(--foreground)]">
                  Next case study: <span className="text-[var(--accent-text)]">{next.title}</span> <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Want a similar growth system?" description="Let’s talk about your goals and build a practical plan around them." />
    </>
  );
}