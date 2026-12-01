export interface ProductSpecRow {
  parameter: string;
  value: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductStatCard {
  badge: string;
  value: string;
  description: string;
}

export interface ProductDiagramFeature {
  num: string;
  title: string;
  description: string;
}

export interface ProductCardInfo {
  title: string;
  description: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  model: string;
  brand: string;
  brandSlug: string;
  categoryLabel: string;
  heroBannerTitle: string;
  images: string[];
  overviewTitle: string;
  overviewDescription: string;
  statCircles: { value: string; label: string }[];
  highlights: ProductCardInfo[];
  diagramTitle: string;
  diagramFeatures: ProductDiagramFeature[];
  benefitCards: ProductCardInfo[];
  specsCalloutTitle: string;
  specsCalloutSubtitle: string;
  statCards: ProductStatCard[];
  specsTableTitle: string;
  specsTableSubtitle: string;
  specifications: ProductSpecRow[];
  faqs: ProductFAQ[];
}

interface ProductSeed {
  slug: string;
  name: string;
  model: string;
  brand: string;
  brandSlug: string;
  categoryLabel: string;
  heroBannerTitle: string;
  mainImage: string;
  images?: string[];
  overviewTitle: string;
  overviewDescription: string;
  statCircles: { value: string; label: string }[];
  highlights: ProductCardInfo[];
  diagramTitle: string;
  diagramFeatures: ProductDiagramFeature[];
  benefitCards: ProductCardInfo[];
  specsCalloutSubtitle: string;
  statCards: ProductStatCard[];
  specsTableSubtitle: string;
  specifications: ProductSpecRow[];
  faqs: ProductFAQ[];
}

function createProduct(seed: ProductSeed): ProductItem {
  return {
    slug: seed.slug,
    name: seed.name,
    model: seed.model,
    brand: seed.brand,
    brandSlug: seed.brandSlug,
    categoryLabel: seed.categoryLabel,
    heroBannerTitle: seed.heroBannerTitle,
    images: seed.images ?? [seed.mainImage, seed.mainImage, seed.mainImage, seed.mainImage],
    overviewTitle: seed.overviewTitle,
    overviewDescription: seed.overviewDescription,
    statCircles: seed.statCircles,
    highlights: seed.highlights,
    diagramTitle: seed.diagramTitle,
    diagramFeatures: seed.diagramFeatures,
    benefitCards: seed.benefitCards,
    specsCalloutTitle: "The Specs Speak for Themselves",
    specsCalloutSubtitle: seed.specsCalloutSubtitle,
    statCards: seed.statCards,
    specsTableTitle: "The Specifications",
    specsTableSubtitle: seed.specsTableSubtitle,
    specifications: seed.specifications,
    faqs: seed.faqs,
  };
}

export const PRODUCTS: ProductItem[] = [
  // ================= GASTEC =================
  createProduct({
    slug: "h2s-data-logger-ghs-8at-ex",
    name: "H2S Data Logger",
    model: "GHS-8AT-EX",
    brand: "Gastec",
    brandSlug: "gastec",
    categoryLabel: "Specialised Sampling Kits",
    heroBannerTitle: "Specialised GASTEC Sampling Kits for Precision Gas Detection",
    mainImage: "/images/Contact/gastec-h2s-logger.png",
    overviewTitle: "Accurate, Continuous.\nBuilt to Last.",
    overviewDescription:
      "The GASTEC GHS-8AT-EX is an intrinsically safe, IP66/67 waterproof H2S data logger engineered for continuous hydrogen sulphide monitoring in sewers, wastewater plants, pump stations, and confined industrial spaces across the GCC.",
    statCircles: [
      { value: "45,960", label: "Data Points" },
      { value: "31 Days", label: "Max Logging" },
      { value: "IP66/67", label: "Waterproof" },
      { value: "Ex ia", label: "ATEX / IECEx" },
    ],
    highlights: [
      { title: "Power Efficient", description: "Up to 31 days continuous logging on a single alkaline AA battery." },
      { title: "Intrinsically Safe", description: "ATEX & IECEx Zone 0 certified for explosive gas atmospheres." },
      { title: "Digital Display", description: "Clear backlit LCD showing real-time H2S ppm, peak, and battery status." },
      { title: "Floating Design", description: "Buoyant IP66/67 housing protects electronics even if dropped in water." },
      { title: "USB Data Export", description: "Fast CSV & trend report download via dedicated USB cradle and software." },
      { title: "Wide Range", description: "Measures 0 to 1000 ppm H2S with high-accuracy electrochemical sensing." },
    ],
    diagramTitle: "Simple to Use.\nBuilt to Monitor.",
    diagramFeatures: [
      { num: "01", title: "Instant Status Check", description: "Large LCD shows current concentration, peak value, and logging interval at a glance." },
      { num: "02", title: "One-Button Operation", description: "Start, stop, and inspect logged data with gloved hands using simple tactile controls." },
      { num: "03", title: "Rugged Enclosure", description: "High-visibility yellow polycarbonate body resists impact, corrosion, and H2S attack." },
      { num: "04", title: "31-Day Memory", description: "Stores up to 45,960 readings with selectable 1-second to 60-minute intervals." },
      { num: "05", title: "Sewer & Wet-Well Ready", description: "IP66/IP67 waterproof protection built for humid underground chambers." },
      { num: "06", title: "Zero-Downtime Battery", description: "Field-replaceable AA battery keeps monitoring teams moving without charging delays." },
    ],
    benefitCards: [
      { title: "Water & Wastewater", description: "Continuous manhole, wet-well, and pumping station H2S profiling for odour and corrosion control." },
      { title: "Oil & Gas Terminals", description: "Intrinsically safe Zone 0 monitoring around sour crude tanks, separators, and trenches." },
      { title: "Marine & Offshore", description: "Confined space and ballast tank pre-entry verification built to withstand salt spray." },
      { title: "Pre-Entry Surveys", description: "Log multi-day gas trends before maintenance crews enter underground chambers." },
      { title: "Regulatory Audits", description: "Export time-stamped ppm logs for environmental compliance and safety reporting." },
      { title: "Easy Deployment", description: "Integrated top suspension loop allows effortless lowering into sumps and shafts." },
    ],
    specsCalloutSubtitle:
      "Real performance numbers from the GASTEC GHS-8AT-EX, tested and certified for continuous H2S monitoring in demanding environments.",
    statCards: [
      { badge: "Did you know?", value: "45,960", description: "data points logged, up to 31 days of continuous monitoring" },
      { badge: "Did you know?", value: "750 Hours", description: "continuous operation on a single standard AA alkaline battery" },
      { badge: "Did you know?", value: "IP66/67", description: "waterproof & dust-tight housing that can even float on water" },
    ],
    specsTableSubtitle:
      "Every detail behind the GASTEC GHS-8AT-EX, tested and certified for continuous H2S monitoring in demanding environments.",
    specifications: [
      { parameter: "Target Gas", value: "Hydrogen Sulphide (H2S)" },
      { parameter: "Measuring Range", value: "0 to 1000 ppm" },
      { parameter: "Resolution", value: "0.1 ppm / 1 ppm" },
      { parameter: "Display", value: "Backlit Digital LCD (Current, Peak, Status)" },
      { parameter: "Data Capacity", value: "Up to 45,960 data points" },
      { parameter: "Sampling Interval", value: "1 sec to 60 min (user selectable)" },
      { parameter: "Explosion Protection", value: "Ex ia IIC T4 Ga (ATEX / IECEx Zone 0)" },
      { parameter: "Ingress Protection", value: "IP66 / IP67 (Waterproof & Buoyant)" },
      { parameter: "Operating Temperature", value: "-20°C to +50°C" },
      { parameter: "Power Supply", value: "1 × AA Alkaline Battery (up to 750 hours)" },
      { parameter: "Weight", value: "Approx. 250 g" },
      { parameter: "Origin", value: "Manufactured by GASTEC Corporation, Japan" },
    ],
    faqs: [
      { question: "What gas does the GHS-8AT-EX detect?", answer: "The GASTEC GHS-8AT-EX is specifically designed to detect and continuously log Hydrogen Sulphide (H2S) concentrations from 0 to 1000 ppm." },
      { question: "Is it safe for Zone 0 hazardous areas?", answer: "Yes. It carries Ex ia IIC T4 Ga ATEX and IECEx intrinsic safety certifications for deployment in Zone 0 explosive gas atmospheres." },
      { question: "How long can it log data continuously?", answer: "It can store up to 45,960 data points and operate continuously for up to 31 days (approx. 750 hours) on a single AA alkaline battery." },
      { question: "Can it be used in wet sewers and manholes?", answer: "Yes. The GHS-8AT-EX is IP66/IP67 waterproof, corrosion-resistant, and buoyant enough to float if accidentally dropped in water." },
      { question: "Does Al Ghwasa supply calibration and support in the UAE?", answer: "Yes, as an authorised GASTEC distributor in Dubai, Al Ghwasa provides genuine units, calibration support, and accessories across the UAE and GCC." },
    ],
  }),

  createProduct({
    slug: "gas-sampling-pump-gv-100s",
    name: "Gas Sampling Pump",
    model: "GV-100S / GV-100LS / GV-110S",
    brand: "Gastec",
    brandSlug: "gastec",
    categoryLabel: "Gas Detector Tube System",
    heroBannerTitle: "Precision GASTEC Manual Piston Pumps for Direct-Reading Gas Tubes",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_06_24_08_PM_cjcdfb_bxv18dNEV.png",
    overviewTitle: "Zero Power.\nInstant Precision.",
    overviewDescription:
      "The GASTEC GV-100S / GV-110S manual piston pump draws an exact 50ml or 100ml air sample through colorimetric detector tubes, providing immediate on-site gas concentration readings for over 600 gases and vapours without batteries or calibration drift.",
    statCircles: [
      { value: "600+", label: "Gases Detected" },
      { value: "50/100ml", label: "Dual Stroke" },
      { value: "270 g", label: "Lightweight" },
      { value: "Zero", label: "Power Needed" },
    ],
    highlights: [
      { title: "Dual-Volume Intake", description: "Calibrated 100ml full stroke and 50ml half stroke with positive locking." },
      { title: "Ceramic Tip Cutter", description: "Built-in diamond-edge cutter with safe glass shard retention chamber." },
      { title: "Flow Finish Indicator", description: "Visual vacuum indicator confirms sample draw completion accurately." },
      { title: "Non-Sparking Body", description: "Safe for hazardous areas with zero electrical power or spark risk." },
      { title: "One-Hand Ergonomics", description: "Contoured grip enables effortless operation in confined spaces." },
      { title: "600+ Tube Compatibility", description: "Works seamlessly with the entire GASTEC colorimetric tube library." },
    ],
    diagramTitle: "Simple to Use.\nBuilt for the Field.",
    diagramFeatures: [
      { num: "01", title: "Calibrated Piston", description: "Precision-machined cylinder guarantees exact 50ml or 100ml draw volumes." },
      { num: "02", title: "Tip Breaker Slot", description: "Safely snaps glass detector tube tips and stores shards inside." },
      { num: "03", title: "Vacuum Indicator", description: "White indicator pops out when vacuum draw is 100% complete." },
      { num: "04", title: "Zero Calibration", description: "Mechanical operation eliminates electronic sensor drift and warm-up." },
      { num: "05", title: "Extension Compatible", description: "Connects directly to 351A extension hoses and 350BP-2 telescopic poles." },
      { num: "06", title: "Thermal Shock Proof", description: "Rugged elastomer-wrapped ABS body withstands marine and refinery use." },
    ],
    benefitCards: [
      { title: "Confined Space Entry", description: "Quickly verify oxygen, CO, H2S, and hydrocarbons before tank or vessel entry." },
      { title: "Emergency Response", description: "Immediate identification of unknown chemical leaks without waiting for lab results." },
      { title: "Marine & Cargo Tanks", description: "IMO and SOLAS compliant spot gas checks aboard tankers and bulk carriers." },
      { title: "Industrial Hygiene", description: "Spot-check workplace exposure limits against TLV and STEL thresholds." },
      { title: "Process Leak Checks", description: "Pinpoint flange, valve, and pipeline gas leaks across petrochemical plants." },
      { title: "Low Maintenance", description: "Simple leak-test verification and occasional silicone grease lubrication." },
    ],
    specsCalloutSubtitle: "Engineered in Japan for repeatable, laboratory-grade air sampling in any field condition.",
    statCards: [
      { badge: "Did you know?", value: "600+", description: "toxic and flammable gases measurable using GASTEC detector tubes" },
      { badge: "Did you know?", value: "50 / 100 ml", description: "precision dual-volume stroke lock for fast and low-range testing" },
      { badge: "Did you know?", value: "270 g", description: "ultra-lightweight mechanical pump requiring zero batteries" },
    ],
    specsTableSubtitle: "Complete technical specifications for the GASTEC GV-100S / GV-110S Gas Sampling Pump.",
    specifications: [
      { parameter: "Sampling Volume", value: "100 ml (Full Stroke) / 50 ml (Half Stroke)" },
      { parameter: "Flow Finish Indicator", value: "Integral visual vacuum indicator" },
      { parameter: "Tip Cutter", value: "Built-in ceramic cutter with shard receptacle" },
      { parameter: "Stroke Counter (GV-110S)", value: "Integrated mechanical stroke counter" },
      { parameter: "Power Requirement", value: "None (100% Manual Mechanical)" },
      { parameter: "Operating Temperature", value: "0°C to +40°C (Pump body)" },
      { parameter: "Weight", value: "Approx. 270 g" },
      { parameter: "Origin", value: "GASTEC Corporation, Japan" },
    ],
    faqs: [
      { question: "What is the difference between GV-100S and GV-110S?", answer: "Both share the same precision piston and dual-volume lock, while the GV-110S adds a built-in mechanical stroke counter." },
      { question: "Does the pump require batteries or electronic calibration?", answer: "No. It is completely mechanical and only requires a quick vacuum leak check before use." },
      { question: "Can it be used in explosive atmospheres?", answer: "Yes, its non-sparking mechanical design contains no electrical circuits." },
      { question: "Are replacement rubber inlets and grease available?", answer: "Yes, Al Ghwasa stocks genuine GASTEC spare parts, tubes, and accessories in Dubai." },
      { question: "How many gases can it measure?", answer: "Combined with GASTEC detector tubes, it can measure over 600 different gases and vapours." },
    ],
  }),

  // ================= NEWSON GALE =================
  createProduct({
    slug: "earth-rite-plus",
    name: "Earth-Rite® PLUS",
    model: "Static Ground Monitoring System",
    brand: "Newson Gale",
    brandSlug: "newson-gale",
    categoryLabel: "Static Grounding & Bonding",
    heroBannerTitle: "Specialised Newson Gale Static Grounding & Interlock Solutions",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
    overviewTitle: "Continuous Verification.\nFail-Safe Protection.",
    overviewDescription:
      "The Newson Gale Earth-Rite® PLUS provides continuous static ground loop monitoring (< 10 Ω) and process interlock control for road tankers, railcars, IBCs, and process vessels operating in Zone 0 / Zone 20 hazardous atmospheres.",
    statCircles: [
      { value: "< 10 Ω", label: "Loop Threshold" },
      { value: "Zone 0/20", label: "ATEX / IECEx" },
      { value: "2 × SPDT", label: "Interlock Relays" },
      { value: "IP66", label: "Enclosure" },
    ],
    highlights: [
      { title: "Continuous Loop Check", description: "Monitors resistance between equipment and verified earth in real time." },
      { title: "Permissive Interlocks", description: "Volt-free contacts automatically halt pumps or valves if ground is lost." },
      { title: "High-Visibility LEDs", description: "Red/Green LED cluster clearly signals Go / No-Go grounding status." },
      { title: "Intrinsically Safe", description: "Ex ia monitoring circuit rated for Zone 0 gas and Zone 20 dust areas." },
      { title: "Tungsten Carbide Tips", description: "Heavy-duty clamps bite through paint, rust, and product buildup." },
      { title: "Hytrel® Spiral Cable", description: "Chemical and abrasion-resistant cable with internal strain relief." },
    ],
    diagramTitle: "Simple to Connect.\nBuilt to Protect.",
    diagramFeatures: [
      { num: "01", title: "Clamp Engagement", description: "Tungsten carbide teeth establish low-resistance metal-to-metal contact." },
      { num: "02", title: "10-Ohm Verification", description: "Intrinsically safe circuit confirms total ground loop resistance below 10 Ω." },
      { num: "03", title: "Green LED Permissive", description: "Pulsing green LED cluster confirms safe electrostatic dissipation path." },
      { num: "04", title: "Pump & PLC Interlock", description: "Dual output relays enable loading pumps only while ground is verified." },
      { num: "05", title: "Quick-Release Junction", description: "Modular plug-in cable assembly simplifies field maintenance." },
      { num: "06", title: "Weatherproof Housing", description: "IP66 copper-free aluminium or GRP enclosure for coastal UAE sites." },
    ],
    benefitCards: [
      { title: "Tanker Loading Gantries", description: "Prevents incendiary sparks during flammable fuel and solvent loading." },
      { title: "Chemical Blending", description: "Safeguards reactors, mixers, and tote tanks during volatile liquid transfers." },
      { title: "Powder & Dust Silos", description: "Eliminates static accumulation in Zone 20/21 combustible dust processes." },
      { title: "Automated Safety", description: "Eliminates human error by interlocking loading valves with ground status." },
      { title: "Audit Compliance", description: "Meets IEC 60079-32-1, NFPA 77, and API RP 2003 static control standards." },
      { title: "Low Lifecycle Cost", description: "Field-replaceable clamps and cables minimise downtime." },
    ],
    specsCalloutSubtitle: "Proven Newson Gale engineering protecting hazardous liquid and powder transfers worldwide.",
    statCards: [
      { badge: "Did you know?", value: "< 10 Ω", description: "continuous loop resistance threshold verified throughout the entire transfer" },
      { badge: "Did you know?", value: "Zone 0 / 20", description: "ATEX & IECEx certified intrinsically safe clamp monitoring circuit" },
      { badge: "Did you know?", value: "2 × SPDT", description: "permissive interlock relays to control pumps, valves, or PLC alarms" },
    ],
    specsTableSubtitle: "Full technical specifications for the Newson Gale Earth-Rite® PLUS Static Ground Monitoring System.",
    specifications: [
      { parameter: "Monitoring Threshold", value: "≤ 10 Ohms nominal loop resistance" },
      { parameter: "Hazardous Area Rating", value: "ATEX / IECEx Zone 0, 1, 2 (Gas) & Zone 20, 21, 22 (Dust)" },
      { parameter: "Power Supply", value: "115/230V AC or 12/24V DC" },
      { parameter: "Interlock Outputs", value: "2 × Volt-free SPDT changeover contacts" },
      { parameter: "Visual Indication", value: "High-intensity Red / Pulsing Green LED cluster" },
      { parameter: "Ingress Protection", value: "IP66 / NEMA 4X" },
      { parameter: "Operating Temperature", value: "-40°C to +55°C" },
      { parameter: "Origin", value: "Newson Gale, United Kingdom" },
    ],
    faqs: [
      { question: "What happens if the grounding clamp is disconnected during transfer?", answer: "The Earth-Rite® PLUS immediately switches to Red No-Go status and opens its interlock contacts to stop the pump or valve." },
      { question: "Is it suitable for both gas and dust hazardous areas?", answer: "Yes, it is certified for ATEX/IECEx gas (Zone 0/1) and combustible dust (Zone 20/21) environments." },
      { question: "Can the clamp penetrate painted or corroded surfaces?", answer: "Yes, the heavy-duty clamp features hardened tungsten carbide teeth designed to bite through coatings." },
      { question: "What cable lengths are available?", answer: "Standard Hytrel® spiral cables are available in 5m, 10m, and 15m lengths, or up to 30m with retractable reels." },
      { question: "Does Al Ghwasa provide installation guidance?", answer: "Yes, our Dubai engineering team provides full technical selection and integration support." },
    ],
  }),

  createProduct({
    slug: "cen-stat-static-grounding-reels",
    name: "Cen-Stat™ Static Grounding Cable Reels",
    model: "R20 / R30 / R50 Series",
    brand: "Newson Gale",
    brandSlug: "newson-gale",
    categoryLabel: "Static Grounding & Bonding",
    heroBannerTitle: "Specialised Newson Gale Retractable Static Grounding Reels",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
    overviewTitle: "Tangle-Free Reach.\nZone 0 Certified.",
    overviewDescription:
      "Cen-Stat™ Static Grounding Cable Reels keep static bonding cables neatly stored, protected from vehicle traffic, and ready for instant deployment across tank farms, aviation fuelling bays, and chemical loading racks.",
    statCircles: [
      { value: "30 m", label: "Max Reach" },
      { value: "< 10 Ω", label: "Continuity" },
      { value: "Zone 0/20", label: "ATEX Rated" },
      { value: "IP65", label: "Sealed Drum" },
    ],
    highlights: [
      { title: "Auto-Retracting Drum", description: "Smooth spring-driven rewind keeps cables off the ground and hazard-free." },
      { title: "Hytrel® Coated Cable", description: "High-visibility anti-static sheath resists oil, solvents, and UV." },
      { title: "Ratchet Tension Lock", description: "Positive pawl lock holds cable at the exact working length needed." },
      { title: "Heavy-Duty Clamps", description: "Paired with Cen-Stat™ stainless steel tungsten-carbide grounding clamps." },
      { title: "ATEX Zone 0/20 Rated", description: "Approved for deployment inside explosive gas and dust zones." },
      { title: "Marine & Coastal Finish", description: "Epoxy powder-coated steel housing resists corrosion in GCC climates." },
    ],
    diagramTitle: "Simple to Deploy.\nBuilt to Last.",
    diagramFeatures: [
      { num: "01", title: "Spring Rewind Mechanism", description: "Heavy-duty enclosed spring retracts up to 30m of grounding cable smoothly." },
      { num: "02", title: "Multi-Point Ratchet", description: "Locks cable tension securely during long tanker or barge transfers." },
      { num: "03", title: "Low-Resistance Slip Ring", description: "Maintains continuous < 10 Ω electrical path through the rotating drum." },
      { num: "04", title: "Hytrel® Jacketed Core", description: "Flexible stranded steel core resists kinking and chemical attack." },
      { num: "05", title: "Tungsten Carbide Clamp", description: "Bites through paint and oxide layers for reliable earthing." },
      { num: "06", title: "Universal Mounting", description: "Swivel bracket mounts easily to walls, gantries, or refuelling trucks." },
    ],
    benefitCards: [
      { title: "Fuel & Tanker Gantries", description: "Eliminates trip hazards and damaged cables at busy loading bays." },
      { title: "Aviation Refuelling", description: "Rapid bonding reach for aircraft wings and refuelling bowsers." },
      { title: "Marine Jetty Terminals", description: "Corrosion-resistant reels for barge and coastal fuel bunkering." },
      { title: "Warehouse Drum Racks", description: "Keep bonding leads organised across solvent dispensing rooms." },
      { title: "Extended Cable Life", description: "Prevents crushing and abrasion caused by loose trailing cables." },
      { title: "System Integration", description: "Compatible with Earth-Rite® and Bond-Rite® monitoring units." },
    ],
    specsCalloutSubtitle: "Engineered for safe, tangle-free static earthing up to 30 metres.",
    statCards: [
      { badge: "Did you know?", value: "30 m", description: "maximum retractable cable reach for large loading bays and jetties" },
      { badge: "Did you know?", value: "Zone 0 / 20", description: "certified for safe mechanical operation in explosive atmospheres" },
      { badge: "Did you know?", value: "< 10 Ω", description: "guaranteed end-to-end electrical continuity through the reel" },
    ],
    specsTableSubtitle: "Technical specifications for Newson Gale Cen-Stat™ Static Grounding Cable Reels.",
    specifications: [
      { parameter: "Cable Lengths", value: "6m, 15m, 20m, 30m" },
      { parameter: "Cable Sheath", value: "High-visibility Blue/Yellow Hytrel® over stranded steel" },
      { parameter: "Hazardous Area Rating", value: "ATEX Zone 0/20 (Mechanical Equipment)" },
      { parameter: "Housing Material", value: "Epoxy powder-coated steel / Stainless Steel option" },
      { parameter: "Included Clamp", value: "Cen-Stat™ stainless steel clamp with tungsten carbide tips" },
      { parameter: "Loop Resistance", value: "< 10 Ohms" },
      { parameter: "Origin", value: "Newson Gale, United Kingdom" },
    ],
    faqs: [
      { question: "Can Cen-Stat reels be used with Earth-Rite monitoring systems?", answer: "Yes, dual-conductor reel versions integrate directly with Earth-Rite® PLUS and RTR monitors." },
      { question: "What cable lengths are stocked?", answer: "Standard configurations range from 6m to 30m depending on gantry or bay layout." },
      { question: "Is the reel safe for outdoor coastal installations?", answer: "Yes, epoxy powder-coated and stainless steel housings are built for harsh marine and GCC climates." },
    ],
  }),

  createProduct({
    slug: "bond-rite-clamps",
    name: "Bond-Rite® Self-Testing Clamps",
    model: "Bond-Rite® CLAMP / EZ / REMOTE",
    brand: "Newson Gale",
    brandSlug: "newson-gale",
    categoryLabel: "Static Grounding & Bonding",
    heroBannerTitle: "Specialised Newson Gale Self-Testing Static Grounding Clamps",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
    overviewTitle: "Visual Confidence.\nIn Every Clamp.",
    overviewDescription:
      "Bond-Rite® is the world's only self-testing static grounding clamp with an integrated flashing green LED. Operators get instant visual confirmation that a < 10 Ω ground connection has been achieved on drums, totes, and mixing vessels.",
    statCircles: [
      { value: "< 10 Ω", label: "Auto Check" },
      { value: "Zone 0/20", label: "ATEX / IECEx" },
      { value: "LED", label: "Go / No-Go" },
      { value: "316 SS", label: "Clamp Body" },
    ],
    highlights: [
      { title: "Flashing Green LED", description: "Bright visual confirmation right inside the clamp handle when grounded." },
      { title: "Self-Testing Circuit", description: "Continuously verifies resistance to earth without external power." },
      { title: "316 Stainless Steel", description: "Corrosion-resistant clamp jaws built for chemical washdowns." },
      { title: "Tungsten Carbide Teeth", description: "Dual-point tips bite cleanly through drum paint and rust." },
      { title: "Long Battery Life", description: "Intrinsically safe lithium battery lasts months in standby." },
      { title: "Portable & Fixed", description: "Available as standalone clamp, wall-mounted EZ, or Remote indicator." },
    ],
    diagramTitle: "Simple to Clamp.\nInstant Confirmation.",
    diagramFeatures: [
      { num: "01", title: "316 SS Jaws", description: "Strong clamping force secures onto drums, IBCs, and vessel lugs." },
      { num: "02", title: "Integrated LED", description: "Pulses bright green only when resistance is below 10 Ohms." },
      { num: "03", title: "Intrinsically Safe", description: "Ex ia certified electronics potted inside the clamp body." },
      { num: "04", title: "Quick-Connect Lead", description: "Available with 3m, 5m, or 10m Hytrel® spiral cable." },
      { num: "05", title: "Zero Guesswork", description: "Eliminates reliance on broken or unverified passive alligator clips." },
      { num: "06", title: "Field Replaceable", description: "Easy battery and tip replacement keeps units compliant." },
    ],
    benefitCards: [
      { title: "Drum & Tote Filling", description: "Instant Go/No-Go feedback for operators dispensing flammable solvents." },
      { title: "Pharma & Fine Chemicals", description: "Stainless steel body ideal for cleanrooms and washdown zones." },
      { title: "Paint & Coating Mixers", description: "Tungsten carbide tips pierce dried paint buildup effortlessly." },
      { title: "Mobile Grounding", description: "Self-powered design needs no mains wiring at remote transfer points." },
      { title: "Audit Ready", description: "Demonstrates active static verification during HSE inspections." },
      { title: "Rapid Adoption", description: "Zero training required — green flashing light means safe to pour." },
    ],
    specsCalloutSubtitle: "Active static verification built directly into a rugged stainless steel grounding clamp.",
    statCards: [
      { badge: "Did you know?", value: "< 10 Ω", description: "verified continuously by the clamp's internal intrinsically safe circuit" },
      { badge: "Did you know?", value: "316 SS", description: "marine and chemical-grade stainless steel clamp construction" },
      { badge: "Did you know?", value: "Zone 0 / 20", description: "ATEX & IECEx certified for the highest hazard classifications" },
    ],
    specsTableSubtitle: "Technical specifications for Newson Gale Bond-Rite® Self-Testing Clamps.",
    specifications: [
      { parameter: "Monitoring Threshold", value: "≤ 10 Ohms" },
      { parameter: "Clamp Material", value: "316 Stainless Steel with Tungsten Carbide tips" },
      { parameter: "Visual Indicator", value: "Pulsing Green LED (Active Ground)" },
      { parameter: "Power Source", value: "Internal 9V / Lithium IS Battery (Clamp) or Mains (Remote)" },
      { parameter: "Hazardous Area Rating", value: "ATEX / IECEx Zone 0, 1, 20, 21" },
      { parameter: "Origin", value: "Newson Gale, United Kingdom" },
    ],
    faqs: [
      { question: "How does the Bond-Rite clamp know it is grounded?", answer: "It sends a tiny intrinsically safe test current through the ground loop and flashes green only when resistance is ≤ 10 Ω." },
      { question: "Is it safe for flammable solvent rooms?", answer: "Yes, it is ATEX/IECEx Zone 0 and Zone 20 certified." },
    ],
  }),

  createProduct({
    slug: "earth-rite-rtr",
    name: "Earth-Rite® RTR",
    model: "Tri-Mode Road Tanker Grounding",
    brand: "Newson Gale",
    brandSlug: "newson-gale",
    categoryLabel: "Static Grounding & Bonding",
    heroBannerTitle: "Specialised Newson Gale Tri-Mode Road Tanker Grounding System",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
    overviewTitle: "Tri-Mode Intelligence.\nTrue Tanker Verification.",
    overviewDescription:
      "The Earth-Rite® RTR is the industry standard for road tanker loading racks. Its patented Tri-Mode technology verifies that the clamp is connected to a genuine road tanker (via capacitance check), confirms a < 10 Ω path to earth, and monitors continuously.",
    statCircles: [
      { value: "Tri-Mode", label: "Smart Check" },
      { value: "< 10 Ω", label: "Earth Path" },
      { value: "Zone 0", label: "ATEX / IECEx" },
      { value: "2 × SPDT", label: "Rack Interlock" },
    ],
    highlights: [
      { title: "Tanker Recognition", description: "Distinguishes a real road tanker from a metal gantry handrail or pipe." },
      { title: "Static Ground Check", description: "Verifies total loop resistance to earth remains below 10 Ohms." },
      { title: "Continuous Monitoring", description: "Tracks ground integrity every millisecond throughout fuel loading." },
      { title: "Rack Interlocking", description: "Interfaces directly with loading arm meters, pumps, and PLC." },
      { title: "Strobe & LED Cluster", description: "High-visibility status lights visible from anywhere on the gantry." },
      { title: "SIL 2 Assessed", description: "Engineered for safety-critical oil terminal and depot operations." },
    ],
    diagramTitle: "Smart Detection.\nZero Bypass.",
    diagramFeatures: [
      { num: "01", title: "Capacitance Check", description: "Confirms clamp is attached to an insulated-tyre road tanker body." },
      { num: "02", title: "Verified Earth Path", description: "Checks resistance from tanker chassis through the earth rod." },
      { num: "03", title: "Permissive Release", description: "Energises loading rack interlock only when all 3 checks pass." },
      { num: "04", title: "Instant Shutdown", description: "Halts loading immediately if clamp detaches or earth fails." },
      { num: "05", title: "Ex d / Ex ia Enclosure", description: "Flameproof control box with intrinsically safe clamp output." },
      { num: "06", title: "Retractable Reel Ready", description: "Pairs seamlessly with Cen-Stat™ dual-conductor cable reels." },
    ],
    benefitCards: [
      { title: "Oil & Fuel Terminals", description: "Prevents operator bypass at top and bottom loading gantries." },
      { title: "LPG & Gas Depots", description: "Essential electrostatic safety for pressurised gas tanker filling." },
      { title: "Chemical Logistics", description: "Protects multi-compartment ISO tankers carrying volatile solvents." },
      { title: "Eliminates Bypass", description: "Cannot be fooled by clamping onto a nearby steel bollard." },
      { title: "International Compliance", description: "Exceeds API RP 2003, NFPA 77, and IEC 60079-32-1 guidelines." },
      { title: "Global Standard", description: "Installed across major ADNOC, Aramco, and international depots." },
    ],
    specsCalloutSubtitle: "Patented Tri-Mode verification protecting road tanker loading racks worldwide.",
    statCards: [
      { badge: "Did you know?", value: "3 Checks", description: "tanker capacitance, static earth verification, and continuous monitoring" },
      { badge: "Did you know?", value: "< 10 Ω", description: "maximum permitted resistance across the tanker-to-earth circuit" },
      { badge: "Did you know?", value: "SIL 2", description: "functional safety assessment for terminal loading interlocks" },
    ],
    specsTableSubtitle: "Technical specifications for the Newson Gale Earth-Rite® RTR Road Tanker Grounding System.",
    specifications: [
      { parameter: "Verification Method", value: "Patented Tri-Mode (Tanker Capacitance + Earth + Continuous)" },
      { parameter: "Monitoring Threshold", value: "≤ 10 Ohms" },
      { parameter: "Hazardous Area Rating", value: "Ex d [ia Ga] IIC T6 Gb (ATEX / IECEx)" },
      { parameter: "Power Supply", value: "115/230V AC or 24V DC" },
      { parameter: "Interlock Outputs", value: "2 × Volt-free SPDT contacts" },
      { parameter: "Origin", value: "Newson Gale, United Kingdom" },
    ],
    faqs: [
      { question: "Why does Tri-Mode matter for road tankers?", answer: "It prevents accidental or deliberate bypass by ensuring the clamp is attached to an actual road tanker rather than a gantry rail." },
      { question: "Can it integrate with existing terminal automation?", answer: "Yes, volt-free SPDT relays interface directly with Accuload, PLC, and SCADA systems." },
    ],
  }),

  // ================= FRASER =================
  createProduct({
    slug: "neos-20-static-eliminator-bar",
    name: "NEOS 20 Static Eliminator Bar",
    model: "Long Range 24V DC Ioniser",
    brand: "Fraser Anti-Static Techniques",
    brandSlug: "fraser-anti-static-techniques",
    categoryLabel: "Anti-Static & Surface Cleaning",
    heroBannerTitle: "Specialised Fraser 24V DC Intelligent Static Elimination Solutions",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
    overviewTitle: "Intelligent Power.\nLong-Range Control.",
    overviewDescription:
      "The Fraser NEOS 20 is an intelligent 24V DC static eliminator bar with integrated high-voltage electronics. Delivering powerful, balanced ionisation up to 1500mm, it eliminates static jams, dust attraction, and operator shocks on high-speed converting and packaging lines.",
    statCircles: [
      { value: "24V DC", label: "Direct Power" },
      { value: "1500mm", label: "Max Range" },
      { value: "IP66", label: "Washdown" },
      { value: "LED", label: "Smart Status" },
    ],
    highlights: [
      { title: "24V DC Integrated", description: "No bulky external high-voltage power supply or HV cables required." },
      { title: "1500mm Long Range", description: "Neutralises heavy static charges from 100mm up to 1500mm distance." },
      { title: "Cleanliness Alert", description: "Built-in LED and PLC signal warn when emitter pins need cleaning." },
      { title: "Tungsten Emitters", description: "Shockless, replaceable tungsten pins deliver long operational life." },
      { title: "Adjustable Output", description: "Tune frequency and ion balance for optimal web neutralisation." },
      { title: "IP66 Sealed", description: "Fully encapsulated electronics withstand dust and washdown environments." },
    ],
    diagramTitle: "Simple to Install.\nBuilt to Neutralise.",
    diagramFeatures: [
      { num: "01", title: "24V M12 Connector", description: "Plugs straight into standard 24V DC machine power and PLC I/O." },
      { num: "02", title: "Smart LED Ring", description: "Green/Amber/Red status LEDs show real-time ionisation health." },
      { num: "03", title: "Tungsten Pins", description: "Sharp, shockless emitters ensure rapid static decay." },
      { num: "04", title: "T-Slot Mounting", description: "Continuous mounting groove fits any machine frame effortlessly." },
      { num: "05", title: "Auto Balance", description: "Maintains balanced positive and negative ions at all speeds." },
      { num: "06", title: "Custom Lengths", description: "Available from 300mm up to 5000mm to match any web width." },
    ],
    benefitCards: [
      { title: "Film & Foil Winding", description: "Neutralises massive static charges on large-diameter unwind/rewind reels." },
      { title: "Packaging & Bagging", description: "Stops films sticking to formers, blades, and conveyor belts." },
      { title: "Printing & Laminating", description: "Prevents ink misting, misregistration, and dust contamination." },
      { title: "Plastics & Extrusion", description: "Eliminates operator shocks and sheet clinging at stacking stations." },
      { title: "Pharma & Cleanrooms", description: "Maintains particulate-free blister packs and powder filling lines." },
      { title: "Zero HV Cabling", description: "Low-voltage 24V DC wiring simplifies machine integration." },
    ],
    specsCalloutSubtitle: "British-engineered 24V DC ionisation delivering up to 1500mm working range.",
    statCards: [
      { badge: "Did you know?", value: "1500 mm", description: "maximum effective ionisation distance for winding and palletising" },
      { badge: "Did you know?", value: "24V DC", description: "safe low-voltage input with integrated high-voltage generation" },
      { badge: "Did you know?", value: "IP66", description: "fully sealed housing built for dusty and humid industrial plants" },
    ],
    specsTableSubtitle: "Technical specifications for the Fraser NEOS 20 24V DC Static Eliminator Bar.",
    specifications: [
      { parameter: "Operating Range", value: "100 mm to 1500 mm" },
      { parameter: "Input Power", value: "24V DC (21–28V DC), M12 5-pin connector" },
      { parameter: "Emitter Pins", value: "Shockless resistively coupled Tungsten" },
      { parameter: "Status Indication", value: "Bi-colour LED + 24V PLC Clean/Fault signals" },
      { parameter: "Ingress Protection", value: "IP66" },
      { parameter: "Available Lengths", value: "300 mm to 5000 mm" },
      { parameter: "Origin", value: "Fraser Anti-Static Techniques, UK" },
    ],
    faqs: [
      { question: "Does the NEOS 20 require a separate high-voltage power unit?", answer: "No, all high-voltage electronics are built inside the bar and powered by a standard 24V DC supply." },
      { question: "What lengths can I order?", answer: "Standard lengths start at 300mm and go up to 5000mm in 150mm increments." },
    ],
  }),

  createProduct({
    slug: "1250-ac-static-eliminators",
    name: "1250 / 1250-S AC Static Eliminators",
    model: "Shockless AC Ionising Bars",
    brand: "Fraser Anti-Static Techniques",
    brandSlug: "fraser-anti-static-techniques",
    categoryLabel: "Anti-Static & Surface Cleaning",
    heroBannerTitle: "Specialised Fraser 1250 Series AC Static Eliminator Bars",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
    overviewTitle: "Compact Profile.\nMaximum Neutralisation.",
    overviewDescription:
      "The Fraser 1250 and 1250-S are compact, shockless AC static eliminator bars designed for close-range static neutralisation (20–150mm) on printing presses, slitters, bag makers, and packaging machinery.",
    statCircles: [
      { value: "6 kV", label: "Ion Output" },
      { value: "10 mm", label: "Pin Pitch" },
      { value: "IP66", label: "Sealed Bar" },
      { value: "< 50 µA", label: "Shockless" },
    ],
    highlights: [
      { title: "Stay-Sharp Emitters", description: "10mm pitched titanium/tungsten pins produce dense, uniform ion clouds." },
      { title: "Shockless Safety", description: "Resistive coupling limits current below 50 µA for operator safety." },
      { title: "Anodised Aluminium", description: "Rigid extruded body with epoxy-potted internal electronics." },
      { title: "Hi-Flex Screened Cable", description: "30 kV shielded cable prevents EMI on sensitive machine PLCs." },
      { title: "Flexible Mounting", description: "Fixed slots (1250) or sliding studs (1250-S) fit tight spaces." },
      { title: "Cleanroom Rated", description: "ISO Class 5 certified for pharmaceutical and food packaging." },
    ],
    diagramTitle: "Compact Design.\nHigh-Speed Results.",
    diagramFeatures: [
      { num: "01", title: "10mm Emitter Pitch", description: "Closely spaced pins eliminate stripey static patterns on fast webs." },
      { num: "02", title: "Epoxy Encapsulated", description: "Prevents moisture, ink, and solvent ingress into high-voltage bus." },
      { num: "03", title: "Sliding Studs (1250-S)", description: "Adjust mounting positions effortlessly along the bar back." },
      { num: "04", title: "6 kV AC Supply", description: "Driven by compact Fraser HP / 5.5 kV–6 kV power units." },
      { num: "05", title: "Slim 22mm Profile", description: "Fits easily between rollers, nip points, and folding boards." },
      { num: "06", title: "Zero EMI", description: "Braided screen cable keeps machine sensors interference-free." },
    ],
    benefitCards: [
      { title: "Bag Making & Sealing", description: "Eliminates film sticking and misfeeds on high-speed sealing jaws." },
      { title: "Slitting & Rewinding", description: "Keeps edges aligned and prevents shocks to operators." },
      { title: "Offset & Flexo Printing", description: "Improves sheet delivery and prevents double-feeding." },
      { title: "Label Applicators", description: "Ensures clean label release onto bottles and cartons." },
      { title: "Food & Pharma Packaging", description: "IP66 sealed and ISO Class 5 cleanroom compatible." },
      { title: "Long Service Life", description: "Durable titanium pins resist wear in 24/7 production." },
    ],
    specsCalloutSubtitle: "Compact, shockless AC static elimination trusted on thousands of converting lines.",
    statCards: [
      { badge: "Did you know?", value: "6 kV", description: "high-density AC ionisation output for fast-moving webs" },
      { badge: "Did you know?", value: "20–150 mm", description: "optimal working distance for close-range machine mounting" },
      { badge: "Did you know?", value: "IP66", description: "epoxy-encapsulated construction for dust and washdown protection" },
    ],
    specsTableSubtitle: "Technical specifications for Fraser 1250 / 1250-S AC Static Eliminators.",
    specifications: [
      { parameter: "Operating Voltage", value: "5.5 kV – 6 kV AC" },
      { parameter: "Optimal Distance", value: "20 mm to 150 mm" },
      { parameter: "Emitter Pitch", value: "10 mm (Titanium / Tungsten)" },
      { parameter: "Ingress Protection", value: "IP66" },
      { parameter: "Max Short Circuit Current", value: "< 50 µA (Shockless)" },
      { parameter: "Origin", value: "Fraser Anti-Static Techniques, UK" },
    ],
    faqs: [
      { question: "What is the difference between 1250 and 1250-S?", answer: "The 1250 uses fixed end mounting brackets, while the 1250-S includes sliding M6 mounting studs along the spine." },
      { question: "Is it safe if an operator touches the pins?", answer: "Yes, resistive coupling limits current to < 50 µA, making it completely shockless." },
    ],
  }),

  createProduct({
    slug: "ionising-blowers-air-knives",
    name: "Ionising Blowers & Air Knives",
    model: "Air-Assisted Static Control",
    brand: "Fraser Anti-Static Techniques",
    brandSlug: "fraser-anti-static-techniques",
    categoryLabel: "Anti-Static & Surface Cleaning",
    heroBannerTitle: "Specialised Fraser Ionising Blowers & Air Knives",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
    overviewTitle: "Ionised Airflow.\nSpotless Surfaces.",
    overviewDescription:
      "Fraser Ionising Blowers and Air Knives combine high-velocity airflow with balanced ionisation to neutralise static and blow away dust from 3D moulded parts, automotive panels, and sheet stacks.",
    statCircles: [
      { value: "3D Parts", label: "Full Coverage" },
      { value: "Clean Air", label: "Dust Removal" },
      { value: "24V / AC", label: "Options" },
      { value: "Low Noise", label: "Efficient Flow" },
    ],
    highlights: [
      { title: "3D Object Neutralisation", description: "Airflow carries ions into recesses and complex moulded shapes." },
      { title: "Static Dust Removal", description: "Breaks electrostatic attraction while blowing particulates clear." },
      { title: "Sheet Separation", description: "Air knives separate stacked plastic and paper sheets cleanly." },
      { title: "Variable Fan Speed", description: "Adjust airflow velocity to suit delicate or heavy parts." },
      { title: "Integrated Heater Option", description: "Warm air option keeps operator workstations comfortable." },
      { title: "Compact Mounting", description: "Benchtop, overhead, and inline air-knife configurations available." },
    ],
    diagramTitle: "Air-Powered.\nStatic-Free.",
    diagramFeatures: [
      { num: "01", title: "High-Density Ioniser", description: "Saturates the airstream with balanced positive and negative ions." },
      { num: "02", title: "Laminar Air Knife", description: "Amplifies compressed air 15:1 for uniform high-thrust cleaning." },
      { num: "03", title: "Shockless Emitters", description: "Safe titanium emitters require minimal maintenance." },
      { num: "04", title: "Filtered Intake", description: "Optional intake filters keep cleanroom air streams pure." },
      { num: "05", title: "Wide Coverage", description: "Covers large workbenches, conveyors, and paint booths." },
      { num: "06", title: "Energy Efficient", description: "Low air consumption reduces compressed air operating costs." },
    ],
    benefitCards: [
      { title: "Pre-Paint Preparation", description: "Removes static-bound dust before automotive and plastic coating." },
      { title: "Injection Moulding", description: "Neutralises parts exiting moulds so they drop cleanly onto conveyors." },
      { title: "Electronics Assembly", description: "Protects sensitive PCBs and components at ESD workstations." },
      { title: "Sheet & Stack Feeding", description: "Separates static-locked sheets at feeder tables." },
      { title: "Thermoforming", description: "Keeps formed trays clean and stackable." },
      { title: "Medical Device Lines", description: "Cleanroom-compatible particulate control." },
    ],
    specsCalloutSubtitle: "Combining high-efficiency airflow with balanced ionisation for 3D parts and conveyors.",
    statCards: [
      { badge: "Did you know?", value: "15 : 1", description: "air amplification ratio on Fraser ionising air knives for low air usage" },
      { badge: "Did you know?", value: "3D", description: "ionised airflow reaches deep recesses that standard bars cannot" },
      { badge: "Did you know?", value: "ISO 5", description: "cleanroom compatible options for medical and electronics assembly" },
    ],
    specsTableSubtitle: "Overview specifications for Fraser Ionising Blowers & Air Knives.",
    specifications: [
      { parameter: "Air Source", value: "Integrated Axial Fan (Blower) or Compressed Air (Air Knife)" },
      { parameter: "Power Options", value: "24V DC or 115/230V AC" },
      { parameter: "Ion Balance", value: "±10V to ±25V" },
      { parameter: "Origin", value: "Fraser Anti-Static Techniques, UK" },
    ],
    faqs: [
      { question: "When should I use an ionising blower instead of a static bar?", answer: "Use blowers or air knives when neutralising 3D parts, wide areas, or when you also need to blow off dust." },
    ],
  }),

  createProduct({
    slug: "static-meters-field-sensors",
    name: "Static Meters & Field Sensors",
    model: "715 Static Meter / EX-715",
    brand: "Fraser Anti-Static Techniques",
    brandSlug: "fraser-anti-static-techniques",
    categoryLabel: "Anti-Static & Surface Cleaning",
    heroBannerTitle: "Specialised Fraser Static Measurement & Auditing Instruments",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
    overviewTitle: "Measure Precisely.\nSolve Static Fast.",
    overviewDescription:
      "Fraser handheld static meters and EX-rated field sensors accurately measure surface electrostatic voltage and polarity without contact, helping engineers pinpoint static generation hotspots and verify eliminator performance.",
    statCircles: [
      { value: "±200 kV", label: "Wide Range" },
      { value: "ATEX", label: "EX Option" },
      { value: "Non-Contact", label: "Safe Read" },
      { value: "Hold", label: "Peak Lock" },
    ],
    highlights: [
      { title: "Non-Contact Measurement", description: "Reads surface charge safely at a fixed 100mm standoff distance." },
      { title: "Polarity Detection", description: "Displays positive or negative charge polarity clearly on LCD." },
      { title: "ATEX EX-715 Version", description: "Certified for auditing static hazards inside Zone 1 explosive areas." },
      { title: "Peak Hold Function", description: "Captures maximum transient voltage spikes on moving webs." },
      { title: "Auto-Zero Calibration", description: "Push-button zeroing ensures repeatable field readings." },
      { title: "Pocket-Sized", description: "Supplied in protective carry case with calibration certificate." },
    ],
    diagramTitle: "Point and Read.\nPinpoint Hazards.",
    diagramFeatures: [
      { num: "01", title: "100mm Standoff", description: "Calibrated measurement distance ensures accurate kV readings." },
      { num: "02", title: "LCD Readout", description: "Shows exact voltage and +/- polarity instantaneously." },
      { num: "03", title: "Hold Button", description: "Freezes readings in tight or hard-to-see machine locations." },
      { num: "04", title: "Grounded Case", description: "Conductive housing references user earth for true accuracy." },
      { num: "05", title: "ATEX Certified Option", description: "EX-715 model approved for hazardous chemical and printing zones." },
      { num: "06", title: "Long Battery Life", description: "Standard 9V battery powers months of plant audits." },
    ],
    benefitCards: [
      { title: "HSE Static Audits", description: "Identify dangerous charge levels in solvent and powder zones." },
      { title: "Eliminator Placement", description: "Verify where static builds up to position bars accurately." },
      { title: "Performance Checks", description: "Confirm static eliminators are reducing charge below safe limits." },
      { title: "Quality Assurance", description: "Prevent dust defects and web jams before customer complaints." },
      { title: "R&D Testing", description: "Evaluate anti-static additives, coatings, and packaging films." },
      { title: "Traceable Calibration", description: "Supplied with factory test certificate." },
    ],
    specsCalloutSubtitle: "Instant non-contact measurement of electrostatic voltage and polarity.",
    statCards: [
      { badge: "Did you know?", value: "±200 kV", description: "wide measurement range capturing even severe industrial charges" },
      { badge: "Did you know?", value: "100 mm", description: "calibrated non-contact standoff distance for safe auditing" },
      { badge: "Did you know?", value: "EX-715", description: "ATEX certified version available for hazardous Zone 1 audits" },
    ],
    specsTableSubtitle: "Technical specifications for Fraser 715 / EX-715 Static Meters.",
    specifications: [
      { parameter: "Measurement Range", value: "0 to ±200 kV (auto-ranging)" },
      { parameter: "Measurement Distance", value: "100 mm from target surface" },
      { parameter: "Display", value: "Digital LCD with Polarity & Peak Hold" },
      { parameter: "Hazardous Area Option", value: "EX-715 (ATEX Ex ia IIC T4)" },
      { parameter: "Origin", value: "Fraser Anti-Static Techniques, UK" },
    ],
    faqs: [
      { question: "Can the Fraser static meter be used in hazardous areas?", answer: "Yes, the EX-715 model is ATEX certified for use in hazardous Zone 1 areas." },
    ],
  }),

  // ================= IEP TECHNOLOGIES =================
  createProduct({
    slug: "hrd-explosion-suppressor",
    name: "HRD Explosion Suppressor",
    model: "High Rate Discharge System",
    brand: "IEP Technologies",
    brandSlug: "iep-technologies",
    categoryLabel: "Explosion Protection",
    heroBannerTitle: "Specialised IEP Technologies Active Explosion Suppression Systems",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
    overviewTitle: "Detect in Milliseconds.\nSuppress Before Impact.",
    overviewDescription:
      "IEP Technologies HRD (High Rate Discharge) Explosion Suppressors detect incipient dust or vapour deflagrations within milliseconds and discharge specialised extinguishing powder to halt pressure rise before vessel rupture occurs.",
    statCircles: [
      { value: "< 15 ms", label: "Activation" },
      { value: "ATEX", label: "EN 14373" },
      { value: "NFPA 69", label: "Compliant" },
      { value: "Food Grade", label: "Powder" },
    ],
    highlights: [
      { title: "Millisecond Deployment", description: "Halts developing explosions before destructive pressures are reached." },
      { title: "Food & Pharma Powders", description: "Non-toxic sodium bicarbonate and MAP suppressants available." },
      { title: "Dynamic Pressure Sensing", description: "Detects true explosion pressure waves while ignoring normal surges." },
      { title: "Telescoping Nozzles", description: "360° dispersion rapidly blankets the entire vessel volume." },
      { title: "Full System Diagnostics", description: "Continuous monitoring of cylinder pressure and initiator health." },
      { title: "Indoor Safe", description: "Ideal where outdoor explosion venting is impossible." },
    ],
    diagramTitle: "Ultra-Fast Response.\nTotal Containment.",
    diagramFeatures: [
      { num: "01", title: "Dynamic Sensor", description: "Detects rapid dP/dt pressure rise in the earliest millisecond." },
      { num: "02", title: "Control Panel", description: "Triggers suppressors and shuts down fans/valves simultaneously." },
      { num: "03", title: "HRD Valve", description: "Full-bore high-rate valve opens in milliseconds without restriction." },
      { num: "04", title: "Dispersion Nozzle", description: "Creates a dense extinguishing cloud throughout the protected vessel." },
      { num: "05", title: "Nitrogen Propellant", description: "Pressurised N2 drives suppressant at high velocity." },
      { num: "06", title: "Explosion Isolation", description: "Pairs with chemical barriers to stop flame spread in ducts." },
    ],
    benefitCards: [
      { title: "Dust Collectors & Baghouses", description: "Protects indoor and outdoor filtration systems safely." },
      { title: "Spray Dryers", description: "Safeguards dairy, food, and pharmaceutical drying towers." },
      { title: "Silos & Hoppers", description: "Halts combustible dust explosions in bulk storage." },
      { title: "Mills & Grinders", description: "Protects high-energy size reduction equipment." },
      { title: "No Toxic Venting", description: "Contains flames indoors without hazardous fireball discharge." },
      { title: "Minimised Downtime", description: "Prevents structural damage so plants restart faster." },
    ],
    specsCalloutSubtitle: "Active explosion suppression engineered to EN 14373 and NFPA 69 standards.",
    statCards: [
      { badge: "Did you know?", value: "< 15 ms", description: "total detection-to-discharge response halting incipient explosions" },
      { badge: "Did you know?", value: "NFPA 69", description: "and EN 14373 certified active explosion protection technology" },
      { badge: "Did you know?", value: "100%", description: "continuous electronic supervision of pressure and wiring" },
    ],
    specsTableSubtitle: "Technical specifications for IEP Technologies HRD Explosion Suppressors.",
    specifications: [
      { parameter: "Cylinder Volumes", value: "5 L, 10 L, 20 L, 40 L, 50 L" },
      { parameter: "Extinguishing Agents", value: "Sodium Bicarbonate (Food Grade), MAP, Water" },
      { parameter: "Propellant", value: "Dry Nitrogen (N2)" },
      { parameter: "Certifications", value: "ATEX (EN 14373), FM, NFPA 69" },
      { parameter: "Origin", value: "IEP Technologies, USA / Europe" },
    ],
    faqs: [
      { question: "When is explosion suppression preferred over venting?", answer: "Suppression is ideal for indoor equipment, toxic dusts, or locations where venting a fireball outside is unsafe." },
      { question: "Are the extinguishing powders safe for food plants?", answer: "Yes, food-grade sodium bicarbonate suppressants are standard for food and pharma lines." },
    ],
  }),

  createProduct({
    slug: "spark-detector-sd300-ex",
    name: "Spark Detector SD300-EX & SDF300-EX",
    model: "Atexon® Optical Spark Detection",
    brand: "IEP Technologies",
    brandSlug: "iep-technologies",
    categoryLabel: "Explosion Protection",
    heroBannerTitle: "Specialised IEP Technologies Atexon® Spark Detection Systems",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
    overviewTitle: "180° Vision.\nSub-Millisecond Action.",
    overviewDescription:
      "The Atexon® SD300-EX and SDF300-EX optical spark detectors monitor pneumatic conveying ducts and chutes for glowing embers, sparks, and hot particles, activating high-speed water mist extinguishing before fires reach dust collectors.",
    statCircles: [
      { value: "< 1 ms", label: "Detection" },
      { value: "180°", label: "Field of View" },
      { value: "Zone 20", label: "ATEX Rated" },
      { value: "Daylight", label: "Insensitive" },
    ],
    highlights: [
      { title: "Broad Spectral Range", description: "VIS/NIR/IR sensor detects embers even beneath dense material layers." },
      { title: "180° Panoramic Lens", description: "Flush sapphire/quartz lens eliminates duct blind spots." },
      { title: "Daylight Insensitive", description: "Specialised filtering prevents false alarms from ambient light." },
      { title: "Direct Suppression Link", description: "Triggers water mist extinguishing nozzles downstream in milliseconds." },
      { title: "Self-Diagnostic Optics", description: "Automatic internal LED test checks lens cleanliness continuously." },
      { title: "High-Temp Option", description: "Fibre-optic SDF300-EX handles extreme process temperatures." },
    ],
    diagramTitle: "Spot the Spark.\nSave the Silo.",
    diagramFeatures: [
      { num: "01", title: "Flush 180° Optics", description: "Mounted flush with duct wall so material flow never wears the sensor." },
      { num: "02", title: "VIS/NIR/IR Sensor", description: "Detects glowing sparks from 300°C upwards in < 1 millisecond." },
      { num: "03", title: "Self-Test LED", description: "Verifies optical path integrity without removing the detector." },
      { num: "04", title: "Water Mist Activation", description: "Extinguishes travelling embers without halting production." },
      { num: "05", title: "Zone 20 Rated", description: "Approved for continuous explosive dust atmospheres inside ducts." },
      { num: "06", title: "PLC Integration", description: "Logs spark counts and triggers diverters or plant alarms." },
    ],
    benefitCards: [
      { title: "Woodworking & Sawmills", description: "Stops sander and hogger sparks from igniting baghouses." },
      { title: "Grain & Flour Mills", description: "Protects bucket elevators and pneumatic flour lines." },
      { title: "Textile & Nonwovens", description: "Detects friction sparks in carding and fibre transport ducts." },
      { title: "Biomass & Pellet Plants", description: "Guards dryers, hammermills, and storage silos." },
      { title: "Zero Production Stop", description: "Extinguishes isolated sparks on the fly without shutting down." },
      { title: "FM & ATEX Approved", description: "Certified globally for insurance and HSE compliance." },
    ],
    specsCalloutSubtitle: "Sub-millisecond optical spark detection protecting pneumatic ducts and silos.",
    statCards: [
      { badge: "Did you know?", value: "< 1 ms", description: "detection response time to fast-moving sparks in pneumatic ducts" },
      { badge: "Did you know?", value: "180°", description: "flush panoramic viewing angle covering the entire duct cross-section" },
      { badge: "Did you know?", value: "Zone 20", description: "ATEX certified for continuous combustible dust exposure" },
    ],
    specsTableSubtitle: "Technical specifications for IEP Atexon® SD300-EX and SDF300-EX Spark Detectors.",
    specifications: [
      { parameter: "Response Time", value: "< 1 millisecond" },
      { parameter: "Field of View", value: "180° Flush Mount" },
      { parameter: "Spectral Sensitivity", value: "VIS / NIR / IR (Daylight Insensitive)" },
      { parameter: "Hazardous Area Rating", value: "ATEX Zone 20 / Zone 21" },
      { parameter: "Self-Test", value: "Continuous automated optical health check" },
      { parameter: "Origin", value: "IEP Technologies / Atexon, Europe" },
    ],
    faqs: [
      { question: "Does ambient factory light trigger false alarms?", answer: "No, the SD300-EX uses specialised spectral filtering to remain daylight insensitive." },
      { question: "What is the SDF300-EX?", answer: "It is the fibre-optic version designed for high-temperature ducts where electronics must sit remotely." },
    ],
  }),

  createProduct({
    slug: "explosion-venting-panels",
    name: "Explosion Venting Panels",
    model: "EN 14797 Pressure Relief",
    brand: "IEP Technologies",
    brandSlug: "iep-technologies",
    categoryLabel: "Explosion Protection",
    heroBannerTitle: "Specialised IEP Technologies Explosion Venting Panels",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
    overviewTitle: "Controlled Relief.\nStructural Safety.",
    overviewDescription:
      "IEP Explosion Venting Panels provide reliable, maintenance-free passive pressure relief for silos, dust collectors, and elevators, opening at a precise static burst pressure to safely vent deflagration pressure.",
    statCircles: [
      { value: "EN 14797", label: "Certified" },
      { value: "NFPA 68", label: "Compliant" },
      { value: "316 SS", label: "Body" },
      { value: "Flameless", label: "Option" },
    ],
    highlights: [
      { title: "Precision Burst Pressure", description: "Opens cleanly at 0.1 bar (1.5 psi) standard static burst pressure." },
      { title: "Single & Domed Panels", description: "Available for vacuum-pulsing dust collectors and static silos." },
      { title: "Flameless Venting", description: "Mesh flame arrestor quenches flames for indoor venting safety." },
      { title: "Integrated Burst Sensor", description: "Signals plant PLC immediately when a vent activates." },
      { title: "Sanitary Food Seals", description: "FDA-compliant gaskets prevent product leakage or contamination." },
      { title: "Zero Maintenance", description: "Passive mechanical design requires no power or consumables." },
    ],
    diagramTitle: "Precision Engineered.\nInstant Relief.",
    diagramFeatures: [
      { num: "01", title: "Calibrated Membrane", description: "Laser-scored 316 SS foil opens instantaneously at set pressure." },
      { num: "02", title: "Integrated Gasket", description: "Silicone or EPDM seal prevents dust leaks during normal service." },
      { num: "03", title: "Burst Indicator", description: "Magnetic or break-wire switch alerts control room on activation." },
      { num: "04", title: "Vacuum Support", description: "Domed profile resists fatigue in pulse-jet baghouses." },
      { num: "05", title: "Flameless Quencher", description: "Optional arrestor cools gases to safe temperatures indoors." },
      { num: "06", title: "Square & Round", description: "Custom sizes retrofit easily onto existing process vessels." },
    ],
    benefitCards: [
      { title: "Outdoor Silos & Bins", description: "Cost-effective passive protection for bulk powder storage." },
      { title: "Pulse-Jet Baghouses", description: "Domed panels withstand thousands of cleaning pressure cycles." },
      { title: "Bucket Elevators", description: "Modular venting protects tall grain and cement leg casings." },
      { title: "Indoor Equipment", description: "Flameless vent units eliminate outdoor ducting requirements." },
      { title: "Food & Pharma", description: "Smooth sanitary designs avoid material pockets." },
      { title: "Certified Compliance", description: "Full EN 14797 and NFPA 68 sizing support." },
    ],
    specsCalloutSubtitle: "Certified EN 14797 explosion venting for indoor and outdoor industrial vessels.",
    statCards: [
      { badge: "Did you know?", value: "0.1 bar", description: "standard static burst pressure for rapid deflagration relief" },
      { badge: "Did you know?", value: "EN 14797", description: "certified venting efficiency tested under full-scale explosion conditions" },
      { badge: "Did you know?", value: "Flameless", description: "indoor venting modules quench flames without external ducts" },
    ],
    specsTableSubtitle: "Technical specifications for IEP Explosion Venting Panels.",
    specifications: [
      { parameter: "Standard Burst Pressure", value: "0.1 bar ±15% at 22°C" },
      { parameter: "Panel Material", value: "316 / 304 Stainless Steel" },
      { parameter: "Standards", value: "EN 14797, EN 16009 (Flameless), NFPA 68" },
      { parameter: "Origin", value: "IEP Technologies, USA / Europe" },
    ],
    faqs: [
      { question: "Can explosion vents be used indoors?", answer: "Yes, when fitted with an IEP flameless venting module that quenches the flame and dust." },
    ],
  }),

  createProduct({
    slug: "chemical-mechanical-isolation",
    name: "Chemical & Mechanical Isolation Valves",
    model: "EN 16447 Propagation Barriers",
    brand: "IEP Technologies",
    brandSlug: "iep-technologies",
    categoryLabel: "Explosion Protection",
    heroBannerTitle: "Specialised IEP Technologies Explosion Isolation Systems",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
    overviewTitle: "Block the Flame.\nProtect Every Duct.",
    overviewDescription:
      "IEP Chemical and Mechanical Isolation Valves stop explosion flames and pressure waves from travelling through interconnected ductwork between dust collectors, mills, and upstream production rooms.",
    statCircles: [
      { value: "EN 16447", label: "Certified" },
      { value: "DN100-1000", label: "Duct Sizes" },
      { value: "Passive", label: "Flap Valves" },
      { value: "Active", label: "Chemical" },
    ],
    highlights: [
      { title: "Stops Flame Spread", description: "Prevents secondary explosions inside occupied factory buildings." },
      { title: "Passive Flap Valves", description: "Self-closing mechanical barrier requires zero power or sensors." },
      { title: "Chemical Isolation", description: "HRD barrier injects suppressant directly into high-velocity ducts." },
      { title: "Low Pressure Drop", description: "Aerodynamic flap design minimises fan energy loss." },
      { title: "Inspection Hatch", description: "Easy-access cover simplifies routine cleaning and checks." },
      { title: "ATEX Certified", description: "Tested and certified to EN 16447 explosion isolation standard." },
    ],
    diagramTitle: "Seal the Duct.\nIsolate the Risk.",
    diagramFeatures: [
      { num: "01", title: "Explosion Wave Trigger", description: "Pressure front slams the passive flap shut in milliseconds." },
      { num: "02", title: "Mechanical Latch", description: "Locks flap closed so back-pressure cannot reopen the duct." },
      { num: "03", title: "Chemical Barrier", description: "Active HRD option protects ducts carrying abrasive or sticky dusts." },
      { num: "04", title: "Position Sensor", description: "Alerts control room immediately if the valve trips." },
      { num: "05", title: "Heavy-Duty Flanges", description: "Bolts cleanly into round pneumatic extraction lines." },
      { num: "06", title: "EN 16447 Approved", description: "Meets strict European and NFPA 69 isolation rules." },
    ],
    benefitCards: [
      { title: "Dust Collector Inlets", description: "Mandatory isolation between outdoor collectors and indoor work areas." },
      { title: "Interconnected Silos", description: "Stops flame propagation across shared pneumatic lines." },
      { title: "Minimal Maintenance", description: "Passive flap valves operate automatically on demand." },
      { title: "Abrasive Dusts", description: "Active chemical barriers have zero moving parts in the airstream." },
      { title: "Full Duct Range", description: "Available from DN100 up to DN1000+." },
      { title: "Insurance Approved", description: "Satisfies global property insurer requirements." },
    ],
    specsCalloutSubtitle: "Certified EN 16447 passive and active barriers stopping explosion propagation.",
    statCards: [
      { badge: "Did you know?", value: "EN 16447", description: "certified passive and active explosion isolation barriers" },
      { badge: "Did you know?", value: "DN 100–1000", description: "wide range of duct diameters covered for any plant layout" },
      { badge: "Did you know?", value: "0 ms Delay", description: "self-actuating passive flap closes directly from explosion pressure" },
    ],
    specsTableSubtitle: "Technical specifications for IEP Chemical & Mechanical Isolation Valves.",
    specifications: [
      { parameter: "Types", value: "Passive Mechanical Flap Valve & Active Chemical HRD" },
      { parameter: "Duct Diameters", value: "DN 100 to DN 1000" },
      { parameter: "Certification", value: "ATEX EN 16447, NFPA 69" },
      { parameter: "Origin", value: "IEP Technologies, USA / Europe" },
    ],
    faqs: [
      { question: "Why do I need explosion isolation on a vented dust collector?", answer: "Without isolation, a vented explosion in an outdoor collector can still send a fireball backwards through the duct into the factory." },
    ],
  }),

  // ================= HYDROREX =================
  createProduct({
    slug: "hpu-700-hydrostatic-test-rig",
    name: "HPU-700 Portable Hydrostatic Test Rig",
    model: "Up to 10,000 PSI Air-Driven",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Pressure Testing & Hydraulics",
    heroBannerTitle: "Specialised Hydrorex Portable Hydrostatic Pressure Testing Rigs",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    overviewTitle: "Air-Driven Power.\n10,000 PSI Precision.",
    overviewDescription:
      "The Hydrorex HPU-700 is a self-contained, air-driven portable hydrostatic test rig capable of generating hydraulic pressures up to 10,000 PSI for safe, spark-free pressure testing of valves, pipelines, BOPs, and offshore manifolds.",
    statCircles: [
      { value: "10,000 PSI", label: "Max Pressure" },
      { value: "Air Driven", label: "Spark-Free" },
      { value: "316 SS", label: "Manifold" },
      { value: "Portable", label: "Field Frame" },
    ],
    highlights: [
      { title: "Air-Driven Pump", description: "Operates solely on plant air — safe for hazardous oilfield zones." },
      { title: "Stainless Manifold", description: "316 SS high-pressure needle valves, check valves, and fittings." },
      { title: "Dual-Scale Gauge", description: "Glycerine-filled precision gauge reading both PSI and Bar." },
      { title: "Auto Pressure Hold", description: "Stalls automatically at set pressure with zero energy consumption." },
      { title: "Integrated Reservoir", description: "Built-in water/fluid tank with suction strainer." },
      { title: "Rugged Roll Cage", description: "Lightweight tubular frame protects gauges during offshore transport." },
    ],
    diagramTitle: "Connect Air.\nTest With Confidence.",
    diagramFeatures: [
      { num: "01", title: "Air Filter Regulator", description: "Sets exact output hydraulic pressure via air drive control." },
      { num: "02", title: "High-Pressure Pump", description: "Stalls cleanly at target pressure and compensates for minor leaks." },
      { num: "03", title: "6\" Test Gauge", description: "Calibrated Class 0.5 / 1.0 glycerine-damped pressure readout." },
      { num: "04", title: "Bleed & Isolate Valves", description: "Heavy-duty 316 SS needle valves for safe depressurisation." },
      { num: "05", title: "Chart Recorder Port", description: "Quick connection for circular chart pressure recorders." },
      { num: "06", title: "Skid Frame", description: "Compact carry frame with lift handles for field crews." },
    ],
    benefitCards: [
      { title: "Pipeline Commissioning", description: "Verify hydrostatic integrity of new and repaired flowlines." },
      { title: "Valve Workshops", description: "Test gate, ball, and safety relief valves up to 10,000 PSI." },
      { title: "Offshore & Marine", description: "Pneumatic drive eliminates electrical hazards on rig decks." },
      { title: "Wellhead & BOPs", description: "Reliable pressure hold testing for oilfield service teams." },
      { title: "Hose Recertification", description: "Proof-test hydraulic and rotary drilling hoses safely." },
      { title: "Ready to Deploy", description: "Compact portable design fits easily in service vans." },
    ],
    specsCalloutSubtitle: "Self-contained air-driven hydrostatic testing up to 10,000 PSI.",
    statCards: [
      { badge: "Did you know?", value: "10,000 PSI", description: "maximum hydrostatic test pressure generated from standard shop air" },
      { badge: "Did you know?", value: "Zero Power", description: "100% pneumatic air-driven operation safe for Zone 1 oilfield sites" },
      { badge: "Did you know?", value: "316 SS", description: "corrosion-resistant stainless steel wetted components and valves" },
    ],
    specsTableSubtitle: "Technical specifications for the Hydrorex HPU-700 Portable Hydrostatic Test Rig.",
    specifications: [
      { parameter: "Max Output Pressure", value: "10,000 PSI (690 Bar)" },
      { parameter: "Drive Medium", value: "Compressed Air (max 7 Bar / 100 PSI)" },
      { parameter: "Test Medium", value: "Water, Hydraulic Oil, Water/Glycol" },
      { parameter: "Wetted Parts", value: "316 Stainless Steel" },
      { parameter: "Pressure Gauge", value: "6\" Glycerine-filled Dual Scale (PSI / Bar)" },
      { parameter: "Origin", value: "Hydrorex, Europe" },
    ],
    faqs: [
      { question: "Does the HPU-700 require electricity?", answer: "No, it is 100% air-driven, making it ideal for hazardous oilfield and offshore locations." },
      { question: "Can I connect a circular chart recorder to it?", answer: "Yes, it includes a dedicated auxiliary port for chart recorders and digital transducers." },
    ],
  }),

  createProduct({
    slug: "circular-chart-recorder-papers-pens",
    name: "Circular Chart Recorder Papers & Pens",
    model: "8\" & 12\" Calibrated Charts",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Pressure Testing & Hydraulics",
    heroBannerTitle: "Specialised Hydrorex Calibrated Circular Charts & Recorder Pens",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    overviewTitle: "Crisp Traces.\nAudit-Ready Records.",
    overviewDescription:
      "Hydrorex Circular Chart Recorder Papers and disposable fiber-tipped pens deliver sharp, skip-free pressure, temperature, and flow traces for hydrostatic tests across Barton, Palmer, OGME, Hydrorex, and Sonceboz chart recorders.",
    statCircles: [
      { value: "30K PSI", label: "Chart Ranges" },
      { value: "8\" / 12\"", label: "Diameters" },
      { value: "1h - 7d", label: "Rotations" },
      { value: "100 / Box", label: "Archival Pack" },
    ],
    highlights: [
      { title: "Precision Calibration", description: "High-accuracy printed grids ensure exact pressure verification." },
      { title: "Universal Fit", description: "Compatible with Barton, Palmer, OGME, Hydrorex, and Sonceboz." },
      { title: "Multiple Rotations", description: "1-hour, 4-hour, 24-hour, and 7-day clock rotation charts." },
      { title: "High-Fidelity Pens", description: "Smooth fiber-tipped ink pens prevent blotches or skips." },
      { title: "Moisture Resistant", description: "Heavyweight archival paper resists field humidity and oil mist." },
      { title: "Boxed in 100s", description: "Moisture-barrier boxes keep charts flat and ready for audits." },
    ],
    diagramTitle: "Precision Grids.\nSkip-Free Ink.",
    diagramFeatures: [
      { num: "01", title: "Archival Stock", description: "Heavyweight paper stays flat without curling in humid conditions." },
      { num: "02", title: "Exact Scale Printing", description: "Available in PSI, Bar, °C, and dual-scale ranges up to 30,000 PSI." },
      { num: "03", title: "Fiber-Tipped Pens", description: "Red, blue, and green pens snap onto standard recorder arms." },
      { num: "04", title: "8\" & 12\" Formats", description: "Covers every major mechanical and pneumatic recorder model." },
      { num: "05", title: "1h to 7d Clocks", description: "Matches fast valve tests and multi-day pipeline holds." },
      { num: "06", title: "Ex-Stock Dubai", description: "Popular ranges stocked locally for immediate dispatch." },
    ],
    benefitCards: [
      { title: "Hydrostatic Pipeline Tests", description: "Permanent paper proof required by oil & gas inspectors." },
      { title: "Valve Test Benches", description: "1-hour and 4-hour charts for rapid workshop sign-offs." },
      { title: "Refinery Turnarounds", description: "Stocked in bulk boxes for multi-crew shutdown testing." },
      { title: "Zero Ink Smudging", description: "Fast-drying ink keeps audit documents clean." },
      { title: "Multi-Pen Recorders", description: "Colour-coded pens track pressure and temperature together." },
      { title: "Batch Certified", description: "Consistent quality across every box of 100 charts." },
    ],
    specsCalloutSubtitle: "Universal calibrated charts and recorder pens stocked in Dubai for rapid dispatch.",
    statCards: [
      { badge: "Did you know?", value: "30,000 PSI", description: "maximum chart scale range available for ultra-high pressure tests" },
      { badge: "Did you know?", value: "1h – 7d", description: "rotation periods covering quick bench tests and 7-day pipeline holds" },
      { badge: "Did you know?", value: "100 / Box", description: "moisture-protected archival packaging for flat, crisp charts" },
    ],
    specsTableSubtitle: "Specifications for Hydrorex Circular Chart Recorder Papers & Pens.",
    specifications: [
      { parameter: "Chart Diameters", value: "8 inch & 12 inch" },
      { parameter: "Pressure Ranges", value: "0–100 PSI up to 0–30,000 PSI (Bar options available)" },
      { parameter: "Compatible Recorders", value: "Barton, Palmer, OGME, Hydrorex, Sonceboz" },
      { parameter: "Pen Colours", value: "Red, Blue, Green, Black (Disposable Fiber Tip)" },
      { parameter: "Packaging", value: "100 Charts per box / 6 Pens per pack" },
    ],
    faqs: [
      { question: "Are these charts compatible with Barton and Palmer recorders?", answer: "Yes, our charts are precision-cut to fit Barton, Palmer, OGME, Hydrorex, and Sonceboz recorders." },
    ],
  }),

  createProduct({
    slug: "air-driven-hydraulic-power-packs",
    name: "Air-Driven Hydraulic Power Packs",
    model: "Up to 30,000 PSI Boosters",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Pressure Testing & Hydraulics",
    heroBannerTitle: "Specialised Hydrorex High-Pressure Air-Driven Power Packs",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    overviewTitle: "Extreme Pressure.\nPneumatic Control.",
    overviewDescription:
      "Hydrorex Air-Driven Hydraulic Power Packs deliver ultra-high hydraulic pressures up to 30,000 PSI using standard compressed air, engineered for bolt tensioning, valve actuation, and high-pressure hydrostatic certification.",
    statCircles: [
      { value: "30K PSI", label: "Max Output" },
      { value: "Air Driven", label: "Safe Drive" },
      { value: "Auto Hold", label: "Stall Feature" },
      { value: "316 SS", label: "Wetted Parts" },
    ],
    highlights: [
      { title: "Up to 30,000 PSI", description: "High-ratio pneumatic boosters handle ultra-high pressure jobs." },
      { title: "Spark-Free Operation", description: "Ideal for offshore rigs, refineries, and Zone 1 areas." },
      { title: "Stall-at-Pressure", description: "Holds pressure indefinitely without consuming air or generating heat." },
      { title: "Stainless Construction", description: "316 SS wetted components handle water, glycol, or hydraulic oil." },
      { title: "Custom Skid Options", description: "Available with dual pumps, reservoirs, and chart mounts." },
      { title: "Easy Maintenance", description: "Modular seal kits allow quick servicing in the field." },
    ],
    diagramTitle: "Compact Booster.\nMassive Force.",
    diagramFeatures: [
      { num: "01", title: "Air Drive Regulator", description: "Adjusts output hydraulic pressure linearly with air supply." },
      { num: "02", title: "316 SS Pump Head", description: "Handles corrosive test fluids and offshore environments." },
      { num: "03", title: "Relief Protection", description: "Factory-set safety relief valve protects downstream piping." },
      { num: "04", title: "High-Flow Fill", description: "Rapidly pre-fills vessels before high-pressure staging." },
      { num: "05", title: "Skid Enclosure", description: "Protective stainless or powder-coated crash frame." },
      { num: "06", title: "Gauge & Recorder Ready", description: "High-pressure autoclave ports for instrumentation." },
    ],
    benefitCards: [
      { title: "High-Pressure Wellheads", description: "Test Christmas trees and choke manifolds up to 30,000 PSI." },
      { title: "Bolt Tensioning", description: "Steady hydraulic pressure for critical flange bolting." },
      { title: "Burst & Proof Testing", description: "Verify hoses, accumulators, and pressure vessels." },
      { title: "Offshore Platforms", description: "Safe pneumatic operation with zero electrical ignition risk." },
      { title: "Dual-Pump Systems", description: "High-flow fill combined with ultra-high pressure boost." },
      { title: "GCC Support", description: "Spares and technical sizing from Dubai." },
    ],
    specsCalloutSubtitle: "Ultra-high pressure hydraulic power packs driven safely by compressed air.",
    statCards: [
      { badge: "Did you know?", value: "30,000 PSI", description: "maximum hydraulic pressure capability for extreme oilfield testing" },
      { badge: "Did you know?", value: "Auto-Stall", description: "pumps stop automatically at target pressure with zero heat buildup" },
      { badge: "Did you know?", value: "316 SS", description: "wetted fluid paths compatible with water, oil, and glycol mixes" },
    ],
    specsTableSubtitle: "Technical specifications for Hydrorex Air-Driven Hydraulic Power Packs.",
    specifications: [
      { parameter: "Pressure Range", value: "Up to 30,000 PSI (2,070 Bar)" },
      { parameter: "Air Supply", value: "1 to 7 Bar (15 to 100 PSI)" },
      { parameter: "Wetted Material", value: "316 Stainless Steel" },
      { parameter: "Origin", value: "Hydrorex, Europe" },
    ],
    faqs: [
      { question: "Can these power packs pump pure water?", answer: "Yes, 316 stainless steel wetted parts allow testing with water, water-glycol, or hydraulic oil." },
    ],
  }),

  createProduct({
    slug: "high-pressure-manifolds-gauges",
    name: "High-Pressure Manifolds & Gauges",
    model: "Calibrated Test Instrumentation",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Pressure Testing & Hydraulics",
    heroBannerTitle: "Specialised Hydrorex High-Pressure Manifolds & Test Gauges",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    overviewTitle: "Calibrated Accuracy.\nLeak-Tight Control.",
    overviewDescription:
      "Hydrorex High-Pressure Manifolds, Needle Valves, and Calibrated Test Gauges provide safe isolation, precise venting, and traceable pressure measurement up to 30,000 PSI.",
    statCircles: [
      { value: "30K PSI", label: "Rated Valves" },
      { value: "0.5% FS", label: "Gauge Class" },
      { value: "316 SS", label: "Bar Stock" },
      { value: "NPT / MP", label: "Connections" },
    ],
    highlights: [
      { title: "316 SS Needle Valves", description: "Non-rotating hardened stem tips prevent seat galling." },
      { title: "Glycerine Test Gauges", description: "Vibration-damped 6\" gauges for steady, accurate readings." },
      { title: "Multi-Port Manifolds", description: "Connect pump, test piece, gauge, and bleed line cleanly." },
      { title: "Traceable Calibration", description: "Gauges supplied with calibration certificates on request." },
      { title: "NPT & Medium Pressure", description: "Available in NPT, BSP, and 9/16\" MP autoclave threads." },
      { title: "Burst-Safe Blowout Back", description: "Safety-pattern gauge cases protect operators." },
    ],
    diagramTitle: "Built Tight.\nReads True.",
    diagramFeatures: [
      { num: "01", title: "316 SS Block", description: "Machined from solid stainless bar stock for zero porosity." },
      { num: "02", title: "Hardened Valve Stems", description: "Smooth shutoff even after hundreds of test cycles." },
      { num: "03", title: "6\" Safety Gauge", description: "Clear dual PSI/Bar dial with safety blowout back." },
      { num: "04", title: "Bleed Port", description: "Controlled depressurisation before disconnecting hoses." },
      { num: "05", title: "PTFE / PEEK Packing", description: "Leak-free stem sealing across wide temperature ranges." },
      { num: "06", title: "Panel or Skid Mount", description: "Easy integration into mobile test benches." },
    ],
    benefitCards: [
      { title: "Hydrostatic Test Bays", description: "Centralise isolation, bleed, and gauge ports safely." },
      { title: "Calibration Labs", description: "High-accuracy reference gauges for instrument checks." },
      { title: "Offshore Service", description: "Corrosion-resistant 316 SS hardware for marine decks." },
      { title: "Custom Assemblies", description: "Pre-assembled and pressure-tested manifolds to spec." },
      { title: "High Safety Factor", description: "Engineered for demanding oilfield service." },
      { title: "Quick Availability", description: "Standard valves and gauges ready from Dubai." },
    ],
    specsCalloutSubtitle: "Precision 316 SS manifolds and calibrated test gauges built for up to 30,000 PSI.",
    statCards: [
      { badge: "Did you know?", value: "30,000 PSI", description: "maximum working pressure rating on Hydrorex 316 SS needle valves" },
      { badge: "Did you know?", value: "Class 0.5", description: "high-accuracy test gauges with glycerine vibration damping" },
      { badge: "Did you know?", value: "316 SS", description: "solid bar-stock construction for maximum strength and corrosion resistance" },
    ],
    specsTableSubtitle: "Technical specifications for Hydrorex High-Pressure Manifolds & Gauges.",
    specifications: [
      { parameter: "Pressure Rating", value: "10,000 / 15,000 / 30,000 PSI" },
      { parameter: "Material", value: "316 Stainless Steel" },
      { parameter: "Gauge Accuracy", value: "±0.5% or ±1.0% Full Scale" },
      { parameter: "Origin", value: "Hydrorex, Europe" },
    ],
    faqs: [
      { question: "Do the gauges come with calibration certificates?", answer: "Yes, traceable calibration certificates can be supplied with all Hydrorex test gauges." },
    ],
  }),

  // ================= SHIMADA =================
  createProduct({
    slug: "sfc-flexible-conduits",
    name: "EX-Proof Conduits",
    model: "SFC Series",
    brand: "Shimada",
    brandSlug: "shimada",
    categoryLabel: "Explosion Protection Electrical Equipment",
    heroBannerTitle: "SHIMADA SFC Series Explosion-Proof Flexible Conduits",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_35_16_AM_oujykq_8ikl4G5Nh.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_35_16_AM_oujykq_8ikl4G5Nh.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_37_15_AM_yyqxup_QlhIL9E-p.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_39_12_AM_v6megr___-xcaBj7.png",
    ],
    overviewTitle: "Protected Routing.\nFlexible Integrity.",
    overviewDescription:
      "The SHIMADA SFC Series Ex-Proof Flexible Conduits are designed to provide protected and flexible cable routing for electrical installations in hazardous areas. Manufactured by SHIMADA Electric and supplied by AL GHWASA as the authorized agent, they accommodate equipment movement, vibration, thermal expansion, and alignment variations.",
    statCircles: [
      { value: "SFC Series", label: "Model" },
      { value: "Indoor/Out", label: "Installation" },
      { value: "High", label: "Corrosion Resist" },
      { value: "SHIMADA", label: "Japan Origin" },
    ],
    highlights: [
      { title: "Flexible Metallic Assembly", description: "Maintains explosion-protected system integrity across dynamic equipment." },
      { title: "Vibration & Movement", description: "Accommodates equipment movement, vibration, and thermal expansion." },
      { title: "Steel / Stainless Steel", description: "Available in Galvanized Steel or Stainless Steel (model dependent)." },
      { title: "Ex-Proof Conduit Fittings", description: "Suitable for explosion-proof conduit fittings and enclosures." },
      { title: "Gas & Dust Zones", description: "Engineered for hazardous gas and combustible dust environments." },
      { title: "High Corrosion Resistance", description: "Rugged mechanical protection built for demanding industrial plants." },
    ],
    diagramTitle: "Absorb Vibration.\nProtect Every Cable.",
    diagramFeatures: [
      { num: "01", title: "Flexible Metallic Core", description: "Accommodates alignment variations and thermal expansion safely." },
      { num: "02", title: "Mechanical Protection", description: "Shields hazardous area electrical cables against impact and abrasion." },
      { num: "03", title: "Galvanized / SS", description: "Galvanized steel or stainless steel construction (model dependent)." },
      { num: "04", title: "Ex-Proof Fittings", description: "Pairs with explosion-proof conduit fittings and terminal boxes." },
      { num: "05", title: "Indoor / Outdoor", description: "Rated for both indoor process units and outdoor industrial installations." },
      { num: "06", title: "Authorised Supply", description: "Manufactured by SHIMADA Electric and supplied by AL GHWASA." },
    ],
    benefitCards: [
      { title: "Hazardous Cable Protection", description: "Protects electrical routing in explosive gas and dust zones." },
      { title: "Vibrating Machinery", description: "Ideal for motors, pumps, and compressors experiencing vibration." },
      { title: "Thermal Expansion", description: "Absorbs piping and enclosure movement without stressing terminations." },
      { title: "Alignment Variations", description: "Simplifies installation between misaligned conduit runs and boxes." },
      { title: "Oil & Gas / Petrochemical", description: "Built for harsh refinery, chemical, and industrial environments." },
      { title: "High Durability", description: "High corrosion resistance ensures long operational service life." },
    ],
    specsCalloutSubtitle: "SHIMADA SFC Series Ex-Proof Flexible Conduits engineered for hazardous area cable protection.",
    statCards: [
      { badge: "Did you know?", value: "SFC Series", description: "engineered to accommodate movement, vibration, and thermal expansion" },
      { badge: "Did you know?", value: "Gas & Dust", description: "suitable for explosion-proof fittings in both gas and dust zones" },
      { badge: "Did you know?", value: "High", description: "corrosion resistance with Galvanized or Stainless Steel construction" },
    ],
    specsTableSubtitle: "Technical specifications for the SHIMADA SFC Series Ex-Proof Flexible Conduits.",
    specifications: [
      { parameter: "Product Type", value: "Explosion-Proof Flexible Conduit" },
      { parameter: "Model", value: "SFC Series" },
      { parameter: "Manufacturer", value: "SHIMADA Electric" },
      { parameter: "Application", value: "Hazardous Area Cable Protection" },
      { parameter: "Installation", value: "Indoor / Outdoor" },
      { parameter: "Construction", value: "Flexible Metallic Conduit Assembly" },
      { parameter: "Material", value: "Galvanized Steel / Stainless Steel (model dependent)" },
      { parameter: "Fittings", value: "Explosion-Proof Conduit Fittings" },
      { parameter: "Corrosion Resistance", value: "High" },
    ],
    faqs: [
      { question: "What is the SFC Series designed for?", answer: "The SHIMADA SFC Series provides protected and flexible cable routing for electrical installations in hazardous gas and dust areas." },
      { question: "What materials are available?", answer: "Depending on the model, the flexible metallic conduit assembly is available in Galvanized Steel or Stainless Steel." },
      { question: "Can it be installed outdoors?", answer: "Yes, the SFC Series is suitable for both indoor and outdoor industrial installations with high corrosion resistance." },
    ],
  }),

  createProduct({
    slug: "ex-proof-junction-boxes",
    name: "EX-Proof Junction Boxes",
    model: "Explosion-Proof Junction Box",
    brand: "Shimada",
    brandSlug: "shimada",
    categoryLabel: "Explosion Protection Electrical Equipment",
    heroBannerTitle: "SHIMADA Certified Hazardous Area Explosion-Proof Junction Boxes",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_25_13_AM_cardgh_AiR9hqBQt.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_25_13_AM_cardgh_AiR9hqBQt.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_28_49_AM_zcb5nt_0ST-jkBAR.png",
    ],
    overviewTitle: "Certified Containment.\nSafe Distribution.",
    overviewDescription:
      "The SHIMADA Explosion-Proof Junction Box is a certified hazardous area enclosure designed for the safe termination, connection, and distribution of electrical wiring where flammable gases, vapors, or combustible dust may be present. Manufactured by SHIMADA Electric and supplied in the UAE by AL GHWASA as the authorized agent.",
    statCircles: [
      { value: "Ex d / Ex e", label: "Protection" },
      { value: "ATEX/IECEx", label: "Certified" },
      { value: "IP66 / IP67", label: "Enclosure" },
      { value: "Metric/NPT", label: "Entries" },
    ],
    highlights: [
      { title: "Ex d & Ex e Options", description: "Flameproof (Ex d) or Increased Safety (Ex e) depending on model." },
      { title: "ATEX / IECEx Compliant", description: "Certified models available for global hazardous area installations." },
      { title: "Al Alloy / Stainless Steel", description: "Aluminum Alloy or Stainless Steel enclosure (depending on model)." },
      { title: "IP66 / IP67 Protection", description: "Model-dependent ingress protection against dust and water." },
      { title: "Flexible Cable Entries", description: "Supplied with Metric or NPT threaded cable entries." },
      { title: "Multiple Terminals", description: "Custom terminal arrangements with corrosion-resistant coating." },
    ],
    diagramTitle: "Engineered Containment.\nSafe Termination.",
    diagramFeatures: [
      { num: "01", title: "Flameproof Housing", description: "Contains any internal explosion and prevents flame transmission." },
      { num: "02", title: "Enclosure Material", description: "Aluminum Alloy or Stainless Steel body with corrosion-resistant finish." },
      { num: "03", title: "IP66 / IP67 Rating", description: "Weatherproof gasket sealing for demanding indoor and outdoor sites." },
      { num: "04", title: "Metric / NPT Entries", description: "Precision threaded entries for certified cable glands and conduits." },
      { num: "05", title: "Terminal Layouts", description: "Multiple terminal arrangements for power and signal distribution." },
      { num: "06", title: "Wall Mounted", description: "Rugged wall-mounted enclosure ready for industrial process skids." },
    ],
    benefitCards: [
      { title: "Safe Wiring Termination", description: "Protects electrical connections in explosive gas, vapor, and dust zones." },
      { title: "Flame Containment", description: "Prevents transmission of flames or hot gases to the surrounding atmosphere." },
      { title: "Oil & Gas Facilities", description: "ATEX / IECEx compliant models built for refineries and terminals." },
      { title: "Custom Entry Threads", description: "Supports both Metric and NPT threaded entries to project spec." },
      { title: "Harsh Environments", description: "Corrosion-resistant coating withstands coastal and chemical plants." },
      { title: "Authorised UAE Agent", description: "Genuine SHIMADA Electric enclosures supplied by AL GHWASA." },
    ],
    specsCalloutSubtitle: "SHIMADA Explosion-Proof Junction Boxes certified for safe electrical distribution in hazardous zones.",
    statCards: [
      { badge: "Did you know?", value: "Ex d / Ex e", description: "flameproof and increased-safety protection options available" },
      { badge: "Did you know?", value: "IP66 / IP67", description: "ingress protection ratings available depending on enclosure model" },
      { badge: "Did you know?", value: "ATEX / IECEx", description: "compliant models for flammable gas, vapor, and dust areas" },
    ],
    specsTableSubtitle: "Technical specifications for the SHIMADA Explosion-Proof Junction Box.",
    specifications: [
      { parameter: "Manufacturer", value: "SHIMADA Electric" },
      { parameter: "Protection Type", value: "Flameproof (Ex d), Increased Safety (Ex e) (depending on model)" },
      { parameter: "Hazardous Area Certification", value: "ATEX / IECEx compliant models available" },
      { parameter: "Enclosure Material", value: "Aluminum Alloy or Stainless Steel (depending on model)" },
      { parameter: "Protection Rating", value: "IP66 / IP67 (model dependent)" },
      { parameter: "Mounting Type", value: "Wall Mounted" },
      { parameter: "Cable Entry", value: "Metric or NPT threaded entries" },
      { parameter: "Terminal Configuration", value: "Multiple terminal arrangements available" },
      { parameter: "Operating Voltage", value: "Application dependent" },
      { parameter: "Ambient Temperature", value: "As specified by selected model" },
      { parameter: "Finish", value: "Corrosion-resistant coating" },
    ],
    faqs: [
      { question: "What protection types are available?", answer: "Models are available in Flameproof (Ex d) and Increased Safety (Ex e) configurations with ATEX / IECEx compliance." },
      { question: "What materials and thread entries are supported?", answer: "Enclosures are available in Aluminum Alloy or Stainless Steel with Metric or NPT threaded cable entries." },
    ],
  }),

  createProduct({
    slug: "ex-proof-cable-glands",
    name: "EX-proof Cable Glands",
    model: "E1TF, E1WF-M20 ATEX Cable Gland",
    brand: "Shimada",
    brandSlug: "shimada",
    categoryLabel: "Explosion Protection Electrical Equipment",
    heroBannerTitle: "SHIMADA E1TF & E1WF-M20 ATEX Explosion-Proof Cable Glands",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_30_38_AM_w06mil_si1No-iyG.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_30_38_AM_w06mil_si1No-iyG.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_32_13_AM_tx4enm_6HouUrcOk.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_44_01_AM_v2gxdq_xoQxvRtYd.png",
    ],
    overviewTitle: "Certified Cable Entry.\nBarrier Seal Integrity.",
    overviewDescription:
      "The SHIMADA Ex-Proof Cable Glands (E1TF, E1WF-M20) are certified cable entry devices designed to provide secure mechanical cable termination and explosion protection for armored cable installations in oil & gas, petrochemical, chemical processing, offshore, and marine environments.",
    statCircles: [
      { value: "Ex d IIC", label: "Gas Protection" },
      { value: "ATEX", label: "Certified" },
      { value: "IP66", label: "Sealed Entry" },
      { value: "Armored", label: "Cable Type" },
    ],
    highlights: [
      { title: "Ex d / Ex e / Ex t", description: "Certified Ex d IIC Gb / Ex e II Gb / Ex t IIIC Db protection." },
      { title: "E1TF & E1WF-M20", description: "Proven SHIMADA Electric models for hazardous armored cables." },
      { title: "Compound Barrier Seal", description: "Prevents migration of explosive gases, dust, and moisture." },
      { title: "ATEX Certified", description: "Meets stringent European & international hazardous area rules." },
      { title: "IP66 Protection", description: "Maintains enclosure ingress integrity in harsh outdoor zones." },
      { title: "Metric Thread Sizes", description: "M20 for E1WF-M20 and additional sizes available for E1TF." },
    ],
    diagramTitle: "Secure Termination.\nExplosion Protected.",
    diagramFeatures: [
      { num: "01", title: "Compound Barrier Seal", description: "Blocks explosive gas and dust migration along cable cores." },
      { num: "02", title: "Armored Cable Hold", description: "Provides secure mechanical termination for armored cables." },
      { num: "03", title: "Ex d IIC Gb Rated", description: "Maintains flameproof enclosure integrity in Group IIC gases." },
      { num: "04", title: "Ex e II & Ex t IIIC", description: "Certified for increased safety and combustible dust protection." },
      { num: "05", title: "IP66 Ingress Seal", description: "Prevents ingress of dust, moisture, and hazardous vapours." },
      { num: "06", title: "Metric Threading", description: "Metric M20 (E1WF-M20) with wider size options on E1TF." },
    ],
    benefitCards: [
      { title: "Oil & Gas / Petrochemical", description: "Built for refineries, tank farms, and chemical processing plants." },
      { title: "Offshore & Marine", description: "Reliable armored cable termination on vessels and rigs." },
      { title: "Flameproof Enclosures", description: "Preserves Ex d, Ex e, and Ex t enclosure certification." },
      { title: "Armored Cable Ready", description: "Engineered specifically for hazardous armored cable installations." },
      { title: "Barrier Seal Safety", description: "Compound barrier sealing prevents internal gas propagation." },
      { title: "Authorised MENA Agent", description: "Supplied by AL GHWASA as the authorized SHIMADA Electric agent." },
    ],
    specsCalloutSubtitle: "SHIMADA E1TF and E1WF-M20 ATEX cable glands built for armored hazardous cable installations.",
    statCards: [
      { badge: "Did you know?", value: "Ex d / Ex e / Ex t", description: "triple protection covering Ex d IIC Gb, Ex e II Gb, and Ex t IIIC Db" },
      { badge: "Did you know?", value: "Compound", description: "barrier sealing method preventing explosive gas and moisture ingress" },
      { badge: "Did you know?", value: "IP66", description: "ingress protection rating for demanding offshore and industrial sites" },
    ],
    specsTableSubtitle: "Technical specifications for the SHIMADA E1TF & E1WF-M20 Ex-Proof Cable Glands.",
    specifications: [
      { parameter: "Product Type", value: "Explosion-Proof Cable Gland" },
      { parameter: "Models", value: "E1TF, E1WF-M20" },
      { parameter: "Manufacturer", value: "SHIMADA Electric" },
      { parameter: "Protection Type", value: "Ex d IIC Gb / Ex e II Gb / Ex t IIIC Db" },
      { parameter: "Certification", value: "ATEX Certified" },
      { parameter: "Ingress Protection", value: "IP66" },
      { parameter: "Cable Type", value: "Armored Cable" },
      { parameter: "Thread Type", value: "Metric (M20 for E1WF-M20; other sizes available for E1TF)" },
      { parameter: "Sealing Method", value: "Compound Barrier Seal" },
    ],
    faqs: [
      { question: "Which cable types are the E1TF and E1WF-M20 designed for?", answer: "Both models are designed for armored cable installations in hazardous oil & gas, petrochemical, offshore, and marine environments." },
      { question: "What sealing method and certifications do they carry?", answer: "They use a Compound Barrier Seal and are ATEX Certified for Ex d IIC Gb / Ex e II Gb / Ex t IIIC Db with IP66 protection." },
    ],
  }),
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}
