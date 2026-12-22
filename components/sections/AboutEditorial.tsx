"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function AboutEditorial() {
  return (
    <section className="section-pad bg-[var(--card)]">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">About Us</p>
              <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">
                The internet is &lsquo;Maya&rsquo; — powerful, dynamic, constantly shifting.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                We operate across its entire Verse. At MayaVerse Infotech, we combine creativity, technology, and marketplace intelligence to turn businesses into high-performing digital brands.
              </p>
              <p className="mt-4 text-base font-semibold text-[var(--foreground)] sm:text-lg">
                We don&apos;t work on guesswork. We work on growth metrics.
              </p>
              <Link href="/about" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)]">
                Learn more about us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
                  alt="MayaVerse team workspace"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
