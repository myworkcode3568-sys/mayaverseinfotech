import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal from "@/components/Reveal";
import BlogExplorer, { type BlogCardData } from "@/components/BlogExplorer";
import { blogPosts, readingMinutes, type BlogPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides on e-commerce growth, web development, performance marketing and brand design from the MayaVerse Infotech team.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | MayaVerse Infotech",
    description:
      "Practical guides on e-commerce growth, web development, performance marketing and brand design.",
    url: "https://www.mayaverseinfotech.com/blog",
    siteName: "MayaVerse Infotech",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | MayaVerse Infotech",
    description:
      "Practical guides on e-commerce growth, web development, performance marketing and brand design.",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function toCardData(post: BlogPost): BlogCardData {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    dateLabel: formatDate(post.datePublished),
    readingLabel: `${readingMinutes(post)} min read`,
    image: post.image,
  };
}

export default function BlogPage() {
  const featured = blogPosts.filter((p) => p.featured);
  const cards = blogPosts.map(toCardData);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Ideas for building <span className="text-[var(--accent-text)]">digital growth.</span></>}
        description="Practical thinking on marketplaces, websites, marketing, and the systems behind sustainable growth."
      />

      {featured.length > 0 && (
        <SectionBlock eyebrow="Featured articles" title="Start with these." description="Our most-read guides on the foundations of marketplace, web, marketing and brand growth.">
          <div className="grid gap-6 lg:grid-cols-2">
            {featured.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid h-full overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] dark:hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:grid-cols-2"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden sm:aspect-auto sm:h-full sm:min-h-[220px]">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                      priority={i === 0}
                    />
                  </span>
                  <span className="flex flex-col p-6 sm:p-7">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-text)]">
                      Featured · {post.category}
                    </span>
                    <span className="mt-3 block font-[family-name:var(--font-sora)] text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                      {post.title}
                    </span>
                    <span className="mt-2.5 block flex-1 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</span>
                    <span className="mt-5 flex items-center justify-between gap-3 text-sm text-[var(--muted-foreground)]">
                      <span>
                        {formatDate(post.datePublished)} · {readingMinutes(post)} min read
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)]">
                        Read
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </SectionBlock>
      )}

      <SectionBlock eyebrow="All articles" title="Browse the blog." className="border-t border-[var(--line)] bg-[var(--section)]">
        <BlogExplorer posts={cards} />
      </SectionBlock>

      <CtaBand
        title="Need help applying this to your business?"
        description="We turn strategy into systems - from marketplaces to websites and performance marketing."
        primaryLabel="Book a Strategy Call"
      />
    </>
  );
}
