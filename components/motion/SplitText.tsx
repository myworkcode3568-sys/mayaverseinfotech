"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";

type SplitTextProps = {
  text: string;
  accent?: string;
  className?: string;
  accentClassName?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
};

export default function SplitText({
  text,
  accent,
  className = "",
  accentClassName = "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent",
  as: Tag = "h2",
  delay = 0,
}: SplitTextProps) {
  const { reduced } = useMotion();
  const words = useMemo(() => text.split(" "), [text]);
  const accentWords = useMemo(
    () => (accent ? accent.split(" ") : []),
    [accent],
  );

  if (reduced) {
    return (
      <Tag className={className}>
        {text}
        {accent ? (
          <>
            {" "}
            <span className={accentClassName}>{accent}</span>
          </>
        ) : null}
      </Tag>
    );
  }

  let index = -1;
  const renderWords = (source: string[], isAccent: boolean) =>
    source.map((word, wordIndex) => (
      <span
        key={`${word}-${wordIndex}`}
        className="mr-[0.24em] inline-block whitespace-nowrap"
      >
        {word.split("").map((char, charIndex) => {
          index += 1;
          return (
            <motion.span
              key={`${char}-${charIndex}`}
              className="inline-block"
              initial={{
                opacity: 0,
                y: "0.35em",
                rotateX: -45,
                filter: "blur(6px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotateX: 0,
                filter: "blur(0px)",
              }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.8,
                delay: delay + index * 0.022,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char}
            </motion.span>
          );
        })}
      </span>
    ));

  return (
    <Tag className={className} style={{ perspective: 800 }}>
      {renderWords(words, false)}
      {accent ? (
        <span className={accentClassName}>{renderWords(accentWords, true)}</span>
      ) : null}
    </Tag>
  );
}
