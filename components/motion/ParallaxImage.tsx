"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "@/components/providers/MotionProvider";

type ParallaxImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imageClassName?: string;
  amount?: number;
  zoom?: boolean;
  mask?: boolean;
  priority?: boolean;
};

export default function ParallaxImage({
  src,
  alt,
  width = 1200,
  height = 800,
  className = "",
  imageClassName = "",
  amount = 12,
  zoom = true,
  mask = false,
  priority = false,
}: ParallaxImageProps) {
  const { reduced } = useMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: amount, scale: zoom ? 1.12 : 1 },
          {
            yPercent: -amount,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }

      if (mask && frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      }
    }, frameRef);

    return () => context.revert();
  }, [reduced, amount, zoom, mask]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${className}`}>
      <div ref={imageRef} className="absolute inset-[-8%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 1200px"
          className={`object-cover ${imageClassName}`}
          priority={priority}
        />
      </div>
    </div>
  );
}
