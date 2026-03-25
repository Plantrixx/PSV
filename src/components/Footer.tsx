"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Shield, Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import { useGsapContext } from "@/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { href: "/", label: "Startseite" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/teams/erste-mannschaft", label: "1. Mannschaft" },
  { href: "/teams/zweite-mannschaft", label: "2. Mannschaft" },
  { href: "/spielplaene", label: "Spielpläne" },
  { href: "/vereinsheim", label: "Vereinsheim" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      // Background text parallax
      if (bgTextRef.current) {
        gsap.fromTo(
          bgTextRef.current,
          { y: 100 },
          {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }

      // Content reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    footerRef
  );

  return (
    <footer ref={footerRef} className="relative bg-club-dark overflow-hidden">
      {/* Giant background PSV text */}
      <div
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display text-[20vw] font-extrabold uppercase tracking-wider text-club-white/[0.03] leading-none">
          PSV
        </span>
      </div>

      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* Vereinsinfo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-club-red" />
              <span className="font-display text-2xl tracking-wide font-bold uppercase">
                PSV Groß Umstadt
              </span>
            </div>
            <p className="text-club-gray text-sm leading-relaxed mb-4">
              Tradition, Leidenschaft und Gemeinschaft – seit Generationen der
              Fußballverein im Herzen von Groß-Umstadt.
            </p>
            <div className="flex items-start gap-2 text-club-gray text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-club-red" />
              <span>
                Sportplatz am Richen
                <br />
                64823 Groß-Umstadt
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl tracking-wide mb-4 text-club-white font-bold uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-club-gray text-sm hover:text-club-red transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt & Social Media */}
          <div>
            <h3 className="font-display text-xl tracking-wide mb-4 text-club-white font-bold uppercase">
              Kontakt & Social Media
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-club-gray text-sm">
                <Mail className="w-4 h-4 text-club-red" />
                <a
                  href="mailto:info@psv-gross-umstadt.de"
                  className="hover:text-club-red transition-colors duration-200"
                >
                  info@psv-gross-umstadt.de
                </a>
              </div>
              <div className="flex items-center gap-2 text-club-gray text-sm">
                <Phone className="w-4 h-4 text-club-red" />
                <span>Vereinsheim: 06078 / XXXXX</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
                { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
                { icon: Mail, label: "E-Mail", href: "mailto:info@psv-gross-umstadt.de" },
              ].map((social) => (
                <MagneticButton
                  key={social.label}
                  as="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-club-dark-lighter rounded-lg text-club-gray hover:text-club-red hover:bg-club-dark-lighter/80 transition-all duration-200 inline-block"
                  strength={0.4}
                >
                  <social.icon className="w-5 h-5" />
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-club-dark-lighter flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-club-gray text-xs">
            &copy; {new Date().getFullYear()} PSV Groß Umstadt. Alle Rechte vorbehalten.
          </p>
          <p className="text-club-gray text-xs">
            Powered by{" "}
            <a
              href="https://plantrixx.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-club-red hover:text-club-red-light transition-colors duration-200"
            >
              Plantrixx
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
