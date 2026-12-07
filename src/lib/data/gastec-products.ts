import type { ProductItem } from "./products";

export interface GastecCategoryMeta {
  slug: string;
  name: string;
  tagline: string;
  overviewTitle: string;
  overviewDescription: string;
  heroImage: string;
  productSlugs: string[];
}

export const GASTEC_CATEGORIES: GastecCategoryMeta[] = [
  {
    "slug": "specialised-sampling-kits",
    "name": "Specialised Sampling Kits",
    "tagline": "Specialised GASTEC Sampling Kits for Precision Gas Detection",
    "overviewTitle": "What Are Specialised Sampling Kits?",
    "overviewDescription": "GASTEC specialised sampling kits are purpose-built for detecting and monitoring hazardous gases across sewers, confined spaces, breathing air systems, and industrial plants without complex setup.",
    "heroImage": "/images/gastec-products/h2s-data-loggerghs8atex-1.png",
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
    "heroImage": "/images/gastec-products/permeater-pd1c-1.jpg",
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
    "heroImage": "/images/gastec-products/dosimeter-tubes-twa-1.png",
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
    "heroImage": "/images/gastec-products/gas-sampling-pump-gv100sgv100lsgv110s-1.jpg",
    "productSlugs": [
      "gas-sampling-pump-gv100sgv100lsgv110s"
    ]
  },
  {
    "slug": "accessories",
    "name": "Accessories",
    "tagline": "GASTEC Sampling Accessories, Extension Hoses, Probes & Pyrolyzer",
    "overviewTitle": "What Are GASTEC Sampling Accessories?",
    "overviewDescription": "GASTEC accessories—including 351A Extension Hoses, Fumigation Probe 380, Pyrotec Pyrolyzer 860, Extension Pole 350BP-2, and Twin Tube Holder GV500—extend sampling reach into manholes, grain silos, and multi-gas setups.",
    "heroImage": "/images/gastec-products/351a-extension-hoses-1.png",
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
    "model": "H2S Data Logger-GHS-8AT-EX",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — H2S Data Logger",
    "images": [
      "/images/gastec-products/h2s-data-loggerghs8atex-1.png",
      "/images/gastec-products/h2s-data-loggerghs8atex-2.png",
      "/images/gastec-products/h2s-data-loggerghs8atex-3.png",
      "/images/gastec-products/h2s-data-loggerghs8atex-4.png",
      "/images/gastec-products/h2s-data-loggerghs8atex-5.png"
    ],
    "overviewTitle": "H2S Data Logger.\nBuilt for Precision.",
    "overviewDescription": "Monitoring hydrogen sulphide (H2S) in sewer systems and wastewater networks is critical for corrosion prevention and worker safety. The GASTEC GHS-8AT-EX provides continuous, unattended 24/7 logging with high precision and extreme field resilience.",
    "statCircles": [
      {
        "value": "Hydrogen Su…",
        "label": "Target Gas"
      },
      {
        "value": "0 to 3",
        "label": "Measurement Ra…"
      },
      {
        "value": "±5% of full…",
        "label": "Accuracy"
      },
      {
        "value": "LCD",
        "label": "Display"
      }
    ],
    "highlights": [
      {
        "title": "Target Gas",
        "description": "Hydrogen Sulphide (H2S)"
      },
      {
        "title": "Measurement Range",
        "description": "0 to 3,000 ppm"
      },
      {
        "title": "Accuracy",
        "description": "±5% of full scale"
      },
      {
        "title": "Display",
        "description": "LCD, concentration, temperature, battery, time"
      },
      {
        "title": "Battery Life",
        "description": "3 months (2 x AA alkaline)"
      },
      {
        "title": "Backup Battery",
        "description": "5 years (retains data without main power)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Target Gas",
        "description": "Hydrogen Sulphide (H2S)"
      },
      {
        "num": "02",
        "title": "Measurement Range",
        "description": "0 to 3,000 ppm"
      },
      {
        "num": "03",
        "title": "Accuracy",
        "description": "±5% of full scale"
      },
      {
        "num": "04",
        "title": "Display",
        "description": "LCD, concentration, temperature, battery, time"
      },
      {
        "num": "05",
        "title": "Battery Life",
        "description": "3 months (2 x AA alkaline)"
      },
      {
        "num": "06",
        "title": "Backup Battery",
        "description": "5 years (retains data without main power)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC H2S Data Logger-GHS-8AT-EX.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "Hydrogen Sulphide (H…",
        "description": "Target Gas: Hydrogen Sulphide (H2S)"
      },
      {
        "badge": "Did you know?",
        "value": "0 to 3",
        "description": "Measurement Range: 0 to 3,000 ppm"
      },
      {
        "badge": "Did you know?",
        "value": "±5% of full scale",
        "description": "Accuracy: ±5% of full scale"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC H2S Data Logger-GHS-8AT-EX.",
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
        "question": "What is the GASTEC H2S Data Logger-GHS-8AT-EX used for?",
        "answer": "Monitoring hydrogen sulphide (H2S) in sewer systems and wastewater networks is critical for corrosion prevention and worker safety. The GASTEC GHS-8AT-EX provides continuous, unattended 24/7 logging with high precision and extreme field resilience."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "gastec-compressed-breathing-air-measurement-kit-cg1",
    "name": "Breathing Air Kit CG-1",
    "model": "GASTEC Compressed Breathing Air Measurement Kit CG-1",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Breathing Air Kit CG-1",
    "images": [
      "/images/gastec-products/gastec-compressed-breathing-air-measurement-kit-cg1-1.png",
      "/images/gastec-products/gastec-compressed-breathing-air-measurement-kit-cg1-1.png",
      "/images/gastec-products/gastec-compressed-breathing-air-measurement-kit-cg1-1.png",
      "/images/gastec-products/gastec-compressed-breathing-air-measurement-kit-cg1-1.png"
    ],
    "overviewTitle": "Breathing Air Kit CG-1.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC CG-1 system is engineered for simple, rapid, and simultaneous measurement of harmful impurities in compressed breathing air supplied from high-pressure cylinders or compressors. It tests for Carbon Monoxide (CO), Carbon Dioxide (CO₂), Water Vapor, and Oil Mist at the same time, ensuring SCBA compliance with international diving, firefighting, and industrial safety standards.",
    "statCircles": [
      {
        "value": "GASTEC CG-1",
        "label": "Product Model"
      },
      {
        "value": "100–3",
        "label": "Carbon Dioxide…"
      },
      {
        "value": "2.5–100 ppm",
        "label": "Carbon Monoxid…"
      },
      {
        "value": "0.3–5 mg/m³",
        "label": "Oil Mist"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC CG-1 (Compressed Breathing Air Kit)"
      },
      {
        "title": "Carbon Dioxide (CO₂)",
        "description": "100–3,000 ppm (Sampling: 2 min)"
      },
      {
        "title": "Carbon Monoxide (CO)",
        "description": "2.5–100 ppm (Sampling: 2–4 min)"
      },
      {
        "title": "Oil Mist",
        "description": "0.3–5 mg/m³ (Sampling: 25 min)"
      },
      {
        "title": "Water Vapor (H₂O)",
        "description": "20–160 mg/m³ (Sampling: 1 min)"
      },
      {
        "title": "Oxygen (O₂)",
        "description": "2–24% (Deluxe Kit configuration)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC CG-1 (Compressed Breathing Air Kit)"
      },
      {
        "num": "02",
        "title": "Carbon Dioxide (CO₂)",
        "description": "100–3,000 ppm (Sampling: 2 min)"
      },
      {
        "num": "03",
        "title": "Carbon Monoxide (CO)",
        "description": "2.5–100 ppm (Sampling: 2–4 min)"
      },
      {
        "num": "04",
        "title": "Oil Mist",
        "description": "0.3–5 mg/m³ (Sampling: 25 min)"
      },
      {
        "num": "05",
        "title": "Water Vapor (H₂O)",
        "description": "20–160 mg/m³ (Sampling: 1 min)"
      },
      {
        "num": "06",
        "title": "Oxygen (O₂)",
        "description": "2–24% (Deluxe Kit configuration)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC GASTEC Compressed Breathing Air Measurement Kit CG-1.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC CG-1 (Compres…",
        "description": "Product Model: GASTEC CG-1 (Compressed Breathing Air Kit)"
      },
      {
        "badge": "Did you know?",
        "value": "100–3",
        "description": "Carbon Dioxide (CO₂): 100–3,000 ppm (Sampling: 2 min)"
      },
      {
        "badge": "Did you know?",
        "value": "2.5–100 ppm (Samplin…",
        "description": "Carbon Monoxide (CO): 2.5–100 ppm (Sampling: 2–4 min)"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC GASTEC Compressed Breathing Air Measurement Kit CG-1.",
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
        "question": "What is the GASTEC GASTEC Compressed Breathing Air Measurement Kit CG-1 used for?",
        "answer": "The GASTEC CG-1 system is engineered for simple, rapid, and simultaneous measurement of harmful impurities in compressed breathing air supplied from high-pressure cylinders or compressors. It tests for Carbon Monoxide (CO), Carbon Dioxide (CO₂), Water Vapor, and Oil Mist at the same time, ensuring SCBA compliance with international diving, firefighting, and industrial safety standards."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "toxic-gas-detection-kit-tg1",
    "name": "Toxic Gas Kit TG-1",
    "model": "Toxic gas detection kit TG-1",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Toxic Gas Kit TG-1",
    "images": [
      "/images/gastec-products/toxic-gas-detection-kit-tg1-1.png",
      "/images/gastec-products/toxic-gas-detection-kit-tg1-1.png",
      "/images/gastec-products/toxic-gas-detection-kit-tg1-1.png",
      "/images/gastec-products/toxic-gas-detection-kit-tg1-1.png"
    ],
    "overviewTitle": "Toxic Gas Kit TG-1.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC TG-1 Toxic Gas Detection Kit is designed for first responders, fire investigators, defense personnel, and industrial hygiene teams who must identify unknown chemical releases immediately. Equipped with 12 specialized detector tubes and a precision manual sampling pump in a durable field briefcase, it provides rapid qualitative identification and quantitative measurement of critical toxic industrial chemicals in 1 to 4 minutes with zero warm-up time.",
    "statCircles": [
      {
        "value": "GASTEC TG-1…",
        "label": "Product Model"
      },
      {
        "value": "GV-100S man…",
        "label": "Included Sampl…"
      },
      {
        "value": "12 speciali…",
        "label": "Number of Tube…"
      },
      {
        "value": "Acid gases",
        "label": "Target Chemica…"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC TG-1 Toxic Gas Detection Kit"
      },
      {
        "title": "Included Sampling Pump",
        "description": "GV-100S manual piston pump (with ceramic tip breaker)"
      },
      {
        "title": "Number of Tube Types",
        "description": "12 specialized detector tube types"
      },
      {
        "title": "Target Chemical Classes",
        "description": "Acid gases, Ammonia, Amines, Cyanides, CO, H₂S, Halogens, Solvents"
      },
      {
        "title": "Measurement Principle",
        "description": "Colorimetric chemical reaction with direct-reading scale"
      },
      {
        "title": "Response Time",
        "description": "1 to 4 minutes depending on tube type"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC TG-1 Toxic Gas Detection Kit"
      },
      {
        "num": "02",
        "title": "Included Sampling Pump",
        "description": "GV-100S manual piston pump (with ceramic tip breaker)"
      },
      {
        "num": "03",
        "title": "Number of Tube Types",
        "description": "12 specialized detector tube types"
      },
      {
        "num": "04",
        "title": "Target Chemical Classes",
        "description": "Acid gases, Ammonia, Amines, Cyanides, CO, H₂S, Halogens, Solvents"
      },
      {
        "num": "05",
        "title": "Measurement Principle",
        "description": "Colorimetric chemical reaction with direct-reading scale"
      },
      {
        "num": "06",
        "title": "Response Time",
        "description": "1 to 4 minutes depending on tube type"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Toxic gas detection kit TG-1.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC TG-1 Toxic Ga…",
        "description": "Product Model: GASTEC TG-1 Toxic Gas Detection Kit"
      },
      {
        "badge": "Did you know?",
        "value": "GV-100S manual pisto…",
        "description": "Included Sampling Pump: GV-100S manual piston pump (with ceramic tip breaker)"
      },
      {
        "badge": "Did you know?",
        "value": "12 specialized detec…",
        "description": "Number of Tube Types: 12 specialized detector tube types"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Toxic gas detection kit TG-1.",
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
        "question": "What is the GASTEC Toxic gas detection kit TG-1 used for?",
        "answer": "The GASTEC TG-1 Toxic Gas Detection Kit is designed for first responders, fire investigators, defense personnel, and industrial hygiene teams who must identify unknown chemical releases immediately. Equipped with 12 specialized detector tubes and a precision manual sampling pump in a durable field briefcase, it provides rapid qualitative identification and quantitative measurement of critical toxic industrial chemicals in 1 to 4 minutes with zero warm-up time."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "automatic-air-sampling-pump-gsp501ft",
    "name": "Air Sampling Pump GSP-501FT",
    "model": "Automatic Air Sampling Pump GSP-501FT",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Specialised Sampling Kits",
    "heroBannerTitle": "GASTEC Specialised Sampling Kits — Air Sampling Pump GSP-501FT",
    "images": [
      "/images/gastec-products/automatic-air-sampling-pump-gsp501ft-1.jpg",
      "/images/gastec-products/automatic-air-sampling-pump-gsp501ft-2.jpg",
      "/images/gastec-products/automatic-air-sampling-pump-gsp501ft-3.png"
    ],
    "overviewTitle": "Air Sampling Pump GSP-50.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC GSP-501FT is an advanced personal and area automatic air sampling pump engineered for accurate workplace air monitoring. Equipped with real-time mass flow rate control and automatic suction pressure compensation, it maintains a strictly constant flow rate through GASTEC detector tubes and charcoal/sorbent tubes regardless of filter load or temperature fluctuations.",
    "statCircles": [
      {
        "value": "GASTEC GSP-…",
        "label": "Product Model"
      },
      {
        "value": "50 to 500 m…",
        "label": "Flow Rate Range"
      },
      {
        "value": "±5% of set …",
        "label": "Flow Accuracy"
      },
      {
        "value": "Timer Mode",
        "label": "Operating Modes"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC GSP-501FT Automatic Air Sampling Pump"
      },
      {
        "title": "Flow Rate Range",
        "description": "50 to 500 mL/min (instantaneous settable)"
      },
      {
        "title": "Flow Accuracy",
        "description": "±5% of set flow rate"
      },
      {
        "title": "Operating Modes",
        "description": "Timer Mode (1 min–30 hrs) / Volume Mode (0.010–900 L)"
      },
      {
        "title": "Display",
        "description": "LCD digital with backlight (Flow rate, accumulated volume, time)"
      },
      {
        "title": "Pump Type",
        "description": "High-efficiency micro-diaphragm with mass flow sensor"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC GSP-501FT Automatic Air Sampling Pump"
      },
      {
        "num": "02",
        "title": "Flow Rate Range",
        "description": "50 to 500 mL/min (instantaneous settable)"
      },
      {
        "num": "03",
        "title": "Flow Accuracy",
        "description": "±5% of set flow rate"
      },
      {
        "num": "04",
        "title": "Operating Modes",
        "description": "Timer Mode (1 min–30 hrs) / Volume Mode (0.010–900 L)"
      },
      {
        "num": "05",
        "title": "Display",
        "description": "LCD digital with backlight (Flow rate, accumulated volume, time)"
      },
      {
        "num": "06",
        "title": "Pump Type",
        "description": "High-efficiency micro-diaphragm with mass flow sensor"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Automatic Air Sampling Pump GSP-501FT.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC GSP-501FT Aut…",
        "description": "Product Model: GASTEC GSP-501FT Automatic Air Sampling Pump"
      },
      {
        "badge": "Did you know?",
        "value": "50 to 500 mL/min (in…",
        "description": "Flow Rate Range: 50 to 500 mL/min (instantaneous settable)"
      },
      {
        "badge": "Did you know?",
        "value": "±5% of set flow rate",
        "description": "Flow Accuracy: ±5% of set flow rate"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Automatic Air Sampling Pump GSP-501FT.",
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
        "question": "What is the GASTEC Automatic Air Sampling Pump GSP-501FT used for?",
        "answer": "The GASTEC GSP-501FT is an advanced personal and area automatic air sampling pump engineered for accurate workplace air monitoring. Equipped with real-time mass flow rate control and automatic suction pressure compensation, it maintains a strictly constant flow rate through GASTEC detector tubes and charcoal/sorbent tubes regardless of filter load or temperature fluctuations."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "permeater-pd1c",
    "name": "Permeater PD-1C",
    "model": "Permeater PD-1C",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Generator Solutions",
    "heroBannerTitle": "GASTEC Gas Generator Solutions — Permeater PD-1C",
    "images": [
      "/images/gastec-products/permeater-pd1c-1.jpg",
      "/images/gastec-products/permeater-pd1c-2.png"
    ],
    "overviewTitle": "Permeater PD-1C.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC Permeater PD-1C is a laboratory-grade standard gas generation instrument engineered for sensor calibration, gas analyzer verification, and environmental research. Using temperature-controlled Teflon permeation tubes and diffusion tubes, the PD-1C delivers a steady, reproducible stream of ultra-low concentration span gas using standard air or nitrogen, eliminating the costly shelf-life and handling hazards of compressed calibration cylinders.",
    "statCircles": [
      {
        "value": "GASTEC Perm…",
        "label": "Product Model"
      },
      {
        "value": "Teflon perm…",
        "label": "Generation Met…"
      },
      {
        "value": "Nitrogen",
        "label": "Carrier / Dilu…"
      },
      {
        "value": "0.2 to 10 L…",
        "label": "Dilution Flow …"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC Permeater PD-1C Standard Gas Generator"
      },
      {
        "title": "Generation Methods",
        "description": "Teflon permeation tube & glass diffusion tube"
      },
      {
        "title": "Carrier / Dilution Gas",
        "description": "Nitrogen (N₂) or clean compressed air"
      },
      {
        "title": "Dilution Flow Rate Range",
        "description": "0.2 to 10 L/min"
      },
      {
        "title": "Flow Accuracy",
        "description": "±3.7% (1–10 L/min), ±7% (0.4–1 L/min), ±13.2% (0.2–0.4 L/min)"
      },
      {
        "title": "Temperature Control Range",
        "description": "(Room Temp + 5°C) to 50°C (Stability: ±0.15°C)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC Permeater PD-1C Standard Gas Generator"
      },
      {
        "num": "02",
        "title": "Generation Methods",
        "description": "Teflon permeation tube & glass diffusion tube"
      },
      {
        "num": "03",
        "title": "Carrier / Dilution Gas",
        "description": "Nitrogen (N₂) or clean compressed air"
      },
      {
        "num": "04",
        "title": "Dilution Flow Rate Range",
        "description": "0.2 to 10 L/min"
      },
      {
        "num": "05",
        "title": "Flow Accuracy",
        "description": "±3.7% (1–10 L/min), ±7% (0.4–1 L/min), ±13.2% (0.2–0.4 L/min)"
      },
      {
        "num": "06",
        "title": "Temperature Control Range",
        "description": "(Room Temp + 5°C) to 50°C (Stability: ±0.15°C)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Permeater PD-1C.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Permeater PD-…",
        "description": "Product Model: GASTEC Permeater PD-1C Standard Gas Generator"
      },
      {
        "badge": "Did you know?",
        "value": "Teflon permeation tu…",
        "description": "Generation Methods: Teflon permeation tube & glass diffusion tube"
      },
      {
        "badge": "Did you know?",
        "value": "Nitrogen (N₂) or cle…",
        "description": "Carrier / Dilution Gas: Nitrogen (N₂) or clean compressed air"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Permeater PD-1C.",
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
    "model": "Dosimeter Tubes – TWA",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Detection Passive Monitoring",
    "heroBannerTitle": "GASTEC Gas Detection Passive Monitoring — Dosimeter Tubes TWA",
    "images": [
      "/images/gastec-products/dosimeter-tubes-twa-1.png",
      "/images/gastec-products/dosimeter-tubes-twa-1.png",
      "/images/gastec-products/dosimeter-tubes-twa-1.png",
      "/images/gastec-products/dosimeter-tubes-twa-1.png"
    ],
    "overviewTitle": "Dosimeter Tubes TWA.\nBuilt for Precision.",
    "overviewDescription": "GASTEC Dosi-Tubes are direct-reading passive dosimeter tubes engineered to monitor personal Time-Weighted Average (TWA) worker exposure to hazardous gases and chemical vapors over 1 to 8-hour work shifts. Relying purely on natural molecular gaseous diffusion across a precision diffusion path, they require zero sampling pumps, electrical power, or expensive post-sampling laboratory chromatography.",
    "statCircles": [
      {
        "value": "GASTEC Dosi…",
        "label": "Product Family"
      },
      {
        "value": "Passive gas…",
        "label": "Measurement Pr…"
      },
      {
        "value": "1 to 8 hours",
        "label": "Sampling Durat…"
      },
      {
        "value": "Ammonia",
        "label": "Available Targ…"
      }
    ],
    "highlights": [
      {
        "title": "Product Family",
        "description": "GASTEC Dosi-Tube Series (Direct-Reading Passive Tubes)"
      },
      {
        "title": "Measurement Principle",
        "description": "Passive gaseous molecular diffusion with colorimetric reaction"
      },
      {
        "title": "Sampling Duration",
        "description": "1 to 8 hours (or extended 10–12 hour shifts)"
      },
      {
        "title": "Available Target Gases",
        "description": "Ammonia, CO, CO₂, Chlorine, Formaldehyde, H₂S, NO₂, SO₂, Toluene, Xylene, etc."
      },
      {
        "title": "Reading Scale",
        "description": "Direct ppm or ppm-hours printed directly on tube glass"
      },
      {
        "title": "Power & Pump Requirements",
        "description": "None (completely passive)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Family",
        "description": "GASTEC Dosi-Tube Series (Direct-Reading Passive Tubes)"
      },
      {
        "num": "02",
        "title": "Measurement Principle",
        "description": "Passive gaseous molecular diffusion with colorimetric reaction"
      },
      {
        "num": "03",
        "title": "Sampling Duration",
        "description": "1 to 8 hours (or extended 10–12 hour shifts)"
      },
      {
        "num": "04",
        "title": "Available Target Gases",
        "description": "Ammonia, CO, CO₂, Chlorine, Formaldehyde, H₂S, NO₂, SO₂, Toluene, Xylene, etc."
      },
      {
        "num": "05",
        "title": "Reading Scale",
        "description": "Direct ppm or ppm-hours printed directly on tube glass"
      },
      {
        "num": "06",
        "title": "Power & Pump Requirements",
        "description": "None (completely passive)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Dosimeter Tubes – TWA.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Dosi-Tube Ser…",
        "description": "Product Family: GASTEC Dosi-Tube Series (Direct-Reading Passive Tubes)"
      },
      {
        "badge": "Did you know?",
        "value": "Passive gaseous mole…",
        "description": "Measurement Principle: Passive gaseous molecular diffusion with colorimetric reaction"
      },
      {
        "badge": "Did you know?",
        "value": "1 to 8 hours (or ext…",
        "description": "Sampling Duration: 1 to 8 hours (or extended 10–12 hour shifts)"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Dosimeter Tubes – TWA.",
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
        "question": "What is the GASTEC Dosimeter Tubes – TWA used for?",
        "answer": "GASTEC Dosi-Tubes are direct-reading passive dosimeter tubes engineered to monitor personal Time-Weighted Average (TWA) worker exposure to hazardous gases and chemical vapors over 1 to 8-hour work shifts. Relying purely on natural molecular gaseous diffusion across a precision diffusion path, they require zero sampling pumps, electrical power, or expensive post-sampling laboratory chromatography."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "gas-sampling-pump-gv100sgv100lsgv110s",
    "name": "Sampling Pump GV-100S",
    "model": "Gas Sampling Pump GV-100S / GV-100LS / GV-110S",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Gas Detector Tube System",
    "heroBannerTitle": "GASTEC Gas Detector Tube System — Sampling Pump GV-100S",
    "images": [
      "/images/gastec-products/gas-sampling-pump-gv100sgv100lsgv110s-1.jpg",
      "/images/gastec-products/gas-sampling-pump-gv100sgv100lsgv110s-2.jpg",
      "/images/gastec-products/gas-sampling-pump-gv100sgv100lsgv110s-3.png"
    ],
    "overviewTitle": "Sampling Pump GV-100S.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC GV-100S and GV-110S manual gas sampling pumps are the worldwide benchmark for rapid on-site gas detection. Featuring an engineered contoured handle for effortless pulling, a patented vacuum flow completion indicator, and an integral ceramic tube tip breaker with internal glass shard collector, the GV series draws an exact 100 mL or 50 mL sample volume through GASTEC detector tubes every single time.",
    "statCircles": [
      {
        "value": "GV-100S",
        "label": "Product Models"
      },
      {
        "value": "100 mL",
        "label": "Sample Volumes"
      },
      {
        "value": "Patented vi…",
        "label": "Flow Completio…"
      },
      {
        "value": "High-hardne…",
        "label": "Tube Tip Cutter"
      }
    ],
    "highlights": [
      {
        "title": "Product Models",
        "description": "GV-100S (Standard) / GV-110S (With Stroke Counter) / GV-100LS"
      },
      {
        "title": "Sample Volumes",
        "description": "100 mL (Full stroke) / 50 mL (Half stroke)"
      },
      {
        "title": "Flow Completion Indicator",
        "description": "Patented visual vacuum indicator on handle rear"
      },
      {
        "title": "Tube Tip Cutter",
        "description": "High-hardness ceramic cutting ring with internal glass reservoir"
      },
      {
        "title": "Construction Materials",
        "description": "Lightweight, chemical-resistant ABS resin barrel with steel piston rod"
      },
      {
        "title": "Dimensions",
        "description": "Approx. 240 (L) × 45 (Dia.) mm (Extended length: approx. 370 mm)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Models",
        "description": "GV-100S (Standard) / GV-110S (With Stroke Counter) / GV-100LS"
      },
      {
        "num": "02",
        "title": "Sample Volumes",
        "description": "100 mL (Full stroke) / 50 mL (Half stroke)"
      },
      {
        "num": "03",
        "title": "Flow Completion Indicator",
        "description": "Patented visual vacuum indicator on handle rear"
      },
      {
        "num": "04",
        "title": "Tube Tip Cutter",
        "description": "High-hardness ceramic cutting ring with internal glass reservoir"
      },
      {
        "num": "05",
        "title": "Construction Materials",
        "description": "Lightweight, chemical-resistant ABS resin barrel with steel piston rod"
      },
      {
        "num": "06",
        "title": "Dimensions",
        "description": "Approx. 240 (L) × 45 (Dia.) mm (Extended length: approx. 370 mm)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Gas Sampling Pump GV-100S / GV-100LS / GV-110S.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GV-100S (Standard) /…",
        "description": "Product Models: GV-100S (Standard) / GV-110S (With Stroke Counter) / GV-100LS"
      },
      {
        "badge": "Did you know?",
        "value": "100 mL (Full stroke)…",
        "description": "Sample Volumes: 100 mL (Full stroke) / 50 mL (Half stroke)"
      },
      {
        "badge": "Did you know?",
        "value": "Patented visual vacu…",
        "description": "Flow Completion Indicator: Patented visual vacuum indicator on handle rear"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Gas Sampling Pump GV-100S / GV-100LS / GV-110S.",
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
        "question": "What is the GASTEC Gas Sampling Pump GV-100S / GV-100LS / GV-110S used for?",
        "answer": "The GASTEC GV-100S and GV-110S manual gas sampling pumps are the worldwide benchmark for rapid on-site gas detection. Featuring an engineered contoured handle for effortless pulling, a patented vacuum flow completion indicator, and an integral ceramic tube tip breaker with internal glass shard collector, the GV series draws an exact 100 mL or 50 mL sample volume through GASTEC detector tubes every single time."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "351a-extension-hoses",
    "name": "Extension Hoses 351A",
    "model": "351A Extension Hoses",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Accessories — Extension Hoses 351A",
    "images": [
      "/images/gastec-products/351a-extension-hoses-1.png",
      "/images/gastec-products/351a-extension-hoses-1.png",
      "/images/gastec-products/351a-extension-hoses-1.png",
      "/images/gastec-products/351a-extension-hoses-1.png"
    ],
    "overviewTitle": "Extension Hoses 351A.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC 351A Extension Hose series enables operators to draw accurate gas samples from deep confined spaces—such as sewer manholes, chemical storage tanks, ship cargo holds, and underground utility vaults—without ever entering the hazardous environment. By mounting the GASTEC detector tube directly at the tip of the hose, the gas is measured in real time at the actual depth, completely eliminating line absorption and dead-volume lag.",
    "statCircles": [
      {
        "value": "GASTEC 351A…",
        "label": "Product Family"
      },
      {
        "value": "351A-5",
        "label": "Available Mode…"
      },
      {
        "value": "GASTEC GV-1…",
        "label": "Compatible Sam…"
      },
      {
        "value": "High-grade …",
        "label": "Tubing Material"
      }
    ],
    "highlights": [
      {
        "title": "Product Family",
        "description": "GASTEC 351A Series Extension Sampling Hoses"
      },
      {
        "title": "Available Models",
        "description": "351A-5 (5 meters) / 351A-10 (10 meters) / 351A-30 (30 meters)"
      },
      {
        "title": "Compatible Sampling Pumps",
        "description": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "title": "Tubing Material",
        "description": "High-grade flexible fluoro-polymer / synthetic elastomer"
      },
      {
        "title": "Tip Construction",
        "description": "Heavy-duty weighted brass with internal silicone tube holder"
      },
      {
        "title": "Depth Markings",
        "description": "Printed white depth increments every 1 meter"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Family",
        "description": "GASTEC 351A Series Extension Sampling Hoses"
      },
      {
        "num": "02",
        "title": "Available Models",
        "description": "351A-5 (5 meters) / 351A-10 (10 meters) / 351A-30 (30 meters)"
      },
      {
        "num": "03",
        "title": "Compatible Sampling Pumps",
        "description": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "num": "04",
        "title": "Tubing Material",
        "description": "High-grade flexible fluoro-polymer / synthetic elastomer"
      },
      {
        "num": "05",
        "title": "Tip Construction",
        "description": "Heavy-duty weighted brass with internal silicone tube holder"
      },
      {
        "num": "06",
        "title": "Depth Markings",
        "description": "Printed white depth increments every 1 meter"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC 351A Extension Hoses.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC 351A Series E…",
        "description": "Product Family: GASTEC 351A Series Extension Sampling Hoses"
      },
      {
        "badge": "Did you know?",
        "value": "351A-5 (5 meters) / …",
        "description": "Available Models: 351A-5 (5 meters) / 351A-10 (10 meters) / 351A-30 (30 meters)"
      },
      {
        "badge": "Did you know?",
        "value": "GASTEC GV-100S",
        "description": "Compatible Sampling Pumps: GASTEC GV-100S, GV-100LS, GV-110S"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC 351A Extension Hoses.",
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
        "question": "What is the GASTEC 351A Extension Hoses used for?",
        "answer": "The GASTEC 351A Extension Hose series enables operators to draw accurate gas samples from deep confined spaces—such as sewer manholes, chemical storage tanks, ship cargo holds, and underground utility vaults—without ever entering the hazardous environment. By mounting the GASTEC detector tube directly at the tip of the hose, the gas is measured in real time at the actual depth, completely eliminating line absorption and dead-volume lag."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "fumigation-probe-380",
    "name": "Fumigation Probe 380",
    "model": "Fumigation Probe 380",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Accessories — Fumigation Probe 380",
    "images": [
      "/images/gastec-products/fumigation-probe-380-1.png",
      "/images/gastec-products/fumigation-probe-380-1.png",
      "/images/gastec-products/fumigation-probe-380-1.png",
      "/images/gastec-products/fumigation-probe-380-1.png"
    ],
    "overviewTitle": "Fumigation Probe 380.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC Fumigation Probe 380 is a specialized sampling probe engineered for port authorities, customs officers, terminal stevedores, and cargo fumigators. It features a rigid, slender stainless steel needle tube designed to slip between the closed rubber door gaskets of shipping containers, allowing operators to measure residual phosphine, methyl bromide, and sulfuryl fluoride before opening the doors and exposing workers to lethal gas clouds.",
    "statCircles": [
      {
        "value": "GASTEC Fumi…",
        "label": "Product Model"
      },
      {
        "value": "Phosphine",
        "label": "Compatible Gas…"
      },
      {
        "value": "Marine-grad…",
        "label": "Probe Needle M…"
      },
      {
        "value": "Approx. 250…",
        "label": "Probe Length"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC Fumigation Probe 380 (Part No. 380)"
      },
      {
        "title": "Compatible Gases",
        "description": "Phosphine (PH₃), Methyl Bromide (CH₃Br), Sulfuryl Fluoride (SO₂F₂), CO₂, HCN"
      },
      {
        "title": "Probe Needle Material",
        "description": "Marine-grade 316 Stainless Steel"
      },
      {
        "title": "Probe Length",
        "description": "Approx. 250 mm insertion length"
      },
      {
        "title": "Probe Outer Diameter",
        "description": "Approx. 4 mm (slender profile fits between rubber door gaskets)"
      },
      {
        "title": "Inlet Connection",
        "description": "Flexible chemical-resistant silicone sleeve for standard GASTEC detector tubes"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC Fumigation Probe 380 (Part No. 380)"
      },
      {
        "num": "02",
        "title": "Compatible Gases",
        "description": "Phosphine (PH₃), Methyl Bromide (CH₃Br), Sulfuryl Fluoride (SO₂F₂), CO₂, HCN"
      },
      {
        "num": "03",
        "title": "Probe Needle Material",
        "description": "Marine-grade 316 Stainless Steel"
      },
      {
        "num": "04",
        "title": "Probe Length",
        "description": "Approx. 250 mm insertion length"
      },
      {
        "num": "05",
        "title": "Probe Outer Diameter",
        "description": "Approx. 4 mm (slender profile fits between rubber door gaskets)"
      },
      {
        "num": "06",
        "title": "Inlet Connection",
        "description": "Flexible chemical-resistant silicone sleeve for standard GASTEC detector tubes"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Fumigation Probe 380.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Fumigation Pr…",
        "description": "Product Model: GASTEC Fumigation Probe 380 (Part No. 380)"
      },
      {
        "badge": "Did you know?",
        "value": "Phosphine (PH₃)",
        "description": "Compatible Gases: Phosphine (PH₃), Methyl Bromide (CH₃Br), Sulfuryl Fluoride (SO₂F₂), CO₂, HCN"
      },
      {
        "badge": "Did you know?",
        "value": "Marine-grade 316 Sta…",
        "description": "Probe Needle Material: Marine-grade 316 Stainless Steel"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Fumigation Probe 380.",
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
        "question": "What is the GASTEC Fumigation Probe 380 used for?",
        "answer": "The GASTEC Fumigation Probe 380 is a specialized sampling probe engineered for port authorities, customs officers, terminal stevedores, and cargo fumigators. It features a rigid, slender stainless steel needle tube designed to slip between the closed rubber door gaskets of shipping containers, allowing operators to measure residual phosphine, methyl bromide, and sulfuryl fluoride before opening the doors and exposing workers to lethal gas clouds."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "pyrotec-pyrolyzer-860",
    "name": "Pyrotec Pyrolyzer 860",
    "model": "Pyrotec Pyrolyzer 860",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Accessories — Pyrotec Pyrolyzer 860",
    "images": [
      "/images/gastec-products/pyrotec-pyrolyzer-860-1.png",
      "/images/gastec-products/pyrotec-pyrolyzer-860-1.png",
      "/images/gastec-products/pyrotec-pyrolyzer-860-1.png",
      "/images/gastec-products/pyrotec-pyrolyzer-860-1.png"
    ],
    "overviewTitle": "Pyrotec Pyrolyzer 860.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC Pyrotec Pyrolyzer 860 is a portable, battery-powered thermal conversion instrument engineered to crack chemically inert halogenated hydrocarbons—such as chlorofluorocarbons (CFCs), hydrofluorocarbons (HFCs), anesthetic fluorinated gases, and sulfuryl fluoride—into reactive inorganic compounds. By thermally cracking the inert gas molecule right before it enters a GASTEC detector tube, it enables simple, direct-reading field measurement of gases that otherwise cannot be detected colorimetrically.",
    "statCircles": [
      {
        "value": "GASTEC Pyro…",
        "label": "Product Model"
      },
      {
        "value": "CFCs",
        "label": "Target Chemica…"
      },
      {
        "value": "Catalytic t…",
        "label": "Pyrolysis Prin…"
      },
      {
        "value": "Approx. 2 m…",
        "label": "Warm-Up Time"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC Pyrotec Pyrolyzer 860 (Part No. 860)"
      },
      {
        "title": "Target Chemical Gases",
        "description": "CFCs, HCFCs, HFCs, Halogenated Hydrocarbons, Sulfuryl Fluoride (SO₂F₂)"
      },
      {
        "title": "Pyrolysis Principle",
        "description": "Catalytic thermal decomposition via internal filament"
      },
      {
        "title": "Warm-Up Time",
        "description": "Approx. 2 minutes"
      },
      {
        "title": "Operating Indicator",
        "description": "Power LED & Ready LED with low battery warning"
      },
      {
        "title": "Power Source",
        "description": "4 × AA alkaline dry-cell batteries (or Ni-MH rechargeable)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC Pyrotec Pyrolyzer 860 (Part No. 860)"
      },
      {
        "num": "02",
        "title": "Target Chemical Gases",
        "description": "CFCs, HCFCs, HFCs, Halogenated Hydrocarbons, Sulfuryl Fluoride (SO₂F₂)"
      },
      {
        "num": "03",
        "title": "Pyrolysis Principle",
        "description": "Catalytic thermal decomposition via internal filament"
      },
      {
        "num": "04",
        "title": "Warm-Up Time",
        "description": "Approx. 2 minutes"
      },
      {
        "num": "05",
        "title": "Operating Indicator",
        "description": "Power LED & Ready LED with low battery warning"
      },
      {
        "num": "06",
        "title": "Power Source",
        "description": "4 × AA alkaline dry-cell batteries (or Ni-MH rechargeable)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Pyrotec Pyrolyzer 860.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Pyrotec Pyrol…",
        "description": "Product Model: GASTEC Pyrotec Pyrolyzer 860 (Part No. 860)"
      },
      {
        "badge": "Did you know?",
        "value": "CFCs",
        "description": "Target Chemical Gases: CFCs, HCFCs, HFCs, Halogenated Hydrocarbons, Sulfuryl Fluoride (SO₂F₂)"
      },
      {
        "badge": "Did you know?",
        "value": "Catalytic thermal de…",
        "description": "Pyrolysis Principle: Catalytic thermal decomposition via internal filament"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Pyrotec Pyrolyzer 860.",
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
        "question": "What is the GASTEC Pyrotec Pyrolyzer 860 used for?",
        "answer": "The GASTEC Pyrotec Pyrolyzer 860 is a portable, battery-powered thermal conversion instrument engineered to crack chemically inert halogenated hydrocarbons—such as chlorofluorocarbons (CFCs), hydrofluorocarbons (HFCs), anesthetic fluorinated gases, and sulfuryl fluoride—into reactive inorganic compounds. By thermally cracking the inert gas molecule right before it enters a GASTEC detector tube, it enables simple, direct-reading field measurement of gases that otherwise cannot be detected colorimetrically."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "extension-pole-350bp2",
    "name": "Extension Pole 350BP-2",
    "model": "Extension Pole 350BP-2",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Accessories — Extension Pole 350BP-2",
    "images": [
      "/images/gastec-products/extension-pole-350bp2-1.png",
      "/images/gastec-products/extension-pole-350bp2-1.png",
      "/images/gastec-products/extension-pole-350bp2-1.png",
      "/images/gastec-products/extension-pole-350bp2-1.png"
    ],
    "overviewTitle": "Extension Pole 350BP-2.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC Extension Pole 350BP-2 is a heavy-duty, ultra-lightweight telescopic fiberglass sampling pole engineered to reach high ceilings, elevated ventilation ducts, industrial flue stacks, and overhead pipe flanges up to 2.8 meters high. Designed to position GASTEC detector tubes and sampling lines precisely at the emission source while the operator remains safely on the ground, it eliminates the fall hazards, permits, and costs of setting up ladders or scaffolding.",
    "statCircles": [
      {
        "value": "GASTEC Exte…",
        "label": "Product Model"
      },
      {
        "value": "Approx. 2.8…",
        "label": "Maximum Extend…"
      },
      {
        "value": "Approx. 1.0…",
        "label": "Collapsed Stor…"
      },
      {
        "value": "High-streng…",
        "label": "Pole Material"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC Extension Pole 350BP-2 (Part No. 350BP-2)"
      },
      {
        "title": "Maximum Extended Length",
        "description": "Approx. 2.8 meters"
      },
      {
        "title": "Collapsed Storage Length",
        "description": "Approx. 1.0 meter"
      },
      {
        "title": "Pole Material",
        "description": "High-strength non-conductive dielectric fiberglass composite"
      },
      {
        "title": "Locking Mechanism",
        "description": "Ergonomic compression twist-lock collars"
      },
      {
        "title": "Total Weight",
        "description": "Approx. 1.3 kg (ultra-lightweight for single-operator use)"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC Extension Pole 350BP-2 (Part No. 350BP-2)"
      },
      {
        "num": "02",
        "title": "Maximum Extended Length",
        "description": "Approx. 2.8 meters"
      },
      {
        "num": "03",
        "title": "Collapsed Storage Length",
        "description": "Approx. 1.0 meter"
      },
      {
        "num": "04",
        "title": "Pole Material",
        "description": "High-strength non-conductive dielectric fiberglass composite"
      },
      {
        "num": "05",
        "title": "Locking Mechanism",
        "description": "Ergonomic compression twist-lock collars"
      },
      {
        "num": "06",
        "title": "Total Weight",
        "description": "Approx. 1.3 kg (ultra-lightweight for single-operator use)"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Extension Pole 350BP-2.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Extension Pol…",
        "description": "Product Model: GASTEC Extension Pole 350BP-2 (Part No. 350BP-2)"
      },
      {
        "badge": "Did you know?",
        "value": "Approx. 2.8 meters",
        "description": "Maximum Extended Length: Approx. 2.8 meters"
      },
      {
        "badge": "Did you know?",
        "value": "Approx. 1.0 meter",
        "description": "Collapsed Storage Length: Approx. 1.0 meter"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Extension Pole 350BP-2.",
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
        "question": "What is the GASTEC Extension Pole 350BP-2 used for?",
        "answer": "The GASTEC Extension Pole 350BP-2 is a heavy-duty, ultra-lightweight telescopic fiberglass sampling pole engineered to reach high ceilings, elevated ventilation ducts, industrial flue stacks, and overhead pipe flanges up to 2.8 meters high. Designed to position GASTEC detector tubes and sampling lines precisely at the emission source while the operator remains safely on the ground, it eliminates the fall hazards, permits, and costs of setting up ladders or scaffolding."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
      }
    ]
  },
  {
    "slug": "twin-tube-holder-gv500",
    "name": "Twin Tube Holder GV500",
    "model": "Twin Tube Holder GV500",
    "brand": "Gastec",
    "brandSlug": "gastec",
    "categoryLabel": "Accessories",
    "heroBannerTitle": "GASTEC Accessories — Twin Tube Holder GV500",
    "images": [
      "/images/gastec-products/twin-tube-holder-gv500-1.png",
      "/images/gastec-products/twin-tube-holder-gv500-1.png",
      "/images/gastec-products/twin-tube-holder-gv500-1.png",
      "/images/gastec-products/twin-tube-holder-gv500-1.png"
    ],
    "overviewTitle": "Twin Tube Holder GV500.\nBuilt for Precision.",
    "overviewDescription": "The GASTEC Twin Tube Holder GV500 is an engineered protective accessory designed for GASTEC twin-tube chemical detection systems. Certain chemical compounds (such as Vinyl Chloride, Nitric Acid, or specific Chlorinated Hydrocarbons) require a two-tube combination where the air first passes through a pre-treatment or drying tube before entering the primary indicator tube. The GV500 encases both fragile glass tubes in a shock-resistant cradle, preventing inter-tube buckling, air leaks, or accidental breakage during sampling.",
    "statCircles": [
      {
        "value": "GASTEC Twin…",
        "label": "Product Model"
      },
      {
        "value": "All GASTEC …",
        "label": "Compatible Tub…"
      },
      {
        "value": "High-impact…",
        "label": "Construction M…"
      },
      {
        "value": "Precision m…",
        "label": "Inter-Tube Con…"
      }
    ],
    "highlights": [
      {
        "title": "Product Model",
        "description": "GASTEC Twin Tube Holder GV500 (Part No. GV500)"
      },
      {
        "title": "Compatible Tubes",
        "description": "All GASTEC Twin Tube series (two tubes connected in series)"
      },
      {
        "title": "Construction Material",
        "description": "High-impact chemical-resistant thermoplastic elastomer"
      },
      {
        "title": "Inter-Tube Connector",
        "description": "Precision medical-grade silicone airtight connecting sleeve"
      },
      {
        "title": "Compatible Pumps",
        "description": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "title": "Dimensions",
        "description": "Approx. 260 (L) × 28 (W) × 25 (H) mm"
      }
    ],
    "diagramTitle": "Simple to Use.\nBuilt to Measure.",
    "diagramFeatures": [
      {
        "num": "01",
        "title": "Product Model",
        "description": "GASTEC Twin Tube Holder GV500 (Part No. GV500)"
      },
      {
        "num": "02",
        "title": "Compatible Tubes",
        "description": "All GASTEC Twin Tube series (two tubes connected in series)"
      },
      {
        "num": "03",
        "title": "Construction Material",
        "description": "High-impact chemical-resistant thermoplastic elastomer"
      },
      {
        "num": "04",
        "title": "Inter-Tube Connector",
        "description": "Precision medical-grade silicone airtight connecting sleeve"
      },
      {
        "num": "05",
        "title": "Compatible Pumps",
        "description": "GASTEC GV-100S, GV-100LS, GV-110S"
      },
      {
        "num": "06",
        "title": "Dimensions",
        "description": "Approx. 260 (L) × 28 (W) × 25 (H) mm"
      }
    ],
    "benefitCards": [
      {
        "title": "Precision Gas Detection",
        "description": "Reliable Japanese-engineered measurement for industrial workplace safety."
      },
      {
        "title": "Field Ready Design",
        "description": "Built for confined spaces, plant walkdowns, and emergency gas checks."
      },
      {
        "title": "Traceable Calibration",
        "description": "Lot-tested GASTEC quality supporting international safety compliance."
      },
      {
        "title": "Oil & Gas / Marine",
        "description": "Trusted across refineries, petrochemical plants, vessels, and wastewater sites."
      },
      {
        "title": "Easy Operation",
        "description": "Intuitive design enables rapid deployment with minimal training."
      },
      {
        "title": "GCC Technical Support",
        "description": "Ex-stock availability and technical guidance from Al Ghwasa Dubai."
      }
    ],
    "specsCalloutTitle": "The Specs Speak for Themselves",
    "specsCalloutSubtitle": "Official performance specifications for GASTEC Twin Tube Holder GV500.",
    "statCards": [
      {
        "badge": "Did you know?",
        "value": "GASTEC Twin Tube Hol…",
        "description": "Product Model: GASTEC Twin Tube Holder GV500 (Part No. GV500)"
      },
      {
        "badge": "Did you know?",
        "value": "All GASTEC Twin Tube…",
        "description": "Compatible Tubes: All GASTEC Twin Tube series (two tubes connected in series)"
      },
      {
        "badge": "Did you know?",
        "value": "High-impact chemical…",
        "description": "Construction Material: High-impact chemical-resistant thermoplastic elastomer"
      }
    ],
    "specsTableTitle": "The Specifications",
    "specsTableSubtitle": "Complete technical specifications for GASTEC Twin Tube Holder GV500.",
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
        "question": "What is the GASTEC Twin Tube Holder GV500 used for?",
        "answer": "The GASTEC Twin Tube Holder GV500 is an engineered protective accessory designed for GASTEC twin-tube chemical detection systems. Certain chemical compounds (such as Vinyl Chloride, Nitric Acid, or specific Chlorinated Hydrocarbons) require a two-tube combination where the air first passes through a pre-treatment or drying tube before entering the primary indicator tube. The GV500 encases both fragile glass tubes in a shock-resistant cradle, preventing inter-tube buckling, air leaks, or accidental breakage during sampling."
      },
      {
        "question": "Is Al Ghwasa an authorised GASTEC distributor in the UAE and GCC?",
        "answer": "Yes, Al Ghwasa is an authorised GASTEC Japan distributor supplying genuine detectors, tubes, and accessories across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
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
