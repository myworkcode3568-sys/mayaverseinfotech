import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/page";
import Reveal from "@/components/Reveal";
import { insights } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return insights.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((x) => x.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/insights/${post.slug}` } };
}

const body: Record<string, string[]> = {
  "marketplace-growth-foundations": [
    "Marketplace growth rarely fails because of one big mistake. More often, it stalls because the fundamentals are fragmented — inconsistent listings, unclear catalog structure, weak content, and no operating rhythm.",
    "Before scaling spend or expanding SKUs, fix the basics: make products easy to find, easy to understand, and easy to trust. That means clean titles, structured attributes, strong visuals, and a catalog that can support growth.",
    "The brands that scale sustainably treat marketplaces as systems. They align content, operations, and performance decisions around one goal: profitable visibility.",
  ],
  "website-conversion-essentials": [
    "A website doesn’t need to say everything. It needs to say the right things in the right order. Visitors should quickly understand what you do, who it’s for, and why they should trust you.",
    "Conversion comes from clarity: strong hierarchy, fast load times, focused calls to action, and proof that reduces hesitation. Design and performance work together — not separately.",
    "When your message, UX, and technical foundation align, your website becomes more than a brochure. It becomes a growth asset.",
  ],
  "performance-marketing-without-vanity-metrics": [
    "Clicks and impressions can look impressive, but they don’t always mean growth. Performance marketing works best when it’s tied to business outcomes — qualified leads, purchases, and profitable acquisition.",
    "Start with the right signal: what action actually matters? Then build campaigns, landing experiences, and tracking around that action. This creates feedback you can trust.",
    "The goal isn’t more data. It’s better decisions. When measurement is clear, optimization becomes meaningful.",
  ],
};

export default async function InsightPost({ params }: Props) {
  const { slug } = await params;
  const post = insights.find((x) => x.slug === slug);
  if (!post) notFound();
  const paragraphs = body[post.slug] || [post.excerpt];

  return (
    <>
      <section className="relative overflow-hidden pt-[128px] sm:pt-[140px]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 grid-line-bg opacity-40" />
          <div className="absolute left-[-10%] top-[-10%] h-[30rem] w-[30rem] rounded-full bg-[var(--accent-text)]/16 blur-[130px]" />
        </div>
        <div className="container-shell relative pb-14 sm:pb-18">
          <Reveal>
            <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"><ArrowLeft className="h-4 w-4" /> Back to insights</Link>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
              <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 font-semibold tracking-[0.12em] text-[var(--foreground-2)] uppercase">{post.category}</span>
              <span>{new Date(post.date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="display-hero mt-6 max-w-5xl text-balance text-[var(--foreground)]">{post.title}</h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">{post.excerpt}</p>
          </Reveal>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <Reveal>
            <article className="mx-auto max-w-3xl">
              <div className="space-y-6 text-base leading-relaxed text-[#c2c9d8] sm:text-lg">
                {paragraphs.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
              </div>
              <div className="mt-12 rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8">
                <p className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">Need help with this?</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">MayaVerse helps brands turn strategy into execution across marketplaces, web, marketing, and creative.</p>
                <Link href="/contact" className="btn-primary mt-6"><span>Book a Strategy Call</span><ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Let’s build what’s next." description="A clear strategy and the right execution can change your growth trajectory." />
    </>
  );
}