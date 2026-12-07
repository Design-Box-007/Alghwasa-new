"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GASTEC_CATEGORIES, GASTEC_PRODUCTS } from "@/lib/data/gastec-products";

export function GastecCategoryBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const activeCategoryMeta = useMemo(
    () => GASTEC_CATEGORIES.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  const displayedProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return GASTEC_PRODUCTS;
    }
    if (!activeCategoryMeta) return [];
    return GASTEC_PRODUCTS.filter((p) => activeCategoryMeta.productSlugs.includes(p.slug));
  }, [selectedCategory, activeCategoryMeta]);

  return (
    <div className="mt-16 sm:mt-20">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
          {activeCategoryMeta ? activeCategoryMeta.name : "GASTEC Product Categories"}
        </h2>
        <p className="mt-2.5 text-xs sm:text-sm text-blue-100/80 leading-relaxed">
          {activeCategoryMeta
            ? activeCategoryMeta.overviewDescription
            : "Select a GASTEC category below to explore all specialised sampling kits, gas generators, passive dosimeter tubes, detector tube pumps, and accessories."}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
            selectedCategory === "all"
              ? "bg-white text-[#0F2E53] border-white shadow-md"
              : "bg-white/10 text-white border-white/25 hover:bg-white/20"
          }`}
        >
          All Categories ({GASTEC_PRODUCTS.length})
        </button>

        {GASTEC_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                isActive
                  ? "bg-white text-[#0F2E53] border-white shadow-md"
                  : "bg-white/10 text-white border-white/25 hover:bg-white/20"
              }`}
            >
              {cat.name} ({cat.productSlugs.length})
            </button>
          );
        })}
      </div>

      {activeCategoryMeta && (
        <div className="flex justify-center mb-8">
          <Link
            href={`/gastec-products/${activeCategoryMeta.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 px-4 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            <span>Open {activeCategoryMeta.name} Category Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Product Grid */}
      <div
        className={`grid grid-cols-1 ${
          displayedProducts.length === 1
            ? "max-w-sm mx-auto"
            : displayedProducts.length === 3 || displayedProducts.length === 5
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : "sm:grid-cols-2 lg:grid-cols-4"
        } gap-5`}
      >
        {displayedProducts.map((item) => (
          <div
            key={item.slug}
            className="rounded-xl bg-white text-[#0F2E53] p-4 sm:p-5 flex flex-col justify-between shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="relative w-full h-36 sm:h-40 rounded-lg bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  fill
                  sizes="250px"
                  className="object-contain p-3"
                />
              </div>

              <span className="text-[11px] font-semibold text-[#0284c7] block">
                {item.categoryLabel}
              </span>

              <h3 className="text-sm sm:text-[15px] font-bold text-[#0F2E53] mt-1 leading-snug">
                {item.model}
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                {item.overviewDescription}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500">View Specifications</span>
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.model}`}
                className="w-7 h-7 rounded-md bg-[#0F2E53] text-white flex items-center justify-center hover:bg-[#164377] transition-colors shrink-0"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
