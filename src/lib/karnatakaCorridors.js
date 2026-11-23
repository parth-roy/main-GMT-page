/**
 * src/lib/karnatakaCorridors.js
 * 
 * Centralized Highway Freight Corridor Registry for Karnataka.
 * Maps high-volume FTL & LTL trade lanes with distances, transit hours, toll plaza costs,
 * dominant cargo verticals, and vehicle pricing models.
 */

export const KARNATAKA_CORRIDORS = [
  // --- BENGALURU TO NORTH KARNATAKA (NH-48 SPINE) ---
  {
    slug: "bengaluru-to-hubballi",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Hubballi-Dharwad",
    destinationSlug: "hubballi-dharwad",
    distanceKm: 410,
    transitHours: "7 - 9 hours",
    highway: "NH-48 (Bengaluru-Pune National Highway)",
    tollPlazas: ["Jasthol Toll Plaza", "Karjeevanahalli Toll Plaza", "Guilalu Toll Plaza", "Chalageri Toll Plaza", "Bankapur Toll Plaza"],
    estimatedTollRs: 520,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Consumer electronics", "FMCG cartons", "Machine tools", "Textile fabrics"],
    backhaulRating: "Very High",
    backhaulCargo: ["Cotton bales", "Agro seeds", "Pulses", "Light engineering spares"],
    description: "The primary industrial spine linking Karnataka's capital to the commercial and logistics capital of North Karnataka via the 6-lane NH-48."
  },
  {
    slug: "bengaluru-to-belagavi",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Belagavi",
    destinationSlug: "belagavi",
    distanceKm: 510,
    transitHours: "9 - 11 hours",
    highway: "NH-48 (Golden Quadrilateral)",
    tollPlazas: ["Jasthol Toll Plaza", "Chalageri Toll Plaza", "Bankapur Toll Plaza", "Hirebagewadi Toll Plaza"],
    estimatedTollRs: 680,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["FMCG distribution", "Automotive components", "Packaging raw materials"],
    backhaulRating: "High",
    backhaulCargo: ["Cast iron foundry castings", "Automotive crankshafts", "Hydraulic assemblies", "Sugar bags"],
    description: "Strategic industrial freight corridor connecting Bengaluru's manufacturing centers with Belagavi's heavy foundry and machining clusters."
  },
  {
    slug: "bengaluru-to-tumakuru",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Tumakuru",
    destinationSlug: "tumakuru",
    distanceKm: 70,
    transitHours: "1.5 - 2 hours",
    highway: "NH-48 (Tumkur Road)",
    tollPlazas: ["Nelamangala Toll Plaza", "Jasthol Toll Plaza"],
    estimatedTollRs: 140,
    dominantTrucks: ["tata-ace", "bolero-pickup", "14ft-truck", "32ft-container"],
    cargoSpecialties: ["Food processing feeds", "Engineering tools", "Automotive castings"],
    backhaulRating: "Very High",
    backhaulCargo: ["Copra & coconut oil", "Finished machinery", "Stone aggregate"],
    description: "High-frequency feeder corridor connecting Peenya with Vasanthanarasapura Industrial Park."
  },
  {
    slug: "bengaluru-to-davanagere",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Davanagere",
    destinationSlug: "davanagere",
    distanceKm: 260,
    transitHours: "4.5 - 5.5 hours",
    highway: "NH-48",
    tollPlazas: ["Nelamangala Toll Plaza", "Karjeevanahalli Toll Plaza", "Guilalu Toll Plaza"],
    estimatedTollRs: 340,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Retail packaged goods", "Hardware supplies", "Building materials"],
    backhaulRating: "High",
    backhaulCargo: ["Maize/corn bags", "Woven textile rolls", "Sugar", "Puffed rice (Mandakki)"],
    description: "Central Karnataka commercial artery linking Bengaluru distribution with Davanagere's textile and agricultural trade hub."
  },

  // --- BENGALURU TO COASTAL KARNATAKA & PORTS (NH-75 & NH-275) ---
  {
    slug: "bengaluru-to-mangalore",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Mangaluru (NMPT Port)",
    destinationSlug: "mangalore",
    distanceKm: 350,
    transitHours: "8 - 10 hours",
    highway: "NH-75 (via Kunigal - Hassan - Shiradi Ghat)",
    tollPlazas: ["Bellur Cross Toll Plaza", "Shantigrama Toll Plaza", "Brahmarakotlu Toll Plaza"],
    estimatedTollRs: 410,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["Export coffee", "Machine tools", "Industrial chemicals", "Electronic items"],
    backhaulRating: "Very High",
    backhaulCargo: ["Imported timber", "Petrochemicals", "Imported fertilizers", "Tile ceramics", "Frozen marine seafood"],
    description: "The economic lifeline connecting Bengaluru's production lines with Karnataka's sole deep-water maritime gateway at New Mangalore Port Trust."
  },
  {
    slug: "bengaluru-to-udupi",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Udupi",
    destinationSlug: "udupi",
    distanceKm: 405,
    transitHours: "9 - 11 hours",
    highway: "NH-75 & NH-66 Coastal Highway",
    tollPlazas: ["Bellur Cross Toll Plaza", "Shantigrama Toll Plaza", "Surathkal/Hejamadi Toll Plaza"],
    estimatedTollRs: 490,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Consumer appliances", "Industrial components", "Hospital tech equipment"],
    backhaulRating: "High",
    backhaulCargo: ["Frozen seafood (Reefer)", "Cashew kernels", "Roofing tiles", "Printing supplies"],
    description: "Key coastal logistics lane serving Udupi, Manipal educational and medical hub, and Malpe fishing harbor."
  },
  {
    slug: "bengaluru-to-karwar",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Karwar Port",
    destinationSlug: "karwar",
    distanceKm: 520,
    transitHours: "11 - 13 hours",
    highway: "NH-48 to Hubballi, then NH-63 to Ankola/Karwar",
    tollPlazas: ["Nelamangala Toll Plaza", "Chalageri Toll Plaza", "Bankapur Toll Plaza"],
    estimatedTollRs: 580,
    dominantTrucks: ["20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["Machinery parts", "Chemical supplies", "Construction steel"],
    backhaulRating: "Medium",
    backhaulCargo: ["Paper rolls (Dandeli)", "Industrial sea salt", "Marine cargo", "Timber"],
    description: "North coastal freight lane linking Karnataka's capital to Uttara Kannada maritime ports and Dandeli paper manufacturing."
  },

  // --- BENGALURU TO SOUTHERN & AGRO BELTS (NH-275 & NH-766) ---
  {
    slug: "bengaluru-to-mysuru",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Mysuru",
    destinationSlug: "mysuru",
    distanceKm: 145,
    transitHours: "2.5 - 3.5 hours",
    highway: "NH-275 (Bengaluru-Mysuru 10-Lane Expressway)",
    tollPlazas: ["Kaniminike Toll Plaza", "Sheshagirihalli Toll Plaza"],
    estimatedTollRs: 330,
    dominantTrucks: ["tata-ace", "bolero-pickup", "14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["E-commerce parcels", "FMCG cartons", "Apparel", "Apartment household shifting"],
    backhaulRating: "Very High",
    backhaulCargo: ["Automotive tyres", "Pharma APIs", "Instant coffee", "Sandalwood products"],
    description: "Ultra-high-frequency express freight lane serving the two largest economic centers in South Karnataka with same-day turnaround."
  },
  {
    slug: "bengaluru-to-hassan",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Hassan",
    destinationSlug: "hassan",
    distanceKm: 185,
    transitHours: "3.5 - 4.5 hours",
    highway: "NH-75 (Bengaluru-Mangaluru Highway)",
    tollPlazas: ["Nelamangala Toll Plaza", "Bellur Cross Toll Plaza", "Shantigrama Toll Plaza"],
    estimatedTollRs: 280,
    dominantTrucks: ["bolero-pickup", "14ft-truck", "20ft-truck"],
    cargoSpecialties: ["Fertilizers", "Industrial consumables", "Packaged goods"],
    backhaulRating: "High",
    backhaulCargo: ["Green coffee beans", "Black pepper", "Export garments (Hassan SEZ)", "Potatoes"],
    description: "Gateway corridor to the Malnad coffee country and Hassan Special Economic Zone."
  },

  // --- BENGALURU TO STEEL, MINING & CEMENT BELTS ---
  {
    slug: "bengaluru-to-ballari",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Ballari (JSW Toranagallu)",
    destinationSlug: "ballari",
    distanceKm: 315,
    transitHours: "6 - 7.5 hours",
    highway: "NH-48 to Chitradurga, then NH-50/NH-67",
    tollPlazas: ["Nelamangala Toll Plaza", "Karjeevanahalli Toll Plaza", "Challakere Toll Plaza"],
    estimatedTollRs: 410,
    dominantTrucks: ["20ft-truck", "22ft-truck", "40ft-trailer", "Multi-Axle Flatbed"],
    cargoSpecialties: ["Mining machinery spares", "Hydraulic oils", "Refractory bricks"],
    backhaulRating: "Very High",
    backhaulCargo: ["Hot rolled steel coils", "TMT steel bars", "Steel billets & wire rods", "Pelletised ore"],
    description: "Heavy-haul industrial corridor supplying South India's construction and manufacturing sectors with raw steel from JSW Vijayanagar."
  },
  {
    slug: "bengaluru-to-kalaburagi",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Kalaburagi (Sedam)",
    destinationSlug: "kalaburagi",
    distanceKm: 570,
    transitHours: "11 - 13 hours",
    highway: "NH-44 to Gooty, then NH-150 / NH-50",
    tollPlazas: ["Bagepalli Toll Plaza", "Marur Toll Plaza", "Gooty Toll Plaza", "Sedam Checkpost"],
    estimatedTollRs: 640,
    dominantTrucks: ["20ft-truck", "22ft-truck", "40ft-trailer"],
    cargoSpecialties: ["Heavy machinery spares", "Packaged foods", "Agricultural implements"],
    backhaulRating: "High",
    backhaulCargo: ["Portland cement bags (UltraTech/ACC)", "Bulk clinker", "Tur dal (Pigeon pea)"],
    description: "Dedicated infrastructure supply corridor transporting cement from South India's cement capital directly to Bengaluru real estate and infra sites."
  },
  {
    slug: "bengaluru-to-raichur",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Raichur (Sindhanur)",
    destinationSlug: "raichur",
    distanceKm: 410,
    transitHours: "8 - 10 hours",
    highway: "NH-44 via Anantapur & Guntakal to Raichur",
    tollPlazas: ["Bagepalli Toll Plaza", "Marur Toll Plaza"],
    estimatedTollRs: 480,
    dominantTrucks: ["14ft-truck", "20ft-truck", "22ft-truck"],
    cargoSpecialties: ["Fertilizers", "Agro chemicals", "Commercial feeds"],
    backhaulRating: "Very High",
    backhaulCargo: ["Sona Masoori rice bags", "Raw cotton bales", "Pulses"],
    description: "Key agricultural grain supply corridor bringing export-quality Sona Masoori rice directly from Sindhanur mills to Bengaluru markets."
  },

  // --- INTER-REGIONAL KARNATAKA FREIGHT CORRIDORS ---
  {
    slug: "mangalore-to-bengaluru",
    origin: "Mangaluru",
    originSlug: "mangalore",
    destination: "Bengaluru",
    destinationSlug: "bengaluru",
    distanceKm: 350,
    transitHours: "8 - 10 hours",
    highway: "NH-75 (via Shiradi Ghat)",
    tollPlazas: ["Brahmarakotlu Toll Plaza", "Shantigrama Toll Plaza", "Bellur Cross Toll Plaza"],
    estimatedTollRs: 410,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["Imported chemicals", "Fertilizer bags", "Granite blocks", "Frozen seafood"],
    backhaulRating: "Very High",
    backhaulCargo: ["Machinery tools", "Export coffee bags", "Electronics", "Finished garments"],
    description: "Reverse port-to-factory supply corridor transporting imported raw materials from NMPT Port to Bengaluru factories."
  },
  {
    slug: "hubballi-to-belagavi",
    origin: "Hubballi-Dharwad",
    originSlug: "hubballi-dharwad",
    destination: "Belagavi",
    destinationSlug: "belagavi",
    distanceKm: 100,
    transitHours: "1.5 - 2.5 hours",
    highway: "NH-48 (6-Lane Corridor)",
    tollPlazas: ["Hirebagewadi Toll Plaza"],
    estimatedTollRs: 110,
    dominantTrucks: ["bolero-pickup", "14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Auto castings", "Sheet metal pressings", "Agro machinery parts"],
    backhaulRating: "Very High",
    backhaulCargo: ["Hydraulic components", "Forgings", "Sugar bags"],
    description: "High-density twin industrial cluster lane operating rapid shuttle trucks between Hubballi logistics hubs and Belagavi foundries."
  },
  {
    slug: "byadgi-to-bengaluru",
    origin: "Byadgi (Haveri)",
    originSlug: "byadgi",
    destination: "Bengaluru",
    destinationSlug: "bengaluru",
    distanceKm: 330,
    transitHours: "5.5 - 6.5 hours",
    highway: "NH-48",
    tollPlazas: ["Chalageri Toll Plaza", "Guilalu Toll Plaza", "Karjeevanahalli Toll Plaza"],
    estimatedTollRs: 410,
    dominantTrucks: ["bolero-pickup", "14ft-truck", "17ft-truck", "32ft-container"],
    cargoSpecialties: ["Byadgi dry red chilli", "Spice extracts", "Hybrid seeds"],
    backhaulRating: "High",
    backhaulCargo: ["Packaging cartons", "Plastic tarpaulins", "Consumer goods"],
    description: "Major spice trade highway supplying Byadgi chillies to food processing corporations and wholesale spice merchants in Bengaluru."
  },
  {
    slug: "ballari-to-mangalore",
    origin: "Ballari",
    originSlug: "ballari",
    destination: "Mangaluru (NMPT Port)",
    destinationSlug: "mangalore",
    distanceKm: 420,
    transitHours: "9 - 11 hours",
    highway: "NH-50 & NH-169 / NH-75",
    tollPlazas: ["Chitradurga Toll Plaza", "Shantigrama Toll Plaza"],
    estimatedTollRs: 480,
    dominantTrucks: ["20ft-truck", "40ft-trailer", "Multi-Axle Heavy Deck"],
    cargoSpecialties: ["Export steel coils", "Iron ore pellets", "Granite blocks"],
    backhaulRating: "Medium",
    backhaulCargo: ["Coking coal", "Heavy equipment spares", "Liquid chemicals"],
    description: "Factory-to-port heavy freight route carrying finished steel from Ballari plants to international shipping vessels at NMPT."
  },

  // --- INTERSTATE TRUNK CORRIDORS FROM BENGALURU ---
  {
    slug: "bengaluru-to-chennai",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Chennai",
    destinationSlug: "chennai",
    distanceKm: 330,
    transitHours: "6 - 8 hours",
    highway: "NH-48 (via Hosur & Krishnagiri) / NH-75 via Kolar",
    tollPlazas: ["Attibele Toll Plaza", "Krishnagiri Toll Plaza", "Vaniyambadi Toll Plaza", "Pallikonda Toll Plaza", "Chennasamudram Toll Plaza"],
    estimatedTollRs: 460,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["Automotive components", "Electronics & hardware", "FMCG cartons", "Airfreight transfers"],
    backhaulRating: "Very High",
    backhaulCargo: ["Auto parts (Hyundai/Ford vendors)", "Export port containers", "Electrical goods"],
    description: "South India's highest-density industrial corridor connecting Karnataka's tech/aerospace capital with Tamil Nadu's automotive and port capital."
  },
  {
    slug: "bengaluru-to-hyderabad",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Hyderabad",
    destinationSlug: "hyderabad",
    distanceKm: 570,
    transitHours: "10 - 12 hours",
    highway: "NH-44 (North-South Golden Corridor)",
    tollPlazas: ["Bagepalli Toll Plaza", "Marur Toll Plaza", "Kasepalli Toll Plaza", "Pullur Toll Plaza", "Rompicherla Toll Plaza"],
    estimatedTollRs: 720,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Pharma APIs & formulations", "E-commerce hub linehaul", "Telecom hardware", "Consumer electronics"],
    backhaulRating: "Very High",
    backhaulCargo: ["Pharmaceutical goods", "Seed packets", "Packaging materials", "Electrical goods"],
    description: "Major tech-and-pharma corridor linking two of India's biggest IT and pharmaceutical epicenters via a 4/6-lane expressway."
  },
  {
    slug: "bengaluru-to-mumbai",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Mumbai / JNPT Port",
    destinationSlug: "mumbai",
    distanceKm: 990,
    transitHours: "20 - 24 hours",
    highway: "NH-48 (Western Industrial Corridor via Pune)",
    tollPlazas: ["Nelamangala Toll Plaza", "Hirebagewadi Toll Plaza", "Kognoli Toll Plaza", "Taswade Toll Plaza", "Khedshivapur Toll Plaza", "Mumbai-Pune Expressway Tolls"],
    estimatedTollRs: 1650,
    dominantTrucks: ["20ft-truck", "32ft-container", "40ft-trailer"],
    cargoSpecialties: ["Aerospace tooling", "Export electronics", "High-value apparel", "Automotive ancillary"],
    backhaulRating: "Very High",
    backhaulCargo: ["JNPT port container cargo", "Imported plastics", "Specialty chemicals", "Consumer electronics"],
    description: "India's premier commercial truck route linking the Silicon Valley of India with the financial capital and Nhava Sheva maritime terminal."
  },
  {
    slug: "bengaluru-to-pune",
    origin: "Bengaluru",
    originSlug: "bengaluru",
    destination: "Pune (Chakan/Bhosari)",
    destinationSlug: "pune",
    distanceKm: 840,
    transitHours: "16 - 19 hours",
    highway: "NH-48",
    tollPlazas: ["Hirebagewadi Toll Plaza", "Kognoli Toll Plaza", "Kinaye Toll Plaza", "Khedshivapur Toll Plaza"],
    estimatedTollRs: 1350,
    dominantTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    cargoSpecialties: ["Automotive engine components", "Industrial machinery", "Electrical switchgear"],
    backhaulRating: "Very High",
    backhaulCargo: ["Auto parts (Bajaj/Tata vendors)", "Forgings & pressings", "Consumer durables"],
    description: "Dedicated automotive supply line connecting Karnataka's auto corridors with Maharashtra's Chakan and Talegaon mega auto clusters."
  }
];

export function getCorridorBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  return KARNATAKA_CORRIDORS.find(c => c.slug === clean) || null;
}

export function getCorridorsByOrigin(originSlug) {
  if (!originSlug) return [];
  const clean = String(originSlug).toLowerCase().trim();
  return KARNATAKA_CORRIDORS.filter(c => c.originSlug === clean || c.origin.toLowerCase().includes(clean));
}

export function getCorridorsByDestination(destinationSlug) {
  if (!destinationSlug) return [];
  const clean = String(destinationSlug).toLowerCase().trim();
  return KARNATAKA_CORRIDORS.filter(c => c.destinationSlug === clean || c.destination.toLowerCase().includes(clean));
}

/**
 * Dynamic freight rate estimation formula based on distance, truck class, and toll.
 */
export function calculateFreightEstimate(distanceKm, vehicleSlug) {
  const km = Math.max(1, Number(distanceKm) || 10);
  const v = String(vehicleSlug || '14ft-truck').toLowerCase();

  let baseRate = 299;
  let perKm = 22;
  let driverBeta = 300;

  if (v.includes('ace') || v.includes('jeeto')) {
    baseRate = 299;
    perKm = 22;
    driverBeta = 300;
  } else if (v.includes('bolero') || v.includes('pickup') || v.includes('intra')) {
    baseRate = 449;
    perKm = 26;
    driverBeta = 400;
  } else if (v.includes('14') || v.includes('eicher')) {
    baseRate = 999;
    perKm = 38;
    driverBeta = 600;
  } else if (v.includes('17') || v.includes('19')) {
    baseRate = 1499;
    perKm = 46;
    driverBeta = 800;
  } else if (v.includes('20') || v.includes('22')) {
    baseRate = 2199;
    perKm = 58;
    driverBeta = 1000;
  } else if (v.includes('32') || v.includes('container')) {
    baseRate = 3499;
    perKm = 72;
    driverBeta = 1200;
  } else if (v.includes('40') || v.includes('trailer')) {
    baseRate = 4999;
    perKm = 95;
    driverBeta = 1500;
  }

  // Intercity discount factor for long distance (>150 km)
  let variableCost = 0;
  if (km > 150) {
    const discountedPerKm = perKm * 0.88; // 12% economy on long linehauls
    variableCost = km * discountedPerKm;
  } else {
    variableCost = km * perKm;
  }

  const estimatedFare = Math.round(baseRate + variableCost + (km > 100 ? driverBeta : 0));
  return {
    distanceKm: km,
    estimatedFare,
    fareRangeMin: Math.round(estimatedFare * 0.95),
    fareRangeMax: Math.round(estimatedFare * 1.08),
    perKmRate: perKm
  };
}
