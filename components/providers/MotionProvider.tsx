"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MotionContextValue = {
  reduced: boolean;
  finePointer: boolean;
};

const MotionContext = createContext<MotionContextValue>({
  reduced: false,
  finePointer: false,
});

export function useMotion() {
  return useContext(MotionContext);
}

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [reduced, setReduced] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const updateMotion = () => setReduced(motionQuery.matches);
    const updatePointer = () => setFinePointer(pointerQuery.matches);

    updateMotion();
    updatePointer();
    motionQuery.addEventListener("change", updateMotion);
    pointerQuery.addEventListener("change", updatePointer);

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      pointerQuery.removeEventListener("change", updatePointer);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname, reduced]);

  return (
    <MotionContext.Provider value={{ reduced, finePointer }}>
      {children}
    </MotionContext.Provider>
  );
}
