"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

interface BrandsDropdownProps {
  onSelect?: () => void;
  isActive?: boolean;
  transparent?: boolean;
}

interface ProductCategory {
  name: string;
  href: string;
  products: { name: string; href: string }[];
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    name: "Gastec",
    href: "/brands/gastec",
    products: [
      { name: "H2S Data Logger GHS-8AT-EX", href: "/products/h2s-data-loggerghs8atex" },
      { name: "Gas Sampling Pump GV-100S / GV-110S", href: "/products/gas-sampling-pump-gv100sgv100lsgv110s" },
    ],
  },
  {
    name: "Newson Gale",
    href: "/brands/newson-gale",
    products: [
      { name: "Bond-Rite® CLAMP", href: "/products/bond-rite-clamp" },
      { name: "Cen-Stat™ Cable Reels", href: "/products/cen-stat-cable-reels" },
    ],
  },
  {
    name: "Fraser",
    href: "/brands/fraser-anti-static-techniques",
    products: [
      { name: "NEOS 20 Intelligent Static Eliminator", href: "/products/neos-20-intelligent-static-eliminator" },
      { name: "1250 / 1250-S Static Eliminators", href: "/products/1250-1250-s-static-eliminators" },
    ],
  },
  {
    name: "IEP",
    href: "/brands/iep-technologies",
    products: [
      { name: "PHRD Suppressor", href: "/products/phrd-suppressor" },
      { name: "Spark Detector- SD300-EX and SDF300-EX", href: "/products/spark-detector-sd300-ex-and-sdf300-ex" },
    ],
  },
  {
    name: "Hydrorex",
    href: "/brands/hydrorex",
    products: [
      { name: "Charts & Pens", href: "/products/charts-pens" },
      { name: "Digital Pressure & Temp Chart Recorder", href: "/products/digital-pressure-temperature-chart-recorder-esi-series" },
    ],
  },
  {
    name: "Shimada",
    href: "/brands/shimada",
    products: [
      { name: "EX-Proof Conduits", href: "/products/sfc-flexible-conduits" },
      { name: "EX-Proof Junction Boxes", href: "/products/ex-proof-junction-boxes" },
    ],
  },
];

export function BrandsDropdown({
  onSelect,
  isActive = false,
  transparent = false,
}: BrandsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(false);
    onSelect?.();
  };

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleCloseMenu}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 ${
          transparent
            ? `focus-visible:ring-white ${
                isActive ? "text-white font-bold" : "text-white/90 hover:text-white font-medium"
              }`
            : `focus-visible:ring-[#0F2E53] ${
                isActive
                  ? "text-[#0F2E53] font-bold"
                  : "text-[#0F2E53]/75 hover:text-[#0F2E53] font-medium"
              }`
        }`}
      >
        <span>Our Products</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
        {isActive && (
          <span
            className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full ${
              transparent ? "bg-white" : "bg-[#0F2E53]"
            }`}
          />
        )}
      </button>

      {/* Dropdown Menu Panel (pt-2 bridges the gap so mouse never leaves the hover zone) */}
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[780px] max-w-[94vw] z-50">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            {/* Header Row */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="text-[15px] font-bold text-[#0F2E53]">
                Our Products
              </span>
              <Link
                href="/#brands"
                onClick={handleLinkClick}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0F2E53] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Brands
            </div>

            {/* 6 Main Product Categories (each with 2 sample products + View more) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRODUCT_CATEGORIES.map((category) => (
                <div
                  key={category.name}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 flex flex-col justify-between hover:border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <Link
                      href={category.href}
                      onClick={handleLinkClick}
                      className="text-[14px] font-bold text-[#0F2E53] hover:text-[#0066FF] transition-colors block pb-2 mb-2.5 border-b border-slate-200/70"
                    >
                      {category.name}
                    </Link>

                    <ul className="space-y-2">
                      {category.products.map((product) => (
                        <li key={product.name}>
                          <Link
                            href={product.href}
                            onClick={handleLinkClick}
                            className="group flex items-start gap-2 text-[12.5px] text-slate-600 hover:text-[#0F2E53] transition-colors leading-snug"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#0F2E53] transition-colors shrink-0 mt-1.5" />
                            <span>{product.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200/60">
                    <Link
                      href={category.href}
                      onClick={handleLinkClick}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0066FF] hover:text-[#0F2E53] transition-colors"
                    >
                      <span>View more</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Footer Bar */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-slate-500">
                Certified calibration, installation &amp; technical solutions
              </span>
              {/* <Link
                href="/experience-centre"
                onClick={handleLinkClick}
                className="inline-flex items-center gap-1 font-semibold text-[#0066FF] hover:text-[#0F2E53] transition-colors shrink-0"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
