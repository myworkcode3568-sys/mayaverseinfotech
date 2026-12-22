"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section className="section-pad bg-[var(--background)]">
      <div className="container-shell">
        <Reveal>
          <div className="rounded-3xl bg-[#7C3AED] px-8 py-14 text-center sm:px-12 sm:py-16">
            <h2 className="display-section mx-auto max-w-2xl text-balance text-white">Ready to Scale Your Brand?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Let&apos;s turn your digital presence into a revenue powerhouse.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141417] transition-colors hover:bg-[#141417] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                Start Your Growth Journey Today
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 text-sm text-white/75 sm:flex-row sm:gap-6">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> {site.email}
              </a>
              <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden="true" />
              <span>{site.addressShort}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
