import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { PageHero, SectionBlock } from "@/components/page";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Let’s build your growth story. Contact MayaVerse Infotech for marketplace growth, web development, performance marketing, and brand design.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={<>Let’s build your <span className="text-[var(--accent-text)]">growth story.</span></>}
        description="Every successful brand starts with a conversation. Tell us your goals - we’ll help you map the right digital growth system."
      />

      <SectionBlock className="bg-[var(--section)]">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-10">
          <Reveal>
            <div className="rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
              <p className="eyebrow">Send an enquiry</p>
              <h2 className="mt-4 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)] sm:text-3xl">Tell us about your project</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">Fill out the form and we’ll get back within 24 business hours.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--card)] p-6 shadow-sm sm:p-7">
                <p className="eyebrow">Contact details</p>
                <h2 className="mt-4 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Reach out directly</h2>
                <div className="mt-6 space-y-4">
                  <a href={`mailto:${site.email}`} className="flex min-w-0 items-start gap-4 rounded-2xl border border-[var(--line)] bg-[var(--section)] p-4 transition hover:border-[var(--accent-text)]/60">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><Mail className="h-5 w-5" /></div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">Email</p>
                      <p className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">{site.email}</p>
                    </div>
                  </a>
                  <a href={site.phoneHref} className="flex min-w-0 items-start gap-4 rounded-2xl border border-[var(--line)] bg-[var(--section)] p-4 transition hover:border-[var(--accent-text)]/60">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><Phone className="h-5 w-5" /></div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">Phone</p>
                      <p className="mt-1 text-sm font-medium text-[var(--foreground)]">{site.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 rounded-2xl border border-[var(--line)] bg-[var(--section)] p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><MapPin className="h-5 w-5" /></div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">Office</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">{site.addressLines.join(", ")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-2xl border border-[var(--line)] bg-[var(--section)] p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><Clock className="h-5 w-5" /></div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">Response time</p>
                      <p className="mt-1 text-sm text-[var(--foreground-2)]">We typically respond within 24 business hours.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--card)] p-6 shadow-sm">
                <p className="text-sm font-semibold text-[var(--foreground)]">Prefer a quick chat?</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">Message us on WhatsApp or connect on social.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary !min-h-11 !px-4 !py-2.5 text-sm"><MessageCircle className="h-4 w-4" />WhatsApp</a>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--foreground-2)] hover:bg-[var(--section)] hover:text-[var(--foreground)]">Instagram <ArrowRight className="h-4 w-4" /></a>
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--foreground-2)] hover:bg-[var(--section)] hover:text-[var(--foreground)]">LinkedIn <ArrowRight className="h-4 w-4" /></a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionBlock>
    </>
  );
}
