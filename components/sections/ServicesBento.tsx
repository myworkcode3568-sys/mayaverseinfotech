"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Globe, Palette, ShoppingCart } from "lucide-react";
import Reveal, { Stagger, StaggerItem } from "@/components/Reveal";

const items = [
  {
    href: "/services/ecommerce-growth",
    icon: ShoppingCart,
    title: "E-Commerce Domination",
    description: "Complete marketplace management - from listing optimization to PPC strategy. Your store sells while you sleep.",
  },
  {
    href: "/services/website-development",
    icon: Globe,
    title: "Website Development",
    description: "Your digital HQ. Fast, responsive, SEO-optimized websites built to convert visitors into customers.",
  },
  {
    href: "/services/performance-marketing",
    icon: BarChart3,
    title: "Digital Marketing",
    description: "Performance ads, SEO, social media strategy & funnel development. No vanity metrics - only real results.",
  },
  {
    href: "/services/creative-brand-design",
    icon: Palette,
    title: "Creative Power",
    description: "Product infographics, brand kits, social media creatives & marketing graphics that convert.",
  },
];

export default function ServicesBento() {
  return (
    <section className="section-pad bg-[var(--section)]" id="services">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">What We Do</p>
            <h2 className="display-section mt-4 text-balance text-[var(--foreground)]">Integrated Digital Growth</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              Every service connects to one goal - profitable growth. We build structured growth systems that turn traffic into revenue.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.href}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-text)]/40 hover:shadow-[0_16px_40px_-20px_rgba(20,20,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-text)] dark:hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-text)]/10 text-[var(--accent-text)] transition-colors group-hover:bg-[var(--accent-text)] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[var(--foreground)]">{item.title}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[var(--muted-foreground)]">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)]">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal delay={0.08}>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn-secondary">
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
