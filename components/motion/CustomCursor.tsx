"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useMotion } from "@/components/providers/MotionProvider";

export default function CustomCursor() {
  const { reduced, finePointer } = useMotion();
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !finePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let frame = 0;

    const render = () => {
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      ring.classList.add("is-visible");
      dot.classList.add("is-visible");
    };

    const onOver = (event: PointerEvent) => {
      const interactive = (event.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]",
      );
      ring.classList.toggle("is-interactive", Boolean(interactive));
    };

    const onLeave = () => {
      ring.classList.remove("is-visible");
      dot.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [reduced, finePointer]);

  useEffect(() => {
    if (reduced || !finePointer) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnetic]"),
    );
    const cleanups: Array<() => void> = [];

    for (const element of elements) {
      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate3d(${dx * 0.18}px, ${dy * 0.18}px, 0)`;
      };
      const onLeave = () => {
        element.style.transition = "transform 0.6s cubic-bezier(0.22,1,0.36,1)";
        element.style.transform = "translate3d(0, 0, 0)";
        window.setTimeout(() => {
          element.style.transition = "";
        }, 600);
      };

      element.addEventListener("pointermove", onMove);
      element.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        element.removeEventListener("pointermove", onMove);
        element.removeEventListener("pointerleave", onLeave);
        element.style.transform = "";
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname, reduced, finePointer]);

  if (reduced || !finePointer) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
