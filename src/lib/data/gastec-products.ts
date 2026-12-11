import type { ProductItem } from "./products";

export interface GastecCategoryMeta {
  slug: string;
  name: string;
  tagline: string;
  overviewTitle: string;
  overviewDescription: string;
  rangeSubtitle?: string;
  heroImage: string;
  statCircles?: { value: string; label: string }[];
  productSlugs: string[];
}

export const GASTEC_CATEGORIES: GastecCategoryMeta[] = [
  {
    "slug": "specialised-sampling-kits",
    "name": "Specialised Sampling Kits",
    "tagline": "Specialised GASTEC Sampling Kits for Precision Gas Detection",
    "overviewTitle": "What Are Specialised Sampling Kits",
    "overviewDescription": "Specialised sampling kits are purpose-built tools for detecting and measuring hazardous gases in the air, without needing a lab or specialist training. Each kit is designed around a specific safety task, whether that's monitoring one gas continuously over time, testing air quality before workers enter a confined space, or quickly identifying an unknown gas during an emergency. They work on the spot, give results in minutes, and are built to be used directly by site teams rather than sent away for analysis.",
    "rangeSubtitle": "From the CG-1 breathing air kit to the regulators and connectors that support it, here's everything included in this category.",
    "heroImage": "/images/gastec-products/h2s-data-loggerghs8atex.png",
    "statCircles": [
      {
        "value": "500+",
        "label": "detector tubes"
      },
      {
        "value": "7",
        "label": "countries served"
      },
      {
        "value": "30+",
        "label": "years experience"
      },
      {
        "value": "1-4",
        "label": "minutes to result"
      }
    ],
    "productSlugs": [
      "h2s-data-loggerghs8atex",
      "gastec-compressed-breathing-air-measurement-kit-cg1",
      "toxic-gas-detection-kit-tg1",
      "automatic-air-sampling-pump-gsp501ft",
      "gastec-flow-regulator",
      "pressure-regulator",
      "highprecision-flow-regulator",
      "adaptor-connector"
    ]
  },
  {
    "slug": "gas-generator-solutions",
    "name": "Gas Generator Solutions",
    "tagline": "Precision GASTEC Standard Gas Generation Systems",
    "overviewTitle": "What Are Gas Generator Solutions?",
    "overviewDescription": "GASTEC Gas Generator Solutions (Permeater PD-1C) generate accurate, stable low-concentration calibration gas mixtures for laboratory and field instrument verification.",
    "heroImage": "/images/gastec-products/permeater-pd1c.webp",
    "productSlugs": [
      "permeater-pd1c"
    ]
  },
  {
    "slug": "gas-detection-passive-monitoring",
    "name": "Gas Detection Passive Monitoring",
    "tagline": "GASTEC Passive Dosimeter Tubes for Time-Weighted Average (TWA) Exposure",
    "overviewTitle": "What Is Passive Gas Monitoring?",
    "overviewDescription": "GASTEC Dosimeter Tubes (Dosi-Tubes) provide effortless, pump-free time-weighted average (TWA) personal and area gas exposure monitoring over full work shifts.",
    "heroImage": "/images/gastec-products/dosimeter-tubes-twa.png",
    "productSlugs": [
      "dosimeter-tubes-twa"
    ]
  },
  {
    "slug": "gas-detector-tube-system",
    "name": "Gas Detector Tube System",
    "tagline": "GASTEC Gas Sampling Pumps & Direct-Reading Detector Tube System",
    "overviewTitle": "What Is the Gas Detector Tube System?",
    "overviewDescription": "The GASTEC Gas Detector Tube System pairs precision manual piston pumps (GV-100S / GV-100LS / GV-110S) with over 600 colorimetric detector tubes for instant on-site gas readings.",
    "heroImage": "/images/gastec-products/gas-sampling-pump-gv100s.webp",
    "productSlugs": [
      "gas-sampling-pump-gv100sgv100lsgv110s"
    ]
  },
  {
    "slug": "accessories",
    "name": "Accessories",
    "tagline": "GASTEC Calibration Equipment & Accessories",
    "overviewTitle": "What Are GASTEC Accessories",
    "overviewDescription": "GASTEC accessories and sampling extensions expand the operational versatility of your gas detection equipment. From heavy-duty extension hoses for confined space tanks and manholes to pyrolyzers, telescopic extension poles, and specialized fumigation probes, every accessory ensures safe remote gas sampling.",
    "heroImage": "/images/gastec-products/accessories-category.png",
    "statCircles": [
      { "value": "500+", "label": "detector tubes" },
      { "value": "7", "label": "countries served" },
      { "value": "30+", "label": "years experience" },
      { "value": "1-4", "label": "minutes to result" }
    ],
    "productSlugs": [
      "351a-extension-hoses",
      "fumigation-probe-380",
      "pyrotec-pyrolyzer-860",
      "extension-pole-350bp2",
      "twin-tube-holder-gv500"
    ]
  }
];

export const GASTEC_PRODUCTS: ProductItem[] = [
  {
    "slug": "h2s-data-loggerghs8atex",
    "name": "H2S Data Logger",
    "model": "GASTEC H2S Data Logger GHS-8AT-EX",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC H2S Data Logger GHS-8AT-EX",
    "images": [
      "/images/gastec-products/h2s-data-loggerghs8atex.png"
    ],
    "overviewTitle": "Accurate. Continuous.\nBuilt to Last.",
    "overviewDescription": "Monitoring hydrogen sulphide (H2S) in sewer systems and wastewater networks is critical for corrosion prevention and worker safety. The GASTEC GHS-8AT-EX provides continuous, unattended 24/7 logging with high precision and extreme field resilience.",
    "statCircles": [
      {
        "value": "0 - 3000",
        "label": "PPM Range"
      },
      {
        "value": "3",
        "label": "Months Battery Life"
      },
      {
        "value": "45,960",
        "label": "Data Points Logged"
      },
      {
        "value": "IP66/67",
        "label": "Water & Dust Rated"
      }
    ],
    "highlights": [
      {
        "title": "Compact & Lightweight",
        "description": "Only 390g, easy to carry into sewers and confined spaces."
      },
      {
        "title": "Continuous H2S Monitoring",
        "description": "Tracks hydrogen sulphide levels around the clock, not just a single reading."
      },
      {
        "title": "Digital Display",
        "description": "Shows live concentration, temperature, and battery status at a glance."
      },
      {
        "title": "Fast Response Time",
        "description": "Detects rising H2S levels early, before conditions become dangerous."
      },
      {
        "title": "ATEX Certified & IP66/67 Rated",
        "description": "Built for hazardous sewer environments, water and dust resistant."
      },
      {
        "title": "USB Data Transfer",
        "description": "Download up to 31 days of logged data straight to a PC."
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Monitor.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Instant Status Check",
        "description": "View H2S concentration, temperature, and battery life on one display."
      },
      {
        "num": "02",
        "title": "Smart Power Control",
        "description": "Set custom recording windows to conserve battery during long deployments."
      },
      {
        "num": "03",
        "title": "Rugged & Portable",
        "description": "Compact housing, easy to remove and replace in the field."
      },
      {
        "num": "04",
        "title": "IP66/67 Water Resistant",
        "description": "Built to withstand sewer conditions, even designed to float."
      },
      {
        "num": "05",
        "title": "31 Days of Logged Data",
        "description": "Captures a full month of readings at 1-minute intervals."
      },
      {
        "num": "06",
        "title": "USB Data Export",
        "description": "Transfer logs to a PC for graphs and reports in seconds."
      }
    ],
    "benefitCards": [
      {
        "title": "Sewer Systems",
        "description": "Continuous monitoring of manholes and pipelines where H2S causes corrosion."
      },
      {
        "title": "Wastewater Treatment",
        "description": "Tracks H2S buildup in treatment tanks and sludge processing areas."
      },
      {
        "title": "Oil & Gas Facilities",
        "description": "Monitors H2S at wellheads, storage tanks, and processing units."
      },
      {
        "title": "Petrochemical Plants",
        "description": "Detects H2S released during refining and chemical processing."
      },
      {
        "title": "Marine & Shipping",
        "description": "Checks cargo holds and ballast tanks for H2S buildup during transit."
      },
      {
        "title": "Confined Space Entry",
        "description": "Verifies safe H2S levels before workers enter tanks, pits, or tunnels."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Real performance numbers from the GASTEC GHS-8AT-EX, tested and certified for continuous H2S monitoring in demanding environments.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "45,960",
        "description": "data points logged, up to 31 days of continuous monitoring"
      },
      {
        "badge": "Did you know?",
        "value": "3,000 PPM",
        "description": "maximum H2S concentration this logger can detect"
      },
      {
        "badge": "Did you know?",
        "value": "IP66/67",
        "description": "rated, built to withstand sewer conditions and even float on water"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Every detail behind the GASTEC GHS-8AT-EX, tested and certified for continuous H2S monitoring in demanding environments.",
    "specifications": [
      {
        "parameter": "Target Gas",
        "value": "Hydrogen Sulphide (H2S)"
      },
      {
        "parameter": "Measurement Range",
        "value": "0 to 3,000 ppm"
      },
      {
        "parameter": "Accuracy",
        "value": "±5% of full scale"
      },
      {
        "parameter": "Display",
        "value": "LCD, concentration, temperature, battery, time"
      },
      {
        "parameter": "Battery Life",
        "value": "3 months (2 x AA alkaline)"
      },
      {
        "parameter": "Backup Battery",
        "value": "5 years (retains data without main power)"
      },
      {
        "parameter": "Data Logging Capacity",
        "value": "45,960 sets, up to 31 days at 1-min intervals"
      },
      {
        "parameter": "Sampling Intervals",
        "value": "1, 5, 10, 15, 30, or 60 minutes"
      },
      {
        "parameter": "Water & Dust Rating",
        "value": "IP66/67"
      },
      {
        "parameter": "Operating Temperature",
        "value": "0 to 40°C"
      },
      {
        "parameter": "Weight",
        "value": "390g"
      },
      {
        "parameter": "Communication",
        "value": "USB 2.0"
      },
      {
        "parameter": "Certification",
        "value": "ATEX, IECEx, RoHS, EMC compliant"
      }
    ],
    "faqs": [
      {
        "question": "What gas does the GHS-8AT-EX detect?",
        "answer": "The GHS-8AT-EX is designed specifically to detect hydrogen sulphide (H2S), measuring concentrations from 0 to 3,000 ppm depending on the sensor installed. It is not a multi-gas device, it is built for continuous, accurate H2S monitoring alone."
      },
      {
        "question": "How long does the battery last?",
        "answer": "On two AA alkaline batteries, the GHS-8AT-EX runs for approximately 3 months of continuous monitoring. A separate backup lithium battery retains logged data for up to 5 years, even if the main batteries are removed or run out."
      },
      {
        "question": "Can it be used in sewer or confined space environments?",
        "answer": "Yes. The device is IP66/67 rated for water and dust resistance, and is specifically designed to withstand harsh sewer and wastewater conditions. It's built to float on water and can be safely deployed in manholes, pipelines, and treatment tanks."
      },
      {
        "question": "How do I retrieve the logged data?",
        "answer": "The GHS-8AT-EX connects to a PC via USB, and dedicated ANASYS software lets you view the data as a graph or export it as a text file. At 1-minute logging intervals, it can store up to 31 days of continuous readings."
      },
      {
        "question": "Is the GHS-8AT-EX certified for hazardous / explosive atmospheres?",
        "answer": "Yes, the GHS-8AT-EX is ATEX and IECEx certified for use in potentially explosive and hazardous industrial environments, making it safe for continuous sewer and petrochemical deployment."
      }
    ]
  },
  {
    "slug": "gastec-compressed-breathing-air-measurement-kit-cg1",
    "name": "GASTEC Compressed Breathing Air Measurement Kit CG-1",
    "model": "GASTEC Compressed Breathing Air Measurement Kit CG-1",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Compressed Breathing Air Measurement Kit CG-1",
    "images": [
      "/images/gastec-products/gastec-compressed-breathing-air-measurement-kit-cg1.png"
    ],
    "overviewTitle": "Simultaneous. Accurate.\nLife-Critical Air Testing.",
    "overviewDescription": "The GASTEC CG-1 system is engineered for simple, rapid, and simultaneous measurement of harmful impurities in compressed breathing air supplied from high-pressure cylinders or compressors. It tests for Carbon Monoxide (CO), Carbon Dioxide (CO₂), Water Vapor, and Oil Mist at the same time, ensuring SCBA compliance with international diving, firefighting, and industrial safety standards.",
    "statCircles": [
      {
        "value": "4",
        "label": "Simultaneous Contaminants Measured"
      },
      {
        "value": "0",
        "label": "Power or Battery Required"
      },
      {
        "value": "2–25",
        "label": "Minutes Rapid Testing Time"
      },
      {
        "value": "Grade D",
        "label": "CGA & EN 12021 Compliant"
      }
    ],
    "highlights": [
      {
        "title": "Simultaneous 4-Gas Detection",
        "description": "Measures CO, CO₂, water vapor, and oil mist at once using a multi-channel manifold."
      },
      {
        "title": "Zero Power Required",
        "description": "Completely mechanical and pneumatic operation, intrinsically safe for all hazardous environments."
      },
      {
        "title": "Global Standards Compliance",
        "description": "Verifies air purity against CGA Grade D & E, OSHA, NFPA 1500, and EN 12021 standards."
      },
      {
        "title": "Quick On-Site Results",
        "description": "Direct-reading colorimetric tubes provide clear, verifiable results in minutes without lab delays."
      },
      {
        "title": "Rugged All-in-One Case",
        "description": "Housed in an impact-resistant, weatherproof carrying case built for offshore and field duty."
      },
      {
        "title": "Easy Cylinder Connection",
        "description": "Connects quickly to SCBA bottles, scuba cylinders, and high-pressure compressors via dedicated adaptors."
      }
    ],
    "diagramTitle": "Simple to Connect.\nEngineered for Life-Safety Air Checks.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Connect to Air Source",
        "description": "Attach the CG-1 pressure regulator and flow system to your compressed air cylinder or compressor manifold."
      },
      {
        "num": "02",
        "title": "Insert Detector Tubes",
        "description": "Break tips of specified GASTEC tubes (CO, CO₂, H₂O, Oil Mist) and mount them securely in the 4-port holder."
      },
      {
        "num": "03",
        "title": "Sample & Read Purity",
        "description": "Open flow for calibrated time and read contamination levels directly from millimeter calibrated color stains."
      },
      {
        "num": "04",
        "title": "Multi-Tube Manifold",
        "description": "Equalizes line flow across all four tube channels for uniform sampling volume."
      },
      {
        "num": "05",
        "title": "High-Pressure Regulation",
        "description": "Precision regulator safely throttles high-pressure tank pressure down to stable sampling levels."
      },
      {
        "num": "06",
        "title": "Direct Visual Pass/Fail",
        "description": "Direct scale printing allows immediate on-site compliance determination against legal safety limits."
      }
    ],
    "benefitCards": [
      {
        "title": "Commercial & Scuba Diving",
        "description": "Verifies dive air purity against EN 12021 and CGA standards to protect divers from toxic gas hazards."
      },
      {
        "title": "Fire & Rescue SCBA Refills",
        "description": "Ensures firefighter self-contained breathing apparatus air banks meet NFPA 1500 standards."
      },
      {
        "title": "Hospital & Medical Compressed Air",
        "description": "Validates medical air compressor feeds for zero toxic CO and low moisture content."
      },
      {
        "title": "Offshore Oil & Gas Platforms",
        "description": "Conducts regular air quality audits for breathing air cascades and confined space air trailers."
      },
      {
        "title": "Aviation & Defense Life Support",
        "description": "Maintains strict purity compliance for flight crew oxygen and breathing systems."
      },
      {
        "title": "Industrial Plant Air Audits",
        "description": "Guarantees supplied-air respirator lines are free from compressor oil mist and toxic combustion gases."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Proven parameters engineered for critical breathing air verification across UAE & GCC industries.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "4 Gases in 1",
        "description": "simultaneous measurement saves over 80% testing time compared to single-tube systems"
      },
      {
        "badge": "Did you know?",
        "value": "100% Pneumatic",
        "description": "intrinsically safe design requires no battery charging or calibration electricity"
      },
      {
        "badge": "Did you know?",
        "value": "EN 12021",
        "description": "fully certified to comply with international breathing air purity thresholds"
      }
    ],
    "specsTableTitle": "GASTEC CG-1 Kit Technical Specifications",
    "specsTableSubtitle": "Contaminant measurement ranges, compliance thresholds, and operational parameters.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC CG-1 (Compressed Breathing Air Kit)"
      },
      {
        "parameter": "Carbon Dioxide (CO₂)",
        "value": "100–3,000 ppm (Sampling: 2 min)"
      },
      {
        "parameter": "Carbon Monoxide (CO)",
        "value": "2.5–100 ppm (Sampling: 2–4 min)"
      },
      {
        "parameter": "Oil Mist",
        "value": "0.3–5 mg/m³ (Sampling: 25 min)"
      },
      {
        "parameter": "Water Vapor (H₂O)",
        "value": "20–160 mg/m³ (Sampling: 1 min)"
      },
      {
        "parameter": "Oxygen (O₂)",
        "value": "2–24% (Deluxe Kit configuration)"
      },
      {
        "parameter": "Applicable Standards",
        "value": "CGA Grade D/E, OSHA, NFPA 1500, EN 12021"
      },
      {
        "parameter": "Power Source",
        "value": "None (completely mechanical / pneumatic)"
      },
      {
        "parameter": "Carrying Case",
        "value": "High-impact, water-resistant ABS protective case"
      },
      {
        "parameter": "Operating Temperature",
        "value": "0°C to 40°C"
      }
    ],
    "faqs": [
      {
        "question": "What gases does the GASTEC CG-1 kit test for?",
        "answer": "The standard CG-1 kit simultaneously tests for Carbon Monoxide (CO), Carbon Dioxide (CO₂), Water Vapor (H₂O), and Oil Mist. An optional Deluxe version also tests Oxygen concentration."
      },
      {
        "question": "Does the CG-1 require any batteries or electrical supply?",
        "answer": "No. The CG-1 is completely pneumatic and mechanical. It relies directly on the air pressure from the compressor or cylinder, making it intrinsically safe in hazardous and offshore environments."
      },
      {
        "question": "Which standards does the CG-1 comply with?",
        "answer": "It complies with CGA Grade D and Grade E breathing air requirements, OSHA regulations, NFPA 1500 standards for firefighters, and the European EN 12021 breathing air standard."
      },
      {
        "question": "How long does a complete air test take?",
        "answer": "Because all 4 tubes sample at the same time, the entire test is completed in the time it takes the longest tube (oil mist at 25 minutes, or CO/CO₂/H₂O in under 4 minutes)."
      },
      {
        "question": "How are the test results read and interpreted?",
        "answer": "The tubes feature direct-reading colorimetric scales. The length of the color stain corresponds directly to the contaminant concentration, allowing immediate on-site pass/fail verification."
      }
    ]
  },
  {
    "slug": "toxic-gas-detection-kit-tg1",
    "name": "Toxic gas detection kit TG-1",
    "model": "GASTEC Toxic Gas Detection Kit TG-1",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Toxic Gas Detection Kit TG-1",
    "images": [
      "/images/gastec-products/toxic-gas-detection-kit-tg1.png"
    ],
    "overviewTitle": "Rapid. Broad-Spectrum.\nUnknown Hazard Identification.",
    "overviewDescription": "The GASTEC TG-1 Toxic Gas Detection Kit is designed for first responders, fire investigators, defense personnel, and industrial hygiene teams who must identify unknown chemical releases immediately. Equipped with 12 specialized detector tubes and a precision manual sampling pump in a durable field briefcase, it provides rapid qualitative identification and quantitative measurement of critical toxic industrial chemicals in 1 to 4 minutes with zero warm-up time.",
    "statCircles": [
      {
        "value": "12",
        "label": "Specialized Detector Tubes Included"
      },
      {
        "value": "1–4 min",
        "label": "Rapid On-Site Identification"
      },
      {
        "value": "0",
        "label": "Calibration or Batteries Required"
      },
      {
        "value": "HazMat",
        "label": "First Responder & Fire Certified"
      }
    ],
    "highlights": [
      {
        "title": "12 Specialized Detector Tubes",
        "description": "Covers inorganic gases, acid vapors, organic solvents, and toxic combustion byproducts."
      },
      {
        "title": "Immediate Response (Zero Warm-Up)",
        "description": "Ready for deployment the moment responders arrive on scene—no calibration or power needed."
      },
      {
        "title": "Systematic Decision Logic",
        "description": "Includes intuitive qualitative classification flowcharts for rapid hazard determination."
      },
      {
        "title": "Precision Manual Pump Included",
        "description": "Equipped with the flagship GASTEC GV-100S pump with integrated ceramic tube tip breaker."
      },
      {
        "title": "Rugged All-Weather Case",
        "description": "Shockproof carrying briefcase organizes all tubes, pump, accessories, and charts securely."
      },
      {
        "title": "Intrinsically Safe Operation",
        "description": "100% mechanical and pneumatic design safe for use in combustible atmospheres."
      }
    ],
    "diagramTitle": "Rapid Deployment.\nEngineered for Emergency Toxic Assessment.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Select Preliminary Tube",
        "description": "Follow the rapid TG-1 triage logic chart to select the primary broad-spectrum screening tube."
      },
      {
        "num": "02",
        "title": "Take Manual Sample",
        "description": "Insert the tube into the GV-100S pump, pull the handle to draw 50mL or 100mL air sample, and wait for indicator."
      },
      {
        "num": "03",
        "title": "Identify & Quantify",
        "description": "Observe color change against chart to identify chemical class, then confirm concentration with specific tube."
      },
      {
        "num": "04",
        "title": "Flagship GV-100S Pump",
        "description": "Patented leak-free piston delivers precise 100mL sample volume with mechanical finish indicator."
      },
      {
        "num": "05",
        "title": "Logical Chemical Tree",
        "description": "Enables non-specialist personnel to narrow down unknown toxic clouds quickly and safely."
      },
      {
        "num": "06",
        "title": "Direct Reading Calibration",
        "description": "Clearly printed scales provide unambiguous numeric concentration values on the spot."
      }
    ],
    "benefitCards": [
      {
        "title": "Emergency HazMat Response",
        "description": "Provides rapid identification of unknown spills and chemical clouds when seconds count."
      },
      {
        "title": "Fire Scene Investigation",
        "description": "Monitors CO, HCN, HCl, and phosgene combustion byproducts post-incident before respiratory removal."
      },
      {
        "title": "Chemical Plants & Refineries",
        "description": "Supports emergency containment teams in investigating unexpected process leaks and odors."
      },
      {
        "title": "Defense & Border Security",
        "description": "Supplies military and customs officers with portable, battery-free toxic hazard detection."
      },
      {
        "title": "Port & Customs Inspections",
        "description": "Checks freight containers and cargo vessels for hazardous fumigant and chemical off-gassing."
      },
      {
        "title": "Confined Space Entry Triage",
        "description": "Pre-screens unknown storage tanks, manholes, and underground vaults prior to worker entry."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Engineered performance figures for the GASTEC TG-1 Emergency Toxic Gas Detection Kit.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "1–4 Minutes",
        "description": "total time required to obtain definitive qualitative and quantitative identification"
      },
      {
        "badge": "Did you know?",
        "value": "12 Tubes",
        "description": "dedicated tube types covering acid gases, basic vapors, organics, and toxic hydrides"
      },
      {
        "badge": "Did you know?",
        "value": "Zero Batteries",
        "description": "purely mechanical operation means the kit can sit in storage ready for instant action"
      }
    ],
    "specsTableTitle": "GASTEC TG-1 Technical Specifications",
    "specsTableSubtitle": "System components, tube inventory, and physical dimensions of the complete kit.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC TG-1 Toxic Gas Detection Kit"
      },
      {
        "parameter": "Included Sampling Pump",
        "value": "GV-100S manual piston pump (with ceramic tip breaker)"
      },
      {
        "parameter": "Number of Tube Types",
        "value": "12 specialized detector tube types"
      },
      {
        "parameter": "Target Chemical Classes",
        "value": "Acid gases, Ammonia, Amines, Cyanides, CO, H₂S, Halogens, Solvents"
      },
      {
        "parameter": "Measurement Principle",
        "value": "Colorimetric chemical reaction with direct-reading scale"
      },
      {
        "parameter": "Response Time",
        "value": "1 to 4 minutes depending on tube type"
      },
      {
        "parameter": "Power Requirements",
        "value": "None (intrinsically safe mechanical design)"
      },
      {
        "parameter": "Carrying Case",
        "value": "Hard-shell impact-resistant briefcase with custom foam interior"
      },
      {
        "parameter": "Standard Accessories",
        "value": "Tip breaker, rubber connector sleeves, flowchart guide, manual"
      }
    ],
    "faqs": [
      {
        "question": "What is the primary purpose of the GASTEC TG-1 kit?",
        "answer": "The TG-1 kit is designed for emergency situations where the identity of a toxic gas or chemical vapor is unknown. It provides a systematic method to screen, identify, and measure hazardous vapors on the spot."
      },
      {
        "question": "What gases can the TG-1 kit detect?",
        "answer": "The 12 included tube varieties cover broad categories including acid gases (HCl, SO₂, Cl₂), alkaline vapors (ammonia, amines), carbon monoxide, hydrogen sulfide, hydrogen cyanide, organic solvent vapors, and phosgene."
      },
      {
        "question": "How does the identification flowchart work?",
        "answer": "The kit comes with a logical flowchart that directs the user to test with specific multi-gas screening tubes first. Depending on the color change observed, the flowchart guides the user to the exact confirmatory tube."
      },
      {
        "question": "Does the kit have an expiration date?",
        "answer": "The pump and briefcase have indefinite shelf lives. GASTEC detector tubes carry expiration dates (typically 2 to 3 years from manufacture) stamped clearly on each box and can be individually replenished."
      },
      {
        "question": "Can this kit be used in explosive atmospheres?",
        "answer": "Yes. The TG-1 kit uses the manual GV-100S pump and glass detector tubes with zero electronic or spark-producing elements, making it safe for use in ATEX/explosive zones."
      }
    ]
  },
  {
    "slug": "automatic-air-sampling-pump-gsp501ft",
    "name": "Automatic Air Sampling Pump GSP-501FT",
    "model": "GASTEC Automatic Air Sampling Pump GSP-501FT",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Automatic Air Sampling Pump GSP-501FT",
    "images": [
      "/images/gastec-products/automatic-air-sampling-pump-gsp501ft.png"
    ],
    "overviewTitle": "Automated. Constant Flow.\nPersonal & Area Air Sampling.",
    "overviewDescription": "The GASTEC GSP-501FT is an advanced personal and area automatic air sampling pump engineered for accurate workplace air monitoring. Equipped with real-time mass flow rate control and automatic suction pressure compensation, it maintains a strictly constant flow rate through GASTEC detector tubes and charcoal/sorbent tubes regardless of filter load or temperature fluctuations.",
    "statCircles": [
      {
        "value": "50–500",
        "label": "mL/min Precision Flow Rate"
      },
      {
        "value": "±5%",
        "label": "Instantaneous Flow Accuracy"
      },
      {
        "value": "30 hrs",
        "label": "Max Timer Sampling Duration"
      },
      {
        "value": "Dual",
        "label": "Timer & Volume Sampling Modes"
      }
    ],
    "highlights": [
      {
        "title": "Real-Time Constant Flow Control",
        "description": "Internal mass flow sensor actively compensates for pressure drops across sampling media."
      },
      {
        "title": "Dual Operating Modes",
        "description": "Operates in Timer Mode (1 min to 30 hours) and Volume Mode (0.010 to 900 L) with auto-shutoff."
      },
      {
        "title": "Backlit Digital LCD",
        "description": "Shows real-time flow rate, elapsed time, accumulated volume, and battery status at a glance."
      },
      {
        "title": "Program Memory Storage",
        "description": "Stores up to 5 custom sampling programs for repeatable multi-cycle testing workflows."
      },
      {
        "title": "Compact, Clip-On Build",
        "description": "Ultra-lightweight design clips securely to a technician's belt or lapel for personal exposure monitoring."
      },
      {
        "title": "Long-Life Battery Performance",
        "description": "Operates on standard rechargeable or alkaline AA batteries with extended runtimes."
      }
    ],
    "diagramTitle": "Effortless Operation.\nEngineered for Continuous Precision Sampling.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Mount Sampling Tube",
        "description": "Insert GASTEC detector tube or sorbent tube into the protective rubber holder connected to pump inlet."
      },
      {
        "num": "02",
        "title": "Select Flow & Duration",
        "description": "Use intuitive digital push buttons to choose your target flow rate (50–500 mL/min) and timer/volume target."
      },
      {
        "num": "03",
        "title": "Start & Auto-Stop",
        "description": "Press Start; the pump runs with active flow regulation and automatically powers down once the target is reached."
      },
      {
        "num": "04",
        "title": "Micro-Diaphragm Core",
        "description": "High-efficiency diaphragm pump mechanism generates smooth, non-pulsing vacuum suction."
      },
      {
        "num": "05",
        "title": "Automatic Flow Compensation",
        "description": "Microprocessor adjusts motor voltage dynamically to counter pressure resistance increases during sampling."
      },
      {
        "num": "06",
        "title": "Integrated Volume Totalizer",
        "description": "Accurately calculates total sampled air liters to support immediate ppm or mg/m³ compliance calculations."
      }
    ],
    "benefitCards": [
      {
        "title": "Occupational Hygiene & TWA Monitoring",
        "description": "Conducts 8-hour Time-Weighted Average personal exposure monitoring on workers in chemical plants."
      },
      {
        "title": "Pharmaceutical Cleanrooms",
        "description": "Performs low-volume, continuous sampling for trace solvent vapors and formaldehyde sterilants."
      },
      {
        "title": "Welding Fume & Metal Vapor Studies",
        "description": "Pairs with filter cassettes and sorbent tubes to measure hazardous airborne metal fumes."
      },
      {
        "title": "Indoor Air Quality (IAQ) Audits",
        "description": "Evaluates commercial buildings and schools for VOCs, formaldehyde, and chemical outgassing."
      },
      {
        "title": "Fumigation Residuals in Warehouses",
        "description": "Samples low-concentration phosphine and methyl bromide in grain silos and storage facilities."
      },
      {
        "title": "Laboratory Chemical Hood Verification",
        "description": "Tests containment and air capture efficiency across research and analytical chemical hoods."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Engineered accuracy figures for the GASTEC GSP-501FT Automatic Personal Air Sampler.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "±5% Accuracy",
        "description": "instantaneous flow rate precision maintained across 50 to 500 mL/min range"
      },
      {
        "badge": "Did you know?",
        "value": "30 Hours",
        "description": "maximum continuous timer sampling capacity for extended multi-shift exposure assessments"
      },
      {
        "badge": "Did you know?",
        "value": "5 Presets",
        "description": "on-board program memories allow quick one-touch switching between standard sampling protocols"
      }
    ],
    "specsTableTitle": "GASTEC GSP-501FT Technical Specifications",
    "specsTableSubtitle": "Flow ranges, operating modes, battery life, and dimensional specifications.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC GSP-501FT Automatic Air Sampling Pump"
      },
      {
        "parameter": "Flow Rate Range",
        "value": "50 to 500 mL/min (instantaneous settable)"
      },
      {
        "parameter": "Flow Accuracy",
        "value": "±5% of set flow rate"
      },
      {
        "parameter": "Operating Modes",
        "value": "Timer Mode (1 min–30 hrs) / Volume Mode (0.010–900 L)"
      },
      {
        "parameter": "Display",
        "value": "LCD digital with backlight (Flow rate, accumulated volume, time)"
      },
      {
        "parameter": "Pump Type",
        "value": "High-efficiency micro-diaphragm with mass flow sensor"
      },
      {
        "parameter": "Power Source",
        "value": "2 × AA alkaline or Ni-MH rechargeable batteries"
      },
      {
        "parameter": "Dimensions",
        "value": "Approx. 80 (W) × 140 (H) × 53 (D) mm"
      },
      {
        "parameter": "Weight",
        "value": "Approx. 300 g (including batteries)"
      },
      {
        "parameter": "Included Accessories",
        "value": "Tube holder, carrying case, batteries, instruction manual"
      }
    ],
    "faqs": [
      {
        "question": "What media can be used with the GSP-501FT pump?",
        "answer": "The GSP-501FT is compatible with GASTEC direct-reading detector tubes (short-term and long-term), active charcoal sorbent tubes, silica gel tubes, and standard sampling cassettes."
      },
      {
        "question": "How does the constant flow rate control work?",
        "answer": "The pump contains a precision electronic mass flow sensor. If resistance increases in the sampling tube, the microprocessor automatically adjusts motor speed to keep the flow rate exactly at the set value."
      },
      {
        "question": "Can it be worn by workers on duty?",
        "answer": "Yes. Weighing only 300 grams with a secure belt clip and quiet operation, it is specifically designed for personal breathing zone air sampling without obstructing workers."
      },
      {
        "question": "How long do the batteries last?",
        "answer": "Depending on the selected flow rate and back-pressure, a fresh set of high-capacity AA batteries provides up to 10 to 12 hours of continuous sampling."
      },
      {
        "question": "What happens if the flow gets completely blocked?",
        "answer": "The GSP-501FT features an automatic error detection system. If the tubing is kinked or completely blocked, an alarm sounds and the error icon flashes on the LCD display."
      }
    ]
  },
  {
    "slug": "permeater-pd1c",
    "name": "Permeater PD-1C",
    "model": "GASTEC Permeater PD-1C Standard Gas Generator",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Generator Solutions",
    "heroBannerTitle": "GASTEC Permeater PD-1C Gas Generator",
    "images": [
      "/images/gastec-products/permeater-pd1c.webp"
    ],
    "overviewTitle": "Continuous. Stable.\nPrecision Trace Gas Generation.",
    "overviewDescription": "The GASTEC Permeater PD-1C is a laboratory-grade standard gas generation instrument engineered for sensor calibration, gas analyzer verification, and environmental research. Using temperature-controlled Teflon permeation tubes and diffusion tubes, the PD-1C delivers a steady, reproducible stream of ultra-low concentration span gas using standard air or nitrogen, eliminating the costly shelf-life and handling hazards of compressed calibration cylinders.",
    "statCircles": [
      {
        "value": "±0.15°C",
        "label": "Temp Control Precision"
      },
      {
        "value": "0.2–10 L/min",
        "label": "Dilution Flow Rate"
      },
      {
        "value": "10 Tubes",
        "label": "Max Chamber Capacity"
      },
      {
        "value": "ppb–ppm",
        "label": "Dynamic Range"
      }
    ],
    "highlights": [
      {
        "title": "Continuous Stable Gas Output",
        "description": "Maintains uninterrupted calibration gas delivery with steady concentration over days and weeks."
      },
      {
        "title": "Wide Dynamic Concentration Control",
        "description": "Generates trace concentrations from parts-per-billion (ppb) to parts-per-million (ppm) with ease."
      },
      {
        "title": "Rigorous Physical Traceability",
        "description": "Concentration is verified directly from gravimetric tube weight loss and mass dilution flow rates."
      },
      {
        "title": "Dual Generation Technologies",
        "description": "Supports both Teflon permeation tubes (for gases/liquids under vapor pressure) and diffusion tubes (for volatile solvents)."
      },
      {
        "title": "Precise Temperature Chamber",
        "description": "Integrated heating water bath maintains constant internal temperature to within ±0.15°C."
      },
      {
        "title": "Touchscreen Flow Calculation",
        "description": "Digital user interface assists with dilution calculations, heating controls, and flow parameters."
      }
    ],
    "diagramTitle": "Continuous Diffusion Principle.\nEngineered for Calibration Precision.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Filling & Temperature Setup",
        "description": "Fill diffusion tube with pure reagent liquid using syringe and place in constant-temperature chamber."
      },
      {
        "num": "02",
        "title": "Controlled Steady Diffusion",
        "description": "Liquid evaporates and diffuses at a constant, highly predictable rate governed by tube physical geometry."
      },
      {
        "num": "03",
        "title": "Continuous Calibration Stream",
        "description": "A metered flow of dilution carrier gas (air or nitrogen) sweeps over the tube, producing stable span gas."
      },
      {
        "num": "04",
        "title": "Thermal Regulated Core",
        "description": "High-precision heating controller eliminates ambient temperature fluctuations from affecting vapor rates."
      },
      {
        "num": "05",
        "title": "Mass Flow Controller",
        "description": "Built-in mass flow meters guarantee precise 0.2 to 10 L/min dilution ratios."
      },
      {
        "num": "06",
        "title": "Universal Multi-Gas Support",
        "description": "Generate SO₂, NO₂, Cl₂, Benzene, Toluene, H₂S, and hundreds of custom organic/inorganic gases."
      }
    ],
    "benefitCards": [
      {
        "title": "Gas Detector Span Calibration",
        "description": "Calibrates fixed and portable gas detectors with fresh, non-degraded trace reactive gases."
      },
      {
        "title": "Gas Chromatography & Analytical R&D",
        "description": "Supplies reliable multi-point calibration standards for GC-MS, FTIR, and photoacoustic spectrometers."
      },
      {
        "title": "Continuous Ambient Air Stations",
        "description": "Performs daily automated span checks on governmental ambient air quality monitoring stations."
      },
      {
        "title": "Odor & Semiconductor Cleanrooms",
        "description": "Generates sub-ppm levels of volatile odor compounds and corrosive wafer fab cleanroom contaminants."
      },
      {
        "title": "Toxic Gas Sensor Testing",
        "description": "Evaluates sensor response time, cross-sensitivity, and long-term sensor drift under controlled flows."
      },
      {
        "title": "Industrial Hygiene Equipment Audits",
        "description": "Validates colorimetric detector tubes and passive dosimeter badges against certified standard gas."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Laboratory engineering specifications for the GASTEC PD-1C Permeater Gas Generator.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "±0.15°C",
        "description": "temperature control precision ensures consistent vapor diffusion rates around the clock"
      },
      {
        "badge": "Did you know?",
        "value": "10 Tubes",
        "description": "maximum internal chamber capacity allows multi-component calibration gas blending"
      },
      {
        "badge": "Did you know?",
        "value": "Zero Waste",
        "description": "eliminates the short expiration dates and disposal hazards of high-pressure span gas cylinders"
      }
    ],
    "specsTableTitle": "GASTEC Permeater PD-1C Technical Specifications",
    "specsTableSubtitle": "Dilution flow parameters, chamber capacities, electrical requirements, and physical dimensions.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC Permeater PD-1C Standard Gas Generator"
      },
      {
        "parameter": "Generation Methods",
        "value": "Teflon permeation tube & glass diffusion tube"
      },
      {
        "parameter": "Carrier / Dilution Gas",
        "value": "Nitrogen (N₂) or clean compressed air"
      },
      {
        "parameter": "Dilution Flow Rate Range",
        "value": "0.2 to 10 L/min"
      },
      {
        "parameter": "Flow Accuracy",
        "value": "±3.7% (1–10 L/min), ±7% (0.4–1 L/min), ±13.2% (0.2–0.4 L/min)"
      },
      {
        "parameter": "Temperature Control Range",
        "value": "(Room Temp + 5°C) to 50°C (Stability: ±0.15°C)"
      },
      {
        "parameter": "Tube Chamber Capacity",
        "value": "Standard tubes: 10 pcs / H-size: 5 pcs / Diffusion tubes: 4 pcs"
      },
      {
        "parameter": "Power Supply",
        "value": "100–240 V AC, 50/60 Hz (Power consumption: approx. 160 W)"
      },
      {
        "parameter": "Dimensions (W × H × D)",
        "value": "Approx. 250 × 340 × 315 mm"
      },
      {
        "parameter": "Weight",
        "value": "Approx. 14 kg (without water)"
      },
      {
        "parameter": "Compliance Standards",
        "value": "EN 61010-1, EN 61326-1, EN IEC 63000 (RoHS)"
      }
    ],
    "faqs": [
      {
        "question": "What is the GASTEC Permeater PD-1C used for?",
        "answer": "The GASTEC Permeater PD-1C is a laboratory-grade standard gas generation instrument engineered for sensor calibration, gas analyzer verification, and environmental research. Using temperature-controlled Teflon permeation tubes and diffusion tubes, the PD-1C delivers a steady, reproducible stream of ultra-low concentration span gas using standard air or nitrogen, eliminating the costly shelf-life and handling hazards of compressed calibration cylinders."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "dosimeter-tubes-twa",
    "name": "Dosimeter Tubes TWA",
    "model": "GASTEC Dosi-Tubes Direct-Reading Passive Dosimeter Tubes",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Detection Passive Monitoring",
    "heroBannerTitle": "GASTEC Dosi-Tubes Direct-Reading Passive Dosimeter Tubes",
    "images": [
      "/images/gastec-products/dosimeter-tubes-twa.png"
    ],
    "overviewTitle": "Passive. Wearable.\nDirect-Reading Workshift TWA Exposure.",
    "overviewDescription": "GASTEC Dosi-Tubes are direct-reading passive dosimeter tubes engineered to monitor personal Time-Weighted Average (TWA) worker exposure to hazardous gases and chemical vapors over 1 to 8-hour work shifts. Relying purely on natural molecular gaseous diffusion across a precision diffusion path, they require zero sampling pumps, electrical power, or expensive post-sampling laboratory chromatography.",
    "statCircles": [
      {
        "value": "0",
        "label": "Pumps or Batteries Needed"
      },
      {
        "value": "1–8 hrs",
        "label": "Full Workshift Exposure"
      },
      {
        "value": "Direct",
        "label": "Printed Scale Stain Reading"
      },
      {
        "value": "Zone 0",
        "label": "Intrinsically Safe Passive Body"
      }
    ],
    "highlights": [
      {
        "title": "Pure Passive Gaseous Diffusion",
        "description": "Gas molecules diffuse naturally into the tube at a constant rate governed by Fick's first law of diffusion."
      },
      {
        "title": "Zero Pump or Battery Expense",
        "description": "Eliminates pump calibration, charging docks, tubing snags, and motor noise completely."
      },
      {
        "title": "Direct-Reading Calibrated Scales",
        "description": "Tubes feature clear ppm-hour or direct ppm scales printed on the glass body for immediate reading."
      },
      {
        "title": "Full 8-Hour Workshift Protection",
        "description": "Continuously accumulates chemical exposure over normal 8-hour or extended 12-hour industrial shifts."
      },
      {
        "title": "Personal Breathing Zone Monitoring",
        "description": "Clips effortlessly to a worker's collar or shirt pocket via the dedicated Dositube lapel holder."
      },
      {
        "title": "ATEX Zone 0 Intrinsically Safe",
        "description": "Non-electrical glass construction is completely spark-free and safe in combustible atmospheres."
      }
    ],
    "diagramTitle": "Wear & Read.\n3 Steps to Personal Workplace Safety.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Snap Off Tube End",
        "description": "Use the included tip breaker to snap off only the intake scored tip of the Dosi-Tube to begin diffusion."
      },
      {
        "num": "02",
        "title": "Clip to Breathing Zone",
        "description": "Place the tube inside the GASTEC Dositube holder and clip it securely to the worker's collar or lapel."
      },
      {
        "num": "03",
        "title": "Read TWA Stain at Shift End",
        "description": "At the end of the shift, observe the color stain boundary on the printed scale and divide by total exposure hours."
      },
      {
        "num": "04",
        "title": "Precision Diffusion Path",
        "description": "Calibrated air column length provides an exact, reproducible molecular diffusion cross-section."
      },
      {
        "num": "05",
        "title": "Reagent Immobilization",
        "description": "High-purity chemical reagents react proportionally to create a sharp, distinct color demarcation line."
      },
      {
        "num": "06",
        "title": "Immediate On-Site Compliance",
        "description": "Safety officers can immediately verify if worker exposure remained below OSHA or ACGIH TLV limits."
      }
    ],
    "benefitCards": [
      {
        "title": "Chemical Manufacturing & Refineries",
        "description": "Measures worker 8-hour shift exposure to Ammonia, Hydrogen Sulfide, Sulfur Dioxide, and Chlorine."
      },
      {
        "title": "Industrial Spray Painting & Coating",
        "description": "Monitors personal exposure to volatile aromatic solvents such as Toluene, Xylene, and Acetone."
      },
      {
        "title": "Hospital Sterilization & Laboratories",
        "description": "Tracks worker exposure to toxic Ethylene Oxide, Formaldehyde, and anesthetic gas leakages."
      },
      {
        "title": "Automotive & Aerospace Workshops",
        "description": "Evaluates degreasing, solvent cleaning, and parts washing stations for organic vapor compliance."
      },
      {
        "title": "Agricultural Silos & Cold Storage",
        "description": "Monitors continuous worker exposure to ammonia refrigeration vapors and fumigation residues."
      },
      {
        "title": "Wastewater Treatment Plants",
        "description": "Verifies daily H₂S exposure levels for operations personnel working around wet wells and headworks."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Engineered advantages of GASTEC passive direct-reading dosimeter tubes.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "Zero Lab Fees",
        "description": "provides immediate on-site results without waiting days for analytical laboratory GC results"
      },
      {
        "badge": "Did you know?",
        "value": "1 to 8 Hours",
        "description": "flexible sampling exposure periods allow short-term task checks or full work-shift TWA logging"
      },
      {
        "badge": "Did you know?",
        "value": "Fick's Law",
        "description": "molecular diffusion physics guarantees strict linearity without pump mechanical variability"
      }
    ],
    "specsTableTitle": "GASTEC Dosi-Tubes Technical Specifications",
    "specsTableSubtitle": "Available gas types, measurement ranges, and operational guidelines.",
    "specifications": [
      {
        "parameter": "Product Family",
        "value": "GASTEC Dosi-Tube Series (Direct-Reading Passive Tubes)"
      },
      {
        "parameter": "Measurement Principle",
        "value": "Passive gaseous molecular diffusion with colorimetric reaction"
      },
      {
        "parameter": "Sampling Duration",
        "value": "1 to 8 hours (or extended 10–12 hour shifts)"
      },
      {
        "parameter": "Available Target Gases",
        "value": "Ammonia, CO, CO₂, Chlorine, Formaldehyde, H₂S, NO₂, SO₂, Toluene, Xylene, etc."
      },
      {
        "parameter": "Reading Scale",
        "value": "Direct ppm or ppm-hours printed directly on tube glass"
      },
      {
        "parameter": "Power & Pump Requirements",
        "value": "None (completely passive)"
      },
      {
        "parameter": "Packaging Quantity",
        "value": "10 tubes per box"
      },
      {
        "parameter": "Storage Conditions",
        "value": "Cool, dark place (refrigerated for select sensitive tube chemistries)"
      },
      {
        "parameter": "Applicable Holder",
        "value": "GASTEC Dositube Holder (No. 710)"
      }
    ],
    "faqs": [
      {
        "question": "How do GASTEC Dosi-Tubes work without a pump?",
        "answer": "They rely on natural gaseous diffusion according to Fick's law. Gaseous molecules in the ambient air enter the open end of the glass tube and migrate along the diffusion path at a constant, known rate, reacting with the colorimetric chemical reagent."
      },
      {
        "question": "How do I calculate the TWA concentration?",
        "answer": "Most Dosi-Tubes are calibrated in ppm-hours. You simply divide the scale reading at the stain end by the total number of hours the tube was worn. For example: a reading of 40 ppm-hours over an 8-hour shift equals an average exposure of 5 ppm."
      },
      {
        "question": "Where should the tube be placed on the worker?",
        "answer": "The tube should be placed in a GASTEC Dositube Holder and clipped to the worker's lapel, collar, or breast pocket within the 30-centimeter radius surrounding the mouth and nose (the breathing zone)."
      },
      {
        "question": "Can temperature or humidity affect the reading?",
        "answer": "GASTEC calibrates each tube batch with precise temperature correction tables included in every box instruction sheet, ensuring high accuracy across UAE ambient temperatures."
      },
      {
        "question": "Do Dosi-Tubes have a shelf life?",
        "answer": "Yes, like all chemical detector tubes, each box is stamped with an expiration date, typically 2 to 3 years from the date of manufacture when stored properly."
      }
    ]
  },
  {
    "slug": "gas-sampling-pump-gv100sgv100lsgv110s",
    "name": "Sampling Pump GV-100S",
    "model": "GASTEC Gas Sampling Pump GV-100S / GV-110S",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Detector Tube System",
    "heroBannerTitle": "GASTEC Gas Sampling Pump GV-100S / GV-110S",
    "images": [
      "/images/gastec-products/gas-sampling-pump-gv100s.webp"
    ],
    "overviewTitle": "Ergonomic. Leak-Proof.\nThe World Benchmark Sampling Pump.",
    "overviewDescription": "The GASTEC GV-100S and GV-110S manual gas sampling pumps are the worldwide benchmark for rapid on-site gas detection. Featuring an engineered contoured handle for effortless pulling, a patented vacuum flow completion indicator, and an integral ceramic tube tip breaker with internal glass shard collector, the GV series draws an exact 100 mL or 50 mL sample volume through GASTEC detector tubes every single time.",
    "statCircles": [
      {
        "value": "100 mL ± 1%",
        "label": "Stroke Accuracy"
      },
      {
        "value": "100 / 50 mL",
        "label": "Sample Volumes"
      },
      {
        "value": "Zero Spark",
        "label": "ATEX Zone 0 Safe"
      },
      {
        "value": "200+ Shards",
        "label": "Built-in Catcher"
      }
    ],
    "highlights": [
      {
        "title": "Exact 100 mL & 50 mL Stroke Volumes",
        "description": "Internal precision mechanical stop locks at half (50 mL) or full (100 mL) stroke position."
      },
      {
        "title": "Patented Vacuum Finish Indicator",
        "description": "Mechanical pop-up indicator visibly pops back in when the air sample draw is 100% complete."
      },
      {
        "title": "Built-in Ceramic Tip Cutter",
        "description": "Durable ceramic cutting edge cleanly scores and breaks tube ends with zero flying glass shards."
      },
      {
        "title": "Integrated Glass Shard Catcher",
        "description": "Broken glass tips fall safely into a clear internal reservoir that empties with a quick turn."
      },
      {
        "title": "Contoured Ergonomic Grip",
        "description": "Non-slip barrel and contoured pull handle minimize hand fatigue during repetitive field testing."
      },
      {
        "title": "Intrinsically Safe & Spark-Free",
        "description": "Completely non-electrical, non-metallic spark risk construction safe in ATEX Zone 0 environments."
      }
    ],
    "diagramTitle": "3 Simple Steps.\nEngineered for Fast, Repeatable Field Sampling.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Break Tube Tips",
        "description": "Insert both ends of the fresh GASTEC detector tube into the ceramic cutter hole and rotate 360° to cleanly snip."
      },
      {
        "num": "02",
        "title": "Align & Pull Handle",
        "description": "Insert tube into pump inlet facing directional arrow, align red index marks, and pull handle out until it locks."
      },
      {
        "num": "03",
        "title": "Verify Indicator & Read",
        "description": "Watch the white vacuum completion indicator at the rear of the handle; when it pops in, read color stain."
      },
      {
        "num": "04",
        "title": "Precision O-Ring Seal",
        "description": "Lubricated fluorocarbon elastomer seals guarantee a strict vacuum seal with zero leakage."
      },
      {
        "num": "05",
        "title": "Automatic Mechanical Lock",
        "description": "Spring-loaded locking pawl holds shaft firmly at 50 mL or 100 mL until released by 90° handle twist."
      },
      {
        "num": "06",
        "title": "Direct Visual Flow Check",
        "description": "Eliminates guesswork so technicians know exactly when the sample draw is completely finished."
      }
    ],
    "benefitCards": [
      {
        "title": "Confined Space Pre-Entry Testing",
        "description": "Checks sewers, storage tanks, and ballast tanks for O₂, CO, H₂S, and combustible hydrocarbons."
      },
      {
        "title": "Marine & Tanker Cargo Holds",
        "description": "Monitors toxic gas build-up and fumigant residuals prior to stevedore and inspection crew boarding."
      },
      {
        "title": "Oil & Gas Refineries",
        "description": "Conducts spot checks for sour gas leaks, VOC fugitive emissions, and pipeline flanges."
      },
      {
        "title": "Emergency HazMat & Fire Response",
        "description": "Pairs with GASTEC multi-gas and chemical warfare tubes for instant incident assessment."
      },
      {
        "title": "Occupational Hygiene & Factories",
        "description": "Measures worker exposure to solvent vapors, acid mists, and welding fumes."
      },
      {
        "title": "Environmental Soil & Water Headspace",
        "description": "Extracts air samples from soil boreholes and water bottles to detect contaminated groundwater."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Design metrics that make the GASTEC GV series the world's most popular gas sampling pump.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "100 mL ± 1%",
        "description": "precision volumetric stroke accuracy ensures absolute measurement reproducibility"
      },
      {
        "badge": "Did you know?",
        "value": "Zero Spark",
        "description": "intrinsically safe mechanical architecture safe for classified explosive atmospheres"
      },
      {
        "badge": "Did you know?",
        "value": "Built-in Catcher",
        "description": "holds over 200 glass tube shards safely inside before needing a quick emptying"
      }
    ],
    "specsTableTitle": "GASTEC GV-100S / GV-110S Technical Specifications",
    "specsTableSubtitle": "Volumetric stroke capacities, mechanical dimensions, and included maintenance accessories.",
    "specifications": [
      {
        "parameter": "Product Models",
        "value": "GV-100S (Standard) / GV-110S (With Stroke Counter) / GV-100LS"
      },
      {
        "parameter": "Sample Volumes",
        "value": "100 mL (Full stroke) / 50 mL (Half stroke)"
      },
      {
        "parameter": "Flow Completion Indicator",
        "value": "Patented visual vacuum indicator on handle rear"
      },
      {
        "parameter": "Tube Tip Cutter",
        "value": "High-hardness ceramic cutting ring with internal glass reservoir"
      },
      {
        "parameter": "Construction Materials",
        "value": "Lightweight, chemical-resistant ABS resin barrel with steel piston rod"
      },
      {
        "parameter": "Dimensions",
        "value": "Approx. 240 (L) × 45 (Dia.) mm (Extended length: approx. 370 mm)"
      },
      {
        "parameter": "Weight",
        "value": "Approx. 245 g"
      },
      {
        "parameter": "Maintenance Items Included",
        "value": "3 rubber inlet connector sleeves, lubricant grease, carrying case"
      },
      {
        "parameter": "Operating Temperature Range",
        "value": "-10°C to +50°C"
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between the GV-100S and GV-110S?",
        "answer": "The GV-110S includes an integrated mechanical stroke counter at the rear of the barrel that automatically counts each full stroke. This is especially convenient for tubes requiring multiple pump strokes."
      },
      {
        "question": "How do I know when the sampling stroke is finished?",
        "answer": "Watch the white indicator button at the end of the handle. While sampling, the vacuum pulls the button flat against the handle. Once all air has been drawn through the tube, the button pops back into view."
      },
      {
        "question": "How do I perform a half stroke (50 mL)?",
        "answer": "Pull the handle straight back without rotating until the shaft catches at the 50 mL half-stroke stop line. The locking pin will securely hold it at 50 mL."
      },
      {
        "question": "How is the leak test performed on the GV-100S?",
        "answer": "Insert an unbroken detector tube or sealing plug into the pump inlet, pull the handle to the full 100 mL position, and wait 1 minute. Release the handle; it should snap all the way back to zero, proving an airtight seal."
      },
      {
        "question": "What maintenance does the pump require?",
        "answer": "Regularly empty the broken glass reservoir and periodically apply a tiny dab of high-vacuum silicone grease to the piston O-ring (included in the carrying case)."
      }
    ]
  },
  {
    "slug": "351a-extension-hoses",
    "name": "Extension Hoses 351A",
    "model": "GASTEC 351A Extension Sampling Hoses",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC 351A Extension Sampling Hoses",
    "images": [
      "/images/gastec-products/351a-extension-hoses.png"
    ],
    "overviewTitle": "Deep Reach. Safe Remote.\nConfined Space Pre-Entry Sampling.",
    "overviewDescription": "The GASTEC 351A Extension Hose series enables operators to draw accurate gas samples from deep confined spaces—such as sewer manholes, chemical storage tanks, ship cargo holds, and underground utility vaults—without ever entering the hazardous environment. By mounting the GASTEC detector tube directly at the tip of the hose, the gas is measured in real time at the actual depth, completely eliminating line absorption and dead-volume lag.",
    "statCircles": [
      {
        "value": "5 / 10 / 30m",
        "label": "Standard Lengths"
      },
      {
        "value": "Confined",
        "label": "Pre-Entry Safe Sampling"
      },
      {
        "value": "Zero",
        "label": "Dead-Volume Distortion"
      },
      {
        "value": "Weighted",
        "label": "Brass Tip Depth Markers"
      }
    ],
    "highlights": [
      {
        "title": "Tube Mounted at the Sampling Tip",
        "description": "Detector tube is positioned at the remote intake end, eliminating hose wall gas adsorption errors."
      },
      {
        "title": "Multiple Available Lengths",
        "description": "Available in standard 5-meter (351A-5), 10-meter (351A-10), and 30-meter (351A-30) reels."
      },
      {
        "title": "Direct GV-100S Coupling",
        "description": "Equipped with a precision quick-connect adaptor that slots directly into the GV-100S pump inlet."
      },
      {
        "title": "Weighted Brass Protective Head",
        "description": "Heavy nosepiece keeps the line hanging vertically in turbulent drafts and protects the glass tube."
      },
      {
        "title": "Durable Fluoro-Elastomer Tubing",
        "description": "Non-kinking, oil-resistant, and chemically inert tubing withstands aggressive industrial fluids."
      },
      {
        "title": "Convenient Storage Spool Reel",
        "description": "Comes wound on a rugged handheld spool reel with carrying handle for rapid deployment and retrieval."
      }
    ],
    "diagramTitle": "Safe Remote Testing.\nSample Dangerous Confined Spaces from Above.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Mount Tube in Probe Tip",
        "description": "Break both tips of the detector tube and secure it firmly inside the weighted brass tip holder with arrow pointing toward hose."
      },
      {
        "num": "02",
        "title": "Lower to Target Depth",
        "description": "Unspool hose from reel and lower probe steadily into manhole or tank using the 1-meter increment depth markings."
      },
      {
        "num": "03",
        "title": "Draw Sample & Retrieve",
        "description": "Connect the pump to the top end, pull the handle, wait for indicator to pop in, then reel up probe and read tube stain."
      },
      {
        "num": "04",
        "title": "In-Situ Reaction Principle",
        "description": "Because the tube reacts at the bottom, zero gas volume is diluted or lost along the length of the hose."
      },
      {
        "num": "05",
        "title": "Airtight Quick Adaptor",
        "description": "Precision-machined connector creates a 100% airtight vacuum seal with the pump inlet sleeve."
      },
      {
        "num": "06",
        "title": "High Tensile Cord Integration",
        "description": "Reinforced internal tensile member prevents stretching or accidental line snapping under heavy pull."
      }
    ],
    "benefitCards": [
      {
        "title": "Municipal Sewer & Stormwater Vaults",
        "description": "Measures H₂S and explosive methane at water level before opening manhole covers and lowering workers."
      },
      {
        "title": "Petrochemical Storage Tanks",
        "description": "Checks hydrocarbon vapors, benzene, and oxygen deficiency at the bottom, middle, and top of fuel tanks."
      },
      {
        "title": "Marine Vessel Ballast & Cargo Tanks",
        "description": "Tests deep double-bottom tanks and holds from the weather deck through sounding pipes and ullage ports."
      },
      {
        "title": "Grain Silos & Agricultural Pits",
        "description": "Samples toxic fumigant residues (phosphine, methyl bromide) and carbon dioxide in deep grain storage bins."
      },
      {
        "title": "Underground Cable & Pipe Ducts",
        "description": "Ensures telecom and electric utility tunnels are free from toxic gas pockets before cable pulling."
      },
      {
        "title": "Wastewater Digesters & Wet Wells",
        "description": "Profiles gas layering and toxic vapor stratification safely without breathing apparatus or harnesses."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Technical advantages that ensure accurate remote gas readings with the 351A hose series.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "Zero Gas Lag",
        "description": "placing the tube at the remote tip eliminates sample adsorption on the internal hose wall"
      },
      {
        "badge": "Did you know?",
        "value": "Up to 30m",
        "description": "length configurations enable pre-entry atmospheric checks in the deepest industrial vessels"
      },
      {
        "badge": "Did you know?",
        "value": "1m Markers",
        "description": "graduated depth markers printed along the hose provide exact vertical location verification"
      }
    ],
    "specsTableTitle": "GASTEC 351A Extension Hose Technical Specifications",
    "specsTableSubtitle": "Available model lengths, materials, compatibility, and physical specifications.",
    "specifications": [
      {
        "parameter": "Product Family",
        "value": "GASTEC 351A Series Extension Sampling Hoses"
      },
      {
        "parameter": "Available Models",
        "value": "351A-5 (5 meters) / 351A-10 (10 meters) / 351A-30 (30 meters)"
      },
      {
        "parameter": "Compatible Sampling Pumps",
        "value": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "parameter": "Tubing Material",
        "value": "High-grade flexible fluoro-polymer / synthetic elastomer"
      },
      {
        "parameter": "Tip Construction",
        "value": "Heavy-duty weighted brass with internal silicone tube holder"
      },
      {
        "parameter": "Depth Markings",
        "value": "Printed white depth increments every 1 meter"
      },
      {
        "parameter": "Storage System",
        "value": "Lightweight, high-strength plastic reel with winding crank handle"
      },
      {
        "parameter": "Operating Temperature",
        "value": "-10°C to +50°C"
      }
    ],
    "faqs": [
      {
        "question": "Why is the detector tube inserted at the tip instead of at the pump?",
        "answer": "Mounting the tube at the remote end ensures the gas reacts immediately upon entering the probe. If the tube were at the pump, reactive gases (like H₂S or NH₃) would stick to the inside of a long hose, causing severe under-reading."
      },
      {
        "question": "Do I need to pull multiple pump strokes to clear the hose volume?",
        "answer": "No! Because the detector tube is located at the remote intake tip, the volume of air passing through the tube is determined strictly by the pump stroke volume (100 mL), regardless of hose length."
      },
      {
        "question": "Can the 351A hose be used for explosive gas testing?",
        "answer": "Yes. The hose is constructed with non-sparking brass hardware and anti-static materials, making it safe for use in ATEX explosive atmosphere inspections."
      },
      {
        "question": "How do I test the assembly for air leaks before use?",
        "answer": "Insert an unopened glass tube into the tip, connect the pump at the reel end, and pull a full stroke. If the pump handle returns completely after 1 minute, the entire hose line and seal are airtight."
      },
      {
        "question": "Can I connect two hoses together to reach greater depths?",
        "answer": "It is strongly recommended to use a single factory 30-meter hose (351A-30) rather than splicing shorter hoses, as extra connectors create potential vacuum leak points."
      }
    ]
  },
  {
    "slug": "fumigation-probe-380",
    "name": "Fumigation Probe 380",
    "model": "GASTEC Fumigation Probe 380 for Shipping Containers",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Fumigation Probe 380 for Shipping Containers",
    "images": [
      "/images/gastec-products/fumigation-probe-380.png"
    ],
    "overviewTitle": "Penetrating. Safe.\nCargo Container Fumigant Testing.",
    "overviewDescription": "The GASTEC Fumigation Probe 380 is a specialized sampling probe engineered for port authorities, customs officers, terminal stevedores, and cargo fumigators. It features a rigid, slender stainless steel needle tube designed to slip between the closed rubber door gaskets of shipping containers, allowing operators to measure residual phosphine, methyl bromide, and sulfuryl fluoride before opening the doors and exposing workers to lethal gas clouds.",
    "statCircles": [
      {
        "value": "Closed Door",
        "label": "Samples Through Gaskets"
      },
      {
        "value": "316 SS",
        "label": "Stainless Steel Body"
      },
      {
        "value": "PH₃ / CH₃Br",
        "label": "Fumigant Gas Testing"
      },
      {
        "value": "Zero Loss",
        "label": "Instant Probe Shaft Seal"
      }
    ],
    "highlights": [
      {
        "title": "Closed-Door Pre-Opening Sampling",
        "description": "Enables air testing from inside containers without breaking door seals or opening handles."
      },
      {
        "title": "Slender Stainless Steel Probe Needle",
        "description": "High-strength 316 stainless steel needle slides smoothly through tightly clamped rubber gasket seals."
      },
      {
        "title": "Direct Tube Holder Integration",
        "description": "Built-in elastomeric connector holds GASTEC detector tubes securely in line with the probe shaft."
      },
      {
        "title": "Ergonomic Push-Handle",
        "description": "Contoured grip handle allows steady insertion force through tough, aged container weather stripping."
      },
      {
        "title": "Compatible with GV-100S Pump",
        "description": "Couples directly to GASTEC GV-100S or GV-110S manual gas sampling pumps for instant spot measurements."
      },
      {
        "title": "Zero Atmospheric Dilution",
        "description": "Needle orifice geometry draws pure container headspace air without drawing in outside draft air."
      }
    ],
    "diagramTitle": "Fast Container Inspection.\nProtect Port Crews Before Doors Open.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Insert Detector Tube",
        "description": "Break tips of GASTEC Phosphine or Methyl Bromide tube and insert into probe rear rubber socket."
      },
      {
        "num": "02",
        "title": "Insert Through Door Gasket",
        "description": "Gently slide the slender stainless steel probe needle between the container's rubber door gaskets into interior headspace."
      },
      {
        "num": "03",
        "title": "Draw Sample with GV-100S",
        "description": "Attach sampling pump to tube end, pull handle to draw 100 mL sample, and read concentration directly on scale."
      },
      {
        "num": "04",
        "title": "Precision Side Intake Holes",
        "description": "Laser-drilled side ports prevent rubber gasket debris from plugging the tip during insertion."
      },
      {
        "num": "05",
        "title": "Gas-Tight Rubber Seal Collar",
        "description": "Ensures 100% vacuum seal between the needle shaft and the detector tube inlet."
      },
      {
        "num": "06",
        "title": "Life-Saving Safety Barrier",
        "description": "Prevents devastating accidental inhalation exposures when opening fumigated sea containers."
      }
    ],
    "benefitCards": [
      {
        "title": "Customs & Border Port Clearance",
        "description": "Enables border inspection officers to verify shipping container safety before physical cargo examinations."
      },
      {
        "title": "Port Stevedore & Warehouse Safety",
        "description": "Protects dockworkers and fork-truck operators from unexpected toxic fumigant releases during container devanning."
      },
      {
        "title": "Grain & Agricultural Import Checks",
        "description": "Verifies that phosphine gas used to fumigate wheat, corn, and rice cargo has dissipated to safe levels."
      },
      {
        "title": "Timber & Wood Pallet Inspections",
        "description": "Monitors methyl bromide concentrations applied for ISPM-15 quarantine pest compliance."
      },
      {
        "title": "Post-Fumigation Aeration Audits",
        "description": "Confirms whether ventilation fans have successfully cleared residual toxic gas from sealed chambers."
      },
      {
        "title": "Rail Freight & Intermodal Terminals",
        "description": "Conducts rapid spot checks on rail boxcars and intermodal reefers before yard handling."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Proven parameters engineered for maritime cargo and container fumigant screening.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "Zero Opening",
        "description": "allows atmospheric testing while container doors remain 100% locked and sealed"
      },
      {
        "badge": "Did you know?",
        "value": "316 Stainless",
        "description": "marine-grade alloy resists corrosive salt spray, high humidity, and aggressive fumigant vapors"
      },
      {
        "badge": "Did you know?",
        "value": "Side Ports",
        "description": "radial sampling intake ports eliminate coring and clogging from rubber gasket material"
      }
    ],
    "specsTableTitle": "GASTEC Fumigation Probe 380 Technical Specifications",
    "specsTableSubtitle": "Probe dimensions, material compositions, and pump compatibility.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC Fumigation Probe 380 (Part No. 380)"
      },
      {
        "parameter": "Compatible Gases",
        "value": "Phosphine (PH₃), Methyl Bromide (CH₃Br), Sulfuryl Fluoride (SO₂F₂), CO₂, HCN"
      },
      {
        "parameter": "Probe Needle Material",
        "value": "Marine-grade 316 Stainless Steel"
      },
      {
        "parameter": "Probe Length",
        "value": "Approx. 250 mm insertion length"
      },
      {
        "parameter": "Probe Outer Diameter",
        "value": "Approx. 4 mm (slender profile fits between rubber door gaskets)"
      },
      {
        "parameter": "Inlet Connection",
        "value": "Flexible chemical-resistant silicone sleeve for standard GASTEC detector tubes"
      },
      {
        "parameter": "Compatible Pumps",
        "value": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "parameter": "Included Accessories",
        "value": "Protective needle sheath, replacement connector sleeves, manual"
      }
    ],
    "faqs": [
      {
        "question": "How does the probe pass through the container door gasket?",
        "answer": "The probe has a slender 4 mm stainless steel shaft that slips between the flexible overlapping rubber gasket lips located at the joint between the two container doors without cutting or damaging the seal."
      },
      {
        "question": "Which fumigant gases can be tested?",
        "answer": "It can be used with any GASTEC detector tube suitable for container fumigation, including Phosphine (Tubes 7J, 7L, 7LA), Methyl Bromide (Tubes 136L, 136LA), and Carbon Dioxide (Tube 2LL)."
      },
      {
        "question": "Does inserting the probe damage the rubber door seal?",
        "answer": "No. The probe has a smooth, rounded tip with side intake holes that pushes gently past the rubber gasket without puncturing or tearing the elastomeric material."
      },
      {
        "question": "At what height on the container door should I insert the probe?",
        "answer": "For heavier-than-air gases (like Methyl Bromide), sampling near the lower third of the door is recommended. For lighter or evenly dispersed gases (like Phosphine), sampling at mid-height is standard."
      },
      {
        "question": "Can it be used on refrigerated reefers?",
        "answer": "Yes, the probe works on standard dry containers, high-cube containers, and insulated reefer box gaskets."
      }
    ]
  },
  {
    "slug": "pyrotec-pyrolyzer-860",
    "name": "Pyrotec Pyrolyzer 860",
    "model": "GASTEC Pyrotec Pyrolyzer 860 for Fluorocarbons & Fumigants",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Pyrotec Pyrolyzer 860 for Fluorocarbons & Fumigants",
    "images": [
      "/images/gastec-products/pyrotec-pyrolyzer-860.png"
    ],
    "overviewTitle": "Thermal Cleavage. Precise.\nDetect Inert Halocarbons On-Site.",
    "overviewDescription": "The GASTEC Pyrotec Pyrolyzer 860 is a portable, battery-powered thermal conversion instrument engineered to crack chemically inert halogenated hydrocarbons—such as chlorofluorocarbons (CFCs), hydrofluorocarbons (HFCs), anesthetic fluorinated gases, and sulfuryl fluoride—into reactive inorganic compounds. By thermally cracking the inert gas molecule right before it enters a GASTEC detector tube, it enables simple, direct-reading field measurement of gases that otherwise cannot be detected colorimetrically.",
    "statCircles": [
      {
        "value": "Thermal",
        "label": "Catalytic Pyrolysis"
      },
      {
        "value": "CFC / HFC",
        "label": "Halocarbons & Fumigants"
      },
      {
        "value": "Battery",
        "label": "Portable Field Operation"
      },
      {
        "value": "GV-100S",
        "label": "In-Line Pump Coupling"
      }
    ],
    "highlights": [
      {
        "title": "Catalytic Thermal Decomposition",
        "description": "Internal high-temperature heating element cleanly splits inert C-F and C-Cl molecular bonds."
      },
      {
        "title": "Battery-Powered Field Portability",
        "description": "Runs on standard dry-cell or rechargeable batteries for complete freedom across field sites."
      },
      {
        "title": "Rapid Heating Warm-Up",
        "description": "Reaches target catalytic pyrolysis temperature in approximately 2 minutes with LED ready indicator."
      },
      {
        "title": "Measures Difficult Halogenated Gases",
        "description": "Enables detector tube measurement for R-134a, R-22, R-123, Halon replacements, and Sulfuryl Fluoride."
      },
      {
        "title": "Direct In-Line Assembly",
        "description": "Mounts seamlessly between the air intake and the GASTEC GV-100S manual sampling pump."
      },
      {
        "title": "Heat-Shielded Safe Casing",
        "description": "Thermal insulation protects operator hands while maintaining concentrated internal filament heat."
      }
    ],
    "diagramTitle": "Thermal Cleavage Workflow.\nMaking the Undetectable Measurable.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Power On & Pre-Heat",
        "description": "Switch on the Pyrotec 860; wait approximately 2 minutes until the green Ready LED illuminates."
      },
      {
        "num": "02",
        "title": "Attach Tube & Pump",
        "description": "Connect the appropriate GASTEC detector tube to the Pyrotec outlet and connect the GV-100S pump to tube rear."
      },
      {
        "num": "03",
        "title": "Draw Sample & Read",
        "description": "Pull the pump handle; inert target vapor is drawn through the heater, pyrolyzed into reactive gas, and read on tube."
      },
      {
        "num": "04",
        "title": "Catalytic Quartz Chamber",
        "description": "Concentrates high thermal energy within a corrosion-resistant quartz glass pyrolyzing filament."
      },
      {
        "num": "05",
        "title": "Stoichiometric Conversion",
        "description": "Guarantees a highly consistent, reproducible conversion ratio for precise direct scale interpretation."
      },
      {
        "num": "06",
        "title": "In-Line Safety Filter",
        "description": "Integral thermal baffle cools the gas stream before it reaches the reagent bed to protect chemistry."
      }
    ],
    "benefitCards": [
      {
        "title": "Structural & Commodity Fumigation",
        "description": "Monitors Sulfuryl Fluoride (Vikane / ProFume) concentrations during termite and pest quarantine treatments."
      },
      {
        "title": "HVAC & Refrigeration Leak Audits",
        "description": "Locates and quantifies refrigerant gas leaks (R-134a, R-22, R-410A) in industrial chillers and cold stores."
      },
      {
        "title": "Fire Extinguishing Halon Alternatives",
        "description": "Tests total flooding fire suppression gaseous systems (HFC-227ea, FM-200, Novec 1230) post-discharge."
      },
      {
        "title": "Semiconductor Wafer Etching",
        "description": "Detects exhaust duct leakage of fluorinated greenhouse gases (CF₄, C₂F₆, SF₆) in fab cleanrooms."
      },
      {
        "title": "Hospital Operating Theaters",
        "description": "Measures waste anesthetic fluorinated gases (Sevoflurane, Isoflurane, Desflurane) in surgical suites."
      },
      {
        "title": "Chemical Recycling & Reclamation",
        "description": "Verifies purity and recovery efficiency of reclaimed fluorinated solvent drums."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Thermal performance benchmarks of the GASTEC Pyrotec Pyrolyzer 860.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "~2 Minutes",
        "description": "rapid electrical preheat time ensures minimal waiting when responding to field leaks"
      },
      {
        "badge": "Did you know?",
        "value": "99%+ Cleavage",
        "description": "catalytic heating element completely breaks ultra-stable fluorocarbon molecular bonds"
      },
      {
        "badge": "Did you know?",
        "value": "Battery Operated",
        "description": "completely cordless architecture allows technicians to climb catwalks and roofs freely"
      }
    ],
    "specsTableTitle": "GASTEC Pyrotec Pyrolyzer 860 Technical Specifications",
    "specsTableSubtitle": "Heating parameters, power supply, dimensions, and operational characteristics.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC Pyrotec Pyrolyzer 860 (Part No. 860)"
      },
      {
        "parameter": "Target Chemical Gases",
        "value": "CFCs, HCFCs, HFCs, Halogenated Hydrocarbons, Sulfuryl Fluoride (SO₂F₂)"
      },
      {
        "parameter": "Pyrolysis Principle",
        "value": "Catalytic thermal decomposition via internal filament"
      },
      {
        "parameter": "Warm-Up Time",
        "value": "Approx. 2 minutes"
      },
      {
        "parameter": "Operating Indicator",
        "value": "Power LED & Ready LED with low battery warning"
      },
      {
        "parameter": "Power Source",
        "value": "4 × AA alkaline dry-cell batteries (or Ni-MH rechargeable)"
      },
      {
        "parameter": "Battery Operating Time",
        "value": "Approx. 1.5 to 2 hours continuous operation"
      },
      {
        "parameter": "Dimensions",
        "value": "Approx. 150 (L) × 45 (W) × 90 (H) mm"
      },
      {
        "parameter": "Weight",
        "value": "Approx. 250 g (including batteries)"
      },
      {
        "parameter": "Compatible Pump",
        "value": "GASTEC GV-100S, GV-100LS, GV-110S"
      }
    ],
    "faqs": [
      {
        "question": "Why is a pyrolyzer needed for fluorocarbons?",
        "answer": "Fluorocarbons and sulfuryl fluoride are chemically inert and will not react with standard colorimetric indicator chemicals at room temperature. The Pyrotec 860 thermally cracks them into reactive HF or chlorine, which the detector tube measures instantly."
      },
      {
        "question": "How long does the unit take to heat up?",
        "answer": "It takes approximately two minutes from turning on the power switch until the green Ready LED turns on, signaling that the filament has reached the required catalytic temperature."
      },
      {
        "question": "Can the Pyrotec 860 burn the technician's hands?",
        "answer": "No. The heating filament is enclosed within an internal ceramic/quartz thermal insulator, while the outer plastic housing remains safe to hold during operation."
      },
      {
        "question": "Which detector tubes are used with the Pyrotec 860?",
        "answer": "GASTEC produces dedicated pyrolyzer detector tubes, such as Tube 51 (for chlorofluorocarbons) and Tube 231 (for sulfuryl fluoride)."
      },
      {
        "question": "What batteries does the Pyrotec 860 use?",
        "answer": "It operates on 4 standard AA alkaline batteries, easily replaceable in the field without special tools."
      }
    ]
  },
  {
    "slug": "extension-pole-350bp2",
    "name": "Extension Pole 350BP-2",
    "model": "GASTEC Extension Pole 350BP-2 Telescopic Fiberglass Sampler",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Extension Pole 350BP-2 Telescopic Fiberglass Sampler",
    "images": [
      "/images/gastec-products/extension-pole-350bp2.png"
    ],
    "overviewTitle": "High Reach. Ground Level.\nElevated Sampling Without Ladders.",
    "overviewDescription": "The GASTEC Extension Pole 350BP-2 is a heavy-duty, ultra-lightweight telescopic fiberglass sampling pole engineered to reach high ceilings, elevated ventilation ducts, industrial flue stacks, and overhead pipe flanges up to 2.8 meters high. Designed to position GASTEC detector tubes and sampling lines precisely at the emission source while the operator remains safely on the ground, it eliminates the fall hazards, permits, and costs of setting up ladders or scaffolding.",
    "statCircles": [
      {
        "value": "2.8 m",
        "label": "Max Telescopic Reach"
      },
      {
        "value": "Fiberglass",
        "label": "Light & Non-Conductive"
      },
      {
        "value": "No Scaffolding",
        "label": "Eliminates Ladder Risks"
      },
      {
        "value": "< 1.5 kg",
        "label": "Single-Operator Weight"
      }
    ],
    "highlights": [
      {
        "title": "2.8 Meter Telescopic Reach",
        "description": "Smooth multi-stage telescopic fiberglass sections extend and lock securely at any intermediate height."
      },
      {
        "title": "Non-Conductive Dielectric Construction",
        "description": "High-grade fiberglass composite protects operators near overhead electrical conduits and machinery."
      },
      {
        "title": "Zero Ladders or Scaffolding Required",
        "description": "Samples elevated gas emissions directly from ground level, dramatically improving site safety compliance."
      },
      {
        "title": "Secure Clamp-Lock Collars",
        "description": "Twist-lock cam collars hold extended sections rigid without slipping, bending, or wobbling."
      },
      {
        "title": "Dedicated Tube / Probe Tip Mount",
        "description": "Engineered tip fixture firmly holds the detector tube intake or sampling line at the target source."
      },
      {
        "title": "Compact Collapsible Transport",
        "description": "Collapses down to a compact carrying length that fits easily into standard vehicle trunks."
      }
    ],
    "diagramTitle": "Elevated Reach Workflow.\nGround-Level Safety for High-Level Sampling.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Mount Tube or Line",
        "description": "Attach the detector tube or remote sampling line securely into the pole head rubber clamping sleeve."
      },
      {
        "num": "02",
        "title": "Extend to Emission Source",
        "description": "Release the twist-lock collar collars, extend the fiberglass sections to the target duct height, and lock firmly."
      },
      {
        "num": "03",
        "title": "Draw Sample from Ground",
        "description": "Operate the sampling pump from the ground end; once the draw is complete, lower the pole to read the tube."
      },
      {
        "num": "04",
        "title": "Multi-Stage Rigidity",
        "description": "Precision fiberglass wall thickness prevents excessive pole flexing when fully extended horizontally or vertically."
      },
      {
        "num": "05",
        "title": "Chemical-Resistant Hardware",
        "description": "Anodized fittings and composite clamps withstand acid fumes and industrial atmospheric exposure."
      },
      {
        "num": "06",
        "title": "Quick-Connect Ground Adapter",
        "description": "Permits direct coupling of the GASTEC GV-100S pump or automated air sampler at the bottom end."
      }
    ],
    "benefitCards": [
      {
        "title": "Overhead HVAC Exhaust & Ductwork",
        "description": "Samples fumes, VOCs, and airflow contaminants directly at ceiling diffusers and exhaust hoods."
      },
      {
        "title": "Industrial Pipe Flanges & Valves",
        "description": "Reaches elevated pipe bridges and overhead chemical headers to check for hazardous fugitive emissions."
      },
      {
        "title": "Boiler Flues & Stack Breaches",
        "description": "Samples combustion gases (CO, CO₂, SO₂, NOₓ) through sampling ports located high above the boiler room floor."
      },
      {
        "title": "Warehouse Ceiling Gas Stratification",
        "description": "Profiles lighter-than-air toxic gas pockets (such as Ammonia or Methane) trapped under facility rooflines."
      },
      {
        "title": "Overhead Crane & Catwalk Audits",
        "description": "Tests air quality around hot manufacturing bays and metal smelting areas before maintenance crews ascend."
      },
      {
        "title": "Deep Pits & Manholes from Above",
        "description": "Can also be oriented vertically downward to position detector tubes inside drainage trenches and sumps."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Structural benchmarks of the GASTEC 350BP-2 Telescopic Extension Pole.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "2.8 Meters",
        "description": "full telescopic reach allows workers to sample ceiling ducts up to 4.5 meters high from ground"
      },
      {
        "badge": "Did you know?",
        "value": "Non-Conductive",
        "description": "fiberglass construction ensures electrical isolation near overhead factory lighting and wiring"
      },
      {
        "badge": "Did you know?",
        "value": "Zero Fall Risk",
        "description": "keeps workers firmly planted on the floor, eliminating working-at-height permits and ladder falls"
      }
    ],
    "specsTableTitle": "GASTEC Extension Pole 350BP-2 Technical Specifications",
    "specsTableSubtitle": "Telescopic lengths, construction materials, weight, and mechanical compatibility.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC Extension Pole 350BP-2 (Part No. 350BP-2)"
      },
      {
        "parameter": "Maximum Extended Length",
        "value": "Approx. 2.8 meters"
      },
      {
        "parameter": "Collapsed Storage Length",
        "value": "Approx. 1.0 meter"
      },
      {
        "parameter": "Pole Material",
        "value": "High-strength non-conductive dielectric fiberglass composite"
      },
      {
        "parameter": "Locking Mechanism",
        "value": "Ergonomic compression twist-lock collars"
      },
      {
        "parameter": "Total Weight",
        "value": "Approx. 1.3 kg (ultra-lightweight for single-operator use)"
      },
      {
        "parameter": "Compatible Sampling Media",
        "value": "Standard GASTEC detector tubes and remote sampling lines"
      },
      {
        "parameter": "Compatible Pumps",
        "value": "GASTEC GV-100S, GV-100LS, GV-110S, GSP-501FT"
      },
      {
        "parameter": "Carrying Case",
        "value": "Supplied with protective canvas shoulder strap travel bag"
      }
    ],
    "faqs": [
      {
        "question": "What is the maximum working height of the 350BP-2 pole?",
        "answer": "The pole extends to 2.8 meters. When held by an operator standing at ground level, it easily reaches sampling points located 4.5 meters (15 feet) above the floor."
      },
      {
        "question": "Is the pole safe to use near electrical equipment?",
        "answer": "Yes. The pole is manufactured from high-dielectric non-conductive fiberglass composite, reducing electrical hazard risks when working around overhead cables and industrial busbars."
      },
      {
        "question": "How is the detector tube read after sampling?",
        "answer": "After drawing the sample using the connected line and pump, the operator simply collapses the pole downward to inspect the stained detector tube at eye level."
      },
      {
        "question": "Can it be used to sample downward into deep trenches?",
        "answer": "Yes! The 350BP-2 can be pointed downward into open trenches, sumps, and basins just as easily as upward toward ceilings."
      },
      {
        "question": "Does the pole flex or bow when fully extended horizontally?",
        "answer": "The reinforced multi-ply fiberglass walls provide exceptional rigidity, keeping horizontal sag minimal during duct inspections."
      }
    ]
  },
  {
    "slug": "twin-tube-holder-gv500",
    "name": "Twin Tube Holder GV500",
    "model": "GASTEC Twin Tube Holder GV500 Dual Channel Protector",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Twin Tube Holder GV500 Dual Channel Protector",
    "images": [
      "/images/gastec-products/twin-tube-holder-gv500.png"
    ],
    "overviewTitle": "Rigid. Shockproof.\nProtect Twin-Tube Sampling Pairs.",
    "overviewDescription": "The GASTEC Twin Tube Holder GV500 is an engineered protective accessory designed for GASTEC twin-tube chemical detection systems. Certain chemical compounds (such as Vinyl Chloride, Nitric Acid, or specific Chlorinated Hydrocarbons) require a two-tube combination where the air first passes through a pre-treatment or drying tube before entering the primary indicator tube. The GV500 encases both fragile glass tubes in a shock-resistant cradle, preventing inter-tube buckling, air leaks, or accidental breakage during sampling.",
    "statCircles": [
      {
        "value": "Dual",
        "label": "Tube Pair Support"
      },
      {
        "value": "Shockproof",
        "label": "Elastomer Outer Armor"
      },
      {
        "value": "Series",
        "label": "Zero-Leak Coupling"
      },
      {
        "value": "Zero Spark",
        "label": "ATEX Zone 0 Safe"
      }
    ],
    "highlights": [
      {
        "title": "Rigid Dual-Tube Cradle",
        "description": "Securely locks both the pre-treatment and indicator tubes in perfect linear alignment."
      },
      {
        "title": "Airtight Silicone Inter-Tube Coupler",
        "description": "Precision-molded flexible connector creates a leak-proof bridge between the two tube ends."
      },
      {
        "title": "Shock-Absorbing Rubber Armor",
        "description": "Thick outer elastomer bumper cushions the glass tubes against dropped tools and heavy field knocks."
      },
      {
        "title": "Unobstructed Scale Inspection Windows",
        "description": "Dual elongated viewing slots allow complete visibility of reagent color stain lines at all times."
      },
      {
        "title": "Direct GV-100S Pump Coupling",
        "description": "Locks directly into the inlet of GASTEC manual sampling pumps (GV-100S / GV-110S) with zero play."
      },
      {
        "title": "Intrinsically Safe & Spark-Free",
        "description": "Manufactured with non-conductive, anti-static polymers safe in hazardous petrochemical environments."
      }
    ],
    "diagramTitle": "Twin-Tube Alignment.\nSecure Pre-Treatment for Critical Gas Detection.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Break Tube Tips",
        "description": "Break all 4 glass tips of the pre-treatment tube and reagent tube pair using the pump tip breaker."
      },
      {
        "num": "02",
        "title": "Connect with Rubber Sleeve",
        "description": "Join the two tubes in series using the airtight silicone connecting sleeve, observing directional airflow arrows."
      },
      {
        "num": "03",
        "title": "Encase in GV500 & Sample",
        "description": "Snap the connected tube pair into the GV500 cradle, attach to GV-100S pump, and perform normal sampling strokes."
      },
      {
        "num": "04",
        "title": "Linear Axis Stabilization",
        "description": "Prevents the flexible rubber joint from bending under vacuum tension, ensuring constant flow geometry."
      },
      {
        "num": "05",
        "title": "Reagent Layer Shielding",
        "description": "Provides 360-degree impact defense around delicate chemical conversion layers."
      },
      {
        "num": "06",
        "title": "Quick Release Thumb Latch",
        "description": "Allows rapid single-handed ejection of spent tube pairs when moving to the next sampling location."
      }
    ],
    "benefitCards": [
      {
        "title": "Vinyl Chloride & Polymer Production",
        "description": "Enables reliable two-stage sampling (Tube 131 series) to eliminate interfering chlorinated solvents."
      },
      {
        "title": "Nitric Acid & Nitrogen Dioxide Pairs",
        "description": "Uses pre-scrubber tubes to remove moisture and sulfur dioxide before measuring acid mists."
      },
      {
        "title": "Fumigant Analysis in Complex Cargo",
        "description": "Houses pre-filter tubes that scrub out moisture and heavy organic vapors during container testing."
      },
      {
        "title": "Combustion Flue Gas Interference Removal",
        "description": "Allows pre-cleansing of soot, particulates, and high humidity in industrial boiler exhaust tests."
      },
      {
        "title": "Petrochemical Aromatic Profiling",
        "description": "Separates Benzene from complex background aliphatic hydrocarbons using selective pre-treatment beds."
      },
      {
        "title": "Wastewater Treatment Plant Gas Audits",
        "description": "Protects dual-tube setups when analyzing trace sulfides in heavily saturated bio-gas streams."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Mechanical features that guarantee reliable multi-tube measurements.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "Zero Joint Bend",
        "description": "prevents flexible rubber connector kinking during pump stroke pulling suction"
      },
      {
        "badge": "Did you know?",
        "value": "100% Impact Proof",
        "description": "elastomer outer armor protects delicate glass tubes against sudden drops onto concrete floors"
      },
      {
        "badge": "Did you know?",
        "value": "Dual Window",
        "description": "elongated scale windows allow simultaneous observation of both pre-treatment and indicator tubes"
      }
    ],
    "specsTableTitle": "GASTEC Twin Tube Holder GV500 Technical Specifications",
    "specsTableSubtitle": "Compatibility, construction materials, and physical dimensions.",
    "specifications": [
      {
        "parameter": "Product Model",
        "value": "GASTEC Twin Tube Holder GV500 (Part No. GV500)"
      },
      {
        "parameter": "Compatible Tubes",
        "value": "All GASTEC Twin Tube series (two tubes connected in series)"
      },
      {
        "parameter": "Construction Material",
        "value": "High-impact chemical-resistant thermoplastic elastomer"
      },
      {
        "parameter": "Inter-Tube Connector",
        "value": "Precision medical-grade silicone airtight connecting sleeve"
      },
      {
        "parameter": "Compatible Pumps",
        "value": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "parameter": "Dimensions",
        "value": "Approx. 260 (L) × 28 (W) × 25 (H) mm"
      },
      {
        "parameter": "Weight",
        "value": "Approx. 65 g"
      },
      {
        "parameter": "Operating Temperature",
        "value": "-10°C to +50°C"
      }
    ],
    "faqs": [
      {
        "question": "What is a GASTEC twin tube?",
        "answer": "A twin tube consists of two separate glass tubes—a pre-treatment tube (which absorbs humidity or interfering gases) and an indicator tube (which produces the color stain). They are connected in series with a rubber sleeve before sampling."
      },
      {
        "question": "Why can't I just use the twin tube without the GV500 holder?",
        "answer": "While you can physically connect them with a rubber sleeve, the long assembly easily bends or snaps when you pull the pump handle. The GV500 keeps both tubes rigidly aligned and protected from breakage."
      },
      {
        "question": "How do I know which tube goes in front?",
        "answer": "Each tube has a printed directional arrow and is clearly marked as 'Pre-treatment tube' or 'Primary tube'. The pre-treatment tube always faces the air intake, and the primary tube connects to the pump."
      },
      {
        "question": "Is the GV500 reusable?",
        "answer": "Yes, the GV500 holder is completely reusable for years. Only the glass detector tubes and inter-tube sleeves are consumable items."
      },
      {
        "question": "Can I use the GV500 in flammable petrochemical areas?",
        "answer": "Yes. The holder is made of spark-resistant non-metallic materials, making it intrinsically safe for ATEX Zone 0 applications."
      }
    ]
  },
  {
    "slug": "gastec-flow-regulator",
    "name": "GASTEC Flow Regulator",
    "model": "GV Series (GV-100 / GV-110 / GV-200 / GV-210)",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Flow Regulator",
    "images": [
      "/images/gastec-products/gastec-flow-regulator-1.png"
    ],
    "overviewTitle": "Steady. Accurate.\nField-Ready.",
    "overviewDescription": "The GV Series Flow Regulators are engineered for field and laboratory calibration of gas detection instruments. Built for ease of use, they ensure calibration gas is dispensed at a steady, accurate rate. Available in both fixed flow and adjustable flow versions, they suit a wide range of applications including industrial hygiene, confined space monitoring, and environmental safety testing.",
    "statCircles": [
      {
        "value": "0.5–2.5",
        "label": "L/min Flow Range"
      },
      {
        "value": "2",
        "label": "Regulator Types"
      },
      {
        "value": "4",
        "label": "Models Available"
      },
      {
        "value": "100%",
        "label": "Leak-Free Connection"
      }
    ],
    "highlights": [
      {
        "title": "Lightweight & Portable",
        "description": "Easy to carry for field calibration work, wherever the job takes you."
      },
      {
        "title": "Fits Disposable Cylinders",
        "description": "Designed to connect directly to standard disposable calibration gas cylinders."
      },
      {
        "title": "Fixed or Variable Flow",
        "description": "Choose a fixed flow model for consistency or a variable model for flexible control."
      },
      {
        "title": "Stable Gas Delivery",
        "description": "Delivers calibration gas at a steady, accurate rate every time."
      },
      {
        "title": "Durable Build",
        "description": "Built to hold up under repeated field and lab use for a long service life."
      },
      {
        "title": "Wide Application Range",
        "description": "Suited for industrial hygiene, confined space monitoring, and environmental testing."
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt for Accurate Calibration.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Attach Regulator",
        "description": "Secure the regulator to the calibration gas cylinder valve, making sure the connection is tight and leak-free."
      },
      {
        "num": "02",
        "title": "Set Flow",
        "description": "For fixed-flow regulators, confirm the required flow rate. For variable models, adjust the knob to the desired flow within range."
      },
      {
        "num": "03",
        "title": "Begin Calibration",
        "description": "Connect the regulator outlet to your detector or sampling equipment, start gas flow, and proceed with calibration."
      },
      {
        "num": "04",
        "title": "Direct Cylinder Fit",
        "description": "Engineered with standard threading for direct, seamless connection to disposable calibration cylinders."
      },
      {
        "num": "05",
        "title": "Constant Flow Delivery",
        "description": "Precision internal orifices ensure non-fluctuating gas flow rate throughout your calibration procedure."
      },
      {
        "num": "06",
        "title": "Rugged Construction",
        "description": "High-integrity metal body provides long-lasting service in both laboratory benches and field kits."
      }
    ],
    "benefitCards": [
      {
        "title": "Lightweight & Portable",
        "description": "Easy to carry for field calibration work, wherever the job takes you."
      },
      {
        "title": "Fits Disposable Cylinders",
        "description": "Designed to connect directly to standard disposable calibration gas cylinders."
      },
      {
        "title": "Fixed or Variable Flow",
        "description": "Choose a fixed flow model for consistency or a variable model for flexible control."
      },
      {
        "title": "Stable Gas Delivery",
        "description": "Delivers calibration gas at a steady, accurate rate every time."
      },
      {
        "title": "Durable Build",
        "description": "Built to hold up under repeated field and lab use for a long service life."
      },
      {
        "title": "Wide Application Range",
        "description": "Suited for industrial hygiene, confined space monitoring, and environmental testing."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Engineered specifications for the GASTEC GV Series Flow Regulators, designed for precise gas delivery.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "0.5–2.5 L/min",
        "description": "flow range coverage across 4 dedicated fixed and variable models"
      },
      {
        "badge": "Did you know?",
        "value": "4 Models",
        "description": "fixed flow (GV-100, GV-110) and variable flow (GV-200, GV-210) options"
      },
      {
        "badge": "Did you know?",
        "value": "100%",
        "description": "leak-free connection tested for safe calibration of toxic & combustible gases"
      }
    ],
    "specsTableTitle": "GASTEC Flow Regulator Models & Specifications",
    "specsTableSubtitle": "Model configurations, flow types, and compatibility for the GASTEC GV Series Flow Regulators.",
    "specifications": [
      {
        "parameter": "Model GV-100",
        "value": "Fixed Flow — 0.5 L/min"
      },
      {
        "parameter": "Model GV-110",
        "value": "Fixed Flow — 1.0 L/min"
      },
      {
        "parameter": "Model GV-200",
        "value": "Variable Flow — 0.1 to 1.0 L/min"
      },
      {
        "parameter": "Model GV-210",
        "value": "Variable Flow — 0.2 to 2.5 L/min"
      },
      {
        "parameter": "Cylinder Compatibility",
        "value": "Standard disposable calibration gas cylinders"
      },
      {
        "parameter": "Flow Control Type",
        "value": "Fixed calibrated orifice / Variable precision needle valve"
      },
      {
        "parameter": "Connection Type",
        "value": "Direct cylinder valve connection (leak-free seal)"
      },
      {
        "parameter": "Application",
        "value": "Field and laboratory calibration of gas detection instruments"
      },
      {
        "parameter": "Construction",
        "value": "Durable, lightweight corrosion-resistant metal alloy"
      }
    ],
    "faqs": [
      {
        "question": "What is the GASTEC Flow Regulator used for?",
        "answer": "It is used to deliver calibration gas at a steady, controlled rate for field and laboratory calibration of gas detection instruments."
      },
      {
        "question": "What's the difference between fixed and variable flow models?",
        "answer": "Fixed flow regulators (GV-100, GV-110) deliver gas at one set rate, while variable flow models (GV-200, GV-210) let you adjust the flow rate within a specified range."
      },
      {
        "question": "What flow rates are available?",
        "answer": "Flow rates range from 0.5 L/min on the fixed GV-100 up to 0.2–2.5 L/min on the variable GV-210, covering a wide range of calibration needs."
      },
      {
        "question": "Is it compatible with any calibration gas cylinder?",
        "answer": "It is designed to fit standard disposable calibration gas cylinders, making it easy to set up without needing special adapters."
      },
      {
        "question": "Do I need training to use this regulator?",
        "answer": "No. It is built for simple, secure attachment and flow setting, making it easy to use in both field and lab settings without specialized training."
      }
    ]
  },
  {
    "slug": "pressure-regulator",
    "name": "Pressure Regulator",
    "model": "CG1 Series (CG1-21 / CG1-22 / CG1-23 / CG1-24)",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Pressure Regulator",
    "images": [
      "/images/gastec-products/pressure-regulator-1.png"
    ],
    "overviewTitle": "Stable. Precise.\nField-Tested.",
    "overviewDescription": "The CG1 Series Pressure Regulators are specifically developed to maintain stable gas flow during calibration. Designed for use with disposable calibration gas cylinders, these regulators ensure reliability, accuracy, and safety in test environments. Models are available for different flow control needs, fixed or variable, supporting applications in industrial hygiene, safety, and gas detection calibration.",
    "statCircles": [
      {
        "value": "0.5–2.5",
        "label": "L/min Flow Range"
      },
      {
        "value": "2",
        "label": "Flow Control Types"
      },
      {
        "value": "4",
        "label": "Models Available"
      },
      {
        "value": "100%",
        "label": "Stable Output Pressure"
      }
    ],
    "highlights": [
      {
        "title": "Built for Disposable Cylinders",
        "description": "Designed to connect directly to standard disposable calibration gas cylinders."
      },
      {
        "title": "Fixed or Variable Flow",
        "description": "Choose a fixed flow model for consistency or a variable model for flexible control."
      },
      {
        "title": "Stable Output Pressure",
        "description": "Maintains a steady pressure output, ensuring precise, repeatable calibration results."
      },
      {
        "title": "Lightweight & Durable",
        "description": "Built to hold up under repeated field or lab use without adding extra bulk."
      },
      {
        "title": "Reliable & Accurate",
        "description": "Engineered for consistent performance across demanding test environments."
      },
      {
        "title": "Wide Application Range",
        "description": "Suited for industrial hygiene, safety programs, and gas detection calibration."
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt for Pressure Control.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Attach Regulator",
        "description": "Secure the regulator to the calibration gas cylinder valve, making sure the connection is tight and leak-free."
      },
      {
        "num": "02",
        "title": "Set Flow",
        "description": "For fixed-flow regulators, confirm the required flow rate. For variable models, adjust the knob to the desired flow within range."
      },
      {
        "num": "03",
        "title": "Begin Calibration",
        "description": "Connect the regulator outlet to your detector or sampling equipment, start gas flow, and proceed with calibration."
      },
      {
        "num": "04",
        "title": "Pressure Equalization",
        "description": "Internal balancing diaphragm dampens pressure spikes, providing smooth gas delivery to sensors."
      },
      {
        "num": "05",
        "title": "Universal Cylinder Fit",
        "description": "Engineered to couple smoothly with standard disposable span gas bottles across GCC industries."
      },
      {
        "num": "06",
        "title": "Field-Tested Reliability",
        "description": "Robust brass alloy construction ensures repeatable performance in rigorous plant inspections."
      }
    ],
    "benefitCards": [
      {
        "title": "Built for Disposable Cylinders",
        "description": "Designed to connect directly to standard disposable calibration gas cylinders."
      },
      {
        "title": "Fixed or Variable Flow",
        "description": "Choose a fixed flow model for consistency or a variable model for flexible control."
      },
      {
        "title": "Stable Output Pressure",
        "description": "Maintains a steady pressure output, ensuring precise, repeatable calibration results."
      },
      {
        "title": "Lightweight & Durable",
        "description": "Built to hold up under repeated field or lab use without adding extra bulk."
      },
      {
        "title": "Reliable & Accurate",
        "description": "Engineered for consistent performance across demanding test environments."
      },
      {
        "title": "Wide Application Range",
        "description": "Suited for industrial hygiene, safety programs, and gas detection calibration."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Key performance numbers from the GASTEC CG1 Series Pressure Regulators, engineered for reliable calibration pressure.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "100%",
        "description": "stable output pressure maintained throughout cylinder lifetime"
      },
      {
        "badge": "Did you know?",
        "value": "4 Models",
        "description": "CG1-21, CG1-22 (fixed) & CG1-23, CG1-24 (variable) covering 0.1–2.5 L/min"
      },
      {
        "badge": "Did you know?",
        "value": "Direct Fit",
        "description": "connects seamlessly to standard disposable calibration gas cylinders"
      }
    ],
    "specsTableTitle": "GASTEC Pressure Regulator Models & Specifications",
    "specsTableSubtitle": "Model configurations, flow types, and compatibility for the GASTEC CG1 Series Pressure Regulators.",
    "specifications": [
      {
        "parameter": "Model CG1-21",
        "value": "Fixed Flow — 0.5 L/min"
      },
      {
        "parameter": "Model CG1-22",
        "value": "Fixed Flow — 1.0 L/min"
      },
      {
        "parameter": "Model CG1-23",
        "value": "Variable Flow — 0.1 to 1.0 L/min"
      },
      {
        "parameter": "Model CG1-24",
        "value": "Variable Flow — 0.2 to 2.5 L/min"
      },
      {
        "parameter": "Cylinder Compatibility",
        "value": "Standard disposable calibration gas cylinders"
      },
      {
        "parameter": "Pressure Regulation",
        "value": "Stable output pressure control throughout gas discharge"
      },
      {
        "parameter": "Flow Control Type",
        "value": "Fixed orifice / Variable needle control valve"
      },
      {
        "parameter": "Connection Type",
        "value": "Threaded direct valve attachment"
      },
      {
        "parameter": "Application",
        "value": "Industrial hygiene, safety programs, and gas detector calibration"
      }
    ],
    "faqs": [
      {
        "question": "What is the GASTEC Pressure Regulator used for?",
        "answer": "It is used to maintain stable gas flow and pressure during the calibration of gas detection instruments, ensuring accurate and repeatable results."
      },
      {
        "question": "What's the difference between fixed and variable flow models?",
        "answer": "Fixed flow regulators (CG1-21, CG1-22) deliver gas at one set rate, while variable flow models (CG1-23, CG1-24) let you adjust the flow rate within a specified range."
      },
      {
        "question": "What flow rates are available?",
        "answer": "Flow rates range from 0.5 L/min on the fixed CG1-21 up to 0.2–2.5 L/min on the variable CG1-24, covering a range of calibration needs."
      },
      {
        "question": "Is it compatible with any calibration gas cylinder?",
        "answer": "It is designed to work with standard disposable calibration gas cylinders, making setup simple without needing special adapters."
      },
      {
        "question": "How is this different from the GASTEC Flow Regulator?",
        "answer": "Both regulate gas delivery for calibration, but the Pressure Regulator (CG1 Series) focuses on maintaining stable output pressure, while the Flow Regulator (GV Series) is optimized specifically for flow rate control. Many users pair the two depending on their calibration setup."
      }
    ]
  },
  {
    "slug": "highprecision-flow-regulator",
    "name": "High-Precision Flow Regulator",
    "model": "GASTEC High-Precision Flow Meter CG1-13",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — High-Precision Flow Regulator",
    "images": [
      "/images/gastec-products/highprecision-flow-regulator-1.png"
    ],
    "overviewTitle": "Precise. Dual-Range.\nReliable.",
    "overviewDescription": "The GASTEC CG1-13 is a high-precision flow meter designed to accurately measure air flow rate during compressed breathing air testing. It works alongside the GASTEC Compressed Breathing Air Measurement Kit CG-1, which simultaneously checks for CO, CO2, water vapor, and oil mist in breathing air supplied from a cylinder or compressor. The CG1-13 comes with a rubber hose connection and covers two flow ranges for flexible, accurate sampling.",
    "statCircles": [
      {
        "value": "200 mL/min",
        "label": "Low Flow Range (FS)"
      },
      {
        "value": "5 L/min",
        "label": "High Flow Range (FS)"
      },
      {
        "value": "1",
        "label": "Rubber Hose Connection"
      },
      {
        "value": "CG-1",
        "label": "Compatible Kit"
      }
    ],
    "highlights": [
      {
        "title": "Dual Flow Ranges",
        "description": "Covers both 200 mL/min and 5 L/min ranges for flexible sampling needs."
      },
      {
        "title": "Designed for Breathing Air Testing",
        "description": "Built specifically to support accurate CG-1 breathing air quality checks."
      },
      {
        "title": "Simple Hose Connection",
        "description": "Connects easily via rubber hose for quick setup in the field."
      },
      {
        "title": "High-Precision Readings",
        "description": "Delivers accurate flow measurement to support reliable test results."
      },
      {
        "title": "Compact & Portable",
        "description": "Lightweight design makes it easy to include in your testing kit."
      },
      {
        "title": "Trusted GASTEC Quality",
        "description": "Backed by GASTEC's proven manufacturing standards for lab and field equipment."
      }
    ],
    "diagramTitle": "Simple to Connect.\nEngineered for Breathing Air Testing.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Connect",
        "description": "Attach the flow meter to your CG-1 breathing air measurement kit using the rubber hose connection."
      },
      {
        "num": "02",
        "title": "Select Range",
        "description": "Choose the appropriate flow range, 200 mL/min or 5 L/min, based on your testing requirement."
      },
      {
        "num": "03",
        "title": "Measure & Read",
        "description": "Begin airflow from the cylinder or compressor and read the flow rate directly off the meter to confirm sampling conditions."
      },
      {
        "num": "04",
        "title": "Calibrated Float Scale",
        "description": "Clear visual scale provides instant, precise flow verification without requiring electrical power."
      },
      {
        "num": "05",
        "title": "Airtight Hose Coupling",
        "description": "Durable rubber hose absorbs line vibration and ensures completely gas-tight connection to CG-1 manifold."
      },
      {
        "num": "06",
        "title": "CG-1 System Companion",
        "description": "Engineered specifically to accompany the CG-1 kit for measuring CO, CO2, moisture, and oil mist."
      }
    ],
    "benefitCards": [
      {
        "title": "Dual Flow Ranges",
        "description": "Covers both 200 mL/min and 5 L/min ranges for flexible sampling needs."
      },
      {
        "title": "Designed for Breathing Air Testing",
        "description": "Built specifically to support accurate CG-1 breathing air quality checks."
      },
      {
        "title": "Simple Hose Connection",
        "description": "Connects easily via rubber hose for quick setup in the field."
      },
      {
        "title": "High-Precision Readings",
        "description": "Delivers accurate flow measurement to support reliable test results."
      },
      {
        "title": "Compact & Portable",
        "description": "Lightweight design makes it easy to include in your testing kit."
      },
      {
        "title": "Trusted GASTEC Quality",
        "description": "Backed by GASTEC's proven manufacturing standards for lab and field equipment."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Engineered parameters and performance data of the GASTEC CG1-13 High-Precision Flow Meter.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "200 mL & 5 L",
        "description": "dual full scale flow ranges for low and high sampling rates"
      },
      {
        "badge": "Did you know?",
        "value": "CG-1 Kit",
        "description": "engineered companion for CO, CO2, moisture & oil mist testing"
      },
      {
        "badge": "Did you know?",
        "value": "100% Mechanical",
        "description": "operates intrinsically safe without any batteries or electricity"
      }
    ],
    "specsTableTitle": "GASTEC Flow Meter CG1-13 Specifications",
    "specsTableSubtitle": "Complete technical details for the GASTEC CG1-13 High-Precision Flow Meter.",
    "specifications": [
      {
        "parameter": "Product Name",
        "value": "Flow Meter CG1-13"
      },
      {
        "parameter": "Flow Range (Low)",
        "value": "FS 200 mL/min"
      },
      {
        "parameter": "Flow Range (High)",
        "value": "FS 5 L/min"
      },
      {
        "parameter": "Connection Type",
        "value": "Rubber hose"
      },
      {
        "parameter": "Compatible System",
        "value": "Compressed Breathing Air Measurement Kit CG-1"
      },
      {
        "parameter": "Measurement Method",
        "value": "Variable area rotameter with visual scale indicator"
      },
      {
        "parameter": "Power Requirements",
        "value": "None (intrinsically safe mechanical operation)"
      },
      {
        "parameter": "Target Media",
        "value": "Compressed breathing air from cylinders or compressors"
      },
      {
        "parameter": "Standards Compliance",
        "value": "Supports EN 12021 & CGA Grade D/E air verification"
      }
    ],
    "faqs": [
      {
        "question": "What is the GASTEC Flow Meter CG1-13 used for?",
        "answer": "It measures air flow rate during compressed breathing air testing, helping ensure the CG-1 kit draws air at the correct rate for accurate contaminant readings."
      },
      {
        "question": "What flow ranges does it support?",
        "answer": "It covers two ranges: 200 mL/min for lower flow needs and 5 L/min for higher flow sampling."
      },
      {
        "question": "Is it compatible with the CG-1 Compressed Breathing Air Measurement Kit?",
        "answer": "Yes. The CG1-13 is designed specifically to work alongside the CG-1 kit, which tests for CO, CO2, water vapor, and oil mist in breathing air."
      },
      {
        "question": "How does it connect to the testing setup?",
        "answer": "It connects via a rubber hose, allowing for quick and simple setup between the air source and the measurement kit."
      },
      {
        "question": "Do I need this flow meter separately, or does it come with the CG-1 kit?",
        "answer": "Availability may vary by kit configuration. Reach out to our team to confirm whether the CG1-13 is included with your CG-1 kit or needs to be ordered separately."
      }
    ]
  },
  {
    "slug": "adaptor-connector",
    "name": "Adaptor / Connector",
    "model": "CG1 Series (CG1-11 through CG1-17)",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Adaptor / Connector",
    "images": [
      "/images/gastec-products/adaptor-connector-1.png"
    ],
    "overviewTitle": "Compatible. Secure.\nHigh-Pressure Ready.",
    "overviewDescription": "These adaptors allow seamless connection between your calibration systems and gas cylinders or regulators. Models include CG1-11 through CG1-17, matching various interface standards (ISO12209, CGA346, CGA347) and rated for pressure conditions of up to 300 bar, supporting accurate and secure gas calibration setups.",
    "statCircles": [
      {
        "value": "300 bar",
        "label": "Max Pressure Rating"
      },
      {
        "value": "6",
        "label": "Adaptor Models"
      },
      {
        "value": "3",
        "label": "Interface Standards"
      },
      {
        "value": "100%",
        "label": "Gas-Tight Connection"
      }
    ],
    "highlights": [
      {
        "title": "Broad Interface Compatibility",
        "description": "Supports multiple standards, including ISO12209, CGA346, and CGA347."
      },
      {
        "title": "High-Pressure Rated",
        "description": "Built to handle pressure conditions of up to 300 bar for demanding setups."
      },
      {
        "title": "Precision Machined Build",
        "description": "Durable, precision construction ensures a secure, gas-tight fit every time."
      },
      {
        "title": "Simple Model Selection",
        "description": "Six models cover a wide range of cylinder and regulator combinations."
      },
      {
        "title": "Ideal for Compressed Air Setups",
        "description": "Purpose-built to support compressed air calibration systems."
      },
      {
        "title": "Reliable GASTEC Quality",
        "description": "Backed by GASTEC's trusted manufacturing standards for lab and field use."
      }
    ],
    "diagramTitle": "Simple to Connect.\nBuilt for High-Pressure Safety.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Select Adaptor",
        "description": "Identify which interface type matches your cylinder or regulator, then choose corresponding model."
      },
      {
        "num": "02",
        "title": "Connect Securely",
        "description": "Attach adaptor to calibration gas source and tighten gently with appropriate tools for a gas-tight fit. Check for leaks."
      },
      {
        "num": "03",
        "title": "Verify & Use",
        "description": "Once safely secured and verified leak-free, proceed with your calibration process."
      },
      {
        "num": "04",
        "title": "Up to 300 Bar Rating",
        "description": "High-strength materials withstand extreme pneumatic pressure in commercial and industrial air manifolds."
      },
      {
        "num": "05",
        "title": "Precision CNC Machining",
        "description": "Tight tolerance threading prevents thread galling and guarantees an airtight seal under load."
      },
      {
        "num": "06",
        "title": "Multi-Standard Conversion",
        "description": "Bridges ISO12209, CGA346, and CGA347 cylinder valves with standard calibration lines."
      }
    ],
    "benefitCards": [
      {
        "title": "Broad Interface Compatibility",
        "description": "Supports multiple standards, including ISO12209, CGA346, and CGA347."
      },
      {
        "title": "High-Pressure Rated",
        "description": "Built to handle pressure conditions of up to 300 bar for demanding setups."
      },
      {
        "title": "Precision Machined Build",
        "description": "Durable, precision construction ensures a secure, gas-tight fit every time."
      },
      {
        "title": "Simple Model Selection",
        "description": "Six models cover a wide range of cylinder and regulator combinations."
      },
      {
        "title": "Ideal for Compressed Air Setups",
        "description": "Purpose-built to support compressed air calibration systems."
      },
      {
        "title": "Reliable GASTEC Quality",
        "description": "Backed by GASTEC's trusted manufacturing standards for lab and field use."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Technical ratings and performance data for the GASTEC CG1 Series Adaptors.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "300 bar",
        "description": "maximum pressure rating on CG1-12 model for high-pressure cylinders"
      },
      {
        "badge": "Did you know?",
        "value": "6 Models",
        "description": "covering ISO12209, CGA346, and CGA347 male and female interfaces"
      },
      {
        "badge": "Did you know?",
        "value": "100%",
        "description": "gas-tight connection ensuring worker safety and accurate test feeds"
      }
    ],
    "specsTableTitle": "GASTEC Adaptor / Connector Models & Specifications",
    "specsTableSubtitle": "Connector interfaces, model configurations, and pressure ratings for the GASTEC CG1 Series Adaptors.",
    "specifications": [
      {
        "parameter": "Model CG1-11",
        "value": "ISO12209 Female → ISO12209 Female — 232 bar"
      },
      {
        "parameter": "Model CG1-12",
        "value": "ISO12209 Female → ISO12209 Female — 300 bar"
      },
      {
        "parameter": "Model CG1-14",
        "value": "CGA347 Female → ISO12209 Female — Standard"
      },
      {
        "parameter": "Model CG1-15",
        "value": "CGA347 Male → ISO12209 Female — Standard"
      },
      {
        "parameter": "Model CG1-16",
        "value": "CGA346 Female → ISO12209 Female — Standard"
      },
      {
        "parameter": "Model CG1-17",
        "value": "CGA346 Male → ISO12209 Female — Standard"
      },
      {
        "parameter": "Supported Standards",
        "value": "ISO 12209, CGA 346, CGA 347"
      },
      {
        "parameter": "Maximum Pressure",
        "value": "Up to 300 bar (4,350 PSI)"
      },
      {
        "parameter": "Material",
        "value": "High-grade corrosion-resistant brass / chrome plated alloy"
      },
      {
        "parameter": "Compatible System",
        "value": "GASTEC Compressed Breathing Air Measurement Kit CG-1 & Regulators"
      }
    ],
    "faqs": [
      {
        "question": "What is the GASTEC Adaptor / Connector used for?",
        "answer": "It connects your calibration system to gas cylinders or regulators, allowing different interface types to work together securely during calibration."
      },
      {
        "question": "What interface standards are supported?",
        "answer": "The CG1 series covers ISO12209, CGA346, and CGA347 standards, with six models to match different cylinder and regulator combinations."
      },
      {
        "question": "What pressure ratings are available?",
        "answer": "Models range from a standard rating up to 300 bar (CG1-12), with CG1-11 rated at 232 bar, covering both standard and high-pressure calibration needs."
      },
      {
        "question": "How do I know which adaptor model I need?",
        "answer": "Check the interface type on your cylinder or regulator (ISO12209, CGA346, or CGA347) and match it to the corresponding CG1 model listed in the specifications table."
      },
      {
        "question": "How do I confirm the connection is secure before use?",
        "answer": "After attaching the adaptor and tightening it with the appropriate tools, check for leaks using a soapy solution or a leak detector before proceeding with calibration."
      }
    ]
  }
];

export function getGastecCategoryBySlug(slug: string): GastecCategoryMeta | undefined {
  return GASTEC_CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}
