"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/motion";

const stats: { value: number; suffix: string; label: string }[] = [
  { value: 50, suffix: "+", label: "Brands Scaled" },
  { value: 6, suffix: "+", label: "Marketplaces" },
  { value: 3, suffix: "x", label: "Avg. Growth" },
  { value: 24, suffix: "/7", label: "Support" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="container-shell relative flex flex-col items-center pb-14 pt-36 text-center sm:pb-16 sm:pt-44">
        <motion.p
          {...rise(0)}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:text-xs"
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22D3EE]" />
          Where Digital Meets Domination
        </motion.p>

        <motion.h1 {...rise(0.08)} className="display-hero mt-7 max-w-4xl text-balance text-white">
          We Don&apos;t Just Build Brands.
          <span className="block text-[#c4b5fd]">We Scale Them.</span>
        </motion.h1>

        <motion.p {...rise(0.18)} className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          In the vast digital universe, visibility isn&apos;t enough. You need strategy. Speed. Precision.
          Performance. Welcome to MayaVerse Infotech — your growth engine.
        </motion.p>

        <motion.div {...rise(0.28)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#141417] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Let&apos;s Scale
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[52px] items-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Book a Strategy Call
          </Link>
        </motion.div>

        <motion.dl
          {...rise(0.38)}
          className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-x-6 gap-y-10 pt-10 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5">
              <dd className="text-4xl font-bold tracking-tight text-white sm:text-[2.75rem]">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="text-sm font-medium text-white/75">{stat.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
