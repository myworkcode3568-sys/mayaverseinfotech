import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, GlowCard, PrimaryLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services — MayaVerse Infotech",
  description:
    "E-commerce growth, web development, performance marketing and creative design built for profitable scale.",
};

const serviceBlocks = [
  {
    id: "ecommerce",
    title: "E-Commerce Growth & Marketplace Management",
    tagline: "More visibility. Higher conversions. Profitable scaling.",
    cta: "Request Marketplace Audit",
    items: [
      "Account Setup & Compliance",
      "SEO Listing Optimization",
      "PPC Campaign Management",
      "Inventory Monitoring",
      "Brand Registry Support",
      "Expansion Strategy",
    ],
  },
  {
    id: "web",
    title: "Website Development",
    tagline: "Websites that convert visitors into customers.",
    cta: "Start Your Website Project",
    items: [
      "Shopify Stores",
      "E-commerce Websites",
      "Corporate Websites",
      "Landing Pages",
      "Mobile Optimized",
      "SEO Ready",
      "Fast Loading",
      "Analytics Integrated",
    ],
  },
  {
    id: "marketing",
    title: "Performance Marketing",
    tagline: "No vanity metrics. Only measurable ROI.",
    cta: "Get Growth Strategy",
    items: [
      "Paid Advertising (Meta, Google, Marketplace)",
      "PPC Optimization",
      "SEO",
      "Social Media Strategy",
      "Funnel Development",
    ],
  },
  {
    id: "creative",
    title: "Creative & Brand Design",
    tagline: "Stronger brand presence. Higher trust. Better conversions.",
    cta: "Upgrade Your Brand",
    items: [
      "Product Infographics",
      "Social Media Creatives",
      "Brand Identity",
      "Marketing Graphics",
      "Listing Images",
    ],
  },
];

const process = [
  {
    step: "Step 1",
    title: "Audit & Strategy",
    text: "Deep-dive into your current digital presence and map a growth plan.",
  },
  {
    step: "Step 2",
    title: "Optimization & Setup",
    text: "Implement systems, optimize listings, and prepare for launch.",
  },
  {
    step: "Step 3",
    title: "Launch & Execute",
    text: "Go live with campaigns, content, and conversion systems.",
  },
  {
    step: "Step 4",
    title: "Monitor & Scale",
    text: "Track performance, optimize continuously, and scale what works.",
  },
];

const advantages = [
  "Integrated Digital Ecosystem",
  "Marketplace Specialists",
  "Performance-Focused Execution",
  "Startup Agility + Strategic Thinking",
  "Long-Term Growth Partnerships",
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-1/3 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              Our Services
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Built for Scale. Designed for Results.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              At MayaVerse Infotech, every service connects to one goal —
              profitable growth. We build structured growth systems that turn
              traffic into revenue.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PrimaryLink href="/contact">Book Free Strategy Call</PrimaryLink>
              <Link
                href="#ecommerce"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {serviceBlocks.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className="scroll-mt-20 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className="max-w-xl">
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                    {service.tagline}
                  </p>
                  <div className="mt-6">
                    <PrimaryLink href="/contact">{service.cta}</PrimaryLink>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <GlowCard className="p-6 sm:p-8">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background/50 p-3 text-sm font-medium"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                Our Process
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                We Implement Systems — Not Experiments
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                A proven 4-step framework that delivers consistent, scalable
                results.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {process.map((item, i) => (
              <Reveal key={item.step} scale={0.92} delay={i * 0.07}>
                <GlowCard className="h-full p-6 text-center">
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
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                Advantages
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Why Choose Us
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {advantages.map((item, i) => (
              <Reveal key={item} y={0} delay={i * 0.06}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm font-medium">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
