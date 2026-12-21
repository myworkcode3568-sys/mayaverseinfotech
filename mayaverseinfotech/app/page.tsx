import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChartColumn,
  Globe,
  Palette,
  Rocket,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Reveal, { AnimatedWord } from "@/components/Reveal";
import { GlowCard, PrimaryLink, SecondaryLink, SectionLabel } from "@/components/ui";

const stats = [
  { value: "50+", label: "Brands Scaled" },
  { value: "6+", label: "Marketplaces" },
  { value: "3x", label: "Avg. Growth" },
  { value: "24/7", label: "Support" },
];

const services = [
  {
    icon: ShoppingCart,
    title: "E-Commerce Domination",
    description:
      "Complete marketplace management — from listing optimization to PPC strategy. Your store sells while you sleep.",
    href: "/services#ecommerce",
  },
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Your digital HQ. Fast, responsive, SEO-optimized websites built to convert visitors into customers.",
    href: "/services#web",
  },
  {
    icon: ChartColumn,
    title: "Digital Marketing",
    description:
      "Performance ads, SEO, social media strategy & funnel development. No vanity metrics — only real results.",
    href: "/services#marketing",
  },
  {
    icon: Palette,
    title: "Creative Power",
    description:
      "Product infographics, brand kits, social media creatives & marketing graphics that convert.",
    href: "/services#creative",
  },
];

const reasons = [
  { icon: Zap, label: "Integrated Digital Ecosystem" },
  { icon: Target, label: "Marketplace Specialists" },
  { icon: TrendingUp, label: "Strategy-First Execution" },
  { icon: Users, label: "Performance-Focused Team" },
  { icon: Rocket, label: "Built for Startups & Scaling Brands" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.03] dark:opacity-[0.07]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-4xl">
            <Reveal y={0} scale={0.9}>
              <SectionLabel>Where Digital Meets Domination</SectionLabel>
            </Reveal>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span>
                {["We", "Don&apos;t", "Just", "Build", "Brands."].map(
                  (word, i) => (
                    <AnimatedWord key={word} delay={i * 0.08}>
                      {word === "Don&apos;t" ? "Don't" : word}
                    </AnimatedWord>
                  )
                )}
              </span>{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                We Scale Them.
              </span>
            </h1>

            <Reveal y={16} delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
                In the vast digital universe, visibility isn&apos;t enough. You
                need strategy. Speed. Precision. Performance. Welcome to
                MayaVerse Infotech — your growth engine.
              </p>
            </Reveal>

            <Reveal y={16} delay={0.3}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <PrimaryLink href="/contact">Let&apos;s Scale</PrimaryLink>
                <SecondaryLink href="/contact">
                  Book a Strategy Call
                </SecondaryLink>
              </div>
            </Reveal>
          </div>

          <Reveal y={30} delay={0.4}>
            <div className="mt-16 grid grid-cols-2 gap-6 sm:mt-20 sm:grid-cols-4 sm:gap-8">
              {stats.map((stat) => (
                <Reveal key={stat.label} scale={0.92}>
                  <GlowCard className="p-4 text-center sm:text-left">
                    <div className="text-3xl font-bold text-primary sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.75rem]">
              The internet is &lsquo;Maya&rsquo; — powerful, dynamic, constantly
              shifting.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We operate across its entire Verse. At MayaVerse Infotech, we
              combine creativity, technology, and marketplace intelligence to
              turn businesses into high-performing digital brands.
            </p>
            <p className="mt-4 text-base font-medium text-primary sm:text-lg">
              We don&apos;t work on guesswork. We work on growth metrics.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="-mt-8 flex justify-end sm:-mt-16">
              <Image
                src="/base_one.png"
                alt="MayaVerse crystal — digital universe visualization"
                width={360}
                height={220}
                className="h-auto w-56 drop-shadow-[0_0_40px_rgba(139,92,246,0.4)] sm:w-72 md:w-80"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                What We Do
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Integrated Digital Growth
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every service connects to one goal — profitable growth. We
                build structured growth systems that turn traffic into revenue.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} scale={0.92} delay={i * 0.08}>
                  <Link href={service.href} className="group block h-full">
                    <GlowCard className="flex h-full flex-col gap-4 p-6 transition-all sm:p-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Learn more <ArrowRight className="h-3 w-3" />
                      </span>
                    </GlowCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <div className="max-w-3xl">
                  <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                    Why Us
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Why MayaVerse?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    We don&apos;t just advise — we implement, manage, and
                    optimize. One partner. Multiple solutions. Measurable growth.
                  </p>
                </div>
              </Reveal>

              <div className="mt-8 space-y-4">
                {reasons.map((reason, i) => {
                  const Icon = reason.icon;
                  return (
                    <Reveal key={reason.label} y={0} delay={i * 0.06}>
                      <GlowCard className="flex items-center gap-3 p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium sm:text-base">
                          {reason.label}
                        </span>
                      </GlowCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <Reveal>
              <div className="flex items-center justify-center">
                <Image
                  src="/base_two.png"
                  alt="MayaVerse digital growth visualization"
                  width={600}
                  height={300}
                  className="h-auto w-full drop-shadow-[0_0_40px_rgba(139,92,246,0.4)]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                Our Mission
              </span>
              <blockquote className="mt-4 text-2xl font-semibold leading-relaxed tracking-tight sm:text-3xl lg:text-4xl">
                To empower businesses to dominate the digital universe with
                clarity, confidence, and consistent growth.
              </blockquote>
            </div>
          </Reveal>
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
                  Ready to scale your brand?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
                  Let&apos;s turn your digital presence into a revenue
                  powerhouse.
                </p>
                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                  <PrimaryLink href="/contact" light>
                    Start Your Growth Journey Today
                  </PrimaryLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
