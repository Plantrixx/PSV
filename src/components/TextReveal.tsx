"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  scrollTrigger?: boolean;
  animation?: "chars" | "words" | "lines";
}

export default function TextReveal({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.03,
  duration = 0.8,
  scrollTrigger = true,
  animation = "chars",
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });

  const shouldAnimate = scrollTrigger ? isInView : true;

  // Split text into words, preserve spaces
  const words = children.split(" ");

  // Calculate stagger delay per unit
  const getDelay = (wordIndex: number, charIndex: number): number => {
    if (animation === "words") {
      return delay + wordIndex * stagger;
    }
    if (animation === "lines") {
      return delay;
    }
    // chars: count all chars before this one across all words
    let totalChars = 0;
    for (let w = 0; w < wordIndex; w++) {
      totalChars += words[w].length;
    }
    totalChars += charIndex;
    return delay + totalChars * stagger;
  };

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={`${className} overflow-hidden`}
      style={{ perspective: "1000px" }}
    >
      {animation === "lines" ? (
        <motion.span
          style={{ display: "inline-block" }}
          initial={{ y: 80, opacity: 0, rotateX: -90 }}
          animate={shouldAnimate ? { y: 0, opacity: 1, rotateX: 0 } : undefined}
          transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.span>
      ) : (
        words.map((word, wordIndex) => (
          <span key={wordIndex} style={{ display: "inline-block", whiteSpace: "pre" }}>
            {animation === "words" ? (
              <motion.span
                style={{ display: "inline-block" }}
                initial={{ y: 80, opacity: 0, rotateX: -90 }}
                animate={shouldAnimate ? { y: 0, opacity: 1, rotateX: 0 } : undefined}
                transition={{
                  duration,
                  delay: getDelay(wordIndex, 0),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ) : (
              word.split("").map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  style={{ display: "inline-block" }}
                  initial={{ y: 80, opacity: 0, rotateX: -90 }}
                  animate={shouldAnimate ? { y: 0, opacity: 1, rotateX: 0 } : undefined}
                  transition={{
                    duration,
                    delay: getDelay(wordIndex, charIndex),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))
            )}
            {wordIndex < words.length - 1 && (
              <span style={{ display: "inline-block" }}>&nbsp;</span>
            )}
          </span>
        ))
      )}
    </Tag>
  );
}
