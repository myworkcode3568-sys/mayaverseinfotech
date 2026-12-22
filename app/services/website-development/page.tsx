import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";
import { serviceDetails } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "website-development" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const service = serviceDetails.find((s) => s.slug === "website-development");
  if (!service) return {};
  return { title: service.title, description: service.description, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function Page() {
  const service = serviceDetails.find((s) => s.slug === "website-development");
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
