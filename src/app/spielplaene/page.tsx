"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import TextReveal from "@/components/TextReveal";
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
        gsap.fromTo(titleRef.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 });
        gsap.to(titleRef.current, {
          y: 100,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-club-black via-club-dark to-club-black" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(200,16,46,0.12) 0%, transparent 70%)" }} />

      <div className="relative z-10 text-center px-4">
        <h1 ref={titleRef} className="font-display text-[10vw] md:text-[7vw] leading-none tracking-wider text-club-white uppercase font-extrabold text-glow-red">
          SPIELPLÄNE
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 font-body text-lg sm:text-xl text-club-gray-light tracking-widest uppercase"
        >
          Alle Spiele im Überblick
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────────── TEAM TOGGLE ──────────────────────── */

function TeamToggle({ activeTeam, setActiveTeam }: { activeTeam: number; setActiveTeam: (t: number) => void }) {
  return (
    <div className="flex justify-center mb-12">
      <div className="inline-flex rounded-xl overflow-hidden bg-club-dark p-1 gap-1">
        {[1, 2].map((team) => (
          <button
            key={team}
            onClick={() => setActiveTeam(team)}
            className={`relative px-8 py-3 font-display text-lg tracking-wider uppercase font-bold transition-colors duration-300 rounded-lg ${
              activeTeam === team ? "text-club-white" : "text-club-gray hover:text-club-white"
            }`}
          >
            {activeTeam === team && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-club-red rounded-lg"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{team}. Mannschaft</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────── SPIELPLAN SECTION ──────────────────── */

function SpielplanSection() {
  const [activeTeam, setActiveTeam] = useState(1);

  const teams = [
    {
      id: 1,
      matchId: "0151a2c4-109d-408b-8def-bffc8003c489",
      tableHref: "/teams/erste-mannschaft/tabelle",
    },
    {
      id: 2,
      matchId: "38f25d22-0f5f-45f4-890e-c73b7c334b26",
      tableHref: "/teams/zweite-mannschaft/tabelle",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <TeamToggle activeTeam={activeTeam} setActiveTeam={setActiveTeam} />

        <div className="mb-12">
          <h2 className="font-display text-3xl md:text-4xl text-club-white uppercase font-extrabold mb-4">
            Spielplan
          </h2>
          <div className="h-1 w-16 bg-club-red rounded-full" />
        </div>

        {/* Both widgets stay in DOM so fussball.de script can initialize them.
            We toggle visibility with CSS instead of mounting/unmounting. */}
        {teams.map((team) => (
          <div
            key={team.id}
            style={{ display: activeTeam === team.id ? "block" : "none" }}
          >
            <FussballDeWidget
              dataId={team.matchId}
              dataType="team-matches"
              className="mb-8"
            />

            <div className="text-center mt-8">
              <Link
                href={team.tableHref}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-club-red font-display text-lg tracking-wider text-club-white uppercase font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_rgba(200,16,46,0.5)] hover:bg-club-red-dark"
              >
                <span>Zur Tabelle</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────── FUSSBALL.DE SECTION ──────────────────── */

function FussballDeSection() {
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
      <div ref={ref} className="max-w-5xl mx-auto">
        <TextReveal
          as="h2"
          className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-8"
        >
          WEITERE INFORMATIONEN
        </TextReveal>

        <div className="text-center">
          <Link
            href="https://www.fussball.de"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-club-red font-display text-lg tracking-wider text-club-white uppercase font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_rgba(200,16,46,0.5)] hover:bg-club-red-dark"
          >
            <span>Auf fussball.de ansehen</span>
            <ExternalLink className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── PAGE ──────────────────────── */

export default function SpielplaenePage() {
  return (
    <>
      <HeroSection />
      <SpielplanSection />
      <FussballDeSection />
    </>
  );
}
