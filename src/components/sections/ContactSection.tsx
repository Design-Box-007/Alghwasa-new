"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Mail, Phone, MapPin, ChevronDown, CheckCircle2 } from "lucide-react";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

interface ContactSectionProps {
  id?: string;
  className?: string;
  detectorImage?: string;
  detectorAlt?: string;
}

const CATEGORY_OPTIONS: Record<string, string[]> = {
  Gastec: [
    "Gas Sampling Pump GV-100S / GV-100LS / GV-110S",
    "H2S Data Logger GHS-8AT-EX",
    "GASTEC Compressed Breathing Air Measurement Kit CG-1",
    "Toxic Gas Detection Kit TG-1",
    "Automatic Air Sampling Pump GSP-501FT",
    "Permeater PD-1C (Gas Generator)",
    "Dosimeter Tubes – TWA",
    "Gas Detector Tube System",
    "351A Extension Hoses",
    "Fumigation Probe 380",
    "Pyrotec Pyrolyzer 860",
    "Extension Pole 350BP-2",
    "Twin Tube Holder GV500",
  ],
  "Newson Gale": [
    "Bond-Rite® CLAMP",
    "Cen-Stat™ Cable Reels",
    "Bond-Rite® EZ",
    "Bond-Rite® REMOTE",
    "Earth-Rite® II MGV",
    "Personnel Grounding Strap",
    "Earth-Rite® II RTR",
    "Earth-Rite® MULTIPOINT II",
    "Earth-Rite® PLUS",
    "Earth-Rite® II FIBC",
    "Surface Mount Grounding Connector (SMC)",
    "Large Size Heavy-Duty Static Grounding Clamp",
    "Magnetic Static Grounding Clamp (VESX50-IP)",
    "Earth-Rite® DGS",
    "Sole-Mate™",
    "OhmGuard",
    "Medium Size Heavy-Duty Static Grounding Clamp (VESX45-IP)",
    "Cen-Stat™ Clamps & Cables",
  ],
  Fraser: [
    "660 Static Discharger",
    "5000 / 5100 Ionised Air Knives",
    "3850 Ionstorm Static Eliminator",
    "720 AC Static Bar Checker",
    "Fraser Ioniser Cleaning Kit",
    "L40 Liquid Conductivity Meter",
    "1250 / 1250-S Static Eliminators",
    "2050 Series Ionised Air Blowers",
    "2010 Ionised Air Blower",
    "NEOS 12L Intelligent Static Eliminator",
    "NEOS 30 Intelligent Static Eliminator",
    "IONFIX Compact Static Generator",
    "NEOS 20 Intelligent Static Eliminator",
    "EX-1250 EX Static Eliminator",
    "7080 / 7081 Generator Bar",
    "7090 / 7095 Static Pinners",
    "1100 / 1100-S Static Eliminators",
    "4510 Ionised Air Nozzle",
    "4125 Ionised Air Gun",
    "EX-HPSD 101 / 201 EX Static Dischargers",
    "1255 Static Eliminator",
    "3024 DC Ring Ioniser",
    "801 Anti-Static Tinsel",
    "1260 / 1265 Single Point Ionisers",
    "EX-715 EX Static Meter",
    "4200 Ionised Air Nozzle System",
    "3014 Static Eliminator",
    "3024 Ultra-Compact Static Eliminator",
    "715 Static meter",
    "4825 24V DC Ionised Airgun",
    "HP50-2 Power Unit",
    "IONFIX PRO Static Generator",
    "X-12F Intelligent Static Eliminator",
    "HP ILC In-Line Connector",
    "7130 / 7150 / 7160 Generator Bars",
    "EX-715 Static Meter",
    "HP50-F Power Unit",
    "X-20 Intelligent Static Eliminator",
    "IONFIX IML Accessories",
    "HP50-ION Power Unit",
    "3024 Compact Static Eliminator",
    "850 / 850E Anti-Static Cord",
    "1250 Air Bar Static Eliminator",
    "HP 4:1 Connector Box",
    "8001 Precision Point Ioniser",
    "4800 DC Ionised Air Nozzle",
    "X-33 Intelligent Static Eliminator",
    "7093 Static Edge Pinner",
    "406/7, 409/11 Static Dischargers",
    "101 / 201 Static Dischargers",
    "X-12L Intelligent Static Eliminator",
    "4400 Ionised Air Nozzle",
    "4900 Roto-Clean",
    "HP50-4 Power Unit",
    "4200SP Single Point Ionised Air Nozzle",
    "3024F Static Eliminator",
    "6000 Iontube In-Line Ioniser",
    "EXHP Power Unit",
    "5500 Ionised Air Knife System",
    "NEOS 12F Intelligent Static Eliminator",
    "740 Surface Resisitance Meter",
    "3024L Static Eliminator",
    "4300 In-Line Air Ioniser"
  ],
  IEP: [
    "PHRD Suppressor",
    "Spark Detector- SD300-EX and SDF300-EX",
    "Explosion Vent GE",
    "IsoFlap Passive Isolation Valve",
    "IsoDisc - Passive Isolation Device",
    "VENTEX Passive Isolation - Float Valve",
    "Explosion Vent Accessories",
    "Explosion Vent KE",
    "IV8 Flameless Explosion Relief Vent",
    "Explosion Vent KER",
    "Engine Explosion Protection",
    "EHRD II suppressor",
    "EVN Flameless Vent",
    "Isolation Valve",
    "Control Panel- AXN4, AXN18, and AXN18R",
    "Extinguishing Units- EXT11-EX, EXT12-EX, and EXT22-EX",
    "IVE Flameless Explosion Vent",
    "E-Suppressor",
    "PistonFire II",
  ],
  Hydrorex: [
    "Charts & Pens",
    "Digital Pressure & Temperature Chart Recorder ESI Series",
    "Pressure Chart Recorder",
    "Re-Chargeable Digital Pressure Chart Recorder | ESI Series",
    "Electric Hydrostatic Test Pump",
  ],
  Shimada: [
    "EX-Proof Conduits",
    "EX-Proof Junction Boxes",
    "EX-proof Cable Glands",
  ],
};

export function ContactSection({
  id = "contact",
  className = "",
  detectorImage = "/images/Contact/gastec-h2s-logger.png",
  detectorAlt = "GASTEC H2S Hydrogen Sulphide Data Logger",
}: ContactSectionProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    category: "",
    subCategory: "",
    requirement: "",
  });

  const subCategories = formData.category ? CATEGORY_OPTIONS[formData.category] || [] : [];

  // Track scroll position across the top banner
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  // Smooth spring physics for fluid movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001,
  });

  // Horizontal motion: Starts shifted right (80px), scrolls smoothly left to (-80px),
  // and smoothly reverses in reverse order when scrolling down vs up
  const x = useTransform(smoothProgress, [0, 1], [80, -80]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        setSubmitError(result.error || "Failed to submit your request. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={id} className={`w-full bg-[#0F2E53] text-white ${className}`}>
      {/* 1. TOP BANNER: Transition & Parallax Gas Detector */}
      <div ref={bannerRef} className="relative w-full overflow-hidden select-none">
        {/* Split Background: Top half white (matching preceding section), Bottom half #0F2E53 */}
        <div className="absolute inset-0 flex flex-col pointer-events-none">
          <div className="w-full h-1/2 bg-white" />
          <div className="w-full h-1/2 bg-[#0F2E53]" />
        </div>

        {/* Floating Gas Detector Container */}
        <div className="relative w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-16 h-36 sm:h-44 md:h-52 lg:h-60 flex items-center justify-end">
          <motion.div
            style={{ x }}
            className="relative w-24 sm:w-32 md:w-40 lg:w-48 aspect-square z-20 pointer-events-none drop-shadow-2xl"
          >
            <Image
              src={detectorImage}
              alt={detectorAlt}
              fill
              priority
              sizes="(max-width: 640px) 100px, (max-width: 1024px) 160px, 200px"
              className="object-contain"
            />
          </motion.div>
        </div>
      </div>

      {/* 2. MAIN FORM & DETAILS CONTAINER */}
      <div className="w-full max-w-6xl mx-auto px-5 md:px-8 pb-12 sm:pb-16 pt-4 sm:pt-6">
        
        {/* Section Heading & Subtitle */}
        <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom" outerClass="mb-8 sm:mb-10 mx-auto">
          <div className="text-center flex flex-col items-center justify-center">
            <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-white mb-2 text-center mx-auto tracking-tight">
              Request a Quote
            </h2>
            <p className="font-normal text-xs sm:text-sm md:text-base text-gray-200 leading-relaxed max-w-3xl text-center mx-auto">
              Tell us a little about your requirement.
            </p>
          </div>
        </RevealAnimation>

        {/* White Form Card */}
        <div className="w-full bg-white rounded-2xl border-2 border-[#0F2E53] p-6 sm:p-10 shadow-sm text-gray-900">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#0F2E53] mt-4">
                Thank you!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-sm mx-auto">
                Your quote request has been submitted successfully. Our technical team will respond promptly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: "",
                    companyName: "",
                    email: "",
                    phone: "",
                    category: "",
                    subCategory: "",
                    requirement: "",
                  });
                }}
                className="mt-5 rounded-full bg-[#0F2E53] text-white px-5 py-2 text-xs font-semibold hover:bg-[#163f70] transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Row 1: Full name* & Company name* */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Full name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Company name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Company name"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53]"
                  />
                </div>
              </div>

              {/* Row 2: Business email* & Phone / WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Business email<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Business email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53]"
                  />
                </div>
              </div>

              {/* Row 3: Category* & Sub category* */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Category<span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value,
                          subCategory: "",
                        })
                      }
                      className={`w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53] bg-white appearance-none cursor-pointer ${
                        formData.category ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      <option value="" disabled>
                        Select category
                      </option>
                      {Object.keys(CATEGORY_OPTIONS).map((cat) => (
                        <option key={cat} value={cat} className="text-gray-900">
                          {cat}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                    Sub category<span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      disabled={!formData.category}
                      value={formData.subCategory}
                      onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53] bg-white appearance-none ${
                        !formData.category
                          ? "cursor-not-allowed bg-gray-50 text-gray-400"
                          : formData.subCategory
                          ? "cursor-pointer text-gray-900"
                          : "cursor-pointer text-gray-400"
                      }`}
                    >
                      <option value="" disabled>
                        {formData.category ? "Select sub category" : "Select category first"}
                      </option>
                      {subCategories.map((sub) => (
                        <option key={sub} value={sub} className="text-gray-900">
                          {sub}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Row 4: Product details / requirement* */}
              <div>
                <label className="block text-xs font-semibold text-[#0F2E53] mb-1.5">
                  Product details / requirement<span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Product details / requirement"
                  value={formData.requirement}
                  onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53] resize-none"
                />
              </div>

              {submitError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700">
                  {submitError}
                </div>
              )}

              {/* Submit Button */}
              <div className="flex justify-center sm:justify-start">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-md bg-[#0F2E53] text-white font-semibold text-sm shadow-sm hover:bg-[#163f70] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Request a Quote"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bottom 3-Column Info Card */}
        <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom" outerClass="mt-8 w-full">
          <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 text-gray-900">
            <div className="grid grid-cols-3 divide-x divide-gray-200 items-center">
              {/* Email */}
              <a
                href="mailto:Sales@ghwasa.com"
                title="Sales@ghwasa.com"
                aria-label="Email: Sales@ghwasa.com"
                className="flex flex-col items-center justify-center gap-2 py-2 px-1 sm:px-4 group cursor-pointer transition-transform duration-200 active:scale-95"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white flex items-center justify-center shadow-sm group-hover:bg-[#163f70] group-hover:scale-105 transition-all duration-200">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-[#0F2E53] transition-colors">
                  Email
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+97143968037"
                title="+97143968037"
                aria-label="Call: +97143968037"
                className="flex flex-col items-center justify-center gap-2 py-2 px-1 sm:px-4 group cursor-pointer transition-transform duration-200 active:scale-95"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white flex items-center justify-center shadow-sm group-hover:bg-[#163f70] group-hover:scale-105 transition-all duration-200">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-[#0F2E53] transition-colors">
                  Phone
                </span>
              </a>

              {/* Address */}
              <a
                href="https://maps.app.goo.gl/b8KAwE9whDgJS2ix8?g_st=com.google.maps.preview.copy"
                target="_blank"
                rel="noopener noreferrer"
                title="Unit M08/09, Al Shraifi-1 Zabeel Road, PO BOX: 52084 Dubai, UAE"
                aria-label="Address: Unit M08/09, Al Shraifi-1 Zabeel Road, PO BOX: 52084 Dubai, UAE"
                className="flex flex-col items-center justify-center gap-2 py-2 px-1 sm:px-4 group cursor-pointer transition-transform duration-200 active:scale-95"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white flex items-center justify-center shadow-sm group-hover:bg-[#163f70] group-hover:scale-105 transition-all duration-200">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-[#0F2E53] transition-colors">
                  Address
                </span>
              </a>
            </div>
          </div>
        </RevealAnimation>

      </div>
    </section>
  );
}

// Named alias for backward compatibility
export { ContactSection as QuoteSection };
