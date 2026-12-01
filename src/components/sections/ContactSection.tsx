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
    "Earth-Rite® PLUS Static Ground Monitoring System",
    "Cen-Stat™ Static Grounding Cable Reels",
    "Bond-Rite® Self-Testing Grounding Clamps",
    "Earth-Rite® RTR Road Tanker Grounding",
    "Drum, Tote & IBC Static Grounding Kits",
  ],
  Fraser: [
    "NEOS 20 Long Range 24V Static Eliminator Bar",
    "1250 / 1250-S AC Static Eliminators",
    "Static Elimination Blowers & Air Knives",
    "Static Generators & Charging Systems",
    "Static Meters & Field Sensors",
  ],
  IEP: [
    "HRD (High Rate Discharge) Explosion Suppressor",
    "Spark Detector SD300-EX and SDF300-EX",
    "Explosion Venting Panels",
    "Chemical & Mechanical Isolation Valves",
  ],
  Hydrorex: [
    "HPU-700 Portable Hydrostatic Test Rig",
    "Circular Chart Recorder Papers & Pens",
    "Air-Driven Hydraulic Power Packs",
    "High-Pressure Manifolds & Gauges",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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

              {/* Submit Button */}
              <div className="flex justify-center sm:justify-start">
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-md bg-[#0F2E53] text-white font-semibold text-sm shadow-sm hover:bg-[#163f70] transition-colors cursor-pointer"
                >
                  Request a Quote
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
                href="mailto:sales@alghwasa.com"
                title="sales@alghwasa.com"
                aria-label="Email: sales@alghwasa.com"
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
