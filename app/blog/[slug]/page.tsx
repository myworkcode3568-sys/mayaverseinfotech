import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { FaqList } from "@/components/motion";
import { blogPosts, categoryService, getBlogPost, relatedPosts, type BlogPost } from "@/lib/blog";

const SITE_URL = "https://www.mayaverseinfotech.com";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  // Shortened <title> for very long headlines (on-page H1 stays unchanged).
  const shortTitles: Record<string, string> = {
    "ecommerce-listing-optimization-guide": "E-Commerce Listing Optimization Guide | MayaVerse Infotech",
    "complete-guide-growing-business-online-2027": "Growing Your Business Online in 2027 | MayaVerse Infotech",
  };
  return {
    title: shortTitles[post.slug] ? { absolute: shortTitles[post.slug] } : post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "MayaVerse Infotech",
      locale: "en_IN",
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author.name],
      tags: post.tags,
      images: [{ url: post.image.src, width: 1600, height: 900, alt: post.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image.src],
    },
  };
}

function TocList({ post }: { post: BlogPost }) {
  return (
    <ol className="space-y-1">
      {post.sections.map((section, i) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-[var(--foreground-2)] transition-colors hover:bg-[var(--section)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-[var(--accent-text)]"
          >
            <span className="font-mono text-xs font-bold text-[var(--accent-text)]">0{i + 1}</span>
            <span>{section.heading}</span>
          </a>
        </li>
      ))}
      {post.faqs && post.faqs.length > 0 && (
        <li>
          <a
            href="#faq"
            className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-[var(--foreground-2)] transition-colors hover:bg-[var(--section)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-[var(--accent-text)]"
          >
            <span className="font-mono text-xs font-bold text-[var(--accent-text)]">FAQ</span>
            <span>Frequently asked questions</span>
          </a>
        </li>
      )}
    </ol>
  );
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const service = categoryService[post.category];
  const related = relatedPosts(post);
  const enc = encodeURIComponent;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [post.image.src],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@type": "Organization", name: post.author.name, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "MayaVerse Infotech",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/mayaverse_logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-IN",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const shareLinks = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${enc(post.title)}&url=${enc(url)}` },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${enc(`${post.title} ${url}`)}` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}

      <article className="pt-[120px] sm:pt-[132px]">
        <div className="container-shell">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
                <li>
                  <Link href="/" className="transition-colors hover:text-[var(--foreground)]">Home</Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li>
                  <Link href="/blog" className="transition-colors hover:text-[var(--foreground)]">Blog</Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li aria-current="page" className="max-w-[420px] truncate font-medium text-[var(--foreground)]">{post.title}</li>
              </ol>
            </nav>

            <div className="mx-auto mt-10 max-w-3xl text-center">
              <p className="inline-flex items-center rounded-full bg-[var(--accent-text)]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                {post.category}
              </p>
              <h1 className="mt-6 text-balance font-[family-name:var(--font-sora)] text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                {post.title}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                <p className="flex items-center gap-3 text-left">
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--foreground)] text-sm font-bold text-[var(--background)]">
                    {post.author.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[var(--foreground)]">{post.author.name}</span>
                    <span className="block text-xs text-[var(--muted-foreground)]">{post.author.role}</span>
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <figure className="mx-auto mt-12 max-w-5xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl sm:aspect-[21/9]">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                />
              </div>
            </figure>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-12">
            <aside className="hidden lg:order-1 lg:col-span-3 lg:block" aria-label="Table of contents">
              <div className="sticky top-28 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">On this page</p>
                <TocList post={post} />
              </div>
            </aside>

            <div className="lg:order-2 lg:col-span-9">
              <details className="group rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 lg:hidden">
                <summary className="flex min-h-[44px] cursor-pointer items-center justify-between text-sm font-bold uppercase tracking-[0.14em] text-[var(--foreground)]">
                  On this page
                  <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="mt-2">
                  <TocList post={post} />
                </div>
              </details>

              <div className="mt-10 lg:mt-0">
                {post.sections.map((section, i) => (
                  <Reveal key={section.id} y={14}>
                    <section aria-labelledby={section.id} className={i > 0 ? "mt-14" : ""}>
                      <h2 id={section.id} className="scroll-mt-32 font-[family-name:var(--font-sora)] text-3xl font-bold tracking-[-0.02em] text-[var(--foreground)]">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 32)} className="mt-5 text-[17px] leading-8 text-[var(--foreground-2)]">
                          {paragraph}
                        </p>
                      ))}
                    </section>
                  </Reveal>
                ))}
              </div>

              {post.faqs && post.faqs.length > 0 && (
                <Reveal>
                  <section aria-labelledby="faq" className="mt-14">
                    <h2 id="faq" className="scroll-mt-32 font-[family-name:var(--font-sora)] text-3xl font-bold tracking-[-0.02em] text-[var(--foreground)]">
                      Frequently asked questions
                    </h2>
                    <div className="mt-6 max-w-3xl">
                      <FaqList items={post.faqs} />
                    </div>
                  </section>
                </Reveal>
              )}

              <div className="mt-14 flex flex-wrap gap-2" aria-label="Article tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--foreground-2)]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Share this article</span>
                {shareLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground-2)] transition-colors hover:border-[var(--accent-text)]/60 hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 sm:flex-row sm:items-center sm:p-8">
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] text-base font-bold text-[var(--background)]">
                  {post.author.initials}
                </span>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">{post.author.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    The MayaVerse Infotech team writes practical guides on marketplaces, websites, performance marketing and brand design.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-3xl bg-[var(--section)] p-6 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-text)]">Related service</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)]">{service.label}</h2>
                <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                  Want this applied to your business? Talk to our team about a practical plan built around your goals.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={service.href} className="btn-primary group">
                    <span>Explore this service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Book a Strategy Call
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section-pad border-t border-[var(--line)] bg-[var(--section)]">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Keep reading</p>
                <h2 className="display-section mt-4 text-[var(--foreground)]">Related articles</h2>
              </div>
              <Link href="/blog" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--foreground)]">
                View all articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((rel, i) => (
              <Reveal key={rel.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${rel.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] dark:hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)]"
                >
                  <span className="relative block aspect-[16/9] overflow-hidden">
                    <Image src={rel.image.src} alt={rel.image.alt} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(min-width: 768px) 33vw, 100vw" />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">{rel.category}</span>
                    <span className="mt-3 block text-lg font-bold leading-snug text-[var(--foreground)]">{rel.title}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)]">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
