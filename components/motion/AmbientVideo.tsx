"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "@/components/providers/MotionProvider";

export default function AmbientVideo() {
  const { reduced } = useMotion();
  const [compact, setCompact] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced || compact) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced, compact]);

  useLayoutEffect(() => {
    if (reduced || compact) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        videoRef.current,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }, frameRef);
    return () => context.revert();
  }, [reduced, compact]);

  if (reduced || compact) {
    return (
      <div ref={frameRef} className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-studio.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
      </div>
    );
  }

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-studio.jpg"
        aria-hidden
        className="h-full w-full object-cover opacity-40"
      >
        <source src="/video/hero-ambient.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
