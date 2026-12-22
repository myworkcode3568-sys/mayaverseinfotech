"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Rocket, Target, TrendingUp, Users, Zap, type LucideIcon } from "lucide-react";
import { useMotion } from "@/components/providers/MotionProvider";

export type WhyUsItem = {
  icon: "zap" | "target" | "trending-up" | "users" | "rocket";
  label: string;
  image: string;
  alt: string;
};

const icons: Record<WhyUsItem["icon"], LucideIcon> = {
  zap: Zap,
  target: Target,
  "trending-up": TrendingUp,
  users: Users,
  rocket: Rocket,
};

function StackCard({
  item,
  index,
  total,
  progress,
  range,
  targetScale,
  reduced,
}: {
  item: WhyUsItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  reduced: boolean;
}) {
  const Icon = icons[item.icon];
  const scale = useTransform(progress, [range[0], range[1], 1], [1, targetScale, targetScale]);
  const overlayOpacity = useTransform(progress, [range[0], range[1], 1], [0, 0.45, 0.45]);
  const isLast = index === total - 1;

  // Each card sticks a bit lower so the ones behind peek out.
  const topOffset = `calc(5.5rem + ${index * 14}px)`;

  return (
    <div
      className="sticky mb-4 sm:mb-5"
      style={{ top: topOffset, zIndex: index + 1 }}
    >
      <motion.div
        style={
          reduced || isLast
            ? undefined
            : {
                scale,
                transformOrigin: "top center",
              }
        }
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] will-change-transform"
      >
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/6] lg:aspect-[21/7]">
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1120px"
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 sm:h-11 sm:w-11">
                <Icon className="h-5 w-5 sm:h-5 sm:w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase">
                  0{index + 1} / 0{total}
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-tight text-white sm:text-2xl lg:text-3xl">
                  {item.label}
                </h3>
              </div>
            </div>
          </div>

          {/* subtle top highlight for depth */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* dims the card as the next one covers it */}
          {!reduced && !isLast ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-black"
              style={{ opacity: overlayOpacity }}
            />
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}

export default function WhyUsStack({ items }: { items: WhyUsItem[] }) {
  const { reduced } = useMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative mx-auto mt-10 max-w-5xl">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        // Scale down this card while the next card scrolls into place.
        const step = 1 / items.length;
        const rangeStart = step * index;
        const rangeEnd = Math.min(0.999, step * (index + 1));
        const targetScale = last ? 1 : Math.max(0.93, 1 - (items.length - 1 - index) * 0.018);

        return (
          <StackCard
            key={item.label}
            item={item}
            index={index}
            total={items.length}
            progress={scrollYProgress}
            range={[rangeStart, rangeEnd]}
            targetScale={targetScale}
            reduced={reduced}
          />
        );
      })}
      {/* Spacer so the last sticky card releases cleanly */}
      <div className="h-12 sm:h-16" aria-hidden />
    </div>
  );
}
