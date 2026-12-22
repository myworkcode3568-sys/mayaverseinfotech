"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const { reduced } = useMotion();
  const ref = useRef<HTMLDivElement>(null);

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14, clipPath: "inset(0 0 5% 0)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (!ref.current) return;
        ref.current.style.transform = "none";
        ref.current.style.clipPath = "none";
      }}
    >
      {children}
    </motion.div>
  );
}
