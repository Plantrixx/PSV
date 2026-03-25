"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { gsap } from "gsap";

const teams = [
  {
    title: "1. MANNSCHAFT",
    subtitle: "Kreisliga B – Kreis Dieburg",
    href: "/teams/erste-mannschaft",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&h=1200&fit=crop",
  },
  {
    title: "2. MANNSCHAFT",
    subtitle: "Kreisliga C – Kreis Dieburg",
    href: "/teams/zweite-mannschaft",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=1200&h=1200&fit=crop",
  },
];

export default function TeamsPage() {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const router = useRouter();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      titleRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
    );

    [leftRef.current, rightRef.current].forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, x: i === 0 ? -60 : 60 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", delay: 0.5 + i * 0.2 }
      );
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const getWidth = (side: "left" | "right") => {
    if (!hoveredSide) return "50%";
    return hoveredSide === side ? "70%" : "30%";
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden" onMouseMove={handleMouseMove}>
      {/* Title overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-center pt-24 pointer-events-none">
        <h1
          ref={titleRef}
          className="font-display text-[8vw] md:text-[5vw] text-club-white uppercase font-extrabold tracking-wider text-glow-red"
        >
          UNSERE TEAMS
        </h1>
      </div>

      <div className="flex h-full">
        {teams.map((team, i) => {
          const side = i === 0 ? "left" : "right";
          const ref = i === 0 ? leftRef : rightRef;

          return (
            <div
              key={team.title}
              ref={ref}
              className="relative overflow-hidden cursor-pointer group"
              style={{
                width: getWidth(side),
                transition: "width 0.6s cubic-bezier(0.76, 0, 0.24, 1)",
              }}
              onMouseEnter={() => setHoveredSide(side)}
              onMouseLeave={() => setHoveredSide(null)}
              onClick={() => router.push(team.href)}
            >
              {/* Image */}
              <Image
                src={team.image}
                alt={team.title}
                fill
                sizes="50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />

              {/* Light effect following mouse */}
              {hoveredSide === side && (
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(600px circle at ${mousePos.x - (i === 0 ? 0 : window.innerWidth * (hoveredSide === "left" ? 0.7 : 0.3))}px ${mousePos.y}px, rgba(200,16,46,0.15), transparent 60%)`,
                  }}
                />
              )}

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
                <h2 className="font-display text-[6vw] md:text-[4vw] text-club-white uppercase font-extrabold tracking-wider text-center transition-transform duration-500 group-hover:scale-110">
                  {team.title}
                </h2>
                <p className="mt-2 font-body text-lg md:text-xl text-club-gray-light tracking-wider uppercase text-center">
                  {team.subtitle}
                </p>
                <div className="mt-6 font-display text-lg tracking-wider text-club-red uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  Zum Kader →
                </div>
              </div>

              {/* Divider line */}
              {i === 0 && (
                <div className="absolute right-0 top-0 bottom-0 w-px bg-club-red/30 z-20" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
