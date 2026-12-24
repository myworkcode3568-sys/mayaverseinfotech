import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionBlock, CtaBand } from "@/components/page";
import Reveal from "@/components/Reveal";
import BlogExplorer, { type BlogCardData } from "@/components/BlogExplorer";
import { blogPosts, type BlogPost } from "@/lib/blog";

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

function toCardData(post: BlogPost): BlogCardData {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    dateLabel: "",
    readingLabel: "",
    image: post.image,
  };
}

export default function BlogPage() {
  const featured = blogPosts.filter((p) => p.featured);
  const cards = blogPosts.map(toCardData);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "MayaVerse Infotech Blog",
    description:
      "Practical guides on e-commerce growth, web development, performance marketing, brand design and digital business growth.",
    url: "https://www.mayaverseinfotech.com/blog",
    inLanguage: "en-IN",
    publisher: { "@id": "https://www.mayaverseinfotech.com/#organization" },
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `https://www.mayaverseinfotech.com/blog/${p.slug}`,
      datePublished: p.datePublished,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <section className="pt-[132px] sm:pt-[148px]">
        <div className="container-shell">
          <Reveal>
            <p className="eyebrow">Blog</p>
            <h1 className="display-hero mt-5 text-[var(--foreground)]">Our Blog</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              Practical guides on e-commerce growth, web development, performance marketing and brand design.
            </p>
          </Reveal>

          <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20">
            {featured.map((post, i) => (
              <Reveal key={post.slug} y={18}>
                <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-text)]">
                      Featured · {post.category}
                    </p>
                    <h2 className="mt-4 text-balance font-[family-name:var(--font-sora)] text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                      <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-text)]">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="btn-primary group mt-8"
                      aria-label={`Read more: ${post.title}`}
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className={`group relative block overflow-hidden rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-text)] ${i % 2 === 1 ? "lg:order-1" : ""}`}
                    aria-label={`Read more: ${post.title}`}
                    tabIndex={-1}
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        priority={i === 0}
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionBlock eyebrow="Latest Posts" title="Latest Posts" description="Browse guides across e-commerce, web development, performance marketing and brand design." className="mt-20 bg-[var(--section)] sm:mt-24">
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
