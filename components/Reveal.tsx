"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMotion } from "@/components/providers/MotionProvider";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
  once?: boolean;
};

export function AnimatedWord({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const { reduced } = useMotion();

  if (reduced) return <span className="mr-[0.25em]">{children}</span>;

  return (
    <motion.span
      className="inline-block mr-[0.25em]"
      initial={{ opacity: 0, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.span>
  );
}

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  x = 0,
  scale,
  blur = false,
  once = true,
}: RevealProps) {
  const { reduced } = useMotion();

  if (reduced) return <div className={className}>{children}</div>;

  const hidden: Record<string, number | string> = { opacity: 0 };
  if (x) hidden.x = x;
  if (y) hidden.y = y;
  if (scale) hidden.scale = scale;
  if (blur) hidden.filter = "blur(4px)";

  const shown: Record<string, number | string> = {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
  };
  if (scale) shown.scale = 1;

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
