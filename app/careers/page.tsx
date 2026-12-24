import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Clock, MapPin, Sparkles } from "lucide-react";
import { PageHero, SectionBlock, CtaBand } from "@/components/page";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join MayaVerse Infotech and build your career in the digital growth ecosystem - current openings across e-commerce, marketing, web and operations.",
  alternates: { canonical: "/careers" },
};

const positions = [
  "E-Commerce Executive",
  "Advertisement Executive",
  "Catalogue / Listing Executive",
  "Shopify Web Developer",
  "Digital Marketing Executive",
  "Business Development Executive",
  "Back Office Executive",
  "Telecaller",
];

const perks = [
  { title: "Real impact", text: "Work on meaningful projects that help businesses grow." },
  { title: "Learning culture", text: "Sharpen your skills across modern digital disciplines." },
  { title: "Growth mindset", text: "We value ownership, curiosity, and performance." },
  { title: "Collaborative team", text: "Work with people who care about quality and outcomes." },
];

const steps = [
  { step: "01", title: "Apply", text: "Send your resume and tell us the role you’re interested in." },
  { step: "02", title: "Evaluation", text: "We review your skills and fit for the role." },
  { step: "03", title: "Interview", text: "A conversation about your experience, goals, and approach." },
  { step: "04", title: "Onboarding", text: "If it’s a match, we’ll welcome you to the team." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build your career in the <span className="text-[var(--accent-text)]">digital universe.</span></>}
        description="We’re building a team of thinkers, makers, and growth strategists. If you care about quality work and real outcomes, you’ll fit right in."
        actions={<a href={`mailto:${site.email}?subject=Career%20Application%20-%20MayaVerse%20Infotech`} className="btn-primary"><span>Apply Now</span><ArrowRight className="h-4 w-4" /></a>}
      />

      <SectionBlock eyebrow="Why work here" title="A place to grow." description="We’re a performance-driven team building practical digital systems for ambitious brands.">
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {perks.map((p) => (
            <StaggerItem key={p.title}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[var(--accent-text)]"><Sparkles className="h-5 w-5" /></div>
                <h3 className="mt-4 font-[family-name:var(--font-sora)] text-lg font-semibold text-[var(--foreground)]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">{p.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="Open positions" title="Current openings." description="Don’t see the perfect role? Send your profile anyway - we’re always open to great talent." className="bg-[var(--section)]">
        <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {positions.map((position) => (
            <StaggerItem key={position}>
              <div className="flex h-full items-center gap-4 rounded-[1.25rem] border border-[var(--line)] bg-[var(--card)] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-text)]/12 text-[#7DD3FC]"><Briefcase className="h-5 w-5" /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-[var(--foreground)]">{position}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />Full-time</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Udaipur / On-site</span>
                  </div>
                </div>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${position}`)}`} aria-label={`Apply for ${position}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted-foreground)] transition hover:border-[var(--accent-text)]/40 hover:text-[var(--accent-text)]">
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionBlock>

      <SectionBlock eyebrow="How to apply" title="Simple process." description="Apply by email with your resume and the role you’re interested in.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.04}>
              <div className="h-full rounded-[1.5rem] border border-[var(--line)] bg-[var(--card)] p-6">
                <span className="font-[family-name:var(--font-sora)] text-3xl font-bold text-[var(--foreground)] opacity-10">{s.step}</span>
                <h3 className="mt-4 font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--foreground)]">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card)]/50 p-6">
          <p className="text-sm text-[var(--foreground-2)]">Send your application to <a className="text-[var(--accent-text)] hover:text-[var(--foreground)]" href={`mailto:${site.email}?subject=Career%20Application%20-%20MayaVerse%20Infotech`}>{site.email}</a> with your resume and portfolio.</p>
        </div>
      </SectionBlock>

      <CtaBand title="Ready to grow with us?" description="Bring your skills, curiosity, and drive. Let’s build meaningful work together." primaryLabel="Apply by Email" primaryHref={`mailto:${site.email}?subject=Career%20Application%20-%20MayaVerse%20Infotech`} secondaryLabel="Contact Us" secondaryHref="/contact" />
    </>
  );
}
