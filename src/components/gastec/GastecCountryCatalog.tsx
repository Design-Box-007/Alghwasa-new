"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { GASTEC_CATEGORIES, GASTEC_PRODUCTS } from "@/lib/data/gastec-products";

interface GastecCountryCatalogProps {
  title: string;
  subtitle: string;
}

const POPULAR_SLUGS = [
  "h2s-data-loggerghs8atex",
  "gastec-compressed-breathing-air-measurement-kit-cg1",
  "toxic-gas-detection-kit-tg1",
  "automatic-air-sampling-pump-gsp501ft",
  "gas-sampling-pump-gv100sgv100lsgv110s",
  "permeater-pd1c",
  "351a-extension-hoses",
  "fumigation-probe-380",
];

const TAB_LIST = [
  { id: "popular", label: "Popular Products" },
  { id: "specialised-sampling-kits", label: "Specialised Sampling Kits" },
  { id: "gas-detector-tube-system", label: "Gas Detector Tube System" },
  { id: "gas-generator-solutions", label: "Gas Generator Solutions" },
  { id: "gas-detection-passive-monitoring", label: "Gas Detection Passive Monitoring" },
  { id: "accessories", label: "Accessories" },
];

export function GastecCountryCatalog({ title, subtitle }: GastecCountryCatalogProps) {
  const [activeTab, setActiveTab] = useState<string>("popular");

  const displayedProducts = useMemo(() => {
    if (activeTab === "popular") {
      return POPULAR_SLUGS.map((slug) => GASTEC_PRODUCTS.find((p) => p.slug === slug)).filter(
        (p): p is (typeof GASTEC_PRODUCTS)[number] => Boolean(p)
      );
    }
    const category = GASTEC_CATEGORIES.find((c) => c.slug === activeTab);
    if (!category) return [];
    return category.productSlugs
      .map((slug) => GASTEC_PRODUCTS.find((p) => p.slug === slug))
      .filter((p): p is (typeof GASTEC_PRODUCTS)[number] => Boolean(p));
  }, [activeTab]);

  return (
    <section className="w-full px-6 lg:px-10 py-8 bg-white">
      <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] mb-3 text-center">
        {title}
      </h2>
      <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-6">{subtitle}</p>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-start gap-2.5 mb-8">
        {TAB_LIST.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0F2E53] text-white border-[#0F2E53] shadow-sm"
                  : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:text-[#0F2E53]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full">
        {displayedProducts.map((product) => {
          const primarySpec = product.statCircles?.[0];
          const specText = primarySpec
            ? `${primarySpec.label}: ${primarySpec.value}`
            : product.model || product.categoryLabel;

          return (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between h-full overflow-hidden hover:shadow-md hover:border-[#0F2E53]/30 transition-all"
            >
              <div>
                <div className="relative h-56 w-full bg-white flex items-center justify-center p-5 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="px-4 pb-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1D4ED8] mb-1.5">
                    <Sparkles className="w-3 h-3 text-[#1D4ED8]" />
                    <span>
                      {activeTab === "popular" ? "Popular" : "GASTEC Certified"} •{" "}
                      {product.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-semibold text-[#0F2E53] text-base mb-1.5 line-clamp-2 group-hover:text-[#164377] transition-colors">
                    {product.model && product.model.length > product.name.length
                      ? product.model
                      : product.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {product.overviewDescription}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 truncate">{specText}</span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#0F2E53] text-white shrink-0 group-hover:bg-[#164377] transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
