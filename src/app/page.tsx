"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ChevronDown, Shield } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { useGsapContext } from "@/hooks/useGsap";
import { nextMatches } from "@/data/matches";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────── HERO ──────────────────────────── */

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const psvRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      // PSV entrance
      if (psvRef.current) {
        gsap.fromTo(
          psvRef.current,
          { y: -200, opacity: 0, scale: 0.5 },
          { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "elastic.out(1, 0.5)", delay: 0.3 }
        );
      }

      // Subtitle entrance
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.8 }
        );
      }

      // Parallax on scroll
      if (psvRef.current) {
        gsap.to(psvRef.current, {
          y: 200,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (subtitleRef.current) {
        gsap.to(subtitleRef.current, {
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
    <section ref={sectionRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with animated overlay */}
      <Image
        src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1920&h=1080&fit=crop"
        alt="Fußballfeld"
        fill
        className="object-cover"
        priority
      />

      {/* Dark overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-black/70" />

      {/* Radial red glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(200,16,46,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* PSV */}
        <h1
          ref={psvRef}
          className="font-display text-[30vw] md:text-[25vw] leading-[0.85] tracking-wider text-club-white/80 font-extrabold uppercase animate-glow-breathe"
        >
          PSV
        </h1>

        {/* GROSS UMSTADT */}
        <h2
          ref={subtitleRef}
          className="font-display text-[8vw] md:text-[5vw] tracking-[0.2em] text-club-white/90 uppercase font-bold -mt-[2vw]"
        >
          GROSS UMSTADT
        </h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-4 md:mt-6 font-body text-lg sm:text-xl md:text-2xl text-club-gray-light tracking-widest uppercase"
        >
          Tradition. Leidenschaft. Fußball.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            as="a"
            href="/teams"
            className="group relative px-10 py-4 bg-club-red font-display text-lg tracking-wider text-club-white uppercase font-bold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,16,46,0.6)]"
          >
            <span className="relative z-10">Unsere Teams</span>
            <div className="absolute inset-0 bg-club-red-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </MagneticButton>
          <MagneticButton
            as="a"
            href="/spielplaene"
            className="px-10 py-4 border-2 border-club-white/20 font-display text-lg tracking-wider text-club-white uppercase font-bold rounded-lg transition-all duration-300 hover:border-club-red hover:text-club-red hover:shadow-[0_0_25px_rgba(200,16,46,0.3)]"
          >
            Spielpläne
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs text-club-gray tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-club-red" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ───────────────────── NÄCHSTE SPIELE ───────────────────── */

function MatchCountdown({ targetDate, targetTime }: { targetDate: string; targetTime: string }) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const dateStr = targetDate.split(", ")[1]; // "29.03.2026"
    const [day, month, year] = dateStr.split(".").map(Number);
    const [hour, minute] = targetTime.split(":").map(Number);
    const target = new Date(year, month - 1, day, hour, minute, 0).getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate, targetTime]);

  const countdownUnits = [
    { label: "Tage", value: countdown.days },
    { label: "Std", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Sek", value: countdown.seconds },
  ];

  return (
    <div className="flex justify-center gap-3 md:gap-6">
      {countdownUnits.map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="w-14 h-14 md:w-20 md:h-20 bg-club-dark rounded-lg border border-club-red/30 flex items-center justify-center mb-1 md:mb-2 glow-red-sm">
            <span className="font-display text-lg md:text-3xl text-club-white font-extrabold">
              {String(unit.value).padStart(2, "0")}
            </span>
          </div>
          <span className="font-body text-xs md:text-sm text-club-gray uppercase tracking-wider">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function NaechsteSpielSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGsapContext(
    () => {
      // SVG line draw
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength?.() || 1200;
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 1,
          },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-36 px-4 relative">
      {/* Decorative SVG line */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <line
          ref={lineRef}
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="#C8102E"
          strokeWidth="1"
          opacity="0.3"
        />
      </svg>

      <div className="max-w-6xl mx-auto relative z-10">
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[4vw] text-club-white uppercase font-extrabold text-center mb-16">
          NÄCHSTE SPIELE
        </TextReveal>

        {/* Two match cards side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {nextMatches.map((match) => (
            <motion.div
              key={match.team}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col"
            >
              {/* Match header */}
              <div className="text-center mb-6">
                <p className="font-display text-sm md:text-base tracking-widest text-club-red uppercase font-bold mb-2">
                  {match.team === "1A" ? "1. Mannschaft" : "2. Mannschaft"}
                </p>
                <p className="font-body text-xs md:text-sm text-club-gray-light">
                  {match.date} – {match.time} Uhr
                </p>
              </div>

              {/* VS Layout */}
              <div className="flex items-center justify-center gap-4 md:gap-6 mb-8">
                {/* Home team */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-club-dark border-2 border-club-red/40 flex items-center justify-center mb-2 glow-red-sm">
                    <Shield className="w-8 h-8 md:w-10 md:h-10 text-club-red" />
                  </div>
                  <h3 className="font-display text-sm md:text-base text-club-white uppercase font-bold">
                    {match.home}
                  </h3>
                </div>

                {/* VS */}
                <div className="text-center">
                  <span className="font-display text-3xl md:text-4xl text-club-red font-extrabold animate-glow-breathe">
                    VS
                  </span>
                </div>

                {/* Away team */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-club-dark border-2 border-club-dark-lighter flex items-center justify-center mb-2">
                    <Shield className="w-8 h-8 md:w-10 md:h-10 text-club-gray" />
                  </div>
                  <h3 className="font-display text-sm md:text-base text-club-white uppercase font-bold">
                    {match.away}
                  </h3>
                </div>
              </div>

              {/* Location badge */}
              <div className="text-center mb-6">
                <span className={`inline-block px-3 py-1 rounded-full font-display text-xs tracking-wider uppercase font-bold ${
                  match.location === "Heim"
                    ? "bg-green-900/60 text-green-400 border border-green-500/40"
                    : "bg-orange-900/60 text-orange-400 border border-orange-500/40"
                }`}>
                  {match.location}
                </span>
              </div>

              {/* Countdown */}
              <MatchCountdown targetDate={match.date} targetTime={match.time} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── MANNSCHAFTS-TEASER ──────────────── */

function MannschaftsTeaserSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      const cards = sectionRef.current?.children;
      if (!cards) return;
      Array.from(cards).forEach((card) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    sectionRef
  );

  const teams = [
    {
      title: "1. MANNSCHAFT",
      subtitle: "Kreisliga B – Kreis Dieburg",
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&h=800&fit=crop",
      href: "/teams/erste-mannschaft",
    },
    {
      title: "2. MANNSCHAFT",
      subtitle: "Kreisliga C – Kreis Dieburg",
      image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=1200&h=800&fit=crop",
      href: "/teams/zweite-mannschaft",
    },
  ];

  return (
    <section ref={sectionRef} className="py-4">
      {teams.map((team) => (
        <Link key={team.title} href={team.href} className="team-card block group relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
          <Image
            src={team.image}
            alt={team.title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h3
              className="font-display text-[8vw] md:text-[6vw] text-club-white uppercase font-extrabold tracking-wider transition-transform duration-500 group-hover:skew-x-[-3deg]"
              style={{
                perspective: "600px",
              }}
            >
              {team.title}
            </h3>
            <p className="mt-2 font-body text-lg md:text-xl text-club-gray-light tracking-wider uppercase">
              {team.subtitle}
            </p>
            <div className="mt-6 font-display text-lg tracking-wider text-club-red uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              Zum Kader →
            </div>
          </div>

          {/* Red shadow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: "inset 0 0 100px rgba(200,16,46,0.2)",
            }}
          />
        </Link>
      ))}
    </section>
  );
}

/* ──────────────── VEREINS-HIGHLIGHTS (HORIZONTAL SCROLL) ──────────────── */

function HighlightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const highlights = [
    { number: 1920, suffix: "", label: "GEGRÜNDET", desc: "Über 100 Jahre Fußball" },
    { number: 2, suffix: "", label: "MANNSCHAFTEN", desc: "Kreisliga B & C" },
    { number: 100, suffix: "+", label: "MITGLIEDER", desc: "Aktive Gemeinschaft" },
    { number: 1, suffix: "", label: "VEREINSHEIM", desc: "Unser Treffpunkt" },
  ];

  useGsapContext(
    () => {
      // Horizontal scroll
      if (scrollContainerRef.current && sectionRef.current) {
        const scrollWidth = scrollContainerRef.current.scrollWidth - window.innerWidth;

        gsap.to(scrollContainerRef.current, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
      }

      // Counter animations
      counterRefs.current.forEach((ref, i) => {
        if (!ref) return;
        const target = highlights[i].number;

        gsap.fromTo(
          { val: 0 },
          { val: target },
          {
            val: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref,
              start: "top 80%",
              toggleActions: "play none none none",
            },
            onUpdate: function () {
              if (ref) ref.textContent = Math.round(this.targets()[0].val).toString();
            },
          }
        );
      });
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-club-black">
      <div ref={scrollContainerRef} className="flex items-center h-full gap-0 will-change-transform">
        {/* Intro panel */}
        <div className="shrink-0 w-screen h-full flex items-center justify-center px-8">
          <TextReveal as="h2" className="font-display text-[8vw] md:text-[5vw] text-club-white uppercase font-extrabold text-center">
            DER VEREIN IN ZAHLEN
          </TextReveal>
        </div>

        {/* Stat panels */}
        {highlights.map((item, i) => (
          <div
            key={item.label}
            className="shrink-0 w-screen h-full flex flex-col items-center justify-center px-8 relative"
          >
            <div className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span
                  ref={(el) => { counterRefs.current[i] = el; }}
                  className="font-display text-[15vw] md:text-[12vw] text-club-red font-extrabold leading-none"
                >
                  0
                </span>
                {item.suffix && (
                  <span className="font-display text-[8vw] md:text-[6vw] text-club-red font-extrabold">
                    {item.suffix}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-3xl md:text-4xl text-club-white uppercase tracking-[0.2em] font-bold">
                {item.label}
              </h3>
              <p className="mt-2 font-body text-lg text-club-gray-light">
                {item.desc}
              </p>
            </div>

            {/* Red decorative line */}
            {i < highlights.length - 1 && (
              <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-club-red/20" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────── CTA ──────────────────── */

function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      const contentEl = sectionRef.current?.querySelector(".cta-content");
      if (!contentEl) return;

      gsap.fromTo(
        contentEl,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-28 md:py-36 px-4 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(200,16,46,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="cta-content relative z-10 max-w-3xl mx-auto text-center">
        <TextReveal
          as="h2"
          className="font-display text-[7vw] md:text-[4vw] text-club-white uppercase font-extrabold"
        >
          WERDE TEIL DER MANNSCHAFT
        </TextReveal>
        <p className="mt-6 font-body text-lg md:text-xl text-club-gray-light leading-relaxed">
          Du suchst einen Verein mit Herz und Leidenschaft? Egal ob als
          Spieler, Helfer oder Fan – beim PSV Groß Umstadt bist du willkommen.
        </p>
        <div className="mt-10">
          <MagneticButton
            as="a"
            href="/vereinsheim"
            className="inline-block px-12 py-5 bg-club-red font-display text-xl tracking-wider text-club-white uppercase font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,16,46,0.6)] hover:bg-club-red-dark"
            strength={0.3}
          >
            Kontaktiere uns
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── PAGE ──────────────────── */

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NaechsteSpielSection />
      <MannschaftsTeaserSection />
      <HighlightsSection />
      <CTASection />
    </>
  );
}
