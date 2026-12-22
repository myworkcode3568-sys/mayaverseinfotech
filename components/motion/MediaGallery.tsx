"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import Marquee from "./Marquee";

type Item = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export default function MediaGallery({ items }: { items: Item[] }) {
  const { reduced, finePointer } = useMotion();
  const [active, setActive] = useState<Item | null>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const previewEnabled = !reduced && finePointer;

  useEffect(() => {
    if (!active || !previewEnabled) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX + 28);
      y.set(event.clientY - 128);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active, previewEnabled, x, y]);

  const cards = items.map((item) => (
    <button
      key={item.title}
      type="button"
      data-cursor="preview"
      onPointerEnter={() => setActive(item)}
      onPointerLeave={() => setActive(null)}
      className="group relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-border bg-card text-left sm:w-[320px]"
    >
      <div className="relative h-48 overflow-hidden sm:h-56">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 260px, 320px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-white/90">
            {item.description}
          </p>
        </div>
      </div>
    </button>
  ));

  return (
    <>
      <Marquee duration={38}>{cards}</Marquee>

      {previewEnabled && active ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-64 w-80 overflow-hidden rounded-2xl border border-white/15 shadow-2xl lg:block"
          style={{ x, y }}
        >
          <Image
            src={active.src}
            alt=""
            fill
            sizes="320px"
            className="object-cover"
          />
        </motion.div>
      ) : null}
    </>
  );
}
