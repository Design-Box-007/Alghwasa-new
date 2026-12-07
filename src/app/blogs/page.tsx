import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { BlogsListingClient } from "@/components/blogs/BlogsListingClient";

export const metadata: Metadata = {
  title: "Gas Safety Blog & Detection Insights UAE | Al Ghwasa",
  description:
    "Explore expert guides, technical comparisons, and industry safety insights on GASTEC gas detector tubes and hazardous gas monitoring solutions.",
};

export default function BlogsPage() {
  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1 bg-white pt-10 sm:pt-14 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <RevealAnimation direction="bottom" backgroundClass="bg-white">
              <h1 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] text-center mx-auto">
                Latest news and insights from the gas detection &amp; safety world
              </h1>
            </RevealAnimation>
            <p className="text-sm sm:text-base text-gray-600 font-normal max-w-2xl mx-auto">
              Explore expert guides, technical comparisons, and industry safety insights on GASTEC gas detector tubes and hazardous gas monitoring solutions.
            </p>
          </div>

          {/* Interactive Category Filter + 3-Col Blog Grid */}
          <BlogsListingClient />

          {/* Bottom CTA Banner */}
          <div className="rounded-2xl bg-[#0F2E53] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold leading-snug">
                Contact us now for tailored gas detection &amp; safety solutions.
              </h2>
              <p className="text-sm text-blue-100/85 leading-relaxed">
                Our specialists provide genuine GASTEC detector tubes, sampling pumps, and gas monitoring equipment with rapid delivery across the UAE &amp; GCC.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0F2E53] px-6 py-3 text-sm font-semibold shadow-sm hover:bg-slate-100 transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
