import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { GASTEC_CATEGORIES } from "@/lib/data/gastec-products";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { GastecCategoryBrowser } from "@/components/gastec/GastecCategoryBrowser";
import { ArrowRight, Factory, ShieldAlert, Zap, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "GASTEC Products | Gas Detector Tubes, Sampling Pumps & Kits | Al Ghwasa",
  description:
    "Explore the complete range of GASTEC Japan gas detection products supplied by Al Ghwasa across the UAE and GCC: specialised sampling kits, gas generators, passive dosimeter tubes, detector tube pumps, and accessories.",
};

export default function GastecProductsOverviewPage() {
  const heroImage = "/images/gastec-products/gas-sampling-pump-gv100sgv100lsgv110s-1.jpg";
  const diagramIcons = [Factory, ShieldAlert, Zap, Wrench];

  const diagramFeatures = [
    {
      title: "Industries Served",
      description:
        "Oil & gas, petrochemical, marine vessels, wastewater plants, and confined spaces.",
    },
    {
      title: "Gases Detected",
      description:
        "H2S, ammonia, CO, benzene, VOCs, oxygen deficiency, and 600+ hazardous vapours.",
    },
    {
      title: "Fast, Reliable Results",
      description:
        "Lot-tested Japanese calibration delivers dependable on-site gas measurements.",
    },
    {
      title: "Built for the Field",
      description:
        "Rugged, portable equipment engineered for demanding GCC industrial conditions.",
    },
  ];

  const applicationCards = [
    {
      title: "Confined Space Entry",
      description: "Verify toxic and flammable gas levels before entering tanks, manholes, and vessels.",
    },
    {
      title: "Oil & Gas Terminals",
      description: "Reliable field monitoring across refineries, sour gas lines, and tank farms.",
    },
    {
      title: "Marine & Offshore",
      description: "Compliant gas testing for cargo holds, pump rooms, and offshore decks.",
    },
    {
      title: "Water & Wastewater",
      description: "Continuous and spot H2S monitoring for sewers and treatment plants.",
    },
    {
      title: "Industrial Hygiene",
      description: "Track time-weighted average (TWA) exposure and workplace air quality.",
    },
    {
      title: "Authorised GCC Supply",
      description: "Genuine GASTEC Japan products supplied with technical support by Al Ghwasa.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* 1. HERO */}
        <section className="w-full bg-white pt-10 sm:pt-12 lg:pt-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <RevealAnimation direction="bottom" backgroundClass="bg-white">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold uppercase tracking-tight text-[#0F2E53]">
                GASTEC Products
              </h1>
            </RevealAnimation>

            <div className="relative mx-auto mt-6 mb-6 w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 flex items-center justify-center">
              <Image
                src={heroImage}
                alt="GASTEC Gas Detection Systems"
                fill
                priority
                sizes="(max-width: 640px) 220px, 300px"
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>

          <div className="w-full bg-[#0F2E53] py-3.5 sm:py-4 px-4 text-center">
            <p className="max-w-5xl mx-auto text-base sm:text-xl lg:text-2xl font-medium text-white tracking-tight">
              Precision Japanese Gas Detector Tubes, Sampling Pumps &amp; Monitoring Kits
            </p>
          </div>
        </section>

        {/* 2. OVERVIEW + 4 FLOATING STAT CIRCLES + 4-CARD DIAGRAM */}
        <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-end">
                  <span className="text-sm sm:text-base font-bold leading-tight">600+</span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    Gases Detected
                  </span>
                </div>
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-start lg:-mt-2">
                  <span className="text-sm sm:text-base font-bold leading-tight">5</span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    Product Categories
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 text-center space-y-4">
                <RevealAnimation direction="bottom" backgroundClass="bg-white">
                  <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#0F2E53] tracking-tight leading-snug">
                    Complete GASTEC Gas Detection Portfolio
                  </h2>
                </RevealAnimation>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  As the authorised GASTEC Japan distributor across the UAE and GCC, Al Ghwasa supplies the complete range of specialised sampling kits, standard gas generators, passive TWA dosimeter tubes, manual piston sampling pumps, and extension accessories.
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-start">
                  <span className="text-sm sm:text-base font-bold leading-tight">Japan</span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    GASTEC Made
                  </span>
                </div>
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-end lg:-mt-2">
                  <span className="text-sm sm:text-base font-bold leading-tight">Ex-Stock</span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">
                    Dubai Ready
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Card Diagram */}
            <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
              <div className="lg:col-span-4 space-y-5">
                {diagramFeatures.slice(0, 2).map((feat, idx) => {
                  const Icon = diagramIcons[idx];
                  return (
                    <div key={feat.title} className="relative flex items-center">
                      <div className="w-full rounded-xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                        <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center mb-2.5">
                          <Icon className="w-4 h-4 text-cyan-300" />
                        </div>
                        <h3 className="text-sm sm:text-[15px] font-bold">{feat.title}</h3>
                        <p className="mt-1 text-[11px] sm:text-xs text-blue-100/80 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                      <div className="hidden lg:block w-8 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-4 flex items-center justify-center py-4">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64">
                  <Image
                    src={heroImage}
                    alt="GASTEC Gas Detection Equipment"
                    fill
                    sizes="256px"
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                {diagramFeatures.slice(2, 4).map((feat, idx) => {
                  const Icon = diagramIcons[idx + 2];
                  return (
                    <div key={feat.title} className="relative flex items-center">
                      <div className="hidden lg:block w-8 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                      <div className="w-full rounded-xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                        <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center mb-2.5">
                          <Icon className="w-4 h-4 text-cyan-300" />
                        </div>
                        <h3 className="text-sm sm:text-[15px] font-bold">{feat.title}</h3>
                        <p className="mt-1 text-[11px] sm:text-xs text-blue-100/80 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. CURVED DARK NAVY SECTION */}
        <section className="relative w-full bg-[#0F2E53] text-white pb-16 sm:pb-20">
          <div className="w-full bg-white overflow-hidden leading-none">
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-10 sm:h-16 lg:h-20 block">
              <path d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z" fill="#0F2E53" />
            </svg>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {applicationCards.map((card) => (
                <div key={card.title} className="rounded-xl bg-white text-[#0F2E53] p-5 sm:p-6 shadow-md">
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>

            {/* Interactive Category Filter + Products */}
            <GastecCategoryBrowser />
          </div>
        </section>

        {/* 4. ALL GASTEC CATEGORIES SPLIT-BACKGROUND SHOWCASE */}
        <section className="w-full bg-white">
          <div className="w-full bg-[#0F2E53] pt-10 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
            <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-tight">
                  Explore by GASTEC Category
                </h2>
                <p className="mt-3 text-xs sm:text-sm md:text-base text-blue-100/85 leading-relaxed">
                  Open any dedicated category page to view specifications, applications, and complete product lineups.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="w-full bg-white pb-12 sm:pb-16">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
              {GASTEC_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/gastec-products/${cat.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative w-full h-52 sm:h-60 md:h-64 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 flex flex-col pointer-events-none">
                      <div className="w-full h-1/2 bg-[#0F2E53]" />
                      <div className="w-full h-1/2 bg-white" />
                    </div>
                    <div className="relative z-10 w-40 h-40 sm:w-48 sm:h-48 transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={cat.heroImage}
                        alt={cat.name}
                        fill
                        sizes="220px"
                        className="object-contain drop-shadow-xl"
                      />
                    </div>
                  </div>
                  <div className="w-full bg-white px-4 pt-3 pb-6 flex-1 flex flex-col items-center">
                    <h3 className="text-base sm:text-[17px] font-bold text-[#0F2E53] leading-snug group-hover:text-[#0284c7] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 max-w-[200px]">
                      {cat.tagline}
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
      </main>

      <SiteFooter />
    </div>
  );
}
