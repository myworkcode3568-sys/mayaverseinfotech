"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { SectionIntro } from "@/components/motion";
import Reveal from "@/components/Reveal";

function AnimatedBar({ value, inView, color }: { value: number; inView: boolean; color: string }) {
  return (
    <div className="h-2 w-full rounded-full bg-white/[0.06]">
      <div className="h-full rounded-full transition-all duration-[1200ms] ease-out" style={{ width: inView ? `${value}%` : "0%", background: color }} />
    </div>
  );
}

function Counter({ target, inView, suffix = "" }: { target: number; inView: boolean; suffix?: string }) {
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(target); return; }
    let start: number | null = null;
    const duration = 1400;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, reduce]);
  return <>{n}{suffix}</>;
}

export default function GrowthDashboard() {
  const [inView, setInView] = useState(false);
  const [ref, setRef] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(ref);
    return () => io.disconnect();
  }, [ref]);

  const bars = [
    { label: "Visibility", value: 82, color: "linear-gradient(90deg,#0E7FD6,#38BDF8)" },
    { label: "Engagement", value: 68, color: "linear-gradient(90deg,#6d28d9,#22D3EE)" },
    { label: "Conversion", value: 54, color: "linear-gradient(90deg,#22D3EE,#67e8f9)" },
    { label: "Retention", value: 74, color: "linear-gradient(90deg,#0E7FD6,#22D3EE)" },
  ];

  const channels = [
    { name: "Marketplace", v: 72 },
    { name: "Search", v: 58 },
    { name: "Paid media", v: 64 },
    { name: "Social", v: 46 },
  ];

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(14,127,214,0.14),transparent_60%)]" />
      <div className="container-shell relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <SectionIntro
            eyebrow="Growth intelligence"
            title={<>Clarity that powers <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#22D3EE]">better decisions.</span></>}
            description="We focus on the signals that matter - visibility, conversion, and performance across the channels that drive growth. Below is a demonstration dashboard illustrating how we think about growth metrics."
          />
          <div className="flex items-start gap-3 rounded-2xl border border-[#22D3EE]/15 bg-[#22D3EE]/[0.04] p-4 lg:justify-self-end lg:max-w-md">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#22D3EE]/30 text-[10px] font-bold text-[#22D3EE]">i</span>
            <p className="text-xs leading-relaxed text-[#9fb0bf]">
              <span className="font-semibold text-[#cde7ee]">Demonstration data.</span> This dashboard is illustrative and shows the type of performance visibility MayaVerse builds around real client goals.
            </p>
          </div>
        </div>

        <div ref={setRef} className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#8b93a7] uppercase">Growth overview</p>
                  <p className="mt-2 text-sm text-[#9CA3AF]">Illustrative performance signals</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-[#9CA3AF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                  Sample view
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Growth signals", target: 4, suffix: "" },
                  { label: "Channels", target: 6, suffix: "+" },
                  { label: "Core systems", target: 1, suffix: "" },
                  { label: "Focus", target: 100, suffix: "%" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      <Counter target={s.target} inView={inView} suffix={s.suffix} />
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8f97a8]">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between text-xs text-[#8b93a7]">
                  <span>Monthly momentum (illustrative)</span>
                  <span>Trend view</span>
                </div>
                <div className="mt-4 rounded-2xl border border-white/8 bg-[#0b0f19] p-4 sm:p-5">
                  <svg viewBox="0 0 640 220" className="h-auto w-full" aria-label="Illustrative growth trend chart">
                    <defs>
                      <linearGradient id="areaG" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#0E7FD6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#0E7FD6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[0,1,2,3,4].map((i) => <line key={i} x1="0" x2="640" y1={20 + i*45} y2={20 + i*45} stroke="rgba(244,244,245,0.06)" />)}
                    <path d="M0 190 C 60 178, 90 160, 140 150 C 190 140, 220 155, 270 120 C 320 85, 360 95, 410 70 C 460 45, 500 58, 560 38 L 640 28" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M0 190 C 60 178, 90 160, 140 150 C 190 140, 220 155, 270 120 C 320 85, 360 95, 410 70 C 460 45, 500 58, 560 38 L 640 28 L 640 220 L 0 220 Z" fill="url(#areaG)" opacity={inView ? 1 : 0} style={{ transition: "opacity 1s ease 0.3s" }} />
                    <path d="M0 200 C 70 195, 110 185, 160 175 C 210 165, 260 170, 320 145 C 380 120, 430 130, 490 105 C 540 85, 590 92, 640 78" fill="none" stroke="#0E7FD6" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
                    {[[140,150],[270,120],[410,70],[560,38]].map(([x,y],i)=>(
                      <g key={i}><circle cx={x} cy={y} r="4.5" fill="#080A10" stroke="#22D3EE" strokeWidth="2"/><circle cx={x} cy={y} r="2" fill="#22D3EE"/></g>
                    ))}
                  </svg>
                  <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-[#8b93a7]">
                    <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#22D3EE]" />Visibility & demand</span>
                    <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#0E7FD6]" />Conversion quality</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.05}>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#8b93a7] uppercase">Performance areas</p>
                <div className="mt-6 space-y-5">
                  {bars.map((b) => (
                    <div key={b.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-[#d6dae5]">{b.label}</span>
                        <span className="text-[#8b93a7]">{b.value}%</span>
                      </div>
                      <AnimatedBar value={b.value} inView={inView} color={b.color} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#8b93a7] uppercase">Channel mix</p>
                <div className="mt-5 space-y-4">
                  {channels.map((c) => (
                    <div key={c.name} className="flex items-center gap-4">
                      <span className="w-24 shrink-0 text-sm text-[#c7ceda]">{c.name}</span>
                      <div className="h-1.5 flex-1 rounded-full bg-white/[0.06]">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#0E7FD6] to-[#22D3EE]" style={{ width: inView ? `${c.v}%` : "0%", transition: "width 1.2s cubic-bezier(0.22,1,0.36,1) 0.2s" }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] leading-relaxed text-[#7f8798]">Illustrative distribution showing how multi-channel visibility can be tracked in one system.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
