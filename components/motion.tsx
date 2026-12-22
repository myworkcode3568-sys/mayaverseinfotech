"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Magnetic } from "@/components/Reveal";

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function CountUp({ value, suffix = "", prefix = "", className = "" }: { value: number; suffix?: string; prefix?: string; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    let start: number | null = null;
    const duration = 1600;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value, reduce]);

  return <span ref={ref} className={className}>{prefix}{n}{suffix}</span>;
}

export function MagneticPrimary({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Magnetic className="inline-flex">
      <Link href={href} className={`btn-primary ${className}`}>
        <span>{children}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Magnetic>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  max = "max-w-3xl",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  max?: string;
}) {
  return (
    <div className={`${max} ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="display-section mt-5 text-balance text-[var(--foreground)]">{title}</h2>
      {description ? <p className={`mt-5 text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{description}</p> : null}
    </div>
  );
}

export function Marquee({ items }: { items: { name: string; logo: string }[] }) {
  const list = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080A10] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080A10] to-transparent sm:w-28" />
      <div className="marquee-track gap-6 py-2 sm:gap-10">
        {list.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-[var(--card)]/[0.02] px-5 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:border-white/15 sm:h-20 sm:w-44"
            aria-hidden={i >= items.length}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.logo} alt={i < items.length ? item.name : ""} className="max-h-8 w-auto max-w-full object-contain sm:max-h-10" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div
      className="rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-[0_12px_36px_-24px_rgba(20,20,23,0.25)]"
      onMouseLeave={() => setOpen(null)}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} onMouseEnter={() => setOpen(i)}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-6"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              onFocus={() => setOpen(i)}
            >
              <span className={`text-[15px] font-semibold sm:text-base ${isOpen ? "text-[var(--accent-text)]" : "text-[var(--foreground)]"}`}>{item.q}</span>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-industrial ${isOpen ? "rotate-45 border-transparent bg-[var(--accent-text)] text-white" : "border-[var(--line)] bg-[var(--section)] text-[var(--muted-foreground)]"}`} aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14M5 12h14"/></svg>
              </span>
            </button>
            <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              <p className="px-5 pb-6 text-sm leading-relaxed text-[var(--muted-foreground)] sm:px-6 sm:text-[15px]">{item.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
