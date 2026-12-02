import { FRASER_PRODUCTS } from "./fraser-products";
import { NG_PRODUCTS } from "./newson-gale-products";
import { IEP_PRODUCTS } from "./iep-products";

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

  // ================= NEWSON GALE (18 Official Products) =================
  ...NG_PRODUCTS,

  // ================= FRASER (63 Official Products) =================
  ...FRASER_PRODUCTS,

  // ================= IEP TECHNOLOGIES (19 Official Products) =================
  ...IEP_PRODUCTS,

  // ================= HYDROREX =================
  createProduct({
    slug: "charts-pens",
    name: "Charts & Pens",
    model: "12\" Circular Pressure Charts",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Chart Recorders & Pressure Testing",
    heroBannerTitle: "Hydrorex Graph Chart Recorder Paper & Pens (Up to 30,000 PSI)",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_2_hzbrcg_FP_WPQEo2.png",
    ],
    overviewTitle: "Calibrated Charts.\nAudit-Ready Traces.",
    overviewDescription:
      "Graph Chart Recorder Paper is designed for pressure testing and recording applications using circular chart recorders. Compatible with Barton, Palmer, OGME, Hydrorex, and Techcal recorders, available in pressure ranges up to 30,000 PSI with 1-hour and 24-hour rotation options in boxes of 100 sheets.",
    statCircles: [
      { value: "30,000 PSI", label: "Max Range" },
      { value: "12 Inch", label: "Chart Size" },
      { value: "1h / 24h", label: "Rotations" },
      { value: "100 / Box", label: "Packaging" },
    ],
    highlights: [
      { title: "Universal Brand Fit", description: "Compatible with Barton, Palmer, OGME, Hydrorex, and Techcal." },
      { title: "Up to 30,000 PSI", description: "Multiple pressure ranges from 0–50 PSI up to 30,000 PSI." },
      { title: "1h & 24h Rotations", description: "Available in 1-hour and 24-hour rotation chart periods." },
      { title: "Pressure & Temperature", description: "Supports both pressure and temperature recording applications." },
      { title: "Box of 100 Sheets", description: "Supplied in protective boxes of 100 sheets for industrial use." },
      { title: "Recorder Pens", description: "Disposable fiber-tipped pens for clean, skip-free traces." },
    ],
    diagramTitle: "Precision Grids.\nUniversal Fit.",
    diagramFeatures: [
      { num: "01", title: "12\" Circular Format", description: "Standard 12-inch circular pressure chart recorder paper." },
      { num: "02", title: "Multi-Brand Compatible", description: "Fits Barton, Palmer, OGME, Hydrorex, and Techcal units." },
      { num: "03", title: "1h & 24h Clocks", description: "Supports rapid valve testing and 24-hour pipeline holds." },
      { num: "04", title: "Up to 30,000 PSI", description: "Calibrated grid scales covering low to ultra-high pressures." },
      { num: "05", title: "100 Sheets / Box", description: "Archival stock packaged 100 sheets per box (approx. 4 lbs)." },
      { num: "06", title: "Graphic Controls", description: "Precision-printed for clear, legible compliance documentation." },
    ],
    benefitCards: [
      { title: "Hydrostatic Testing", description: "Permanent paper records for pipeline and vessel pressure tests." },
      { title: "Barton & Palmer Fit", description: "Direct replacement charts for major mechanical recorder brands." },
      { title: "Valve Certification", description: "1-hour rotation charts ideal for fast workshop pressure tests." },
      { title: "24-Hour Monitoring", description: "24-hour rotation charts for extended pressure & temperature holds." },
      { title: "Bulk Field Supply", description: "Boxed in 100s for refinery turnarounds and offshore crews." },
      { title: "Clean Ink Traces", description: "Paired with reliable recorder pens for blotch-free lines." },
    ],
    specsCalloutSubtitle: "12-inch circular pressure chart recorder papers compatible with Barton, Palmer, OGME, Hydrorex & Techcal.",
    statCards: [
      { badge: "Did you know?", value: "30,000 PSI", description: "maximum calibrated pressure range available across chart models" },
      { badge: "Did you know?", value: "1h / 24h", description: "rotation periods for both quick valve tests and 24-hour holds" },
      { badge: "Did you know?", value: "100 Sheets", description: "packaged per box (12\" × 12\" × 3\", approx. 4 lbs / 2 kg)" },
    ],
    specsTableSubtitle: "Technical specifications for Hydrorex Charts & Pens (12\" Circular Pressure Charts).",
    specifications: [
      { parameter: "Equipment", value: "Graph Chart Recorder Paper" },
      { parameter: "Model / Part No", value: "12\" Circular Pressure Charts" },
      { parameter: "Chart Type", value: "Circular Pressure Recorder Chart" },
      { parameter: "Chart Size", value: "12 Inch" },
      { parameter: "Application", value: "Pressure Testing & Recording" },
      { parameter: "Pressure Range", value: "Up to 30,000 PSI" },
      { parameter: "Rotation Options", value: "1 Hour / 24 Hour" },
      { parameter: "Recording Type", value: "Pressure & Temperature" },
      { parameter: "Packaging", value: "Box of 100 Sheets" },
      { parameter: "Compatible Brands", value: "Barton, Palmer, OGME, Hydrorex, Techcal" },
      { parameter: "Shipment Weight", value: "Approx. 4 lbs (2 kg)" },
      { parameter: "Package Dimensions", value: "12\" × 12\" × 3\"" },
      { parameter: "HS Code", value: "4823.40.0000" },
    ],
    faqs: [
      { question: "Which chart recorder brands are compatible?", answer: "These 12\" circular charts are compatible with Barton, Palmer, OGME, Hydrorex, and Techcal chart recorders." },
      { question: "What rotation options and packaging are available?", answer: "They are available in 1 Hour and 24 Hour rotation options, supplied in boxes of 100 sheets." },
    ],
  }),

  createProduct({
    slug: "digital-pressure-temperature-chart-recorder-esi-series",
    name: "Digital Pressure & Temperature Chart Recorder ESI Series",
    model: "ESI-PC Series",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Hydrostatic Testing · Field & Lab Use",
    heroBannerTitle: "Hydrorex ESI-PC Digital Pressure & Temperature Chart Recorder",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_ocerb6_3GAgSgCHs.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_ocerb6_3GAgSgCHs.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_2_nmidm9_cc0cYMEgw.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_3_roa8g0_n9Nts0Ycd.png",
    ],
    overviewTitle: "12\" Touchscreen.\nDigital Certification.",
    overviewDescription:
      "The Hydrorex ESI-PC Series Digital Pressure & Temperature Chart Recorder features a 12-inch touchscreen panel PC with a Windows-based operating system, mounted on a stainless steel control panel and housed in a weatherproof portable case for field and laboratory hydrostatic testing up to 60,000 PSI.",
    statCircles: [
      { value: "60,000 PSI", label: "Max Capability" },
      { value: "12\" Touch", label: "Panel PC" },
      { value: "6–8 Hrs", label: "Battery Life" },
      { value: "Windows", label: "OS Interface" },
    ],
    highlights: [
      { title: "12\" Touchscreen PC", description: "Full Windows-based panel PC interface for real-time test control." },
      { title: "Up to 60,000 PSI", description: "12 models spanning 250 PSI to 60,000 PSI for any test range." },
      { title: "Stainless Control Panel", description: "Mounted on a rugged stainless steel panel inside a weatherproof case." },
      { title: "6–8 Hours Battery", description: "Portable operation in field and offshore locations." },
      { title: "Real-Time Monitoring", description: "Visualise, log, and certify pressure and temperature digitally." },
      { title: "Rated Hoses & Adapters", description: "Compatible with 15K, 20K, 30K, and 40K PSI test hoses." },
    ],
    diagramTitle: "Touchscreen Control.\nBuilt for Field & Lab.",
    diagramFeatures: [
      { num: "01", title: "12\" Touchscreen", description: "High-visibility Windows-based interface for live charting." },
      { num: "02", title: "Stainless Steel Panel", description: "Industrial-grade panel built for harsh offshore decks." },
      { num: "03", title: "Weatherproof Case", description: "Portable protective enclosure for field and lab mobility." },
      { num: "04", title: "6–8 Hour Battery", description: "Cordless field testing with 110V (220V converter available)." },
      { num: "05", title: "Digital Test Reports", description: "Eliminates manual paper charts with instant digital certification." },
      { num: "06", title: "12 Pressure Models", description: "Covers 250 PSI up to 60,000 PSI hydrostatic applications." },
    ],
    benefitCards: [
      { title: "Offshore & Marine", description: "Weatherproof portable case engineered for rig and vessel decks." },
      { title: "Controlled Test Labs", description: "High-accuracy digital logging for valve and manifold certification." },
      { title: "Oil & Gas Pipelines", description: "Real-time pressure and temperature trend visualisation." },
      { title: "Paperless Compliance", description: "Generates digital test logs and certificates directly from the unit." },
      { title: "Wide Hose Ecosystem", description: "Supports 15,000 to 40,000 PSI 3 mm ID high-pressure hoses." },
      { title: "Portable Weight", description: "Compact 17\" × 14\" × 8\" case weighing approx. 20 lbs." },
    ],
    specsCalloutSubtitle: "Hydrorex ESI-PC Series combining a 12\" Windows touchscreen PC with 60,000 PSI capability.",
    statCards: [
      { badge: "Did you know?", value: "60,000 PSI", description: "pressure capability across 12 models starting from 250 PSI" },
      { badge: "Did you know?", value: "12\" Touch", description: "Windows-based touchscreen panel PC for real-time test charting" },
      { badge: "Did you know?", value: "6–8 Hours", description: "portable battery runtime inside a weatherproof stainless case" },
    ],
    specsTableSubtitle: "Technical specifications for the Hydrorex ESI-PC Digital Pressure & Temperature Chart Recorder.",
    specifications: [
      { parameter: "System Type", value: "Digital Pressure & Temperature Chart Recorder" },
      { parameter: "Model Series", value: "Hydrorex – ESI-PC Series" },
      { parameter: "Display", value: "12\" Touchscreen Panel PC" },
      { parameter: "Operating System", value: "Windows-Based Interface" },
      { parameter: "Pressure Capability", value: "250 PSI up to 60,000 PSI (12 models)" },
      { parameter: "Power Supply", value: "110V (220V Converter Available)" },
      { parameter: "Battery Life", value: "6–8 Hours" },
      { parameter: "Control Panel", value: "Stainless Steel Control Panel" },
      { parameter: "Enclosure", value: "Weatherproof Portable Case" },
      { parameter: "System Weight", value: "Approx. 20 lbs" },
      { parameter: "System Dimensions", value: "17\" × 14\" × 8\"" },
      { parameter: "HS Code", value: "8471.60.2000" },
    ],
    faqs: [
      { question: "What pressure range does the ESI-PC Series cover?", answer: "It is available in 12 models spanning from 250 PSI up to 60,000 PSI." },
      { question: "How long does the battery last in the field?", answer: "The integrated battery delivers 6–8 hours of portable operation, and a 220V converter is available for 110V power." },
    ],
  }),

  createProduct({
    slug: "pressure-chart-recorder",
    name: "Pressure Chart Recorder",
    model: "MCR Series 12\" Mechanical Recorder",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Oil and Gas Measurement",
    heroBannerTitle: "Hydrorex MCR Series 12\" Mechanical Pressure Chart Recorder",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_ubjwrk_ISL5WaziS.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_ubjwrk_ISL5WaziS.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image2_nurgeq_ypuEkYeTU.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_3_ry4gsm_E_WSMzi77.png",
    ],
    overviewTitle: "Cast Aluminum.\nUp to 30,000 PSI.",
    overviewDescription:
      "The Hydrorex MCR Series Pressure Chart Recorder is a mechanical 12-inch circular chart recording system designed for high-pressure measurement and logging up to 30,000 PSI. Featuring a durable cast aluminum housing, battery-powered operation, and 1, 2, or 3 pen configurations.",
    statCircles: [
      { value: "30,000 PSI", label: "Max Range" },
      { value: "1 / 2 / 3", label: "Pen Options" },
      { value: "±1% FS", label: "Accuracy" },
      { value: "12 Inch", label: "Chart Size" },
    ],
    highlights: [
      { title: "1, 2, or 3 Pens", description: "Record pressure, static pressure, flow, and temperature simultaneously." },
      { title: "Cast Aluminum Case", description: "Black powder-coated housing with optional Pelican case." },
      { title: "±1% Full Scale", description: "High-accuracy mechanical pressure and optional temperature elements." },
      { title: "Battery Operated", description: "Reliable battery-powered chart drive for remote field testing." },
      { title: "Flexible Mounting", description: "Panel mount, 2\" pipe mount, shock mount, or portable stand." },
      { title: "Optional Locking Hasp", description: "Added physical security for unattended pipeline tests." },
    ],
    diagramTitle: "Mechanical Reliability.\nField Proven.",
    diagramFeatures: [
      { num: "01", title: "12\" Circular Chart", description: "Uses standard 12-inch circular charts up to 30,000 PSI." },
      { num: "02", title: "1 / 2 / 3 Pen Setup", description: "Tracks multiple pressure and temperature channels together." },
      { num: "03", title: "Cast Aluminum Body", description: "Black powder-coated finish with optional Pelican case." },
      { num: "04", title: "-40°F to +300°F", description: "Wide temperature recording range with up to 50 ft capillary." },
      { num: "05", title: "4 Mounting Styles", description: "Panel, 2\" pipe, shock mount, or portable field stand." },
      { num: "06", title: "1/4\" FNPT Inlet", description: "Standard 1/4 FNPT inlet port for high-pressure test hoses." },
    ],
    benefitCards: [
      { title: "Hydrostatic Pipeline Tests", description: "Trusted 12\" circular chart recording up to 30,000 PSI." },
      { title: "Process Control", description: "Monitors static pressure, flow, and temperature continuously." },
      { title: "Multi-Channel Logging", description: "1, 2, or 3 pen options capture pressure and temperature on one chart." },
      { title: "Rugged Field Mobility", description: "Optional Pelican case and shock mount protect during transit." },
      { title: "Remote Operation", description: "Battery-operated clock drive works anywhere without mains power." },
      { title: "Tamper Security", description: "Optional locking hasp secures test charts during long holds." },
    ],
    specsCalloutSubtitle: "Hydrorex MCR Series 12\" mechanical chart recorder built for up to 30,000 PSI.",
    statCards: [
      { badge: "Did you know?", value: "30,000 PSI", description: "demanding hydrostatic pressure testing capability" },
      { badge: "Did you know?", value: "1 / 2 / 3 Pens", description: "configurable pen channels for pressure, flow, and temperature" },
      { badge: "Did you know?", value: "±1% FS", description: "full-scale pressure and optional temperature measurement accuracy" },
    ],
    specsTableSubtitle: "Technical specifications for the Hydrorex MCR Series Pressure Chart Recorder.",
    specifications: [
      { parameter: "Chart Type", value: "12\" Circular Pressure Chart Recorder" },
      { parameter: "Housing Material", value: "Cast Aluminum / Optional Pelican Case" },
      { parameter: "Mounting Options", value: "Panel Mount / 2\" Pipe Mount / Shock Mount / Stand" },
      { parameter: "Security", value: "Optional Locking Hasp" },
      { parameter: "Coating", value: "Black Powder Coated Finish" },
      { parameter: "Power Supply", value: "Battery Operated" },
      { parameter: "Pen Configuration", value: "1 / 2 / 3 Pen Options" },
      { parameter: "Pressure Accuracy", value: "±1% Full Scale" },
      { parameter: "Temperature Accuracy", value: "±1% Full Scale (Optional)" },
      { parameter: "Temperature Range", value: "-40°F to +300°F" },
      { parameter: "Capillary Length", value: "Up to 50 ft" },
      { parameter: "Application", value: "Pressure, Flow, and Temperature Recording" },
      { parameter: "Shipping Weight", value: "Approx. 30 lbs" },
      { parameter: "Shipping Dimensions", value: "24\" × 16\" × 12\"" },
      { parameter: "HS Code", value: "9026200000" },
    ],
    faqs: [
      { question: "How many pens can the MCR Series support?", answer: "It is available in 1, 2, or 3 pen configurations to record pressure, static pressure, flow, and temperature." },
      { question: "Is a protective transit case available?", answer: "Yes, an optional Pelican case and shock mount are available for field portability." },
    ],
  }),

  createProduct({
    slug: "re-chargeable-digital-pressure-chart-recorder-esi-series",
    name: "Re-Chargeable Digital Pressure Chart Recorder | ESI Series",
    model: "ESI Series Rechargeable",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Hydrostatic Testing · Digital Logging",
    heroBannerTitle: "Hydrorex ESI Series Rechargeable Digital Pressure & Temperature Chart Recorder",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_da9zfo_fdyshfwFI.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_da9zfo_fdyshfwFI.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_2_fpoayb_mRZnbEpPD.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_3_fwon8m_BvYFUL5TL.png",
    ],
    overviewTitle: "Up to 70,000 PSI.\n±0.15% Accuracy.",
    overviewDescription:
      "The ESI Series Rechargeable Digital Pressure & Temperature Chart Recorder is an advanced electronic pressure testing and data logging system. Developed by Hydrorex, it provides real-time pressure and temperature monitoring up to 70,000 PSI (0–4826 Bar) with ±0.15% Full Scale accuracy and automatic test reports.",
    statCircles: [
      { value: "70,000 PSI", label: "0–4826 Bar" },
      { value: "±0.15%", label: "FS Accuracy" },
      { value: "6–8 Hrs", label: "Rechargeable" },
      { value: "Auto PDF", label: "Certificates" },
    ],
    highlights: [
      { title: "0 to 70,000 PSI", description: "Ultra-high pressure measurement capability (0–4826 Bar)." },
      { title: "±0.15% FS Accuracy", description: "High-precision electronic transducers with lab calibration." },
      { title: "Automatic Certificates", description: "Generates automatic test reports and digital certificates." },
      { title: "Rechargeable Battery", description: "6–8 hours of untethered field testing on rechargeable power." },
      { title: "12\" Touchscreen PC", description: "Windows-based interface on a stainless steel control panel." },
      { title: "Weatherproof Case", description: "Rugged mobile enclosure weighing approx. 20 lbs." },
    ],
    diagramTitle: "Rechargeable Power.\nLab-Grade Precision.",
    diagramFeatures: [
      { num: "01", title: "70,000 PSI Range", description: "Measures from 0 to 70,000 PSI (0–4826 Bar) accurately." },
      { num: "02", title: "±0.15% Accuracy", description: "External calibration via approved lab for audit traceability." },
      { num: "03", title: "Auto Test Reports", description: "Instant digital report and test certificate generation." },
      { num: "04", title: "6–8 Hr Rechargeable", description: "Built-in rechargeable battery for remote offshore sites." },
      { num: "05", title: "Stainless Control Panel", description: "Corrosion-resistant panel inside a weatherproof mobile case." },
      { num: "06", title: "Temp Monitoring", description: "Simultaneous real-time pressure and temperature logging." },
    ],
    benefitCards: [
      { title: "Ultra-High Pressure Tests", description: "Handles extreme hydrostatic testing up to 70,000 PSI (4826 Bar)." },
      { title: "Instant Digital Sign-Off", description: "Automatic test reports eliminate manual chart interpretation." },
      { title: "Approved Lab Calibration", description: "Externally calibrated for strict oil & gas QA compliance." },
      { title: "Offshore Portability", description: "6–8 hour rechargeable battery and weatherproof mobile case." },
      { title: "Windows Touchscreen", description: "Intuitive 12-inch panel PC interface for fast operator setup." },
      { title: "Combined Temp Logging", description: "Tracks ambient or fluid temperature alongside pressure curves." },
    ],
    specsCalloutSubtitle: "Advanced rechargeable digital chart recorder delivering ±0.15% FS accuracy up to 70,000 PSI.",
    statCards: [
      { badge: "Did you know?", value: "70,000 PSI", description: "extreme pressure range (0–4826 Bar) with temperature monitoring" },
      { badge: "Did you know?", value: "±0.15% FS", description: "high-accuracy digital measurement externally calibrated via approved lab" },
      { badge: "Did you know?", value: "Auto Reports", description: "automatic test reports and digital certificate generation" },
    ],
    specsTableSubtitle: "Technical specifications for the Hydrorex Re-Chargeable Digital Pressure Chart Recorder | ESI Series.",
    specifications: [
      { parameter: "System Type", value: "Digital Pressure & Temperature Chart Recorder" },
      { parameter: "Display", value: "12\" Touchscreen Panel PC" },
      { parameter: "Operating System", value: "Windows-Based Interface" },
      { parameter: "Power Supply", value: "110V (220V Converter Available)" },
      { parameter: "Battery", value: "Rechargeable (6–8 Hours)" },
      { parameter: "Accuracy", value: "Up to ±0.15% Full Scale" },
      { parameter: "Pressure Range", value: "0 to 70,000 PSI (0–4826 Bar)" },
      { parameter: "Temperature Monitoring", value: "Supported" },
      { parameter: "Data Output", value: "Automatic Test Reports & Certificates" },
      { parameter: "Housing", value: "Stainless Steel Control Panel" },
      { parameter: "Enclosure", value: "Weatherproof Mobile Case" },
      { parameter: "Calibration", value: "External Calibration via Approved Lab" },
      { parameter: "System Weight", value: "Approx. 20 lbs" },
      { parameter: "System Dimensions", value: "17\" × 14\" × 8\"" },
      { parameter: "HS Code", value: "8471.60.2000" },
    ],
    faqs: [
      { question: "What accuracy and max pressure does it offer?", answer: "It offers up to ±0.15% Full Scale accuracy across a 0 to 70,000 PSI (0–4826 Bar) pressure range." },
      { question: "Does it generate test certificates automatically?", answer: "Yes, the Windows-based interface provides automatic test reports and digital certificate generation." },
    ],
  }),

  createProduct({
    slug: "electric-hydrostatic-test-pump",
    name: "Electric Hydrostatic Test Pump",
    model: "M12 Series (Up to 20,000 PSI)",
    brand: "Hydrorex",
    brandSlug: "hydrorex",
    categoryLabel: "Hydrostatic Pressure Testing",
    heroBannerTitle: "Hydrorex M12 Series Electric Hydrostatic Test Pump",
    mainImage: "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_n7rjtp_rtJ7rH423.png",
    images: [
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_1_n7rjtp_rtJ7rH423.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_2_mryqaa_xBcQKZGPt.png",
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/image_3_lrhrb7_DxdfnNBwg.png",
    ],
    overviewTitle: "Triplex Power.\nUp to 20,000 PSI.",
    overviewDescription:
      "The Hydrorex M12 Series Electric Hydrostatic Test Pump is designed for hydrostatic pressure testing of pipelines, pressure vessels, sprinkler systems, instrumentation systems, and plumbing installations. Featuring a triplex plunger pump with stainless steel flow components up to 20,000 PSI.",
    statCircles: [
      { value: "20,000 PSI", label: "Max Pressure" },
      { value: "6 GPM", label: "Max Flow Rate" },
      { value: "Triplex", label: "Plunger Pump" },
      { value: "316 SS", label: "Flow System" },
    ],
    highlights: [
      { title: "Triplex Plunger Pump", description: "Smooth, continuous high-pressure output up to 20,000 PSI." },
      { title: "Stainless Flow System", description: "Corrosion-resistant stainless steel wetted flow components." },
      { title: "Multi-Fluid Support", description: "Compatible with water, hydraulic fluid, glycol, and oils." },
      { title: "Adjustable Regulator", description: "Precise pressure regulation for repeatable test holds." },
      { title: "110V / 220V / 480V", description: "Flexible 50/60 Hz electric motor configurations." },
      { title: "Up to 6 GPM Flow", description: "Fast vessel filling with 3 GPM tank suction flow." },
    ],
    diagramTitle: "Electric Drive.\nPrecision Pressure.",
    diagramFeatures: [
      { num: "01", title: "Triplex Plunger", description: "Heavy-duty triplex pump delivers steady hydrostatic pressure." },
      { num: "02", title: "Stainless Flow Path", description: "Handles water, glycol, hydraulic fluid, and testing oils." },
      { num: "03", title: "Pressure Regulator", description: "Adjustable regulator dials in exact test pressures up to 20K PSI." },
      { num: "04", title: "Multi-Voltage Motor", description: "Available in 110V, 220V, and 480V (50/60 Hz) options." },
      { num: "05", title: "6 GPM Max Flow", description: "High output flow fills pipelines and vessels quickly." },
      { num: "06", title: "Compact Footprint", description: "22\" × 14\" × 16\" unit weighing approx. 85 lbs." },
    ],
    benefitCards: [
      { title: "Pipeline Testing", description: "Reliable pressure generation for industrial and commercial lines." },
      { title: "Pressure Vessels", description: "Proof and hydrostatic certification up to 20,000 PSI." },
      { title: "Sprinkler Systems", description: "Fast-fill testing for fire protection and plumbing networks." },
      { title: "Instrumentation Loops", description: "Controlled pressurisation for manifold and transmitter checks." },
      { title: "Multi-Fluid Versatility", description: "Runs cleanly with water, glycol, or hydraulic oils." },
      { title: "Multiple Models", description: "Available from M12-300 (300 PSI) up to 20,000 PSI configs." },
    ],
    specsCalloutSubtitle: "Hydrorex M12 Series Electric Hydrostatic Test Pump engineered for up to 20,000 PSI.",
    statCards: [
      { badge: "Did you know?", value: "20,000 PSI", description: "maximum operating pressure from a compact triplex plunger pump" },
      { badge: "Did you know?", value: "6 GPM", description: "maximum output flow rate for rapid pipeline and vessel filling" },
      { badge: "Did you know?", value: "Stainless", description: "stainless steel flow system compatible with water, glycol, and oils" },
    ],
    specsTableSubtitle: "Technical specifications for the Hydrorex M12 Series Electric Hydrostatic Test Pump.",
    specifications: [
      { parameter: "Equipment", value: "Electric Hydrostatic Test Pump (M12 Series)" },
      { parameter: "Pump Type", value: "Triplex Plunger Pump" },
      { parameter: "Flow System", value: "Stainless Steel" },
      { parameter: "Power Supply", value: "110V / 220V / 480V" },
      { parameter: "Motor Frequency", value: "50/60 Hz" },
      { parameter: "Maximum Pressure", value: "Up to 20,000 PSI" },
      { parameter: "Maximum Flow Rate", value: "6 GPM" },
      { parameter: "Tank Suction Flow", value: "3 GPM" },
      { parameter: "Pressure Regulation", value: "Adjustable Pressure Regulator" },
      { parameter: "Compatible Fluids", value: "Water, Hydraulic Fluid, Glycol, Oils" },
      { parameter: "Applications", value: "Hydrostatic Testing, Pipelines, Pressure Vessels, Sprinkler Systems" },
      { parameter: "System Weight", value: "Approx. 85 lbs" },
      { parameter: "System Dimensions", value: "22\" × 14\" × 16\"" },
      { parameter: "HS Code", value: "8413.50.0050" },
    ],
    faqs: [
      { question: "What fluids can the M12 Series pump?", answer: "Its stainless steel flow system supports water, hydraulic fluid, glycol, and oils." },
      { question: "What power supply options are available?", answer: "Models are available in 110V, 220V, and 480V at 50/60 Hz." },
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
