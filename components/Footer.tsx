import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { platforms, services, site } from "@/lib/site";

const company = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const resources = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

export default function Footer() {
  return (
    <footer className="bg-[#141417] text-[#a1a1aa]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="MayaVerse Infotech home">
              <Image src="/mayaverse_logo.png" alt="MayaVerse Infotech" width={180} height={48} className="h-9 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              Where Digital Meets Domination. Empowering businesses to dominate the digital universe.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#141417] transition-colors hover:bg-[#0E7FD6] hover:text-white"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <div className="mt-6 flex items-center gap-3">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-4 text-sm font-medium text-[#d4d4d8] transition hover:border-white/40 hover:text-white" aria-label="Instagram">
                Instagram
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-4 text-sm font-medium text-[#d4d4d8] transition hover:border-white/40 hover:text-white" aria-label="LinkedIn">
                LinkedIn
              </a>
            </div>
          </div>

          <nav aria-label="Company">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">Company</h3>
            <ul className="mt-5 space-y-3">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services and platforms">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className="text-[15px] transition-colors hover:text-white">
                    {s.title.replace(" & Marketplace Management", "")}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-white">Platforms</h3>
            <ul className="mt-5 space-y-3">
              {platforms.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className="text-[15px] transition-colors hover:text-white">{p.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition-colors hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 transition-colors hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>{site.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <span>{site.addressShort}</span>
              </li>
            </ul>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-white">Resources</h3>
            <ul className="mt-5 space-y-3">
              {resources.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Where Digital Meets Domination.</p>
        </div>
      </div>
    </footer>
  );
}
