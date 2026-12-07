"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface GastecDropdownProps {
  onSelect?: () => void;
  isActive?: boolean;
  transparent?: boolean;
}

const TOP_CATEGORIES = [
  {
    title: "Specialised Sampling Kits",
    href: "/gastec-products/specialised-sampling-kits",
    items: [
      { label: "H2S Data Logger-GHS-8AT-EX", href: "/products/h2s-data-loggerghs8atex" },
      { label: "GASTEC Compressed Breathing Air Measurement Kit CG-1", href: "/products/gastec-compressed-breathing-air-measurement-kit-cg1" },
      { label: "Toxic gas detection kit TG-1", href: "/products/toxic-gas-detection-kit-tg1" },
      { label: "Automatic Air Sampling Pump GSP-501FT", href: "/products/automatic-air-sampling-pump-gsp501ft" },
    ],
  },
  {
    title: "Gas Generator Solutions",
    href: "/gastec-products/gas-generator-solutions",
    items: [
      { label: "Permeater PD-1C", href: "/products/permeater-pd1c" },
    ],
  },
  {
    title: "Gas Detection Passive Monitoring",
    href: "/gastec-products/gas-detection-passive-monitoring",
    items: [
      { label: "Dosimeter Tubes – TWA", href: "/products/dosimeter-tubes-twa" },
    ],
  },
];

const TUBE_SYSTEM_CATEGORY = {
  title: "Gas Detector Tube System",
  href: "/gastec-products/gas-detector-tube-system",
  items: [
    { label: "Gas Sampling Pump GV-100S / GV-100LS / GV-110S", href: "/products/gas-sampling-pump-gv100sgv100lsgv110s" },
  ],
};

const ACCESSORIES_CATEGORY = {
  title: "Accessories",
  href: "/gastec-products/accessories",
  items: [
    { label: "351A Extension Hoses", href: "/products/351a-extension-hoses" },
    { label: "Fumigation Probe 380", href: "/products/fumigation-probe-380" },
    { label: "Pyrotec Pyrolyzer 860", href: "/products/pyrotec-pyrolyzer-860" },
    { label: "Extension Pole 350BP-2", href: "/products/extension-pole-350bp2" },
    { label: "Twin Tube Holder GV500", href: "/products/twin-tube-holder-gv500" },
  ],
};

export function GastecDropdown({
  onSelect,
  isActive = false,
  transparent = false,
}: GastecDropdownProps) {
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

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 ${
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
        <span>Gastec Products</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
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

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[820px] max-w-[94vw] z-50">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            {/* TOP ROW: 3 Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {TOP_CATEGORIES.map((cat) => (
                <div key={cat.title}>
                  <Link
                    href={cat.href}
                    onClick={handleLinkClick}
                    className="block text-[14px] font-bold text-[#0F2E53] hover:text-[#0284c7] pb-2.5 mb-3 border-b border-slate-100 transition-colors"
                  >
                    {cat.title}
                  </Link>
                  <ul className="space-y-2.5">
                    {cat.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={handleLinkClick}
                          className="group flex items-start gap-2.5 text-[13px] text-slate-600 hover:text-[#0F2E53] transition-colors leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#0F2E53] transition-colors shrink-0 mt-1.5" />
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* DIVIDER */}
            <div className="my-5 border-t border-slate-100" />

            {/* BOTTOM ROW: Gas Detector Tube System (1 col) + Accessories (2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div>
                <Link
                  href={TUBE_SYSTEM_CATEGORY.href}
                  onClick={handleLinkClick}
                  className="block text-[14px] font-bold text-[#0F2E53] hover:text-[#0284c7] pb-2.5 mb-3 border-b border-slate-100 transition-colors"
                >
                  {TUBE_SYSTEM_CATEGORY.title}
                </Link>
                <ul className="space-y-2.5">
                  {TUBE_SYSTEM_CATEGORY.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className="group flex items-start gap-2.5 text-[13px] text-slate-600 hover:text-[#0F2E53] transition-colors leading-snug"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#0F2E53] transition-colors shrink-0 mt-1.5" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-2">
                <Link
                  href={ACCESSORIES_CATEGORY.href}
                  onClick={handleLinkClick}
                  className="block text-[14px] font-bold text-[#0F2E53] hover:text-[#0284c7] pb-2.5 mb-3 border-b border-slate-100 transition-colors"
                >
                  {ACCESSORIES_CATEGORY.title}
                </Link>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {ACCESSORIES_CATEGORY.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className="group flex items-start gap-2.5 text-[13px] text-slate-600 hover:text-[#0F2E53] transition-colors leading-snug"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#0F2E53] transition-colors shrink-0 mt-1.5" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
