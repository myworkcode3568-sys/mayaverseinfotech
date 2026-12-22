"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMotion } from "@/components/providers/MotionProvider";

const Scene = dynamic(() => import("./HeroSceneClient"), { ssr: false });

export default function HeroScene() {
  const { reduced, finePointer } = useMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    const update = () =>
      setEnabled(!reduced && finePointer && query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [reduced, finePointer]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 right-[-8%] z-0 h-[520px] w-[520px] -translate-y-1/2 opacity-70 lg:right-[-4%]"
    >
      <Scene />
    </div>
  );
}
