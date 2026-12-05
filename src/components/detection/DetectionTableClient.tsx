"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown, ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { DETECTION_TUBES } from "@/lib/data/detection-tubes";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

const TUBE_TYPES_CARDS = [
  {
    num: "Category 01",
    title: "SHORT-TERM MEASUREMENT TUBES",
    description: "Used with a manual gas sampling pump for quick, on-the-spot readings.",
    image: "/images/detection-table/short-term-tube.jpg",
  },
  {
    num: "Category 02",
    title: "LONG-TERM (TIME-WEIGHTED) TUBES",
    description: "Measure average gas concentration over an extended period, no pump needed.",
    image: "/images/detection-table/long-term-tube.jpg",
  },
  {
    num: "Category 03",
    title: "AUTOMATIC AIR SAMPLING TUBES",
    description: "Suction-type tubes designed for use with an automatic air sampling pump.",
    image: "/images/detection-table/gastec-gv100s-pump.png",
  },
  {
    num: "Category 04",
    title: "AIRTEC TUBES",
    description: "Detect impurities inside gas cylinders and compressors.",
    image: "/images/detection-table/airtec-tube.jpg",
  },
  {
    num: "Category 05",
    title: "POLYTEC TUBES",
    description: "Identify multiple gases in the same environment at the same time.",
    image: "/images/detection-table/polytec-tubes.jpg",
  },
  {
    num: "Category 06",
    title: "PYROTEC DETECTOR TUBES",
    description: "Use thermal conversion to detect gases like sulphuryl fluoride that standard tubes can't measure directly.",
    image: "/images/detection-table/pyrotec-860.jpg",
  },
];

const HOW_TO_STEPS = [
  {
    step: "STEP 01",
    title: "SEARCH BY GAS OR PRODUCT",
    description: "Look up tubes by the substance you need to measure, product name, product number, or CAS number.",
    counter: "01 of 03",
  },
  {
    step: "STEP 02",
    title: "CHECK THE MEASURING RANGE",
    description: "Compare the tube's measuring range and scale to make sure it fits your application.",
    counter: "02 of 03",
  },
  {
    step: "STEP 03",
    title: "CONFIRM COMPATIBILITY",
    description: "Check whether the tube needs a manual pump, automatic pump, or no pump at all, then order with confidence.",
    counter: "03 of 03",
  },
];

const FAQS = [
  {
    question: "How many detector tubes does GASTEC offer?",
    answer:
      "GASTEC offers over 880 detector tube products, covering more than 500 different chemical applications across industrial, environmental, and safety use cases.",
  },
  {
    question: "Can I search for a tube by the gas I need to detect?",
    answer:
      "Yes. You can search by the substance to be measured, product name, product number, or tube type to quickly find the right tube.",
  },
  {
    question: "What's the difference between short-term and long-term detector tubes?",
    answer:
      "Short-term tubes are used with a manual sampling pump for instant spot checks, while long-term (time-weighted) tubes measure average exposure over hours without needing a pump.",
  },
  {
    question: "Do all detector tubes require a sampling pump?",
    answer:
      "No. Long-term dosimeter-style tubes work passively without a pump, while short-term and automatic pump tubes require a manual or automatic sampling pump to draw the air sample.",
  },
  {
    question: "How do I know which tube fits my industry or application?",
    answer:
      "You can search by gas name or filter by tube category in the table above, or contact our Dubai technical specialists for assistance.",
  },
];

const FILTER_CATEGORIES = [
  "All",
  "Short-term measurement",
  "Long-term measurement",
  "Automatic air sampling pump",
  "Airtec",
  "Polytec",
  "PYROTEC",
  "Dissolved substances in solution",
  "Injection type",
];

export function DetectionTableClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const filteredTubes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DETECTION_TUBES.filter((t) => {
      const matchesCat =
        selectedCategory === "All" ||
        t.tube_type.toLowerCase() === selectedCategory.toLowerCase();
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        t.tube_no.toLowerCase().includes(q) ||
        t.tube_name.toLowerCase().includes(q) ||
        t.tube_type.toLowerCase().includes(q) ||
        t.measuring_range.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredTubes.length / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTubes = filteredTubes.slice(
    (safePage - 1) * rowsPerPage,
    safePage * rowsPerPage
  );

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const scrollToTable = () => {
    const el = document.getElementById("tubes-table");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-gradient-to-b from-slate-50 via-blue-50/40 to-white pt-10 sm:pt-14 pb-8 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2E53] px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-sm mb-5">
            <span>Official GASTEC Japan Distributor • UAE &amp; GCC Regional Hub</span>
          </div>

          <RevealAnimation direction="bottom" backgroundClass="bg-slate-50">
            <h1 className="font-normal text-[28px] sm:text-[36px] md:text-[42px] lg:text-[52px] leading-[1.18] text-[#0F2E53] tracking-tight max-w-4xl mx-auto">
              GASTEC Detector Tube Search – Find the Right Tube for Any Gas
            </h1>
          </RevealAnimation>

          <p className="mt-4 text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Search GASTEC&apos;s full range of 880+ detector tubes by gas, product number, or application. Genuine tubes with fast delivery across UAE &amp; GCC.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToTable}
              className="rounded-full bg-[#0F2E53] hover:bg-[#164377] text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
            >
              Search 880+ Tubes Table
            </button>
            <Link
              href="/contact"
              className="rounded-full border border-[#0F2E53]/30 bg-white hover:bg-slate-50 text-[#0F2E53] px-6 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
            >
              Speak to Gas Specialist
            </Link>
          </div>

          {/* Floating Pump Image over GASTEC watermark */}
          <div className="relative mt-6 sm:mt-8 flex items-center justify-center h-56 sm:h-68 lg:h-76 select-none">
            <span className="text-[64px] sm:text-[100px] lg:text-[130px] font-extrabold tracking-widest text-slate-200/70 pointer-events-none">
              GASTEC
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-68 lg:h-68">
                <Image
                  src="/images/detection-table/gastec-gv100s-pump.png"
                  alt="GASTEC Gas Sampling Pump"
                  fill
                  priority
                  sizes="280px"
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Navy Marquee Bar */}
        <div className="w-full bg-[#0F2E53] py-3 overflow-hidden mt-4">
          <div className="animate-marquee flex flex-nowrap w-max items-center gap-8 text-[11px] sm:text-xs font-semibold tracking-wider text-white/95 uppercase">
            {[1, 2, 3].map((loop) => (
              <div key={loop} className="flex items-center gap-8 shrink-0">
                <span>880+ GASTEC DETECTOR TUBES</span>
                <span className="text-cyan-400">•</span>
                <span>500+ CHEMICAL APPLICATIONS</span>
                <span className="text-cyan-400">•</span>
                <span>RAPID ON-SITE SPOT CHECKS</span>
                <span className="text-cyan-400">•</span>
                <span>GENUINE JAPANESE QUALITY</span>
                <span className="text-cyan-400">•</span>
                <span>FAST UAE &amp; GCC DELIVERY</span>
                <span className="text-cyan-400">•</span>
                <span>NIST TRACEABLE CALIBRATION</span>
                <span className="text-cyan-400">•</span>
                <span>DIRECT TECHNICAL SUPPORT</span>
                <span className="text-cyan-400">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW + 4 FLOATING STAT CIRCLES */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-end">
                <span className="text-sm sm:text-base font-bold leading-tight">500+</span>
                <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">Chemical Applications</span>
              </div>
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-start lg:-mt-2">
                <span className="text-sm sm:text-base font-bold leading-tight">6</span>
                <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">GCC Countries Covered</span>
              </div>
            </div>

            <div className="lg:col-span-6 text-center space-y-4">
              <RevealAnimation direction="bottom" backgroundClass="bg-white">
                <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[42px] leading-[1.25] text-[#0F2E53] text-center mx-auto">
                  Precise. Reliable.
                  <br />
                  Ready To Read.
                </h2>
              </RevealAnimation>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                GASTEC detector tubes provide direct concentration readings on calibrated printed scales in minutes, eliminating costly laboratory downtime and heavy sampling equipment.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center justify-center gap-5 sm:gap-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-start">
                <span className="text-sm sm:text-base font-bold leading-tight">0</span>
                <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">Extra Equipment Needed</span>
              </div>
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0F2E53] text-white flex flex-col items-center justify-center text-center p-3 shadow-[0_12px_28px_rgba(15,46,83,0.28)] lg:self-end lg:-mt-2">
                <span className="text-sm sm:text-base font-bold leading-tight">H/M/L</span>
                <span className="text-[10px] sm:text-[11px] text-blue-100/85 mt-0.5 leading-tight">Concentration Levels</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "WHY CHOOSE GASTEC DETECTOR TUBES?" 4-CARD CONNECTED DIAGRAM */}
      <section className="w-full bg-white pt-4 pb-14 px-3 sm:px-6 md:px-8">
        <div className="w-full max-w-[1300px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <RevealAnimation direction="bottom" backgroundClass="bg-white">
              <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[44px] leading-[1.25] text-[#0F2E53]">
                Why Choose GASTEC
                <br />
                Detector Tubes?
              </h2>
            </RevealAnimation>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Engineered in Japan with rigorous quality standards for instantaneous, verifiable gas detection in critical industrial environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-2 lg:gap-0">
            <div className="md:col-span-4 flex flex-col gap-4 sm:gap-5">
              <div className="flex items-center">
                <div className="w-full rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">01</span>
                  <h3 className="text-sm sm:text-base font-bold mt-1">HIGH-QUALITY GLASS</h3>
                  <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                    Every tube is made from durable, high-quality glass, ensuring accuracy and reliability in every test.
                  </p>
                </div>
                <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
              </div>
              <div className="flex items-center">
                <div className="w-full rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">02</span>
                  <h3 className="text-sm sm:text-base font-bold mt-1">PRECISE CALIBRATION SCALE</h3>
                  <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                    Clear, lot-tested scales printed in ppm, mg/m³, mg/L, or %, qualified for precision readings.
                  </p>
                </div>
                <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
              </div>
            </div>

            <div className="md:col-span-4 flex items-center justify-center py-4">
              <div className="relative w-56 h-40 sm:w-64 sm:h-48 lg:w-72 lg:h-52">
                <Image
                  src="/images/detection-table/detection-tube.png"
                  alt="GASTEC Detector Tube"
                  fill
                  sizes="288px"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-4 sm:gap-5">
              <div className="flex items-center">
                <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                <div className="w-full rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">03</span>
                  <h3 className="text-sm sm:text-base font-bold mt-1">CLEAR COLOR CHANGE</h3>
                  <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                    A distinct, visible color change layer gives quick, easy-to-read results the moment gas is present.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="hidden lg:block w-10 h-[1.5px] bg-[#0F2E53]/35 shrink-0" />
                <div className="w-full rounded-xl sm:rounded-2xl bg-[#0F2E53] text-white p-4 sm:p-5 shadow-lg">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">04</span>
                  <h3 className="text-sm sm:text-base font-bold mt-1">TRACEABLE QUALITY</h3>
                  <p className="text-xs text-blue-100/80 leading-relaxed mt-1.5">
                    Every production lot carries a QC number, so results stay consistent, traceable, and dependable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURVED NAVY SECTION: TYPES + FACTS + HOW TO FIND */}
      <section className="relative w-full bg-[#0F2E53] text-white">
        <div className="w-full bg-white overflow-hidden leading-none">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-10 sm:h-16 lg:h-20 block">
            <path d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z" fill="#0F2E53" />
          </svg>
        </div>

        {/* 4A. Types of GASTEC Detector Tubes */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-14">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
              <h2 className="font-normal text-[28px] md:text-[32px] lg:text-[44px] leading-[1.25] text-white">
                Types of GASTEC Detector Tubes
              </h2>
            </RevealAnimation>
            <p className="mt-3 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
              GASTEC offers one of the widest detector tube ranges available, covering over 880 products across more than 500 chemical applications. Whether you need to measure a specific gas, look up a product by number, or find tubes suited to a particular industry, this page helps you quickly find the right GASTEC detector tube for the job.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {TUBE_TYPES_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-xl bg-white text-[#0F2E53] p-5 shadow-md flex items-start justify-between gap-3"
              >
                <div className="flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {card.num}
                  </span>
                  <h3 className="text-sm font-bold tracking-tight mt-1 leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4B. The Facts Speak for Themselves */}
        <div className="relative w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="pointer-events-none select-none absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="w-full max-w-[1360px] mx-auto relative z-10 pb-6 md:pb-24">
            <div className="w-full text-center mb-12 sm:mb-16">
              <RevealAnimation backgroundClass="bg-[#0F2E53]" direction="bottom">
                <h2 className="font-normal text-[28px] md:text-[32px] lg:text-[46px] leading-[1.3] text-white">
                  The Facts Speak for Themselves
                </h2>
              </RevealAnimation>
              <p className="text-blue-100/90 text-xs sm:text-sm md:text-base leading-relaxed mt-2.5 max-w-2xl mx-auto">
                Real performance numbers from GASTEC detector tubes, tested and certified for precision gas detection across UAE &amp; GCC.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end w-full">
              <div className="bg-white rounded-[10px] p-5 sm:p-6 shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[165px] md:translate-y-16 lg:translate-y-20">
                <div>
                  <span className="inline-block border border-[#0F2E53]/30 bg-blue-50/60 rounded-full px-3 py-0.5 text-xs text-[#0F2E53] font-medium">
                    Did you know?
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-2xl sm:text-3xl text-[#0F2E53]">880+</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    detector tube products available covering industrial, environmental, and safety use cases.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[10px] p-5 sm:p-6 shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[165px] md:translate-y-8 lg:translate-y-10">
                <div>
                  <span className="inline-block border border-[#0F2E53]/30 bg-blue-50/60 rounded-full px-3 py-0.5 text-xs text-[#0F2E53] font-medium">
                    Did you know?
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-2xl sm:text-3xl text-[#0F2E53]">500+</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    chemical substances, toxic gases, and organic vapors measured on-site in minutes.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[10px] p-5 sm:p-6 shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[165px]">
                <div>
                  <span className="inline-block border border-[#0F2E53]/30 bg-blue-50/60 rounded-full px-3 py-0.5 text-xs text-[#0F2E53] font-medium">
                    Did you know?
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-2xl sm:text-3xl text-[#0F2E53]">100%</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Japanese lot-tested quality assurance with high-contrast printed calibration scales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4C. How to Find Your Detector Tube */}
        <div className="w-full bg-[#091F3A] py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <RevealAnimation backgroundClass="bg-[#091F3A]" direction="bottom">
                <h2 className="font-normal text-[28px] md:text-[32px] lg:text-[42px] leading-[1.25] text-white">
                  How to Find Your Detector Tube
                </h2>
              </RevealAnimation>
              <p className="mt-2.5 text-xs sm:text-sm text-blue-100/80">
                Three simple steps to select the exact GASTEC detector tube for your gas measurement and safety requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_TO_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="rounded-xl bg-white text-[#0F2E53] p-5 sm:p-6 shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0F2E53]">
                      {st.step}
                    </span>
                    <h3 className="text-sm font-bold mt-3">{st.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      {st.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 text-right text-[11px] font-mono text-slate-400">
                    {st.counter}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={scrollToTable}
                className="rounded-full bg-white text-[#0F2E53] hover:bg-blue-50 px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
              >
                Search All 880+ Tubes in Table Below
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE GASTEC DETECTION TABLE */}
      <section id="tubes-table" className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Search Input */}
          <div className="relative max-w-4xl mx-auto mb-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by gas name, tube no. (e.g. 4LT, Hydrogen sulphide, Ammonia)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F2E53] placeholder-slate-400 focus:outline-none focus:border-[#0F2E53] focus:ring-1 focus:ring-[#0F2E53]"
            />
          </div>

          {/* Tube Category Pills */}
          <div className="mb-6 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              Tube Category
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {FILTER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0F2E53] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count & Rows per page */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs text-slate-500">
            <span>
              Showing <strong className="text-[#0F2E53]">{paginatedTubes.length}</strong> of{" "}
              <strong className="text-[#0F2E53]">{filteredTubes.length}</strong> detector tubes
            </span>
            <div className="flex items-center gap-2">
              <span>Rows per page:</span>
              {[10, 25, 50].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setRowsPerPage(num);
                    setCurrentPage(1);
                  }}
                  className={`px-2.5 py-1 rounded border text-xs cursor-pointer ${
                    rowsPerPage === num
                      ? "bg-[#0F2E53] text-white border-[#0F2E53]"
                      : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Detection Table */}
          <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#0F2E53] text-white text-xs sm:text-[13px]">
                  <th className="py-3.5 px-4 font-semibold">Tube No.</th>
                  <th className="py-3.5 px-4 font-semibold">Gas / Substance</th>
                  <th className="py-3.5 px-4 font-semibold">Measuring Range</th>
                  <th className="py-3.5 px-4 font-semibold">Scale Range</th>
                  <th className="py-3.5 px-4 font-semibold">Tests / Box</th>
                  <th className="py-3.5 px-4 font-semibold">Type</th>
                  <th className="py-3.5 px-4 font-semibold text-center">Datasheet</th>
                  <th className="py-3.5 px-4 font-semibold text-center">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px] text-slate-700">
                {paginatedTubes.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-500">
                      No detector tubes matched your search. Try another gas name or tube number.
                    </td>
                  </tr>
                ) : (
                  paginatedTubes.map((tube, idx) => (
                    <tr
                      key={`${tube.tube_no}-${idx}`}
                      className="hover:bg-slate-50/90 transition-colors"
                    >
                      <td className="py-3 px-4 font-bold text-[#0F2E53] whitespace-nowrap">
                        {tube.tube_no}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#0F2E53]">
                        {tube.tube_name}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">{tube.measuring_range}</td>
                      <td className="py-3 px-4 whitespace-nowrap">{tube.scale_range}</td>
                      <td className="py-3 px-4 text-center">{tube.no_test_per_box}</td>
                      <td className="py-3 px-4">{tube.tube_type}</td>
                      <td className="py-3 px-4 text-center">
                        {tube.pdf_url ? (
                          <a
                            href={tube.pdf_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md bg-[#0F2E53] hover:bg-[#164377] text-white px-2.5 py-1 text-[11px] font-semibold transition-colors"
                          >
                            <span>Datasheet</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-slate-400 text-xs">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1 rounded-md border border-[#0F2E53] text-[#0F2E53] hover:bg-[#0F2E53] hover:text-white px-2.5 py-1 text-[11px] font-semibold transition-colors"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-5 flex items-center justify-between text-xs text-slate-600">
              <span>
                Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full bg-white px-4 sm:px-8 md:px-12 pb-16 pt-4">
        <div className="w-full max-w-5xl mx-auto space-y-6">
          <RevealAnimation direction="bottom" backgroundClass="bg-white">
            <h2 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] mb-2 text-center mx-auto">
              Frequently Asked Questions
            </h2>
          </RevealAnimation>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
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
    </div>
  );
}
