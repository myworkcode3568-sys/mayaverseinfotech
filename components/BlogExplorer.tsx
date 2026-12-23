"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import Reveal from "@/components/Reveal";
import { blogCategories } from "@/lib/blog";

export interface BlogCardData {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  dateLabel: string;
  readingLabel: string;
  image: { src: string; alt: string };
}

export default function BlogExplorer({ posts }: { posts: BlogCardData[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce search input (300ms) so filtering runs only when typing pauses.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const visible = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    return posts.filter((p) => {
      const inCategory = category === "All" || p.category === category;
      if (!inCategory) return false;
      if (!q) return true;
      return [p.title, p.excerpt, p.category, ...p.tags].join(" ").toLowerCase().includes(q);
    });
  }, [posts, category, debouncedQuery]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
          {["All", ...blogCategories].map((c) => {
            const isActive = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] ${
                  isActive
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "border border-[var(--line)] bg-[var(--card)] text-[var(--foreground-2)] hover:border-[var(--accent-text)]/50 hover:text-[var(--foreground)]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="field !pl-11"
            aria-label="Search articles"
          />
        </label>
      </div>

      <p className="mt-5 text-sm text-[var(--muted-foreground)]" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "article" : "articles"}
        {category !== "All" ? ` in ${category}` : ""}
        {debouncedQuery ? ` matching “${debouncedQuery}”` : ""}
      </p>

      {visible.length > 0 ? (
        <div key={`${category}-${debouncedQuery}`} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((post, i) => (
            <Reveal key={post.slug} delay={Math.min(i * 0.05, 0.2)}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] dark:hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)]"
              >
                <span className="relative block aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-text)]">{post.category}</span>
                  <span className="mt-3 block font-[family-name:var(--font-sora)] text-lg font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                    {post.title}
                  </span>
                  <span className="mt-2.5 line-clamp-3 block flex-1 text-sm leading-relaxed text-[var(--muted-foreground)]">{post.excerpt}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)]">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-[var(--line)] bg-[var(--card)] px-6 py-14 text-center">
          <p className="text-lg font-semibold text-[var(--foreground)]">No articles found</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted-foreground)]">
            Try a different search term or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDebouncedQuery("");
              setCategory("All");
            }}
            className="btn-secondary mt-6 !min-h-11"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
