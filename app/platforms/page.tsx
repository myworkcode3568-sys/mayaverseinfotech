import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, GlowCard } from "@/components/ui";
import SplitText from "@/components/motion/SplitText";
import TiltCard from "@/components/motion/TiltCard";

export const metadata: Metadata = {
  title: "Platforms — MayaVerse Infotech",
  description:
    "We build, optimize, and scale brands across the world's most powerful e-commerce platforms.",
};

const platforms = [
  {
    name: "Amazon",
    logo: "/amazon_dark.svg",
    text: "The world's largest marketplace. We maximize your visibility, conversions, and profitability on Amazon.",
    items: [
      "Account Management",
      "PPC Optimization",
      "Listing SEO",
      "Brand Registry",
      "International Expansion",
    ],
  },
  {
    name: "Etsy",
    logo: "/Etsy.png",
    text: "Stand out in the handmade and vintage marketplace with optimized listings and strategic branding.",
    items: [
      "Keyword Optimization",
      "Store Branding",
      "Conversion Optimization",
      "Ad Strategy",
    ],
  },
  {
    name: "Walmart Marketplace",
    logo: "/walmart.svg",
    text: "Tap into Walmart's growing online ecosystem with compliant, optimized product listings.",
    items: [
      "Marketplace Onboarding",
      "Listing Optimization",
      "Compliance Management",
      "Performance Strategy",
    ],
  },
  {
    name: "eBay",
    logo: "/ebay.svg",
    text: "Global reach with smart listing strategies and optimized shipping for maximum sales.",
    items: [
      "Store Setup",
      "Listing Strategy",
      "Global Shipping Optimization",
      "Sales Monitoring",
    ],
  },
  {
    name: "Meesho",
    logo: "/meesho.svg",
    text: "India's fastest-growing social commerce platform. We help you capture this massive market.",
    items: [
      "Catalog Management",
      "Competitive Pricing Strategy",
      "Ad Optimization",
      "Sales Growth Systems",
    ],
  },
  {
    name: "Flipkart",
    logo: "/flipkart.svg",
    text: "Dominate India's leading e-commerce platform with data-driven optimization.",
    items: [
      "Seller Account Setup",
      "Listing SEO",
      "Sponsored Ads",
      "Performance Tracking",
    ],
  },
];

export default function PlatformsPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-1/3 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              Platforms
            </span>
            <SplitText
              as="h1"
              text="Platforms We Scale On"
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We build, optimize, and scale brands across the world&apos;s most
              powerful e-commerce platforms.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, i) => (
              <Reveal key={platform.name} scale={0.92} delay={i * 0.06}>
                <TiltCard>
                <GlowCard className="flex h-full flex-col p-6">
                  <div className="flex h-12 items-center">
                    {platform.logo.endsWith(".svg") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={platform.logo}
                        alt={`${platform.name} logo`}
                        className="h-10 w-auto object-contain object-left"
                      />
                    ) : (
                      <Image
                        src={platform.logo}
                        alt={`${platform.name} logo`}
                        width={96}
                        height={48}
                        className="h-10 w-auto object-contain object-left"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{platform.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {platform.text}
                  </p>
                  <div className="mt-5 space-y-2.5 flex-1">
                    {platform.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </GlowCard>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Sell on Any Platform"
        description="Whether it's Amazon, Flipkart, or Etsy — we know how to make your brand win."
        primary="Get Platform Strategy"
        secondary="Explore Our Services"
      />
    </>
  );
}
