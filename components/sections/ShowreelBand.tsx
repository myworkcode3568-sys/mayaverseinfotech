import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function ShowreelBand() {
  return (
    <Reveal y={20}>
      <section aria-label="Inside MayaVerse" className="container-shell pb-4">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
          <div className="relative aspect-[16/10] sm:aspect-[21/8]">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
              alt="MayaVerse team celebrating a project milestone together"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#080A10]/45" aria-hidden="true" />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">Inside MayaVerse</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-5xl">
              Strategy. Commerce. Creative. Technology.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              We build, optimize and scale ambitious brands across the global digital ecosystem - marketplace operations, websites, marketing and creative, run as one system.
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
