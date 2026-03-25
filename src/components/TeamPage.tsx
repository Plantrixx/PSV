"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { User, ExternalLink } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import { useGsapContext } from "@/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

interface Player {
  number: number;
  name: string;
  position: string;
}

interface TeamPageProps {
  teamName: string;
  league: string;
  season: string;
  coach: { name: string; role: string };
  players: Player[];
}

/* ──────────────────────── HERO ──────────────────────── */

function HeroSection({ teamName, league }: { teamName: string; league: string }) {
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
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(200,16,46,0.12) 0%, transparent 70%)" }} />

      <div className="relative z-10 text-center px-4">
        <h1
          ref={titleRef}
          className="font-display text-[10vw] md:text-[7vw] leading-none tracking-wider text-club-white uppercase font-extrabold text-glow-red"
        >
          {teamName}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 font-body text-lg sm:text-xl text-club-gray-light tracking-widest uppercase"
        >
          {league}
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────── MANNSCHAFTSFOTO ──────────────────── */

function MannschaftsfotoSection({ season }: { season: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
    },
    ref
  );

  return (
    <section className="px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="relative w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden bg-club-dark">
          <div className="absolute inset-0 bg-gradient-to-br from-club-dark-lighter to-club-dark" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-display text-2xl md:text-3xl text-club-white/60 tracking-wider uppercase">
              Mannschaftsfoto {season}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── TRAINER ──────────────────── */

function TrainerSection({ coach }: { coach: { name: string; role: string } }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
    },
    ref
  );

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-8">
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

/* ──────────────────── KADER ──────────────────── */

function PlayerCard({ player, index }: { player: Player; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useGsapContext(
    () => {
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          delay: index * 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    cardRef,
    [index]
  );

  return (
    <div
      ref={cardRef}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="bg-club-dark rounded-xl p-6 text-center border border-transparent hover:border-club-red/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(200,16,46,0.2)]">
        {/* Avatar with duotone effect on hover */}
        <div className={`mx-auto flex items-center justify-center w-20 h-20 rounded-full mb-4 transition-all duration-300 ${hovered ? "bg-club-red/20" : "bg-club-dark-lighter"}`}>
          <User className={`w-10 h-10 transition-colors duration-300 ${hovered ? "text-club-red" : "text-club-gray"}`} />
        </div>

        <span className="font-display text-3xl text-club-red">{player.number}</span>
        <h4 className="mt-1 font-display text-lg text-club-white leading-tight uppercase font-bold">
          {player.name}
        </h4>
        <p className="mt-1 font-body text-sm text-club-gray-light">{player.position}</p>
      </div>

      {/* Kinetic name overlay on hover */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 whitespace-nowrap"
        >
          <span className="font-display text-[6vw] text-club-white/10 uppercase font-extrabold tracking-wider">
            {player.name}
          </span>
        </motion.div>
      )}
    </div>
  );
}

function KaderSection({ players, season }: { players: Player[]; season: string }) {
  return (
    <section className="py-16 md:py-24 px-4 bg-club-black">
      <div className="max-w-6xl mx-auto">
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-12">
          {`KADER ${season}`}
        </TextReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {players.map((player, i) => (
            <PlayerCard key={player.number} player={player} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── SPIELPLAN ──────────────────── */

function SpielplanSection({ league }: { league: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
    },
    ref
  );

  return (
    <section className="py-16 md:py-24 px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold mb-4">
          SPIELPLAN & TABELLE
        </TextReveal>
        <p className="font-body text-lg text-club-gray-light mb-8">{league}</p>

        <div className="rounded-xl border-2 border-dashed border-club-red/40 bg-club-dark p-10 md:p-16 text-center">
          <p className="font-body text-club-gray-light text-lg leading-relaxed max-w-xl mx-auto">
            fussball.de Widget wird hier eingebettet. Bitte die Widget-URL von
            fussball.de eintragen.
          </p>
        </div>

        <div className="mt-8 text-center">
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

/* ──────────────────── MAIN EXPORT ──────────────────── */

export default function TeamPage({ teamName, league, season, coach, players }: TeamPageProps) {
  return (
    <>
      <HeroSection teamName={teamName} league={league} />
      <MannschaftsfotoSection season={season} />
      <TrainerSection coach={coach} />
      <KaderSection players={players} season={season} />
      <SpielplanSection league={`${league} - Herren ${season}`} />
    </>
  );
}
