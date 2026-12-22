import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/lib/content";

export function generateStaticParams() { return [{ slug: "performance-marketing" }]; }

export async function generateMetadata(): Promise<Metadata> {
  const service = serviceDetails.find((s) => s.slug === "performance-marketing");
  if (!service) return {};
  return { title: service.title, description: service.description, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function Page() {
  const service = serviceDetails.find((s) => s.slug === "performance-marketing");
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
