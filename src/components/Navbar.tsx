"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/ueber-uns", label: "Über uns" },
  {
    href: "/teams",
    label: "Teams",
    children: [
      {
        href: "/teams/erste-mannschaft",
        label: "1. Mannschaft",
        subChildren: [
          { href: "/teams/erste-mannschaft/spielplan", label: "Spielplan" },
          { href: "/teams/erste-mannschaft/tabelle", label: "Tabelle" },
        ],
      },
      {
        href: "/teams/zweite-mannschaft",
        label: "2. Mannschaft",
        subChildren: [
          { href: "/teams/zweite-mannschaft/spielplan", label: "Spielplan" },
          { href: "/teams/zweite-mannschaft/tabelle", label: "Tabelle" },
        ],
      },
    ],
  },
  { href: "/spielplaene", label: "Spielpläne" },
  { href: "/vereinsheim", label: "Vereinsheim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [teamsOpen, setTeamsOpen] = useState(false);
  const pathname = usePathname();

  const hamburgerTopRef = useRef<HTMLSpanElement>(null);
  const hamburgerMiddleRef = useRef<HTMLSpanElement>(null);
  const hamburgerBottomRef = useRef<HTMLSpanElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hamburger morph animation
  useEffect(() => {
    const top = hamburgerTopRef.current;
    const mid = hamburgerMiddleRef.current;
    const bot = hamburgerBottomRef.current;
    if (!top || !mid || !bot) return;

    if (mobileOpen) {
      gsap.to(top, { rotation: 45, y: 8, duration: 0.3, ease: "power2.inOut" });
      gsap.to(mid, { opacity: 0, duration: 0.15 });
      gsap.to(bot, { rotation: -45, y: -8, duration: 0.3, ease: "power2.inOut" });
    } else {
      gsap.to(top, { rotation: 0, y: 0, duration: 0.3, ease: "power2.inOut" });
      gsap.to(mid, { opacity: 1, duration: 0.15, delay: 0.15 });
      gsap.to(bot, { rotation: 0, y: 0, duration: 0.3, ease: "power2.inOut" });
    }
  }, [mobileOpen]);

  // Mobile menu stagger animation
  useEffect(() => {
    if (mobileOpen && mobileLinksRef.current) {
      const links = mobileLinksRef.current.querySelectorAll(".mobile-nav-link");
      gsap.fromTo(
        links,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", delay: 0.2 }
      );
    }
  }, [mobileOpen]);

  // Lock body scroll
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? "glass-nav" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Shield className="w-8 h-8 text-club-red" />
            </motion.div>
            <span className="font-display text-xl md:text-2xl tracking-wide text-club-white font-bold uppercase">
              PSV Groß Umstadt
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setTeamsOpen(true)}
                  onMouseLeave={() => setTeamsOpen(false)}
                >
                  <button className="relative flex items-center gap-1 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-club-gray-light hover:text-club-white transition-colors duration-200 group">
                    {link.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${teamsOpen ? "rotate-180" : ""}`}
                    />
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-club-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </button>
                  <AnimatePresence>
                    {teamsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-64 bg-club-dark/95 backdrop-blur-lg border border-club-dark-lighter rounded-lg shadow-xl overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <div key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-4 py-3 text-sm font-semibold text-club-white hover:bg-club-red/20 transition-colors duration-200"
                            >
                              {child.label}
                            </Link>
                            {child.subChildren && (
                              <div className="bg-club-black/30 px-4 py-2">
                                {child.subChildren.map((subChild) => (
                                  <Link
                                    key={subChild.href}
                                    href={subChild.href}
                                    className="block px-2 py-2 text-xs text-club-gray-light hover:text-club-red transition-colors duration-200 ml-2"
                                  >
                                    {subChild.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group ${
                    pathname === link.href ? "text-club-white" : "text-club-gray-light hover:text-club-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-club-red transition-transform duration-300 origin-left ${
                      pathname === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              )
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 relative z-[110] w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
            aria-label="Menü öffnen"
          >
            <span ref={hamburgerTopRef} className="block w-6 h-[2px] bg-club-white origin-center" />
            <span ref={hamburgerMiddleRef} className="block w-6 h-[2px] bg-club-white origin-center" />
            <span ref={hamburgerBottomRef} className="block w-6 h-[2px] bg-club-white origin-center" />
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] bg-club-black flex items-center justify-center"
          >
            <div ref={mobileLinksRef} className="flex flex-col items-center gap-6">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="flex flex-col items-center gap-3">
                    <span className="mobile-nav-link font-display text-4xl sm:text-5xl uppercase tracking-wider text-club-gray-light">
                      {link.label}
                    </span>
                    {link.children.map((child) => (
                      <div key={child.href} className="flex flex-col items-center gap-1">
                        <Link
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="mobile-nav-link font-display text-2xl uppercase tracking-wider text-club-white hover:text-club-red transition-colors duration-200"
                        >
                          {child.label}
                        </Link>
                        {child.subChildren && (
                          <div className="flex flex-col items-center gap-1">
                            {child.subChildren.map((subChild) => (
                              <Link
                                key={subChild.href}
                                href={subChild.href}
                                onClick={() => setMobileOpen(false)}
                                className="mobile-nav-link font-display text-lg uppercase tracking-wider text-club-gray hover:text-club-red transition-colors duration-200"
                              >
                                {subChild.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`mobile-nav-link font-display text-4xl sm:text-5xl uppercase tracking-wider transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-club-red"
                        : "text-club-white hover:text-club-red"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
