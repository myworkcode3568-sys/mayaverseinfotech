import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const company = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Platforms", "/platforms"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
];

const services = [
  ["E-Commerce Growth", "/services#ecommerce"],
  ["Web Development", "/services#web"],
  ["Digital Marketing", "/services#marketing"],
  ["Creative Design", "/services#creative"],
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/mayaverse_logo.png"
                alt="MayaVerse Infotech"
                width={160}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Where Digital Meets Domination. Empowering businesses to dominate
              the digital universe.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
            >
              Get Started <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {company.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {services.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:mayaverseinfotechofficial@gmail.com"
                className="flex items-start gap-2 text-xs text-muted-foreground hover:text-primary"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="break-all">mayaverseinfotechofficial@gmail.com</span>
              </a>
              <a
                href="tel:+917424992262"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                +91 74249 92262
              </a>
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Udaipur, Rajasthan, India
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 MayaVerse Infotech. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a
              href="https://instagram.com/mayaverseinfotech"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary hover:shadow-lg hover:shadow-primary/5"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/mayaverse-infotech-private-limited/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary hover:shadow-lg hover:shadow-primary/5"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
