"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import TeamSubNav from "@/components/TeamSubNav";
import FussballDeWidget from "@/components/FussballDeWidget";
import { useGsapContext } from "@/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────── HERO ──────────────────────── */

function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 80, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay: 0.2 }
        );

        gsap.to(titleRef.current, {
          y: 100,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-club-black via-club-dark to-club-black" />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 60%, rgba(200,16,46,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-4">
        <h1
          ref={titleRef}
          className="font-display text-[10vw] md:text-[7vw] leading-none tracking-wider text-club-white uppercase font-extrabold text-glow-red"
        >
          SPIELPLAN
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 font-body text-lg sm:text-xl text-club-gray-light tracking-widest uppercase"
        >
          2. Mannschaft – Kreisliga C
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────── BACK LINK ──────────────────── */

function BackLinkSection() {
  return (
    <section className="py-6 px-4">
      <Link
        href="/teams/zweite-mannschaft"
        className="inline-flex items-center gap-2 text-club-red hover:text-club-red-dark transition-colors duration-200"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="font-display text-sm tracking-wider uppercase">Zurück zum Kader</span>
      </Link>
    </section>
  );
}

/* ──────────────────── SUB NAVIGATION ──────────────────── */

function SubNavSection() {
  return (
    <section className="py-8">
      <TeamSubNav basePath="/teams/zweite-mannschaft" active="spielplan" />
    </section>
  );
}

/* ──────────────────── WIDGET SECTION ──────────────────── */

function WidgetSection() {
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    ref
  );

  return (
    <section className="py-16 md:py-24 px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        <TextReveal
          as="h2"
          className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-8"
        >
          Alle Spiele
        </TextReveal>

        <FussballDeWidget
          dataId="38f25d22-0f5f-45f4-890e-c73b7c334b26"
          dataType="team-matches"
        />
      </div>
    </section>
  );
}

/* ──────────────────── PAGE ──────────────────── */

export default function ZweiteMannschaftSpielplanPage() {
  return (
    <>
      <HeroSection />
      <BackLinkSection />
      <SubNavSection />
      <WidgetSection />
    </>
  );
}
