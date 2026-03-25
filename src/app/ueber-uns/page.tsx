"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { User, Trophy, Users, Target } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import { useGsapContext } from "@/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────── HERO ──────────────────────────── */

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGsapContext(
    () => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 100, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
        );
        gsap.to(titleRef.current, {
          y: 150,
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
    <section ref={sectionRef} className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1920&h=1080&fit=crop"
        alt="Fußballfeld"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(200,16,46,0.1) 0%, transparent 70%)" }} />

      <div className="relative z-10 text-center px-4">
        <h1
          ref={titleRef}
          className="font-display text-[12vw] md:text-[8vw] leading-none tracking-wider text-club-white uppercase font-extrabold text-glow-red"
        >
          ÜBER UNS
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-4 font-body text-xl md:text-2xl text-club-gray-light tracking-widest uppercase"
        >
          Mehr als ein Verein
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────── HORIZONTAL TIMELINE ──────────────────── */

const milestones = [
  {
    year: "1920",
    text: "Gründung des PSV Groß Umstadt",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&h=600&fit=crop",
  },
  {
    year: "1950",
    text: "Aufstieg in die Bezirksliga",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
  },
  {
    year: "1985",
    text: "Bau des neuen Vereinsheims",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=600&fit=crop",
  },
  {
    year: "2000",
    text: "Gründung der Jugendabteilung",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&h=600&fit=crop",
  },
  {
    year: "2024",
    text: "Zwei aktive Herrenmannschaften im Spielbetrieb",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=600&fit=crop",
  },
];

function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      if (!scrollContainerRef.current || !sectionRef.current) return;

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

      const panels = scrollContainerRef.current.querySelectorAll(".milestone-panel");
      panels.forEach((panel) => {
        const year = panel.querySelector(".milestone-year");
        if (year) {
          gsap.fromTo(year, { scale: 0.5, opacity: 0 }, {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-club-black">
      <div ref={scrollContainerRef} className="flex items-center h-full will-change-transform">
        <div className="shrink-0 w-screen h-full flex items-center justify-center px-8">
          <TextReveal as="h2" className="font-display text-[8vw] md:text-[5vw] text-club-white uppercase font-extrabold text-center">
            UNSERE GESCHICHTE
          </TextReveal>
        </div>

        {milestones.map((milestone) => (
          <div key={milestone.year} className="milestone-panel shrink-0 w-screen h-full relative flex items-center">
            <Image
              src={milestone.image}
              alt={milestone.text}
              fill
              sizes="100vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/70" />

            <div className="relative z-10 px-8 md:px-16 max-w-3xl">
              <span className="milestone-year font-display text-[20vw] md:text-[15vw] text-club-red/30 font-extrabold leading-none absolute -top-[5vw] left-4 md:left-12 select-none">
                {milestone.year}
              </span>
              <div className="milestone-text relative">
                <h3 className="font-display text-5xl md:text-7xl text-club-white uppercase font-extrabold mb-4">
                  {milestone.year}
                </h3>
                <p className="font-body text-xl md:text-2xl text-club-gray-light leading-relaxed max-w-xl">
                  {milestone.text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────── VORSTAND (3D FLIP CARDS) ──────────────────── */

const boardMembers = [
  { name: "Max Mustermann", role: "1. Vorsitzender", email: "vorsitz@psv-gross-umstadt.de", bio: "Seit 2018 beim PSV, führt den Verein mit Leidenschaft und Herz." },
  { name: "Erika Musterfrau", role: "2. Vorsitzende", email: "vorsitz2@psv-gross-umstadt.de", bio: "Organisiert Vereinsevents und kümmert sich um die Mitglieder." },
  { name: "Hans Schmidt", role: "Kassenwart", email: "kasse@psv-gross-umstadt.de", bio: "Behält die Finanzen des Vereins stets im Blick." },
  { name: "Lisa Weber", role: "Schriftführerin", email: "schriftfuehrer@psv-gross-umstadt.de", bio: "Dokumentiert die Vereinsgeschichte und Protokolle." },
];

function FlipCard({ member, index }: { member: (typeof boardMembers)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: index * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    cardRef,
    [index]
  );

  return (
    <div ref={cardRef} className="group perspective-[1000px]">
      <div className="relative w-full h-[320px] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 [backface-visibility:hidden] bg-club-dark rounded-xl p-6 text-center border border-club-dark-lighter flex flex-col items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-club-dark-lighter flex items-center justify-center mb-5">
            <User className="w-10 h-10 text-club-gray" />
          </div>
          <h3 className="font-display text-xl text-club-white uppercase font-bold">
            {member.name}
          </h3>
          <p className="font-body text-sm text-club-red font-semibold tracking-wide uppercase mt-1">
            {member.role}
          </p>
        </div>

        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-club-red rounded-xl p-6 text-center flex flex-col items-center justify-center">
          <h3 className="font-display text-xl text-club-white uppercase font-bold mb-3">
            {member.name}
          </h3>
          <p className="font-body text-sm text-club-white/90 leading-relaxed mb-4">
            {member.bio}
          </p>
          <a
            href={`mailto:${member.email}`}
            className="font-body text-sm text-club-white/80 hover:text-club-white transition-colors underline"
          >
            {member.email}
          </a>
        </div>
      </div>
    </div>
  );
}

function VorstandSection() {
  return (
    <section className="py-24 md:py-32 px-4 bg-club-black">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <TextReveal as="h2" className="font-display text-[6vw] md:text-[3.5vw] text-club-white uppercase font-extrabold">
            VORSTAND & ANSPRECHPARTNER
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {boardMembers.map((member, i) => (
            <FlipCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── VEREINSWERTE ──────────────────── */

const values = [
  { icon: Trophy, title: "Leidenschaft", description: "Fußball ist mehr als ein Sport – es ist unsere Leidenschaft. Auf dem Platz geben wir alles." },
  { icon: Users, title: "Gemeinschaft", description: "Zusammenhalt auf und neben dem Platz. Unser Verein lebt von den Menschen, die ihn gestalten." },
  { icon: Target, title: "Fairplay", description: "Respekt und Fairplay sind die Grundlage unseres Vereinslebens." },
];

function WerteSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      const cards = sectionRef.current?.querySelectorAll(".value-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6, delay: i * 0.15, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      });
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <TextReveal as="h2" className="font-display text-[6vw] md:text-[3.5vw] text-club-white uppercase font-extrabold">
            UNSERE WERTE
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="value-card group bg-club-dark rounded-xl p-8 border-t-4 border-club-red transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(200,16,46,0.2)]"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-club-red/10 mb-6 transition-colors duration-300 group-hover:bg-club-red/20">
                  <Icon className="w-7 h-7 text-club-red" />
                </div>
                <h3 className="font-display text-2xl text-club-white uppercase font-bold mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-club-gray-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── GALLERY WITH PARALLAX ──────────────────── */

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&h=400&fit=crop", alt: "Fußballfeld" },
  { src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop", alt: "Fußball" },
  { src: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=600&h=400&fit=crop", alt: "Stadion" },
  { src: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=400&fit=crop", alt: "Mannschaftsfeier" },
  { src: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=600&h=400&fit=crop", alt: "Fußballschuhe" },
  { src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&h=400&fit=crop", alt: "Fußballspiel" },
];

function GalerieSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      const images = sectionRef.current?.querySelectorAll(".gallery-item");
      images?.forEach((img, i) => {
        gsap.fromTo(
          img,
          { y: 40 + (i % 2 === 0 ? 20 : 0), opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6, delay: i * 0.08, ease: "power3.out",
            scrollTrigger: { trigger: img, start: "top 85%", toggleActions: "play none none none" },
          }
        );

        const inner = img.querySelector("img");
        if (inner) {
          gsap.to(inner, {
            y: -30,
            ease: "none",
            scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        }
      });
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-4 bg-club-black">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <TextReveal as="h2" className="font-display text-[6vw] md:text-[3.5vw] text-club-white uppercase font-extrabold">
            IMPRESSIONEN
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image) => (
            <div key={image.alt} className="gallery-item group relative overflow-hidden rounded-xl aspect-[3/2]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110 will-change-transform"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-club-red/0 transition-colors duration-300 group-hover:bg-club-red/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── PAGE ──────────────────────── */

export default function UeberUnsPage() {
  return (
    <>
      <HeroSection />
      <TimelineSection />
      <VorstandSection />
      <WerteSection />
      <GalerieSection />
    </>
  );
}
