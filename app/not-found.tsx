import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Not Found | MayaVerse Infotech" },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--card)] text-[var(--foreground)] flex items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-text)] uppercase">404</p>
        <h1 className="mt-5 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-[-0.03em] sm:text-5xl">This page drifted into the Maya.</h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--muted-foreground)]">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/" className="btn-primary"><span>Go Home</span></a>
          <a href="/contact" className="btn-secondary"><span>Contact Us</span></a>
        </div>
        <p className="mt-8 text-xs text-[var(--muted-foreground)]">{site.name}</p>
      </div>
    </main>
  );
}
