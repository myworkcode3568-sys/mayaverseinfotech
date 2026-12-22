import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical perspectives on e-commerce growth, websites, performance marketing, and digital strategy.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={<>Ideas for building <span className="text-[var(--accent-text)]">digital growth.</span></>}
        description="Practical thinking on marketplaces, websites, marketing, and the systems behind sustainable growth."
        align="center"
      />
      <section className="section-pad">
        <div className="container-shell">
          <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {insights.map((post) => (
              <StaggerItem key={post.slug}>
                <Link href={`/insights/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-text)]/30 hover:bg-[var(--section)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={post.image} alt={post.title} fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="(min-width:1280px) 32vw, (min-width:768px) 50vw, 100vw" />
                    <div className="absolute left-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-black/55 text-white backdrop-blur-md">
                      <span className="text-base font-bold leading-none">{new Date(post.date).getDate().toString().padStart(2, "0")}</span>
                      <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">{new Date(post.date).toLocaleDateString("en-IN", { month: "short" })}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[var(--foreground-2)] uppercase">{post.category}</span>
                    <span className="text-xs text-[var(--muted-foreground)]">{post.readTime}</span>
                  </div>
                  <p className="mt-6 text-xs text-[var(--muted-foreground)]">{new Date(post.date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
                  <h2 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)] group-hover:text-[var(--foreground)]">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</p>
                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground-2)] transition group-hover:text-[var(--accent-text)]">Read article <ArrowRight className="h-4 w-4" /></div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand title="Need help applying this to your business?" description="We turn strategy into systems - from marketplaces to websites and performance marketing." />
    </>
  );
}
