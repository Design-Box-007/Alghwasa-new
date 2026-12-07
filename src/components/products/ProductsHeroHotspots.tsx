"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mouse } from "lucide-react";

interface Hotspot {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  href: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "chart-recorders",
    label: "Chart Recorders and Pressure Testing",
    description: "Hydrostatic test benches, circular chart recorders & pressure gauges.",
    x: 20,
    y: 41,
    href: "/brands/hydrorex",
  },
  {
    id: "explosion-protection",
    label: "Explosion Protection",
    description: "Active explosion suppression, isolation valves & flameless venting.",
    x: 19,
    y: 55,
    href: "/brands/iep-technologies",
  },
  {
    id: "static-grounding",
    label: "Static Grounding and Bonding Solutions",
    description: "ATEX/IECEx certified Earth-Rite & Bond-Rite static grounding systems.",
    x: 31,
    y: 60,
    href: "/brands/newson-gale",
  },
  {
    id: "gas-analyzing",
    label: "Gas Analyzing Equipments",
    description: "GASTEC Japan detector tubes, GV-100S pumps & toxic gas loggers.",
    x: 58,
    y: 27,
    href: "/gastec-products",
  },
  {
    id: "static-neutralization",
    label: "Static Neutralization and Generations",
    description: "Fraser DC ionizing bars, air knives & static eliminator systems.",
    x: 62,
    y: 44,
    href: "/brands/fraser-anti-static-techniques",
  },
  {
    id: "ex-electrical",
    label: "EX-Proof Electrical & Safety",
    description: "Shimada Zone 1 & Zone 21 flameproof conduits, boxes & enclosures.",
    x: 62,
    y: 51,
    href: "/brands/shimada",
  },
  {
    id: "measuring-devices",
    label: "Measuring Devices",
    description: "Precision gauges, digital pressure recorders & field test instruments.",
    x: 60,
    y: 82,
    href: "/brands/hydrorex",
  },
];

export function ProductsHeroHotspots() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="w-full bg-white p-3 sm:p-5">
      <div className="relative w-full aspect-[16/9] min-h-[340px] max-h-[680px] rounded-[20px] overflow-hidden shadow-md bg-slate-900 select-none">
        {/* Full Vivid Facility Image */}
        <Image
          src="/images/products-industrial-hero.png"
          alt="Industrial Safety Equipment Facility Overview"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle bottom vignette for bottom-center hint legibility */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

        {/* Interactive Hotspot Labels & Dots */}
        {HOTSPOTS.map((spot) => {
          const isHovered = hoveredId === spot.id;
          return (
            <div
              key={spot.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => setHoveredId(spot.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Link
                href={spot.href}
                className="group inline-flex items-center gap-2 focus:outline-none"
              >
                <span className="relative flex items-center justify-center w-3.5 h-3.5 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-cyan-400/75 animate-ping" />
                  <span className="relative w-2.5 h-2.5 rounded-full bg-[#0284c7] ring-2 ring-white shadow" />
                </span>

                <span className="hidden sm:inline-block rounded-md bg-[#0F2E53]/95 hover:bg-[#164377] text-white px-3 py-1.5 text-[11px] lg:text-xs font-semibold shadow-lg border border-white/15 whitespace-nowrap transition-colors">
                  {spot.label}
                </span>
              </Link>

              {/* Hover Popover Card */}
              {isHovered && (
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 rounded-xl bg-white p-3.5 shadow-2xl border border-slate-200 z-30">
                  <p className="text-xs font-bold text-[#0F2E53] mb-1">{spot.label}</p>
                  <p className="text-[11px] text-slate-600 leading-relaxed mb-2.5">
                    {spot.description}
                  </p>
                  <Link
                    href={spot.href}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0284c7] hover:text-[#0F2E53] transition-colors"
                  >
                    <span>View Products</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom Center Explore Hint */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2E53]/70 backdrop-blur-xs px-4 py-1.5 text-white text-xs font-medium shadow">
            <Mouse className="w-3.5 h-3.5" />
            <span>Hover over the hotspots to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}
