import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { GlowCard } from "@/components/ui";
import SplitText from "@/components/motion/SplitText";
import TiltCard from "@/components/motion/TiltCard";

export const metadata: Metadata = {
  title: "Careers — MayaVerse Infotech",
  description:
    "Join a performance-driven team building leaders, innovators, and growth strategists in the digital ecosystem.",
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

const steps = [
  {
    step: "Step 1",
    title: "Submit Application",
    text: "Send your resume and portfolio for review.",
  },
  {
    step: "Step 2",
    title: "Skill Evaluation",
    text: "Demonstrate your expertise in your domain.",
  },
  {
    step: "Step 3",
    title: "Interview Round",
    text: "Meet the team and discuss your vision.",
  },
  {
    step: "Step 4",
    title: "Offer & Onboarding",
    text: "Welcome aboard — let's grow together.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-1/4 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              Careers
            </span>
            <SplitText
              as="h1"
              text="Build Your Career in the Digital Universe"
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We are building leaders, innovators, and growth strategists in the
              digital ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
              Open Positions
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Current Openings
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Join our performance-driven team and grow with us.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {positions.map((position, i) => (
              <Reveal key={position} scale={0.92} delay={i * 0.05}>
                <TiltCard>
                <GlowCard className="flex h-full items-center gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold">{position}</h3>
                    <div className="mt-1.5 flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> Full-time
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    aria-label={`Apply for ${position}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </GlowCard>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
              How to Apply
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Application Process
            </h2>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {steps.map((item, i) => (
              <Reveal key={item.step} scale={0.92} delay={i * 0.07}>
                <GlowCard className="h-full p-6">
                  <span className="text-xs font-medium tracking-wider text-primary uppercase">
                    {item.step}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-center sm:p-12 lg:p-16">
              <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  Ready to Join Us?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-white sm:text-lg">
                  Apply today and grow with a performance-driven digital growth
                  company.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-shadow hover:shadow-lg hover:shadow-white/25"
                  >
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
