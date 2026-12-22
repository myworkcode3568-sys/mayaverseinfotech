"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BarChart3, ChevronDown, Globe, Menu, Palette, ShoppingCart, X } from "lucide-react";
import { navItems, services, site } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";

const serviceAnchors: Record<string, string> = {
  "ecommerce-growth": "/services#ecommerce",
  "website-development": "/services#web",
  "performance-marketing": "/services#marketing",
  "creative-brand-design": "/services#creative",
};

const serviceIcons = [ShoppingCart, Globe, BarChart3, Palette];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [mobileOpen]);

  // Hide navbar on scroll down, reveal again on scroll up.
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    if (mobileOpen || megaOpen) {
      setHidden(false);
      lastY.current = window.scrollY;
      return;
    }
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY.current && y > 140) {
        setHidden(true);
      } else if (y < lastY.current) {
        setHidden(false);
      }
      lastY.current = y;
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, megaOpen]);

  const linkCls = (active: boolean) =>
    `inline-flex items-center rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
      active
        ? "bg-[var(--foreground)] font-semibold text-[var(--background)]"
        : "text-[var(--muted-foreground)] hover:bg-[var(--section)] hover:text-[var(--foreground)]"
    }`;

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      inert={hidden || undefined}
      className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur"
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="MayaVerse Infotech home">
          <Image
            src="/mayaverse_logo.png"
            alt="MayaVerse Infotech"
            width={240}
            height={64}
            priority
            className="h-11 w-auto [filter:drop-shadow(0_0_1.5px_rgba(20,20,23,0.45))] lg:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.filter((i) => i.label !== "Contact" && i.label !== "Insights").map((item) => {
            const active = isActive(pathname, item.href);
            if (item.label === "Services") {
              return (
                <div
                  key={item.label}
                  className={`relative flex items-center rounded-full transition-colors ${
                    active ? "bg-[var(--foreground)] font-semibold text-[var(--background)]" : "text-[var(--muted-foreground)] hover:bg-[var(--section)] hover:text-[var(--foreground)]"
                  }`}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link href="/services" className="px-3.5 py-2 text-[15px] font-medium">
                    Services
                  </Link>
                  <button
                    type="button"
                    className="inline-flex h-8 w-6 items-center justify-center opacity-70 transition-opacity hover:opacity-100"
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    aria-label="Toggle services menu"
                    onClick={() => setMegaOpen((v) => !v)}
                    onFocus={() => setMegaOpen(true)}
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed left-1/2 top-[52px] w-[760px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-[0_24px_60px_-20px_rgba(20,20,23,0.35)]">
                        <div className="flex items-center justify-between px-5 py-3">
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Services</p>
                          <Link href="/services" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:text-[var(--foreground)]">
                            View all services
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-4">
                          {services.map((s, i) => {
                            const Icon = serviceIcons[i];
                            const blurb = navItems.find((n) => n.label === "Services")?.children?.[i]?.description ?? s.short;
                            return (
                              <Link
                                key={s.slug}
                                href={serviceAnchors[s.slug]}
                                className="group flex flex-col gap-3 p-5 transition-colors hover:bg-[var(--section)] [&:not(:last-child)]:border-r [&:not(:last-child)]:border-[var(--line)]"
                              >
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-text)]/10 text-[var(--accent-text)] transition-colors group-hover:bg-[var(--accent-text)] group-hover:text-white">
                                  <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold leading-snug text-[var(--foreground)]">{s.title}</span>
                                  <span className="mt-1.5 block text-xs leading-relaxed text-[var(--muted-foreground)]">{blurb}</span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link key={item.href} href={item.href} className={linkCls(active)}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/contact" className="btn-primary hidden !min-h-11 !px-5 !py-2.5 text-sm sm:inline-flex">
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--foreground)] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--line)] bg-[var(--card)] shadow-[0_24px_50px_-24px_rgba(20,20,23,0.3)] lg:hidden"
          >
            <nav className="mx-auto max-h-[calc(100dvh-5rem)] w-full max-w-[1200px] overflow-y-auto px-5 py-4" aria-label="Mobile navigation">
              <div className="flex flex-col">
                {navItems.filter((i) => i.label !== "Insights" && i.label !== "Contact").map((item) => {
                  if (item.label === "Services") {
                    return (
                      <div key={item.label} className="py-1">
                        <div className="flex items-center justify-between">
                          <Link href="/services" className="py-3 text-base font-medium text-[var(--foreground)]">
                            Services
                          </Link>
                          <button
                            type="button"
                            className="inline-flex h-11 w-11 items-center justify-center text-[var(--muted-foreground)]"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-expanded={mobileServicesOpen}
                            aria-label="Toggle services submenu"
                          >
                            <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-1 pb-3 pl-2">
                                <Link href="/services" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[var(--accent-text)]">
                                  All services
                                </Link>
                                {services.map((s) => (
                                  <Link key={s.slug} href={serviceAnchors[s.slug]} className="block rounded-lg px-3 py-2.5 text-sm text-[var(--foreground-2)] hover:bg-[var(--section)]">
                                    {s.title.replace(" & Marketplace Management", "")}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  const active = isActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-xl px-3 py-3 text-base font-medium ${active ? "bg-[var(--section)] font-semibold text-[var(--accent-text)]" : "text-[var(--foreground)]"}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-5 grid gap-3 pb-2">
                <Link href="/contact" className="btn-primary w-full justify-center">
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-center">
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
