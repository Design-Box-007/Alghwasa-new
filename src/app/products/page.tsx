import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Factory, ShieldCheck, Flame, Droplets } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProductsHeroHotspots } from "@/components/products/ProductsHeroHotspots";
import { AllProductsCatalog } from "@/components/products/AllProductsCatalog";

export const metadata: Metadata = {
  title: "All Industrial Safety Products & Equipment | Al Ghwasa Dubai",
  description:
    "Browse our complete range of certified industrial safety, gas detection, static grounding, static neutralization, explosion protection, and pressure measurement equipment.",
};

const FEATURED_INDUSTRIES = [
  {
    title: "Oil & Gas Refineries & Tank Farms",
    icon: Flame,
  },
  {
    title: "Petrochemical & Chemical Plants",
    icon: Factory,
  },
  {
    title: "Hazardous Area Static Protection",
    icon: ShieldCheck,
  },
  {
    title: "Marine, Offshore & Wastewater",
    icon: Droplets,
  },
];

export default function AllProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F2E53]">
      <SiteHeader />

      <main className="flex-1 bg-white">
        {/* 1. FULL-WIDTH INTERACTIVE HOTSPOT HERO BANNER */}
        <ProductsHeroHotspots />

        {/* 2. 4-COLUMN INDUSTRY / CAPABILITY HIGHLIGHTS */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_INDUSTRIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col items-center text-center gap-3 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0F2E53] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#0F2E53] leading-snug">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. SYSTEM OVERVIEW SCHEMATIC BANNER */}
        {/* <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="relative w-full h-64 sm:h-80 lg:h-[400px] bg-slate-50">
              <Image
                src="/images/industrial-facility-annotated.jpg"
                alt="Integrated Industrial Safety & Protection Architecture"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section> */}

        {/* 4. SEARCH + SIDEBAR FILTERS + 4-COL PAGINATED PRODUCT GRID */}
        <AllProductsCatalog />

        {/* 5. BOTTOM HELP CTA BANNER (THIS WEBSITE'S NAVY STYLE) */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4">
          <div className="rounded-2xl bg-gradient-to-r from-[#0F2E53] to-[#164377] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                Need help specifying the right equipment?
              </h2>
            </div>
            <div className="max-w-lg w-full">
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-5">
                Our engineers can advise on the correct equipment for your facility&apos;s hazardous area classification, certification requirements, and application. Get in touch and we&apos;ll respond within 24 hours.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0F2E53] px-6 py-2.5 text-sm font-semibold shadow-sm hover:bg-slate-100 transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
