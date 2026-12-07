"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { GASTEC_COUNTRIES } from "@/lib/data/gastec-countries";

interface GastecCountriesDropdownProps {
  onSelect?: () => void;
  isActive?: boolean;
  transparent?: boolean;
}

export function GastecCountriesDropdown({
  onSelect,
  isActive = false,
  transparent = false,
}: GastecCountriesDropdownProps) {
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

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleCloseMenu}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`relative flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
          transparent
            ? isOpen || isActive
              ? "text-white font-bold"
              : "text-white/90 hover:text-white"
            : isOpen || isActive
            ? "text-[#0F2E53] font-bold"
            : "text-[#0F2E53]/75 hover:text-[#0F2E53]"
        }`}
      >
        <span>Gastec By Countries</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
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
        <div className="absolute right-0 top-full pt-2 z-50">
          <div
            className="min-w-[230px] rounded-xl border border-gray-100 bg-white shadow-xl py-2"
            role="menu"
          >
            <div className="px-4 py-2 border-b border-gray-100 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
              GCC Regional Supply
            </div>
            <div className="py-1">
              {GASTEC_COUNTRIES.map((country) => (
                <Link
                  key={country.slug}
                  href={`/${country.slug}`}
                  role="menuitem"
                  onClick={() => {
                    setIsOpen(false);
                    onSelect?.();
                  }}
                  className="block px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50 hover:text-[#0F2E53] transition-colors whitespace-nowrap"
                >
                  {country.navLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
