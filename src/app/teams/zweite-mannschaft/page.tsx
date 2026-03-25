"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import TeamSubNav from "@/components/TeamSubNav";
import FussballDeWidget from "@/components/FussballDeWidget";
import { useGsapContext } from "@/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

const coach = { name: "Stefan Kraus", role: "Spielertrainer" };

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
          2. MANNSCHAFT
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 font-body text-lg sm:text-xl text-club-gray-light tracking-widest uppercase"
        >
          Kreisliga C – Kreis Dieburg – Herren 2025/2026
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────── SUB NAVIGATION ──────────────────── */

function SubNavSection() {
  return (
    <section className="py-8">
      <TeamSubNav basePath="/teams/zweite-mannschaft" active="kader" />
    </section>
  );
}

/* ──────────────────── TRAINER ──────────────────── */

function TrainerSection() {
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
      <div className="max-w-6xl mx-auto" ref={ref}>
        <TextReveal
          as="h2"
          className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-8"
        >
          TRAINERTEAM
        </TextReveal>

        <div className="inline-flex items-center gap-6 bg-club-dark rounded-xl p-6 md:p-8 border border-club-dark-lighter hover:border-club-red/30 transition-colors duration-300">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-club-dark-lighter">
            <User className="w-10 h-10 text-club-gray" />
          </div>
          <div>
            <h3 className="font-display text-2xl text-club-white uppercase font-bold">
              {coach.name}
            </h3>
            <p className="font-body text-club-red text-lg">{coach.role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── KADER (fussball.de Widget) ──────────────────── */

function KaderSection() {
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
    <section className="py-16 md:py-24 px-4 bg-club-black">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <TextReveal
          as="h2"
          className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-12"
        >
          KADER 2025/2026
        </TextReveal>

        <FussballDeWidget
          dataId="2d9cc702-c21b-418b-91bb-d7a999f44a6a"
          dataType="squad"
        />
      </div>
    </section>
  );
}

/* ──────────────────── PAGE ──────────────────── */

export default function ZweiteMannschaftPage() {
  return (
    <>
      <HeroSection />
      <SubNavSection />
      <TrainerSection />
      <KaderSection />
    </>
  );
}
