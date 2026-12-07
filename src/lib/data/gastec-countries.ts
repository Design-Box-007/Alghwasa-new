export interface CountryIndustryCard {
  title: string;
  description: string;
}

export interface GastecCountryData {
  slug: string;
  countryName: string;
  countryDisplay: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage: string;
  introTitle: string;
  introDescription: string;
  industriesTitle: string;
  industriesSubtitle: string;
  industries: CountryIndustryCard[];
  catalogTitle: string;
  catalogSubtitle: string;
}

export const GASTEC_COUNTRIES: GastecCountryData[] = [
  {
    slug: "gastec-saudi-arabia",
    countryName: "Saudi Arabia",
    countryDisplay: "Saudi Arabia (KSA)",
    navLabel: "GASTEC Saudi Arabia",
    metaTitle: "GASTEC Saudi Arabia | Authorized Distributor & Detector Tubes | Al Ghwasa",
    metaDescription:
      "Your official source for genuine Japanese GASTEC gas detector tubes, GV-100S sampling pumps, and toxic gas monitors across Jubail, Dammam, Riyadh, Jeddah, Al Khobar, and Yanbu.",
    heroTitle: "GASTEC Gas Detector Tubes & Sampling Pumps in Saudi Arabia",
    heroSubtitle:
      "Your official source for genuine Japanese GASTEC gas detector tubes, GV-100S sampling pumps, and toxic gas monitors across Jubail, Dammam, Riyadh, Jeddah, Al Khobar, and Yanbu.",
    heroCtaLabel: "Request a Quote for Saudi Arabia",
    heroImage: "/images/gastec-countries/saudi-arabia.png",
    introTitle: "Authorized GASTEC Supplier & Support for the Kingdom of Saudi Arabia",
    introDescription:
      "Al Ghwasa is the premier authorized distributor of GASTEC Corporation Japan products in Saudi Arabia. We support the Kingdom's critical oil, gas, petrochemical, and municipal sectors with direct access to over 500 direct-reading gas detector tubes, precision manual sampling pumps (GV-100S / GV-110S), automatic air samplers, and H2S data loggers.",
    industriesTitle: "Tailored Gas Detection for Critical Industries in Saudi Arabia (KSA)",
    industriesSubtitle:
      "Whether you are operating in the industrial complexes of Jubail and Yanbu, offshore in the Arabian Gulf, or managing municipal utilities in Riyadh and Jeddah, our dedicated team delivers rapid shipment, verified Japanese calibration, and full technical compliance with Saudi Aramco, SABIC, and Royal Commission safety benchmarks.",
    industries: [
      {
        title: "Oil, Gas & Petrochemical Refineries",
        description:
          "Accurate measurement of H2S, benzene, mercaptans, hydrocarbons, and toxic gas releases during plant operations and maintenance shutdowns.",
      },
      {
        title: "Confined Space Entry & Tank Cleaning",
        description:
          "Remote pre-entry testing using GV-100S pumps and 351A extension hoses (5m to 30m) without personnel entering hazardous atmospheres.",
      },
      {
        title: "Sewer & Wastewater Management",
        description:
          "Continuous 24/7 corrosion prevention and odor logging using the GASTEC GHS-8AT-EX H2S data logger in municipal pipeline networks.",
      },
      {
        title: "Container & Cargo Fumigation",
        description:
          "Testing residual fumigant gases (Phosphine, Methyl Bromide, Sulfuryl Fluoride) in import/export shipping containers at KSA sea ports.",
      },
    ],
    catalogTitle: "GASTEC Product Range & Detection Equipment in Saudi Arabia (KSA)",
    catalogSubtitle:
      "Browse genuine Japanese GASTEC detector tubes, sampling pumps, data loggers, and calibration systems available for direct supply across Saudi Arabia (KSA).",
  },
  {
    slug: "gastec-qatar",
    countryName: "Qatar",
    countryDisplay: "Qatar",
    navLabel: "GASTEC Qatar",
    metaTitle: "GASTEC Qatar | Authorized Distributor & Detector Tubes | Al Ghwasa",
    metaDescription:
      "Official GASTEC distributor supplying LNG facilities, petrochemical plants, and marine terminals in Doha, Ras Laffan, Mesaieed, and Dukhan.",
    heroTitle: "GASTEC Gas Detector Tubes & Sampling Equipment in Qatar",
    heroSubtitle:
      "Official GASTEC distributor supplying LNG facilities, petrochemical plants, and marine terminals in Doha, Ras Laffan, Mesaieed, and Dukhan.",
    heroCtaLabel: "Request a Quote for Qatar",
    heroImage: "/images/gastec-countries/qatar.png",
    introTitle: "Reliable GASTEC Distribution for Qatar's LNG & Petrochemical Infrastructure",
    introDescription:
      "Al Ghwasa is the authorized distributor for GASTEC Japan in Qatar. We supply high-precision colorimetric detector tubes, GV-100S sampling pumps, and hazardous gas monitoring instruments tailored to the demanding safety requirements of Qatar's world-leading LNG production facilities and downstream chemical industries.",
    industriesTitle: "Tailored Gas Detection for Critical Industries in Qatar",
    industriesSubtitle:
      "From Ras Laffan Industrial City to Mesaieed and Doha, our clients rely on GASTEC's proven Japanese technology for fast, accurate spot checks of H2S, carbon monoxide, nitrogen dioxide, amines, and volatile organic compounds (VOCs).",
    industries: [
      {
        title: "LNG Production & Cryogenic Terminals",
        description:
          "Detection of trace contaminants, acid gases, and mercaptans in natural gas processing and cryogenic storage units.",
      },
      {
        title: "Offshore Marine & Tankers",
        description:
          "Pre-docking gas-free inspections, cargo hold toxic gas testing, and ballast tank confined space entry testing.",
      },
      {
        title: "Wastewater & Sewer Networks",
        description:
          "Continuous H2S tracking and corrosion prevention using the GASTEC GHS-8AT-EX monitor in municipal pipeline systems.",
      },
    ],
    catalogTitle: "GASTEC Product Range & Detection Equipment in Qatar",
    catalogSubtitle:
      "Browse genuine Japanese GASTEC detector tubes, sampling pumps, data loggers, and calibration systems available for direct supply across Qatar.",
  },
  {
    slug: "gastec-oman",
    countryName: "Oman",
    countryDisplay: "Oman",
    navLabel: "GASTEC Oman",
    metaTitle: "GASTEC Oman | Authorized Distributor & Detector Tubes | Al Ghwasa",
    metaDescription:
      "Authorized GASTEC Japan distributor serving Muscat, Sohar, Salalah, Duqm, and Nimr with genuine gas detector tubes, sampling pumps, and toxic gas monitors.",
    heroTitle: "GASTEC Gas Detector Tubes & Safety Solutions in Oman",
    heroSubtitle:
      "Authorized GASTEC Japan distributor serving Muscat, Sohar, Salalah, Duqm, and Nimr with genuine gas detector tubes, sampling pumps, and toxic gas monitors.",
    heroCtaLabel: "Request a Quote for Oman",
    heroImage: "/images/gastec-countries/oman.png",
    introTitle: "Official GASTEC Partner for the Sultanate of Oman",
    introDescription:
      "Al Ghwasa supplies genuine GASTEC gas detection tubes, manual sampling pump kits (GV-100S / GV-110S), and calibration accessories to the Sultanate of Oman. We partner with PDO contractors, refineries in Sohar and Duqm, and marine operators in Salalah to provide dependable gas measurement solutions.",
    industriesTitle: "Tailored Gas Detection for Critical Industries in Oman",
    industriesSubtitle:
      "With proven durability in harsh desert and maritime environments, GASTEC detector tubes offer spot testing for over 500 toxic and combustible gases without requiring electrical charging or complex field calibration.",
    industries: [
      {
        title: "Upstream Oilfield & EOR Operations",
        description:
          "Rapid sour gas (H2S) and carbon dioxide detection in oilfields across Marmul, Nimr, and Fahud.",
      },
      {
        title: "Marine & Ship Repair",
        description:
          "Gas-free certification for drydocks and vessel tank inspections in Duqm and Salalah.",
      },
      {
        title: "Environmental & Air Quality Monitoring",
        description:
          "Low-level measurement of ambient pollutants, odor compounds, and industrial stack emissions.",
      },
    ],
    catalogTitle: "GASTEC Product Range & Detection Equipment in Oman",
    catalogSubtitle:
      "Browse genuine Japanese GASTEC detector tubes, sampling pumps, data loggers, and calibration systems available for direct supply across Oman.",
  },
  {
    slug: "gastec-kuwait",
    countryName: "Kuwait",
    countryDisplay: "Kuwait",
    navLabel: "GASTEC Kuwait",
    metaTitle: "GASTEC Kuwait | Authorized Distributor & Detector Tubes | Al Ghwasa",
    metaDescription:
      "Authorized GASTEC distributor serving Kuwait City, Ahmadi, Shuaiba, and Mina Al Ahmadi with authentic detector tubes, GV-100S pumps, and gas monitors.",
    heroTitle: "GASTEC Gas Detector Tubes & Sampling Equipment in Kuwait",
    heroSubtitle:
      "Authorized GASTEC distributor serving Kuwait City, Ahmadi, Shuaiba, and Mina Al Ahmadi with authentic detector tubes, GV-100S pumps, and gas monitors.",
    heroCtaLabel: "Request a Quote for Kuwait",
    heroImage: "/images/gastec-countries/kuwait.png",
    introTitle: "Authorized GASTEC Products for Kuwait's Oil, Gas & Petrochemical Sector",
    introDescription:
      "Al Ghwasa provides genuine GASTEC gas detector tubes and sampling devices to industrial, refining, and marine operators in Kuwait. We support KNPC, KOC contractors, and petrochemical complexes with verified Japanese detection technology.",
    industriesTitle: "Tailored Gas Detection for Critical Industries in Kuwait",
    industriesSubtitle:
      "GASTEC's comprehensive portfolio includes direct-reading tubes for hydrogen sulfide, sulfur dioxide, mercaptans, benzene, and toxic chemical agents, alongside specialized remote sampling lines for storage tanks and underground chambers.",
    industries: [
      {
        title: "Refineries & Petrochemical Processing",
        description:
          "Precise measurement of toxic process gases, amines, and sulfur compounds during operations.",
      },
      {
        title: "Confined Space Entry",
        description:
          "Pre-entry air verification in storage tanks and process vessels using extension hoses.",
      },
      {
        title: "Municipal Wastewater Corrosion Prevention",
        description:
          "Continuous H2S data logging with the GASTEC GHS-8AT-EX in sewer infrastructure.",
      },
    ],
    catalogTitle: "GASTEC Product Range & Detection Equipment in Kuwait",
    catalogSubtitle:
      "Browse genuine Japanese GASTEC detector tubes, sampling pumps, data loggers, and calibration systems available for direct supply across Kuwait.",
  },
  {
    slug: "gastec-bahrain",
    countryName: "Bahrain",
    countryDisplay: "Bahrain",
    navLabel: "GASTEC Bahrain",
    metaTitle: "GASTEC Bahrain | Authorized Distributor & Detector Tubes | Al Ghwasa",
    metaDescription:
      "Authorized GASTEC Japan distributor supplying Manama, Sitra, Hidd, and Alba industrial zones with genuine gas detector tubes and sampling devices.",
    heroTitle: "GASTEC Gas Detector Tubes & Pump Systems in Bahrain",
    heroSubtitle:
      "Authorized GASTEC Japan distributor supplying Manama, Sitra, Hidd, and Alba industrial zones with genuine gas detector tubes and sampling devices.",
    heroCtaLabel: "Request a Quote for Bahrain",
    heroImage: "/images/gastec-countries/bahrain.png",
    introTitle: "Authorized GASTEC Distribution in the Kingdom of Bahrain",
    introDescription:
      "Al Ghwasa is the authorized distributor of GASTEC Corporation in Bahrain. We provide industrial plants, petroleum refineries in Sitra, aluminum smelters, and maritime operators in Hidd with rapid access to genuine GASTEC colorimetric detector tubes and sampling pumps.",
    industriesTitle: "Tailored Gas Detection for Critical Industries in Bahrain",
    industriesSubtitle:
      "Our clients benefit from instantaneous toxic gas measurement, zero-warmup spot testing, and certified Japanese calibration quality across all safety operations.",
    industries: [
      {
        title: "Petroleum Refining & Storage",
        description:
          "Spot checks for H2S, sulfur dioxide, and aromatic hydrocarbons in refinery environments.",
      },
      {
        title: "Aluminum Smelting & Heavy Industry",
        description:
          "Measurement of HF, CO, SO2, and process emissions in industrial manufacturing facilities.",
      },
      {
        title: "Marine & Ship Repair",
        description:
          "Tank testing and gas-free safety verification at ASRY drydock and regional ports.",
      },
    ],
    catalogTitle: "GASTEC Product Range & Detection Equipment in Bahrain",
    catalogSubtitle:
      "Browse genuine Japanese GASTEC detector tubes, sampling pumps, data loggers, and calibration systems available for direct supply across Bahrain.",
  },
];

export function getGastecCountryBySlug(slug: string): GastecCountryData | undefined {
  return GASTEC_COUNTRIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}
