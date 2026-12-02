import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BRANDS, getBrandBySlug } from "@/lib/data/brands";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import {
  ShieldCheck,
  Globe,
  Package,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  PhoneCall,
  FileText,
  Factory,
  ShieldAlert,
  Zap,
  Wrench,
} from "lucide-react";

interface BrandPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BRANDS.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Brand Not Found | Al Ghwasa",
    };
  }

  return {
    title: `${brand.name} | Authorized Distributor Dubai | Al Ghwasa`,
    description: `Official supplier of genuine ${brand.name} ${brand.industry} equipment in Dubai, UAE and across the GCC since 1990.`,
  };
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  // Keep Gastec category on its dedicated layout
  if (brand.slug === "gastec") {
    const otherBrands = BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 3);

    return (
      <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
        <SiteHeader />

        <main className="w-full flex-1 py-16 sm:py-24 bg-white text-[#0F2E53]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#brands"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2E53]/70 hover:text-[#0F2E53] mb-8 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Brands</span>
            </Link>

            <div className="rounded-3xl border border-[#0F2E53]/15 bg-white p-8 sm:p-12 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0F2E53]/15 bg-[#0F2E53]/5 px-3.5 py-1 text-xs font-semibold text-[#0F2E53]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Official Authorised Dealer · UAE &amp; GCC</span>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-[#0F2E53]/60">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Manufacturing Origin: {brand.origin}</span>
                </div>
              </div>

              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0F2E53] sm:text-5xl">
                {brand.name}
              </h1>

              <p className="mt-2 text-base font-semibold text-[#0F2E53]">
                {brand.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#0F2E53]/75 max-w-3xl">
                {brand.description}
              </p>
            </div>

            <div className="mt-12 rounded-3xl border border-[#0F2E53]/15 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F2E53] mb-2">
                <Package className="w-4 h-4" />
                <span>Featured Product Spotlight</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#0F2E53]">
                {brand.featuredProduct.name}
              </h2>

              <div className="mt-1">
                <span className="rounded-full bg-[#0F2E53]/5 px-3 py-1 text-[11px] font-semibold text-[#0F2E53]">
                  Category: {brand.featuredProduct.category}
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#0F2E53]/70 max-w-2xl sm:text-sm">
                {brand.featuredProduct.description}
              </p>

              {brand.featuredProduct.specs && (
                <div className="mt-6 pt-6 border-t border-[#0F2E53]/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2E53]/50 mb-3">
                    Key Technical Specifications &amp; Features:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {brand.featuredProduct.specs.map((spec, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 rounded-xl bg-[#0F2E53]/5 p-3.5 text-xs text-[#0F2E53] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0F2E53] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-[#0F2E53]/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F2E53] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#0F2E53]/20 hover:bg-[#164377] transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Request Quote for {brand.name}</span>
                </Link>

                <Link
                  href="/experience-centre"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2E53]/20 bg-white px-5 py-3 text-xs font-semibold text-[#0F2E53] hover:bg-[#0F2E53]/5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Experience in Dubai Showroom</span>
                </Link>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-xl font-bold tracking-tight text-[#0F2E53] mb-6">
                Explore Other Authorized Brands
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {otherBrands.map((ob) => (
                  <Link
                    key={ob.slug}
                    href={`/brands/${ob.slug}`}
                    className="group rounded-2xl border border-[#0F2E53]/15 bg-white p-5 hover:border-[#0F2E53]/40 hover:shadow-md transition-all"
                  >
                    <span className="text-[10px] font-mono text-[#0F2E53]/50 uppercase">
                      {ob.origin}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-[#0F2E53] group-hover:text-[#164377] transition-colors">
                      {ob.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#0F2E53]/70 line-clamp-2">
                      {ob.tagline}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#0F2E53]">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    );
  }

  // Reference Category Single Page Layout for Newson Gale, Fraser, IEP, Hydrorex, Shimada
  const otherCategories = BRANDS.filter((b) => b.slug !== brand.slug);
  const diagramIcons = [Factory, ShieldAlert, Zap, Wrench];

  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* 1. HERO: Uppercase Title + Centered Product Cutout + Navy Banner */}
        <section className="w-full bg-white pt-10 sm:pt-12 lg:pt-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <RevealAnimation direction="bottom" backgroundClass="bg-white">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold uppercase tracking-tight text-[#0F2E53]">
                {brand.name}
              </h1>
            </RevealAnimation>

            <div className="relative mx-auto mt-6 mb-6 w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 flex items-center justify-center">
              <Image
                src={brand.heroImage}
                alt={brand.name}
                fill
                priority
                sizes="(max-width: 640px) 220px, 300px"
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>

          <div className="w-full bg-[#0F2E53] py-3.5 sm:py-4 px-4 text-center">
            <p className="max-w-5xl mx-auto text-base sm:text-xl lg:text-2xl font-medium text-white tracking-tight">
              {brand.heroBannerTitle}
            </p>
          </div>
        </section>

        {/* 2. OVERVIEW + 4 FLOATING STAT CIRCLES */}
        <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left 2 Floating Stat Circles */}
              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
                {brand.statCircles.slice(0, 2).map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] ${idx === 0 ? "lg:self-end" : "lg:self-start lg:-mt-2"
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
                  <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#0F2E53] tracking-tight leading-snug">
                    {brand.overviewTitle}
                  </h2>
                </RevealAnimation>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  {brand.overviewDescription}
                </p>
              </div>

              {/* Right 2 Floating Stat Circles */}
              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
                {brand.statCircles.slice(2, 4).map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] ${idx === 0 ? "lg:self-start" : "lg:self-end lg:-mt-2"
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

            {/* 3. CENTER PRODUCT DIAGRAM WITH 4 CONNECTED FEATURE CARDS */}
            <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
              {/* Left 2 Dark Navy Cards */}
              <div className="lg:col-span-4 space-y-5">
                {brand.diagramFeatures.slice(0, 2).map((feat, idx) => {
                  const Icon = diagramIcons[idx];
                  return (
                    <div key={feat.title} className="relative flex items-center">
                      <div className="w-full rounded-xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                        <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center mb-2.5">
                          <Icon className="w-4 h-4 text-cyan-300" />
                        </div>
                        <h3 className="text-sm sm:text-[15px] font-bold">
                          {feat.title}
                        </h3>
                        <p className="mt-1 text-[11px] sm:text-xs text-blue-100/80 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                      {/* Subtle connector line on desktop */}
                      <div className="hidden lg:block w-8 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                    </div>
                  );
                })}
              </div>

              {/* Center Product Image */}
              <div className="lg:col-span-4 flex items-center justify-center py-4">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64">
                  <Image
                    src={brand.heroImage}
                    alt={`${brand.name} Featured Equipment`}
                    fill
                    sizes="(max-width: 1024px) 224px, 256px"
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Right 2 Dark Navy Cards */}
              <div className="lg:col-span-4 space-y-5">
                {brand.diagramFeatures.slice(2, 4).map((feat, idx) => {
                  const Icon = diagramIcons[idx + 2];
                  return (
                    <div key={feat.title} className="relative flex items-center">
                      {/* Subtle connector line on desktop */}
                      <div className="hidden lg:block w-8 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                      <div className="w-full rounded-xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                        <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center mb-2.5">
                          <Icon className="w-4 h-4 text-cyan-300" />
                        </div>
                        <h3 className="text-sm sm:text-[15px] font-bold">
                          {feat.title}
                        </h3>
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

        {/* 4. CURVED DARK NAVY SECTION */}
        <section className="relative w-full bg-[#0F2E53] text-white pb-16 sm:pb-20">
          {/* Smooth Curved Top Arch Transition from White */}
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

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
            {/* 4A. 6 White Application / Benefit Cards (3x2 Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {brand.applicationCards.map((card) => (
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

            {/* 4B. "Inside the {Brand} Range" Product Grid */}
            <div className="mt-16 sm:mt-20">
              <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
                    {brand.rangeTitle}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                    {brand.rangeSubtitle}
                  </p>
                </div>
              </RevealAnimation>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  brand.rangeProducts.length === 3 || brand.rangeProducts.length === 5
                    ? "lg:grid-cols-3"
                    : "lg:grid-cols-4"
                } gap-5`}
              >
                {brand.rangeProducts.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-white text-[#0F2E53] p-4 sm:p-5 flex flex-col justify-between shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      <div className="relative w-full h-36 sm:h-40 rounded-lg bg-slate-50 flex items-center justify-center p-3 mb-4 overflow-hidden">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 250px"
                          className="object-contain p-3"
                        />
                      </div>

                      <span className="text-[11px] font-semibold text-[#0284c7] block">
                        {item.subLabel}
                      </span>

                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0F2E53] mt-1 leading-snug">
                        {item.name}
                      </h3>

                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-500">
                        {item.footerTag}
                      </span>
                      <Link
                        href={`/products/${item.slug}`}
                        aria-label={`View ${item.name}`}
                        className="w-7 h-7 rounded-md bg-[#0F2E53] text-white flex items-center justify-center hover:bg-[#164377] transition-colors shrink-0"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. "MORE INDUSTRIAL SOLUTIONS" SPLIT-BACKGROUND SHOWCASE */}
        <section className="w-full bg-white">
          {/* Top Navy Header Block */}
          <div className="w-full bg-[#0F2E53] pt-10 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
            <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight leading-tight">
                  More Industrial Solutions
                </h2>
                <p className="mt-3 text-xs sm:text-sm md:text-base text-blue-100/85 leading-relaxed">
                  Beyond {brand.name}, explore our full range of genuine gas detection, static control, explosion protection, and pressure testing solutions across the GCC.
                </p>
              </div>
            </RevealAnimation>
          </div>

          {/* Split Background Product Grid (Top half #0F2E53 full-width edge-to-edge, Bottom half White) */}
          <div className="w-full bg-white pb-12 sm:pb-16">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {otherCategories.map((other) => (
                <Link
                  key={other.slug}
                  href={`/brands/${other.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Split-background image stage */}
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

                  {/* White caption area below */}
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
      </main>

      <SiteFooter />
    </div>
  );
}
