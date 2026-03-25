"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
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
          y: 120,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1920&h=1080&fit=crop"
        alt="Vereinsheim"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(200,16,46,0.1) 0%, transparent 70%)" }} />

      <div className="relative z-10 text-center px-4">
        <h1 ref={titleRef} className="font-display text-[10vw] md:text-[7vw] leading-none tracking-wider text-club-white uppercase font-extrabold text-glow-red">
          VEREINSHEIM
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 font-body text-xl md:text-2xl text-club-gray-light tracking-widest uppercase"
        >
          Unser Zuhause
        </motion.p>
      </div>
    </section>
  );
}

/* ──────────────────── BESCHREIBUNG ──────────────────── */

function BeschreibungSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      if (leftRef.current) {
        gsap.fromTo(leftRef.current, { x: -60, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
        });
      }
      if (rightRef.current) {
        gsap.fromTo(rightRef.current, { x: 60, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[3.5vw] text-club-white uppercase font-extrabold mb-12">
          DAS HERZ DES VEREINS
        </TextReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div ref={leftRef} className="space-y-5 font-body text-lg text-club-gray-light leading-relaxed">
            <p>Unser Vereinsheim ist der zentrale Treffpunkt für alle Spieler, Mitglieder und Fans des PSV Groß Umstadt. Hier kommen Fußballbegeisterte zusammen, um gemeinsam zu feiern und die Gemeinschaft zu pflegen.</p>
            <p>Ob nach dem Training, am Spieltag oder bei besonderen Vereinsveranstaltungen – das Vereinsheim bietet den perfekten Rahmen für gesellige Stunden.</p>
            <p>Neben dem regulären Betrieb finden hier regelmäßig Veranstaltungen, Feiern und Mannschaftsabende statt. Es ist das Herz unseres Vereinslebens.</p>
          </div>

          <div ref={rightRef} className="relative w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&h=400&fit=crop"
              alt="Vereinsheim PSV Groß Umstadt"
              fill
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── COPSV ──────────────────── */

function CopsvSection() {
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 40, opacity: 0, scale: 0.95 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%", toggleActions: "play none none none" },
      });
    },
    ref
  );

  return (
    <section className="py-20 md:py-28 px-4 bg-club-black">
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className="relative rounded-2xl p-8 md:p-12 bg-club-dark border border-club-red/40 text-center glow-red"
        >
          <h2 className="font-display text-4xl md:text-5xl text-club-white uppercase font-extrabold mb-4">
            Club of PSV
          </h2>
          <div className="mx-auto h-1 w-16 bg-club-red rounded-full mb-6" />
          <p className="font-body text-lg text-club-gray-light leading-relaxed max-w-2xl mx-auto mb-8">
            Besuche die offizielle Seite unseres Vereinsheims für aktuelle Veranstaltungen und Speisekarte.
          </p>
          <MagneticButton
            as="a"
            href="https://www.copsv.de"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-club-red font-display text-xl tracking-wider text-club-white uppercase font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,16,46,0.5)] hover:bg-club-red-dark"
            strength={0.3}
          >
            <span>Zur COPSV Website</span>
            <ExternalLink className="w-6 h-6" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── ÖFFNUNGSZEITEN (FLIP CARDS) ──────────────────── */

const oeffnungszeiten = [
  { day: "Montag", hours: "Geschlossen", closed: true },
  { day: "Dienstag", hours: "Geschlossen", closed: true },
  { day: "Mittwoch", hours: "17:00 – 22:00 Uhr", closed: false },
  { day: "Donnerstag", hours: "17:00 – 22:00 Uhr", closed: false },
  { day: "Freitag", hours: "17:00 – 23:00 Uhr", closed: false },
  { day: "Samstag", hours: "14:00 – 23:00 Uhr", note: "An Spieltagen ab 12:00 Uhr", closed: false },
  { day: "Sonntag", hours: "10:00 – 22:00 Uhr", note: "An Spieltagen ab 10:00 Uhr", closed: false },
];

function FlipDay({ item, index }: { item: (typeof oeffnungszeiten)[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(ref.current, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.4, delay: index * 0.06, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", toggleActions: "play none none none" },
      });
    },
    ref,
    [index]
  );

  return (
    <div
      ref={ref}
      className="perspective-[600px] cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div className={`relative w-full h-24 transition-transform duration-500 [transform-style:preserve-3d] ${flipped ? "[transform:rotateX(180deg)]" : ""}`}>
        <div className={`absolute inset-0 [backface-visibility:hidden] rounded-xl flex items-center justify-center ${item.closed ? "bg-club-dark/60" : "bg-club-dark"} border border-club-dark-lighter`}>
          <span className="font-display text-xl text-club-white uppercase font-bold">{item.day}</span>
        </div>
        <div className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateX(180deg)] rounded-xl flex flex-col items-center justify-center px-3 ${item.closed ? "bg-club-dark-lighter" : "bg-club-red"}`}>
          <span className="font-body text-sm text-club-white font-semibold text-center">{item.hours}</span>
          {item.note && <span className="font-body text-xs text-club-white/80 mt-1 text-center">{item.note}</span>}
        </div>
      </div>
    </div>
  );
}

function OeffnungszeitenSection() {
  return (
    <section className="py-20 md:py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <Clock className="w-8 h-8 text-club-red" />
          <TextReveal as="h2" className="font-display text-[6vw] md:text-[3vw] text-club-white uppercase font-extrabold">
            ÖFFNUNGSZEITEN
          </TextReveal>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {oeffnungszeiten.map((item, i) => (
            <FlipDay key={item.day} item={item} index={i} />
          ))}
        </div>

        <p className="mt-6 text-center font-body text-sm text-club-gray">
          Hover über einen Tag, um die Öffnungszeiten zu sehen
        </p>
      </div>
    </section>
  );
}

/* ──────────────────── KONTAKT ──────────────────── */

function KontaktSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      if (leftRef.current) {
        gsap.fromTo(leftRef.current, { x: -40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
        });
      }
      if (rightRef.current) {
        gsap.fromTo(rightRef.current, { x: 40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
        });
      }
    },
    sectionRef
  );

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 bg-club-black">
      <div className="max-w-6xl mx-auto">
        <TextReveal as="h2" className="font-display text-[6vw] md:text-[3.5vw] text-club-white uppercase font-extrabold mb-12">
          KONTAKT & ANFAHRT
        </TextReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div ref={leftRef} className="bg-club-dark rounded-xl p-6 md:p-8 space-y-6">
            <h3 className="font-display text-2xl text-club-white uppercase font-bold">Kontaktdaten</h3>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-club-red shrink-0 mt-1" />
              <div className="font-body text-club-gray-light">
                <p>Sportplatz Groß Umstadt</p>
                <p>Am Sportfeld 1</p>
                <p>64823 Groß Umstadt</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-club-red shrink-0" />
              <span className="font-body text-club-gray-light">Telefonnummer (Platzhalter)</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-club-red shrink-0" />
              <span className="font-body text-club-gray-light">E-Mail Adresse (Platzhalter)</span>
            </div>
          </div>

          <div ref={rightRef} className="bg-club-dark rounded-xl p-6 md:p-8">
            <h3 className="font-display text-2xl text-club-white uppercase font-bold mb-4">Anfahrt</h3>
            <div className="rounded-xl overflow-hidden h-[300px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2573.5!2d8.93!3d49.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDnCsDUyJzEyLjAiTiA4wrA1NSc0OC4wIkU!5e0!3m2!1sde!2sde!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.95) contrast(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Anfahrt zum Sportplatz"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── PAGE ──────────────────────── */

export default function VereinsheimPage() {
  return (
    <>
      <HeroSection />
      <BeschreibungSection />
      <CopsvSection />
      <OeffnungszeitenSection />
      <KontaktSection />
    </>
  );
}
