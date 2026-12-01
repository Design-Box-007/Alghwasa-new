export interface BrandProduct {
  name: string;
  category: string;
  description: string;
  specs?: string[];
}

export interface CategoryStatCircle {
  value: string;
  label: string;
}

export interface CategoryFeatureCard {
  title: string;
  description: string;
}

export interface CategoryRangeItem {
  slug: string;
  name: string;
  subLabel: string;
  description: string;
  footerTag: string;
  imageUrl: string;
}

export interface Brand {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  origin: string;
  industry: string;
  accentColor: string;
  website?: string;
  heroImage: string;
  heroBannerTitle: string;
  overviewTitle: string;
  overviewDescription: string;
  statCircles: CategoryStatCircle[];
  diagramFeatures: CategoryFeatureCard[];
  applicationCards: CategoryFeatureCard[];
  rangeTitle: string;
  rangeSubtitle: string;
  rangeProducts: CategoryRangeItem[];
  featuredProduct: BrandProduct;
}

export const BRANDS: Brand[] = [
  {
    name: "Newson Gale",
    slug: "newson-gale",
    tagline: "Static Grounding & Bonding Hazardous Area Solutions",
    description:
      "Global leaders in hazardous area static control systems, preventing electrostatic sparks in explosive atmospheres.",
    origin: "United Kingdom",
    industry: "Static Grounding & Explosion Protection",
    accentColor: "#F59E0B",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
    heroBannerTitle:
      "Specialised Newson Gale Static Grounding & Bonding Solutions",
    overviewTitle: "What Are Newson Gale Systems?",
    overviewDescription:
      "Newson Gale static grounding and bonding systems are engineered to prevent electrostatic ignition hazards during the transfer, loading, and processing of flammable liquids, gases, and combustible powders. Trusted across oil terminals, refineries, and chemical plants, they provide continuous ground loop verification, ATEX/IECEx certified clamps, and automatic interlock control.",
    statCircles: [
      { value: "Zone 0/20", label: "ATEX / IECEx Rated" },
      { value: "< 10 Ω", label: "Loop Verification" },
      { value: "35+ Yrs", label: "GCC Supply" },
      { value: "Ex-Stock", label: "Dubai Ready" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Oil & gas, petrochemical refineries, solvent storage, and pharmaceutical powder plants.",
      },
      {
        title: "Hazards Controlled",
        description:
          "Eliminates electrostatic spark discharges during road tanker, railcar, and drum transfers.",
      },
      {
        title: "Continuous Monitoring",
        description:
          "Real-time resistance verification with high-visibility LED indicators and PLC interlocks.",
      },
      {
        title: "Built for the Field",
        description:
          "Heavy-duty tungsten carbide clamps and Hytrel® coated cables for harsh environments.",
      },
    ],
    applicationCards: [
      {
        title: "Road Tanker Loading & Unloading",
        description:
          "Continuous static ground verification with permissive interlocks before fuel or chemical transfer begins.",
      },
      {
        title: "IBC, Drum & Tote Grounding",
        description:
          "Self-testing clamps and dual-circuit monitoring for portable containers in flammable atmospheres.",
      },
      {
        title: "Process Vessels & Mixers",
        description:
          "Dedicated ground monitoring ensuring safe charge dissipation across reactors and blending tanks.",
      },
      {
        title: "Aviation & Marine Fuelling",
        description:
          "Corrosion-resistant static grounding reels engineered for high-flow refuelling operations.",
      },
      {
        title: "Powder & Dust Handling",
        description:
          "Prevents incendiary brush and spark discharges during pneumatic conveying and big-bag filling.",
      },
      {
        title: "Ex-Proof Interlock Integration",
        description:
          "Automatic pump and valve shutdown outputs if ground connection resistance exceeds safe limits.",
      },
    ],
    rangeTitle: "Inside the Newson Gale Range",
    rangeSubtitle:
      "Explore ATEX & IECEx certified static grounding systems, self-testing clamps, and retractable cable reels.",
    rangeProducts: [
      {
        slug: "earth-rite-plus",
        name: "Earth-Rite® PLUS Static Ground Monitor",
        subLabel: "Ground Monitoring System",
        description:
          "Continuous ground loop monitoring with interlock capabilities for tankers and process vessels.",
        footerTag: "ATEX Zone 0/20",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
      },
      {
        slug: "cen-stat-static-grounding-reels",
        name: "Cen-Stat™ Static Grounding Cable Reels",
        subLabel: "Retractable Grounding Reels",
        description:
          "Self-retracting spring-driven drum reels with Hytrel® coated spiral cable up to 30m.",
        footerTag: "Ex-Stock Dubai",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
      },
      {
        slug: "bond-rite-clamps",
        name: "Bond-Rite® Self-Testing Clamps",
        subLabel: "Portable Grounding Clamps",
        description:
          "Battery-powered stainless steel grounding clamp with flashing green LED ground confirmation.",
        footerTag: "Intrinsically Safe",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
      },
      {
        slug: "earth-rite-rtr",
        name: "Earth-Rite® RTR Road Tanker System",
        subLabel: "Tri-Mode Tanker Grounding",
        description:
          "Verifies tanker capacitance and static ground path simultaneously at loading gantries.",
        footerTag: "IECEx Certified",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_02_37_14_PM_eoqjcf_CPs9Dx3-M.png",
      },
    ],
    featuredProduct: {
      name: "Earth-Rite® PLUS Static Ground Monitoring System",
      category: "Grounding Systems",
      description:
        "Precision static grounding system with continuous ground loop monitoring and interlock capabilities for road tankers and process vessels.",
      specs: [
        "ATEX / IECEx certified for Zone 0/20",
        "Intrinsically safe monitoring",
        "Red/Green high-visibility LED cluster",
      ],
    },
  },
  {
    name: "Gastec",
    slug: "gastec",
    tagline: "Precision Gas Detection Tubes & Sampling Pumps",
    description:
      "Internationally renowned Japanese manufacturer of direct-reading gas detector tubes and air sampling systems.",
    origin: "Japan",
    industry: "Gas Detection & Air Sampling",
    accentColor: "#EF4444",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_06_24_08_PM_cjcdfb_bxv18dNEV.png",
    heroBannerTitle:
      "Specialised GASTEC Gas Detection & Air Sampling Solutions",
    overviewTitle: "What Are GASTEC Systems?",
    overviewDescription:
      "GASTEC detector tubes and sampling pumps provide rapid, accurate on-site measurement of over 600 toxic gases and vapours without requiring complex electronics or frequent calibration.",
    statCircles: [
      { value: "600+", label: "Gases Detected" },
      { value: "350+", label: "Tube Types" },
      { value: "50/100ml", label: "Dual Stroke" },
      { value: "Japan", label: "Precision Made" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Marine vessels, oil & gas, confined spaces, wastewater plants, and laboratories.",
      },
      {
        title: "Gases Detected",
        description:
          "H2S, ammonia, CO, benzene, VOCs, oxygen deficiency, and 600+ hazardous vapours.",
      },
      {
        title: "Fast, Reliable Results",
        description:
          "Direct-reading colorimetric scales deliver instant ppm concentration readings on site.",
      },
      {
        title: "Built for the Field",
        description:
          "Non-sparking mechanical pumps and rugged sampling kits ready for harsh conditions.",
      },
    ],
    applicationCards: [],
    rangeTitle: "Inside the GASTEC Range",
    rangeSubtitle:
      "Explore GASTEC detector tubes, sampling pumps, data loggers, and confined-space kits.",
    rangeProducts: [],
    featuredProduct: {
      name: "Gastec GV-100S Gas Sampling Pump Kit",
      category: "Gas Detection",
      description:
        "Ergonomic, lightweight manual gas sampling pump delivering exact 50ml or 100ml air volume for detector tube measurement.",
      specs: [
        "Dual volume 50ml/100ml intake",
        "Built-in tip cutter",
        "Shock-resistant body design",
      ],
    },
  },
  {
    name: "Fraser Anti-Static Techniques",
    slug: "fraser-anti-static-techniques",
    tagline: "Industrial Static Elimination & Generation Equipment",
    description:
      "Cutting-edge electrostatic elimination bars, blowers, and static control solutions for manufacturing and printing lines.",
    origin: "United Kingdom",
    industry: "Anti-Static & Surface Cleaning",
    accentColor: "#3B82F6",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
    heroBannerTitle:
      "Specialised Fraser Anti-Static Elimination & Control Solutions",
    overviewTitle: "What Are Fraser Anti-Static Solutions?",
    overviewDescription:
      "Fraser Anti-Static Techniques designs intelligent static elimination bars, ionising blowers, and static measurement instruments that neutralise unwanted electrostatic charges on high-speed converting, packaging, plastics, printing, and pharmaceutical production lines.",
    statCircles: [
      { value: "24V DC", label: "Intelligent Power" },
      { value: "1500mm", label: "Long-Range Output" },
      { value: "IP66", label: "Sealed Protection" },
      { value: "UK Tech", label: "ISO Certified" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Flexible packaging, printing, plastics extrusion, textiles, and cleanroom manufacturing.",
      },
      {
        title: "Static Neutralisation",
        description:
          "Eliminates web jams, dust attraction, operator shocks, and solvent ignition risks.",
      },
      {
        title: "Intelligent Diagnostics",
        description:
          "Built-in LED status indicators and remote PLC monitoring for emitter cleanliness.",
      },
      {
        title: "Shockless Operation",
        description:
          "Resistive-coupled titanium emitters ensure safe, continuous high-density ion output.",
      },
    ],
    applicationCards: [
      {
        title: "High-Speed Web & Film Lines",
        description:
          "Prevents material clinging, tearing, and winding defects on slitter-rewinders and extruders.",
      },
      {
        title: "Printing & Converting Presses",
        description:
          "Neutralises static buildup on substrates to prevent ink misting and solvent spark hazards.",
      },
      {
        title: "Pharmaceutical & Cleanrooms",
        description:
          "ISO Class 5 compatible ionising bars keeping blister packs and powder filling dust-free.",
      },
      {
        title: "Dust & Surface Cleaning",
        description:
          "Ionised air knives and blowers detach static-bound particulate from moulded parts and sheets.",
      },
      {
        title: "Static Measurement & Auditing",
        description:
          "Handheld electrostatic field meters pinpoint charge polarity and voltage levels accurately.",
      },
      {
        title: "Controlled Static Generation",
        description:
          "Precision pinning and charging systems for in-mould labelling and film-to-chill-roll bonding.",
      },
    ],
    rangeTitle: "Inside the Fraser Range",
    rangeSubtitle:
      "Explore intelligent 24V DC static eliminator bars, AC ionisers, blowers, and static meters.",
    rangeProducts: [
      {
        slug: "neos-20-static-eliminator-bar",
        name: "NEOS 20 Long Range 24V Static Bar",
        subLabel: "24V DC Ionising Bar",
        description:
          "Intelligent industrial ionising bar with built-in electronics effective up to 1500mm.",
        footerTag: "24V Integrated",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
      },
      {
        slug: "1250-ac-static-eliminators",
        name: "1250 / 1250-S AC Static Eliminators",
        subLabel: "AC Static Eliminator",
        description:
          "Shockless titanium-emitter static bar in custom lengths for close-range web control.",
        footerTag: "IP66 Sealed",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
      },
      {
        slug: "ionising-blowers-air-knives",
        name: "Ionising Blowers & Air Knives",
        subLabel: "Air-Assisted Neutralisation",
        description:
          "High-velocity ionised air streams for 3D moulded parts, conveyors, and sheet separation.",
        footerTag: "Cleanroom Ready",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
      },
      {
        slug: "static-meters-field-sensors",
        name: "Static Meters & Field Sensors",
        subLabel: "Measurement & Auditing",
        description:
          "Non-contact handheld meters for measuring surface static voltage and troubleshooting lines.",
        footerTag: "Precision Sensor",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_23_2026_02_08_21_PM_tmdx20_xr7rIclgG.png",
      },
    ],
    featuredProduct: {
      name: "NEOS 20 Long Range 24V Static Eliminator Bar",
      category: "Static Elimination",
      description:
        "Intelligent industrial ionising bar with built-in electronics providing effective neutralisation up to 1500mm distance.",
      specs: [
        "24V DC integrated power",
        "Adjustable frequency and balance",
        "LED status & cleanliness indicator",
      ],
    },
  },
  {
    name: "IEP Technologies",
    slug: "iep-technologies",
    tagline: "Comprehensive Explosion Suppression & Isolation Systems",
    description:
      "World leaders in industrial explosion protection, providing active suppression, venting, and chemical isolation.",
    origin: "USA / Europe",
    industry: "Explosion Protection",
    accentColor: "#DC2626",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
    heroBannerTitle:
      "Specialised IEP Technologies Explosion Protection Solutions",
    overviewTitle: "What Are IEP Technologies Systems?",
    overviewDescription:
      "IEP Technologies delivers active explosion suppression, isolation, spark detection, and venting systems that protect industrial dust collectors, silos, spray dryers, and pneumatic conveying lines from catastrophic combustible dust and vapour explosions.",
    statCircles: [
      { value: "< 1 ms", label: "Detection Speed" },
      { value: "Zone 20", label: "ATEX Certified" },
      { value: "NFPA", label: "Compliant Systems" },
      { value: "180°", label: "Optical Coverage" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Food & grain mills, wood processing, pharmaceuticals, cement, and chemical plants.",
      },
      {
        title: "Hazards Mitigated",
        description:
          "Detects glowing embers and suppresses combustible dust deflagrations in milliseconds.",
      },
      {
        title: "Active Isolation",
        description:
          "Prevents flame propagation between interconnected vessels, ducts, and baghouses.",
      },
      {
        title: "Severe Environment Rated",
        description:
          "Stainless steel sensors and food-grade suppressants engineered for continuous duty.",
      },
    ],
    applicationCards: [
      {
        title: "Dust Collectors & Baghouses",
        description:
          "Active HRD suppressors and isolation barriers protect filtration units from dust explosions.",
      },
      {
        title: "Pneumatic Conveying Ducts",
        description:
          "Atexon® optical spark detectors trigger instant water mist extinguishing in transfer lines.",
      },
      {
        title: "Silos, Hoppers & Bins",
        description:
          "Explosion venting panels and chemical isolation protect bulk storage vessels safely.",
      },
      {
        title: "Spray Dryers & Fluid Beds",
        description:
          "Food and pharma-grade suppression agents halt deflagrations before pressure peaks.",
      },
      {
        title: "Mills, Grinders & Crushers",
        description:
          "High-speed pressure and optical sensors isolate mechanical ignition sources immediately.",
      },
      {
        title: "PLC & Plant Interlocking",
        description:
          "Self-diagnostic control panels provide real-time system health and automated plant shutdown.",
      },
    ],
    rangeTitle: "Inside the IEP Technologies Range",
    rangeSubtitle:
      "Explore active explosion suppressors, optical spark detectors, venting panels, and isolation valves.",
    rangeProducts: [
      {
        slug: "hrd-explosion-suppressor",
        name: "HRD High Rate Discharge Suppressor",
        subLabel: "Active Suppression",
        description:
          "Ultra-fast unit discharging extinguishing powder within milliseconds of deflagration detection.",
        footerTag: "NFPA / ATEX",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
      },
      {
        slug: "spark-detector-sd300-ex",
        name: "Spark Detector SD300-EX & SDF300-EX",
        subLabel: "Atexon® Spark Detection",
        description:
          "180° panoramic VIS/NIR/IR sensor detecting hot embers through dense material flows.",
        footerTag: "Zone 20 Rated",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
      },
      {
        slug: "explosion-venting-panels",
        name: "Explosion Venting Panels",
        subLabel: "Passive Pressure Relief",
        description:
          "Precision-engineered rupture panels for safe outdoor and indoor flameless venting.",
        footerTag: "EN 14797",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
      },
      {
        slug: "chemical-mechanical-isolation",
        name: "Chemical & Mechanical Isolation",
        subLabel: "Propagation Barriers",
        description:
          "Fast-acting flap valves and chemical barriers blocking flame travel through ductwork.",
        footerTag: "EN 16447",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_14_58_AM_wgyktx_X5II5f9U0.png",
      },
    ],
    featuredProduct: {
      name: "HRD (High Rate Discharge) Explosion Suppressor",
      category: "Explosion Suppression",
      description:
        "Ultra-fast explosion suppression unit that discharges extinguishing powder within milliseconds of deflagration detection.",
      specs: [
        "Millisecond deployment speed",
        "Food and pharmaceutical grade powders",
        "Integrated pressure monitoring",
      ],
    },
  },
  {
    name: "Hydrorex",
    slug: "hydrorex",
    tagline: "High Pressure Testing Equipment & Power Units",
    description:
      "Specialized hydrostatic pressure testing systems, hydraulic power packs, and offshore calibration equipment.",
    origin: "Europe",
    industry: "Pressure Testing & Hydraulics",
    accentColor: "#0284C7",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
    heroBannerTitle:
      "Specialised Hydrorex High-Pressure Testing & Recording Solutions",
    overviewTitle: "What Are Hydrorex Systems?",
    overviewDescription:
      "Hydrorex supplies portable hydrostatic test rigs, air-driven hydraulic power packs, high-pressure manifolds, and calibrated circular chart recorder consumables for oilfield, marine, pipeline, and industrial valve pressure verification up to 30,000 PSI.",
    statCircles: [
      { value: "30K PSI", label: "Max Test Rating" },
      { value: "100%", label: "Calibrated Charts" },
      { value: "Offshore", label: "Marine Grade" },
      { value: "Ex-Stock", label: "Dubai Ready" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Oilfield services, shipyards, valve workshops, and pipeline commissioning teams.",
      },
      {
        title: "Pressure Verification",
        description:
          "Accurate hydrostatic testing and permanent chart recording for compliance sign-off.",
      },
      {
        title: "Universal Recorder Fit",
        description:
          "Charts and pens compatible with Barton, Palmer, OGME, Hydrorex, and Sonceboz.",
      },
      {
        title: "Built for the Field",
        description:
          "Stainless steel manifolds, air-driven pumps, and moisture-resistant archival chart stock.",
      },
    ],
    applicationCards: [
      {
        title: "Pipeline & Wellhead Testing",
        description:
          "Portable air-driven test rigs verify integrity of flowlines, BOPs, and manifolds.",
      },
      {
        title: "Valve & Vessel Certification",
        description:
          "Precision pressure generation and dual-scale gauges for workshop and site recertification.",
      },
      {
        title: "Hydrostatic Chart Recording",
        description:
          "8\" and 12\" calibrated circular charts in 1-hour to 7-day rotations for audit records.",
      },
      {
        title: "Marine & Shipyard Hydraulics",
        description:
          "Corrosion-resistant stainless steel testing assemblies built for offshore deck use.",
      },
      {
        title: "High-Fidelity Recorder Pens",
        description:
          "Disposable fiber-tipped pens engineered for skip-free, blotch-free pressure traces.",
      },
      {
        title: "Custom Test Skids & Manifolds",
        description:
          "Self-contained hydraulic power packs tailored to specific pressure and flow requirements.",
      },
    ],
    rangeTitle: "Inside the Hydrorex Range",
    rangeSubtitle:
      "Explore hydrostatic test rigs, air-driven power packs, calibrated charts, and recorder pens.",
    rangeProducts: [
      {
        slug: "hpu-700-hydrostatic-test-rig",
        name: "HPU-700 Portable Hydrostatic Test Rig",
        subLabel: "Hydrostatic Test Unit",
        description:
          "Self-contained air-driven liquid pressure testing unit generating up to 10,000 PSI.",
        footerTag: "Air-Driven Pump",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
      },
      {
        slug: "circular-chart-recorder-papers-pens",
        name: "Circular Chart Recorder Papers & Pens",
        subLabel: "Pressure Recording Media",
        description:
          "Calibrated 8\" and 12\" circular charts & fiber pens for Barton, Palmer & Hydrorex drives.",
        footerTag: "Boxed in 100s",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
      },
      {
        slug: "air-driven-hydraulic-power-packs",
        name: "Air-Driven Hydraulic Power Packs",
        subLabel: "High-Pressure Power Units",
        description:
          "Compact pneumatic-to-hydraulic boosters for safe operation in hazardous oilfield zones.",
        footerTag: "Up to 30K PSI",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
      },
      {
        slug: "high-pressure-manifolds-gauges",
        name: "High-Pressure Manifolds & Gauges",
        subLabel: "Test Instrumentation",
        description:
          "Stainless steel needle valves, bleed manifolds, and glycerine-filled test gauges.",
        footerTag: "Calibrated",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_19_2026_02_25_34_PM_vxf4pk_4JNK3Tx0f.png",
      },
    ],
    featuredProduct: {
      name: "HPU-700 Portable Hydrostatic Test Rig",
      category: "Pressure Testing",
      description:
        "Self-contained air-driven liquid pressure testing unit capable of generating hydraulic pressures up to 10,000 PSI.",
      specs: [
        "Air driven hydraulic pump",
        "Stainless steel pressure manifold",
        "Precision dual-scale pressure gauge",
      ],
    },
  },
  {
    name: "Shimada",
    slug: "shimada",
    tagline: "Explosion-Proof Electrical & Lighting Fixtures",
    description:
      "Certified explosion-proof luminaires, junction boxes, and electrical control stations for hazardous Zone 1 and Zone 2 environments.",
    origin: "Japan",
    industry: "Hazardous Area Electrical",
    accentColor: "#8B5CF6",
    heroImage:
      "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_35_16_AM_oujykq_8ikl4G5Nh.png",
    heroBannerTitle:
      "Specialised Shimada Explosion-Proof Electrical & Lighting Solutions",
    overviewTitle: "What Are Shimada Ex-Proof Solutions?",
    overviewDescription:
      "Manufactured by SHIMADA Electric Japan, Shimada explosion-proof luminaires, flameproof flexible conduits, junction boxes, and control stations are engineered for Zone 1, Zone 2, and Zone 21 hazardous areas across petrochemical plants, offshore rigs, and marine vessels.",
    statCircles: [
      { value: "Ex d IIC", label: "Flameproof Rated" },
      { value: "IP66/67", label: "Ingress Sealing" },
      { value: "Zone 1/21", label: "Hazardous Areas" },
      { value: "Japan", label: "Shimada Quality" },
    ],
    diagramFeatures: [
      {
        title: "Industries Served",
        description:
          "Petrochemical refineries, offshore platforms, marine decks, and hazardous terminals.",
      },
      {
        title: "Explosion Protection",
        description:
          "Ex d IIC Gb and Ex tb IIIC Db certified enclosures contain internal sparks safely.",
      },
      {
        title: "Marine-Grade Durability",
        description:
          "Copper-free aluminium, stainless steel braiding, and salt-spray resistant coatings.",
      },
      {
        title: "Vibration & Ingress Safe",
        description:
          "Flexible conduits absorb heavy motor vibration while maintaining IP66/IP67 sealing.",
      },
    ],
    applicationCards: [
      {
        title: "Hazardous Area Lighting",
        description:
          "High-lumen Ex-proof LED floodlights and linear luminaires for process decks and walkways.",
      },
      {
        title: "Ex-Proof Flexible Conduits",
        description:
          "SFC series flameproof conduits connect vibrating motors and pumps in Zone 1 & 21.",
      },
      {
        title: "Junction Boxes & Enclosures",
        description:
          "Certified Ex d and Ex e terminal boxes built for corrosive marine and desert climates.",
      },
      {
        title: "Control Stations & Switches",
        description:
          "Local start/stop pushbuttons, emergency stops, and selector switches for hazardous zones.",
      },
      {
        title: "Cable Glands & Unions",
        description:
          "Brass and stainless steel flameproof fittings ensuring gas-tight cable termination.",
      },
      {
        title: "Offshore & Tank Farm Power",
        description:
          "Reliable explosion-proof distribution hardware engineered for -20°C to +80°C operation.",
      },
    ],
    rangeTitle: "Inside the Shimada Range",
    rangeSubtitle:
      "Explore Japanese-engineered EX-Proof Conduits, EX-Proof Junction Boxes, and EX-proof Cable Glands.",
    rangeProducts: [
      {
        slug: "sfc-flexible-conduits",
        name: "EX-Proof Conduits",
        subLabel: "Shimada",
        description:
          "SHIMADA SFC Series Ex-Proof Flexible Conduits for protected hazardous area cable routing.",
        footerTag: "SFC Series",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_35_16_AM_oujykq_8ikl4G5Nh.png",
      },
      {
        slug: "ex-proof-junction-boxes",
        name: "EX-Proof Junction Boxes",
        subLabel: "Shimada",
        description:
          "Certified Ex d / Ex e hazardous area enclosures for safe electrical wiring distribution.",
        footerTag: "IP66 / IP67",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_25_13_AM_cardgh_AiR9hqBQt.png",
      },
      {
        slug: "ex-proof-cable-glands",
        name: "EX-proof Cable Glands",
        subLabel: "Shimada",
        description:
          "E1TF & E1WF-M20 ATEX certified armored cable glands with compound barrier seal.",
        footerTag: "Ex d IIC / IP66",
        imageUrl:
          "https://ik.imagekit.io/ocxgdj8ih/ghwasa-migrated/ChatGPT_Image_Jun_21_2026_11_30_38_AM_w06mil_si1No-iyG.png",
      },
    ],
    featuredProduct: {
      name: "EX-Proof Conduits (SFC Series)",
      category: "Hazardous Area Electrical",
      description:
        "Certified Ex d IIC Gb flameproof flexible conduits designed for vibrating motors and hazardous area installations.",
      specs: [
        "Ex d IIC Gb / Ex tb IIIC Db certification",
        "IP66 / IP67 ingress protection",
        "Stainless steel braided core",
      ],
    },
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
}
