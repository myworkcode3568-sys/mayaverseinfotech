"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BarChart3, Briefcase, ChevronDown, Globe, Home, LayoutGrid, Mail, Menu, MessageCircle, Palette, Phone, ShoppingCart, X } from "lucide-react";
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
    // Hide-on-scroll is desktop-only; the header always stays visible on
    // mobile/tablet so navigation is always reachable there.
    const mq = window.matchMedia("(max-width: 1023px)");
    const onBreakpoint = () => {
      if (mq.matches) {
        setHidden(false);
        lastY.current = window.scrollY;
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (mq.matches) {
        setHidden(false);
        lastY.current = y;
        return;
      }
      if (y > lastY.current && y > 140) {
        setHidden(true);
      } else if (y < lastY.current) {
        setHidden(false);
      }
      lastY.current = y;
    };
    onBreakpoint();
    mq.addEventListener("change", onBreakpoint);
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", onBreakpoint);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen, megaOpen]);

  const linkCls = (active: boolean) =>
    `inline-flex items-center rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
      active
        ? "bg-[var(--foreground)] font-semibold text-[var(--background)]"
        : "text-[var(--muted-foreground)] hover:bg-[var(--section)] hover:text-[var(--foreground)]"
    }`;

  const bottomItems = [
    { label: "Home", href: "/", icon: Home, active: pathname === "/" },
    { label: "Services", href: "/services", icon: LayoutGrid, active: pathname.startsWith("/services") },
    { label: "Portfolio", href: "/portfolio", icon: Briefcase, active: pathname.startsWith("/portfolio") },
    { label: "Contact", href: "/contact", icon: Phone, active: pathname.startsWith("/contact") },
  ];

  return (
    <>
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
          {navItems.filter((i) => i.label !== "Insights").map((item) => {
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
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--foreground)] lg:hidden"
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
            className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-hidden bg-[var(--background)] lg:hidden"
          >
            <nav className="mx-auto flex h-full w-full max-w-[1200px] flex-col px-5 pb-6 pt-2" aria-label="Mobile navigation">
              <div className="flex flex-1 flex-col justify-center">
                {navItems.filter((i) => i.label !== "Insights").map((item) => {
                  if (item.label === "Services") {
                    return (
                      <div key={item.label} className="py-1">
                        <div className="flex items-center justify-between gap-2">
                          <Link href="/services" onClick={() => setMobileOpen(false)} className="flex min-h-[48px] flex-1 items-center px-3 text-[20px] font-semibold tracking-tight text-[var(--foreground)]">
                            Services
                          </Link>
                          <button
                            type="button"
                            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--foreground-2)]"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-expanded={mobileServicesOpen}
                            aria-label="Toggle services submenu"
                          >
                            <ChevronDown className={`h-5 w-5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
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
                              <div className="grid grid-cols-2 gap-1 pb-3 pl-2">
                                <Link href="/services" onClick={() => setMobileOpen(false)} className="col-span-2 flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-semibold text-[var(--accent-text)]">
                                  All services
                                </Link>
                                {services.map((s) => (
                                  <Link key={s.slug} href={serviceAnchors[s.slug]} onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] text-[var(--foreground-2)] transition-colors hover:bg-[var(--section)]">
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
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[48px] items-center rounded-xl px-3 text-[20px] font-semibold tracking-tight ${active ? "bg-[var(--section)] text-[var(--accent-text)]" : "text-[var(--foreground)]"}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-auto grid gap-2.5 pt-6">
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-primary min-h-[50px] w-full justify-center text-base">
                  Let&apos;s Talk
                </Link>
                <div className="grid grid-cols-3 gap-2.5">
                  <a href={site.phoneHref} className="btn-secondary min-h-[48px] justify-center !px-2 text-sm">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call
                  </a>
                  <a href={`mailto:${site.email}`} className="btn-secondary min-h-[48px] justify-center !px-2 text-sm">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-[48px] justify-center !px-2 text-sm">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>

    {!mobileOpen && (
      <nav
        aria-label="Mobile navigation bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--card)]/95 backdrop-blur lg:hidden"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto grid max-w-[560px] grid-cols-4 px-2 pt-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 transition-colors ${
                  item.active ? "text-[var(--accent-text)]" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="relative">
                  <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                  {item.active && <span aria-hidden="true" className="absolute -top-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent-text)]" />}
                </span>
                <span className={`text-[10px] leading-none ${item.active ? "font-bold" : "font-medium"}`}>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    )}
    </>
  );
}
