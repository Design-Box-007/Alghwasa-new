"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";
import type { ProductItem } from "@/lib/data/products";
import { BRANDS } from "@/lib/data/brands";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

interface ProductSingleClientProps {
  product: ProductItem;
}

export function ProductSingleClient({ product }: ProductSingleClientProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const otherCategories = BRANDS.filter((b) => b.slug !== product.brandSlug).slice(0, 5);
  const activeImage = product.images[activeImageIdx] || product.images[0];

  return (
    <main className="w-full flex-1 bg-white">
      {/* 1. HERO: Product Title + Main Image + Thumbnail Strip + Navy Banner */}
      <section className="w-full bg-white pt-8 sm:pt-10 lg:pt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <RevealAnimation direction="bottom" backgroundClass="bg-white">
            <h1 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] text-center mx-auto">
              {product.name}
            </h1>
          </RevealAnimation>

          {/* Main Product Image */}
          <div className="relative flex items-center justify-center w-full my-3 sm:my-4">
            <div className="relative w-[220px] h-[220px] min-[400px]:w-[250px] min-[400px]:h-[250px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] lg:w-[350px] lg:h-[350px] xl:w-[360px] xl:h-[360px] transition-all duration-300">
              <Image
                src={activeImage}
                alt={`${product.brand} ${product.name} ${product.model}`}
                fill
                priority
                sizes="(max-width: 640px) 250px, (max-width: 768px) 280px, (max-width: 1024px) 320px, 360px"
                className="object-contain object-center drop-shadow-[0_15px_30px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8">
            {product.images.map((imgSrc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`View ${product.name} angle ${idx + 1}`}
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 p-1 bg-white transition-all cursor-pointer ${
                  activeImageIdx === idx
                    ? "border-[#0F2E53] shadow-sm scale-105"
                    : "border-slate-200 hover:border-[#0F2E53]/40 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Navy Banner Strip */}
        <div className="w-full bg-[#0F2E53] py-3.5 sm:py-4 px-4 text-center">
          <p className="max-w-5xl mx-auto text-sm sm:text-lg lg:text-xl font-medium text-white tracking-tight">
            {product.heroBannerTitle}
          </p>
        </div>
      </section>

      {/* 2. OVERVIEW + 4 FLOATING STAT CIRCLES + 6 WHITE HIGHLIGHT CARDS */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 2 Staggered Stat Circles */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
              {product.statCircles.slice(0, 2).map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] ${
                    idx === 0 ? "lg:self-end" : "lg:self-start lg:-mt-2"
                  }`}
                >
                  <span className="text-sm sm:text-base font-bold leading-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Center Overview Text */}
            <div className="lg:col-span-6 text-center space-y-4">
              <RevealAnimation direction="bottom" backgroundClass="bg-white">
                <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[42px] leading-[1.25] text-[#0F2E53] whitespace-pre-line text-center mx-auto">
                  {product.overviewTitle}
                </h2>
              </RevealAnimation>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
                {product.overviewDescription}
              </p>
            </div>

            {/* Right 2 Staggered Stat Circles */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
              {product.statCircles.slice(2, 4).map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] ${
                    idx === 0 ? "lg:self-start" : "lg:self-end lg:-mt-2"
                  }`}
                >
                  <span className="text-sm sm:text-base font-bold leading-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 6 White Highlight Cards Grid */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
            {product.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs hover:border-[#0F2E53]/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F2E53] shrink-0" />
                  <h3 className="text-sm font-bold text-[#0F2E53]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "SIMPLE TO USE. BUILT TO MONITOR." 6-CARD CONNECTED DIAGRAM */}
      <section className="w-full bg-white pt-6 pb-14 px-3 sm:px-6 md:px-8 relative overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto relative z-10 flex flex-col items-center">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
            <RevealAnimation direction="bottom" backgroundClass="bg-white">
              <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] whitespace-pre-line text-center mx-auto">
                {product.diagramTitle}
              </h2>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-2 lg:gap-0 w-full max-w-[1300px]">
            {/* Left 3 Numbered Navy Cards (01, 02, 03) */}
            <div className="md:col-span-4 flex flex-col gap-4 sm:gap-5 lg:gap-6 z-10">
              {product.diagramFeatures.slice(0, 3).map((feat) => (
                <div key={feat.num} className="relative flex items-center">
                  <div className="w-full bg-[#0F2E53] hover:bg-[#143C6B] transition-colors duration-300 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-lg border border-[#0F2E53]/10 flex flex-col items-start text-left">
                    <span className="text-[10px] sm:text-[11px] font-bold text-blue-200 uppercase tracking-wider">
                      {feat.num}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base lg:text-lg text-white tracking-wide leading-tight mt-1">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                      {feat.description}
                    </p>
                  </div>
                  <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                </div>
              ))}
            </div>

            {/* Center Product Cutout */}
            <div className="md:col-span-4 flex items-center justify-center py-4">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72">
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 240px, 288px"
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Right 3 Numbered Navy Cards (04, 05, 06) */}
            <div className="md:col-span-4 flex flex-col gap-4 sm:gap-5 lg:gap-6 z-10">
              {product.diagramFeatures.slice(3, 6).map((feat) => (
                <div key={feat.num} className="relative flex items-center">
                  <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                  <div className="w-full bg-[#0F2E53] hover:bg-[#143C6B] transition-colors duration-300 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-lg border border-[#0F2E53]/10 flex flex-col items-start text-left">
                    <span className="text-[10px] sm:text-[11px] font-bold text-blue-200 uppercase tracking-wider">
                      {feat.num}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base lg:text-lg text-white tracking-wide leading-tight mt-1">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURVED DARK NAVY SECTION */}
      <section className="relative w-full bg-[#0F2E53] text-white">
        {/* Smooth Curved Arch Transition */}
        <div className="w-full bg-white overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 lg:h-20 block"
          >
            <path
              d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z"
              fill="#0F2E53"
            />
          </svg>
        </div>

        {/* 4A. 6 White Benefit Cards */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {product.benefitCards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl bg-white text-[#0F2E53] p-5 sm:p-6 shadow-md"
              >
                <h3 className="text-sm sm:text-[15px] font-bold tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4B. "The Specs Speak for Themselves" (3 Staggered White Stat Cards) */}
        <div className="relative w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="pointer-events-none select-none absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="w-full max-w-[1360px] mx-auto relative z-10 pb-6 md:pb-24">
            <div className="w-full text-center mb-12 sm:mb-16 md:mb-20">
              <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
                <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-white text-center mx-auto">
                  {product.specsCalloutTitle}
                </h2>
              </RevealAnimation>
              <p className="text-blue-100/90 text-sm sm:text-base md:text-[17px] leading-relaxed mt-2.5 sm:mt-3 max-w-2xl mx-auto">
                {product.specsCalloutSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end w-full">
              {product.statCards.map((sc, idx) => {
                const staggerClass =
                  idx === 0
                    ? "md:translate-y-16 lg:translate-y-20"
                    : idx === 1
                    ? "md:translate-y-8 lg:translate-y-10"
                    : "";
                return (
                  <div
                    key={sc.value}
                    className={`bg-white rounded-[10px] p-5 sm:p-6 shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[160px] sm:min-h-[175px] md:min-h-[185px] relative overflow-hidden ${staggerClass}`}
                  >
                    <div className="relative z-10">
                      <span className="inline-block border border-[#0F2E53]/30 bg-blue-50/60 rounded-full px-3 py-0.5 text-xs text-[#0F2E53] font-medium select-none">
                        {sc.badge}
                      </span>
                    </div>
                    <div className="relative z-10 mt-4 sm:mt-5">
                      <h3 className="font-bold text-2xl sm:text-3xl md:text-[28px] text-[#0F2E53] tracking-tight leading-snug mb-1">
                        {sc.value}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                        {sc.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4C. "The Specifications" Table */}
        <div className="w-full max-w-[1360px] mx-auto py-12 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-12 relative">
          <div className="w-full text-center mb-10 sm:mb-14">
            <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
              <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-white text-center mx-auto">
                {product.specsTableTitle}
              </h2>
            </RevealAnimation>
            <p className="text-blue-100/90 text-sm sm:text-base md:text-[17px] leading-relaxed mt-2.5 sm:mt-3 max-w-3xl mx-auto">
              {product.specsTableSubtitle}
            </p>
          </div>

          <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden p-2 sm:p-4 text-gray-900 border border-white/20">
            <div className="p-2 sm:p-4 w-full">
              <div className="overflow-x-auto border border-gray-400">
                <table className="w-full border-collapse border border-gray-400">
                  <thead>
                    <tr className="border-b border-gray-400 bg-slate-100">
                      <th className="px-4 py-4 font-semibold text-black border border-gray-400 text-left text-xs sm:text-sm md:text-base w-1/3">
                        Specification Parameter
                      </th>
                      <th className="px-4 py-4 font-semibold text-black border border-gray-400 text-left text-xs sm:text-sm md:text-base">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.specifications.map((row) => (
                      <tr key={row.parameter} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-3.5 font-medium text-[#0F2E53] border border-gray-400 text-xs sm:text-sm">
                          {row.parameter}
                        </td>
                        <td className="px-4 py-3.5 text-slate-700 border border-gray-400 text-xs sm:text-sm">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "MORE INDUSTRIAL SOLUTIONS" FULL-WIDTH SPLIT-BACKGROUND SHOWCASE */}
      <section className="w-full bg-white">
        <div className="w-full bg-[#0F2E53] pt-10 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
          <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-tight">
                More {product.brand} &amp; Industrial Solutions
              </h2>
              <p className="mt-3 text-xs sm:text-sm md:text-base text-blue-100/85 leading-relaxed">
                Explore our full range of genuine gas detection, static control, explosion protection, and pressure testing equipment across the GCC.
              </p>
            </div>
          </RevealAnimation>
        </div>

        <div className="w-full bg-white pb-12 sm:pb-16">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/brands/${other.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-full h-52 sm:h-60 md:h-64 lg:h-72 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 flex flex-col pointer-events-none">
                    <div className="w-full h-1/2 bg-[#0F2E53]" />
                    <div className="w-full h-1/2 bg-white" />
                  </div>

                  <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 lg:w-60 lg:h-60 xl:w-64 xl:h-64 transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={other.heroImage}
                      alt={other.name}
                      fill
                      sizes="(max-width: 640px) 180px, (max-width: 1024px) 224px, 260px"
                      className="object-contain drop-shadow-xl"
                    />
                  </div>
                </div>

                <div className="w-full bg-white px-4 pt-3 pb-6 flex-1 flex flex-col items-center">
                  <h3 className="text-base sm:text-[17px] font-bold text-[#0F2E53] leading-snug group-hover:text-[#0284c7] transition-colors">
                    {other.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 max-w-[200px]">
                    {other.industry}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2E53] group-hover:text-[#0284c7] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="w-full bg-white px-4 sm:px-8 md:px-12 pb-16 pt-4">
        <div className="w-full max-w-5xl mx-auto space-y-6">
          <RevealAnimation direction="bottom" backgroundClass="bg-white">
            <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] mb-2 text-center mx-auto">
              Frequently Asked Questions
            </h2>
          </RevealAnimation>

          <div className="space-y-4">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="border border-[#0F2E53]/30 hover:border-[#0F2E53] rounded-2xl overflow-hidden transition-colors bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex cursor-pointer justify-between text-left items-center py-5 px-4 lg:px-10 bg-white text-black text-base sm:text-lg font-medium gap-4"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0F2E53] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 lg:px-10 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
