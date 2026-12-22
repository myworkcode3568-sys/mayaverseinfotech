import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Briefcase, Globe, Settings, TrendingUp, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, GlowCard } from "@/components/ui";
import SplitText from "@/components/motion/SplitText";
import ParallaxImage from "@/components/motion/ParallaxImage";
import TiltCard from "@/components/motion/TiltCard";

export const metadata: Metadata = {
  title: "About Us — MayaVerse Infotech",
  description:
    "MayaVerse Infotech is built on the idea that the digital world is a Maya — vast, complex, and ever-evolving.",
};

const solutions = [
  {
    icon: TrendingUp,
    title: "E-Commerce & Digital Growth",
    text: "Store setup, marketplace management, listing optimization, performance marketing, and brand scaling.",
  },
  {
    icon: Settings,
    title: "IT & Digital Solutions",
    text: "Web development, automation, technical support, and digital systems.",
  },
  {
    icon: Briefcase,
    title: "BPO & KPO Services",
    text: "Back-office operations, customer support, data management, research services.",
  },
  {
    icon: Globe,
    title: "Business & Financial Consulting",
    text: "Improving operations, financial processes, and decision-making.",
  },
  {
    icon: Wrench,
    title: "Specialized Business Support",
    text: "Including printing consultancy and operational solutions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-1/4 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              About MayaVerse
            </span>
            <SplitText
              as="h1"
              text="The Digital World is a Maya"
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              MayaVerse Infotech is built on the idea that the digital world is a
              Maya — vast, complex, and ever-evolving. The internet today is a
              universe of platforms, technologies, and opportunities.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex justify-center">
              <TiltCard>
                <Image
                  src="/base_three.png"
                  alt="MayaVerse Infotech — navigating the digital verse"
                  width={600}
                  height={340}
                  className="h-auto w-full max-w-2xl drop-shadow-[0_0_40px_rgba(139,92,246,0.4)]"
                />
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Navigating the Digital Verse
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The name &lsquo;Verse&rsquo; represents our ability to navigate,
              connect, and create value across the many layers of the internet.
              We simplify digital complexity for businesses by combining
              technology, strategy, and execution.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We help brands grow, scale, and succeed across e-commerce platforms
              and online ecosystems.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ParallaxImage
            src="/images/office-interior.jpg"
            alt="The MayaVerse studio"
            className="aspect-[16/9] rounded-3xl border border-border"
            amount={12}
            mask
          />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
              What We Do
            </span>
            <SplitText
              as="h2"
              text="Comprehensive Digital Solutions"
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              From e-commerce to consulting, we cover every dimension of digital
              growth.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {solutions.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} scale={0.92} delay={i * 0.06}>
                  <TiltCard>
                    <GlowCard className="flex h-full items-start gap-4 p-6">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.text}
                        </p>
                      </div>
                    </GlowCard>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
              Our Approach
            </span>
            <SplitText
              as="h2"
              text="Strategy Meets Execution"
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We believe businesses grow faster when strategy and execution work
              together.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We don&apos;t just advise — we implement, manage, and optimize.
            </p>
            <p className="mt-4 text-base font-medium text-primary sm:text-lg">
              One partner. Multiple solutions. Measurable growth.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Let's Build Something Great"
        description="Ready to turn your digital presence into a growth engine?"
        primary="Get in Touch"
        secondary="Explore Our Services"
      />
    </>
  );
}
