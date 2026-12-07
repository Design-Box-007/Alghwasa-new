import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { GastecCountryData } from "@/lib/data/gastec-countries";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GastecCountryCatalog } from "./GastecCountryCatalog";

interface GastecCountryPageProps {
  country: GastecCountryData;
}

export function GastecCountryPage({ country }: GastecCountryPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F2E53] relative">
      <SiteHeader variant="transparent" />

      <main className="flex-1 bg-white">
        {/* Hero Banner */}
        <header className="w-full bg-white p-[20px] relative">
          <div className="relative overflow-hidden rounded-[20px] min-h-[480px] lg:h-[700px] px-4 md:px-[5%] pt-24 pb-10 md:py-10 flex flex-col lg:flex-row items-center gap-8 h-full">
            <Image
              src={country.heroImage}
              alt={country.heroTitle}
              fill
              priority
              sizes="100vw"
              className="absolute inset-0 brightness-[.6] z-10 object-cover object-center w-full h-full rounded-[20px]"
            />

            <div className="relative z-10 text-center max-w-4xl mx-auto px-5">
              <h1 className="text-white font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-center mb-6">
                {country.heroTitle}
              </h1>
              <p className="text-white md:text-base text-[15px] leading-relaxed mb-6 max-w-3xl mx-auto">
                {country.heroSubtitle}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-white text-[#0F2E53] px-5 py-2 rounded-3xl border border-gray-300 cursor-pointer hover:bg-gray-100 hover:border-gray-700 hover:scale-[1.03] hover:gap-2 transition-all duration-300"
              >
                <span className="font-medium text-base">{country.heroCtaLabel}</span>
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-[#0F2E53]" />
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Intro / Overview Section */}
        <section className="px-6 lg:px-10 py-5 bg-white">
          <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] mb-3 text-center">
            {country.introTitle}
          </h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-4">
            {country.introDescription}
          </p>
        </section>

        {/* Tailored Gas Detection for Critical Industries */}
        <section className="px-6 lg:px-10 py-5 bg-white">
          <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] mb-3 text-center">
            {country.industriesTitle}
          </h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-4">
            {country.industriesSubtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {country.industries.map((ind) => (
              <div
                key={ind.title}
                className="border border-gray-200 rounded-xl p-5 shadow-sm bg-[#F8FAFC] flex flex-col gap-6"
              >
                <h4 className="font-semibold text-[#0F2E53] text-lg leading-snug">{ind.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{ind.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Product Catalog */}
        <GastecCountryCatalog title={country.catalogTitle} subtitle={country.catalogSubtitle} />
      </main>

      <SiteFooter />
    </div>
  );
}
