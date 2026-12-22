"use client";

import type { ReactNode } from "react";
import { useMotion } from "@/components/providers/MotionProvider";

export default function Marquee({
  children,
  reverse = false,
  duration = 32,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
}) {
  const { reduced } = useMotion();

  if (reduced) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-8 py-2">
        {children}
      </div>
    );
  }

  return (
    <div className="marquee-viewport relative overflow-hidden py-2">
      <div
        className={`marquee-track flex w-max items-center ${reverse ? "marquee-reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center gap-12 pr-12">
          {children}
        </div>
      </div>
    </div>
  );
}
