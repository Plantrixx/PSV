"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface TeamSubNavProps {
  basePath: string;
  active: "kader" | "spielplan" | "tabelle";
}

export default function TeamSubNav({ basePath, active }: TeamSubNavProps) {
  const pathname = usePathname();

  const tabs = [
    { id: "kader", label: "Kader", href: basePath },
    { id: "spielplan", label: "Spielplan", href: `${basePath}/spielplan` },
    { id: "tabelle", label: "Tabelle", href: `${basePath}/tabelle` },
  ] as const;

  return (
    <div className="flex justify-center mb-12 px-4">
      <div className="inline-flex rounded-lg overflow-hidden bg-club-dark p-1 gap-1 border border-club-dark-lighter">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`relative px-6 md:px-8 py-2.5 md:py-3 font-display text-sm md:text-base tracking-wider uppercase font-bold transition-all duration-300 rounded-md ${
              active === tab.id
                ? "bg-club-red text-club-white shadow-[0_0_20px_rgba(200,16,46,0.4)]"
                : "text-club-gray hover:text-club-white hover:bg-club-dark-lighter/50"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
