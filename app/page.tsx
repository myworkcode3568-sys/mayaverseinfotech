import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Trusted from "@/components/sections/Trusted";
import AboutEditorial from "@/components/sections/AboutEditorial";
import ServicesBento from "@/components/sections/ServicesBento";
import WhyChoose from "@/components/sections/WhyChoose";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import HomeFaq from "@/components/sections/HomeFaq";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "MayaVerse Infotech - Where Digital Meets Domination",
  description:
    "MayaVerse Infotech combines creativity, technology, and marketplace intelligence to turn businesses into high-performing digital brands. E-commerce growth, web development, digital marketing & more.",
  alternates: { canonical: "/" },
};

/**
 * Homepage - clean, informative service-company layout (light system).
 * Hero (image, centred title/punchline, count-ups) → platforms marquee → about →
 * services → why us + mission → selected work → process → compact FAQ → final CTA.
 * Content from the live site, unchanged. Oversized sections trimmed.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Trusted />
      <AboutEditorial />
      <ServicesBento />
      <WhyChoose />
      <PortfolioPreview />
      <ProcessTimeline />
      <HomeFaq />
      <FinalCTA />
    </>
  );
}
