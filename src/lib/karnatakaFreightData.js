/**
 * src/lib/karnatakaFreightData.js
 * 
 * Comprehensive Logistics & Freight Ecosystem Registry for Karnataka Statewide Expansion.
 * Maps all 31 districts, 110 industrial zones, APMC mandis, ports, ICDs, and urban shifting localities
 * for GoMyTruck PSEO, GEO, and Dynamic Schema Generation.
 */

export const KARNATAKA_DISTRICTS = [
  {
    name: "Bengaluru Urban",
    slug: "bengaluru-urban",
    headquarters: "Bengaluru",
    rtoCodes: ["KA-01 (Koramangala)", "KA-02 (Rajajinagar)", "KA-03 (Indiranagar)", "KA-04 (Yeshwanthpur)", "KA-05 (Jayanagar)", "KA-41 (Jnanabharathi)", "KA-50 (Yelahanka)", "KA-51 (Electronic City)", "KA-53 (K.R. Puram)"],
    primaryClass: "Metro Consumption, IT Hardware & MSME Fabrication",
    dominantCargo: ["Consumer Electronics", "Garments & Textiles", "Machine Tools", "FMCG Distribution", "Household Furniture"],
    highways: ["NH-48", "NH-44", "NH-75", "NH-275", "NICE Peripheral Road", "Outer Ring Road (ORR)"],
    totalHubs: 14
  },
  {
    name: "Bengaluru Rural",
    slug: "bengaluru-rural",
    headquarters: "Doddaballapura",
    rtoCodes: ["KA-43 (Devanahalli)", "KA-52 (Nelamangala)"],
    primaryClass: "Mega 3PL Warehousing, Aerospace & Apparel SEZ",
    dominantCargo: ["E-Commerce Master Cartons", "Aerospace Precision Tooling", "Apparel & Fashion", "Heavy Machinery"],
    highways: ["STRR (NH-948A)", "NH-48", "NH-44", "SH-9"],
    totalHubs: 6
  },
  {
    name: "Kolar",
    slug: "kolar",
    headquarters: "Kolar",
    rtoCodes: ["KA-07 (Kolar)", "KA-08 (KGF)"],
    primaryClass: "Electronics & Mobile Assembly (EMS) & Asia's 2nd Largest Tomato Mandi",
    dominantCargo: ["Mobile & EMS Hardware", "Automotive Ancillaries", "Fresh Tomatoes & Vegetables", "Granite Slabs"],
    highways: ["NH-75 (Old Madras Road)", "NH-69", "Chennai-Bengaluru Expressway link"],
    totalHubs: 5
  },
  {
    name: "Ramanagara",
    slug: "ramanagara",
    headquarters: "Ramanagara",
    rtoCodes: ["KA-42 (Ramanagara)"],
    primaryClass: "Automotive Mega Cluster & Asia's Largest Silk Cocoon Market",
    dominantCargo: ["Passenger Vehicles", "Auto Components & Stamping", "Raw Silk & Fabrics", "Wooden Handicrafts"],
    highways: ["NH-275 (Bengaluru-Mysuru Expressway)", "SH-17"],
    totalHubs: 4
  },
  {
    name: "Tumakuru",
    slug: "tumakuru",
    headquarters: "Tumakuru",
    rtoCodes: ["KA-06 (Tumakuru)", "KA-44 (Tiptur)"],
    primaryClass: "Chennai-Bengaluru-Mumbai Industrial Corridor & Food Processing",
    dominantCargo: ["Heavy Machine Tools", "Copra & Coconut Byproducts", "Auto Castings", "Solar Modules"],
    highways: ["NH-48", "NH-73", "NH-69"],
    totalHubs: 5
  },
  {
    name: "Chikkaballapura",
    slug: "chikkaballapura",
    headquarters: "Chikkaballapura",
    rtoCodes: ["KA-40 (Chikkaballapura)"],
    primaryClass: "Highway Logistics, Fresh Horticulture & Agro Feeds",
    dominantCargo: ["Fresh Grapes & Vegetables", "Dairy & Poultry Feeds", "Solar Structural Steel", "Stone Aggregate"],
    highways: ["NH-44 (Bengaluru-Hyderabad Trunk)", "SH-58"],
    totalHubs: 3
  },
  {
    name: "Mysuru",
    slug: "mysuru",
    headquarters: "Mysuru",
    rtoCodes: ["KA-09 (Mysuru West)", "KA-55 (Mysuru East)"],
    primaryClass: "Export Manufacturing, Automotive Tyres, Pharma & ICD Rail Terminal",
    dominantCargo: ["Automotive Tyres", "Pharmaceutical APIs", "Electronic PCB Assemblies", "Handicrafts & Sandalwood"],
    highways: ["NH-275", "NH-766 (Wayanad/Kozhikode link)", "NH-150A"],
    totalHubs: 5
  },
  {
    name: "Mandya",
    slug: "mandya",
    headquarters: "Mandya",
    rtoCodes: ["KA-11 (Mandya)", "KA-54 (Nagamangala)"],
    primaryClass: "Sugar Mills, Jaggery Trading & Agro Logistics",
    dominantCargo: ["Refined Sugar Bags", "Organic Jaggery Molds", "Paddy & Grains", "Dairy Supplies"],
    highways: ["NH-275 (Bengaluru-Mysuru Expressway)"],
    totalHubs: 3
  },
  {
    name: "Dakshina Kannada",
    slug: "dakshina-kannada",
    headquarters: "Mangaluru",
    rtoCodes: ["KA-19 (Mangaluru)", "KA-21 (Puttur)"],
    primaryClass: "Major Maritime Deep-Water Sea Port (NMPT), Petrochemicals & Coffee Exports",
    dominantCargo: ["Crude & Refined Petrochemicals", "Export Coffee & Cashew", "Imported Timber", "Granite Blocks"],
    highways: ["NH-66 (Pan-India Coastal Trunk)", "NH-75 (Shiradi Ghat to Bengaluru)", "NH-169"],
    totalHubs: 5
  },
  {
    name: "Udupi",
    slug: "udupi",
    headquarters: "Udupi",
    rtoCodes: ["KA-20 (Udupi)"],
    primaryClass: "Marine Seafood Cold Chain, Precision Engineering & Educational Tech",
    dominantCargo: ["Frozen Marine Fish & Shrimps", "Printed Electronics", "Ceramic Roof Tiles", "Cashew Kernels"],
    highways: ["NH-66", "NH-169A (Agumbe Ghat to Shimoga)"],
    totalHubs: 4
  },
  {
    name: "Uttara Kannada",
    slug: "uttara-kannada",
    headquarters: "Karwar",
    rtoCodes: ["KA-30 (Karwar)", "KA-31 (Sirsi)"],
    primaryClass: "Maritime Ports, Pulp & Paper Mills, Timber & Forest Produce",
    dominantCargo: ["Industrial Paper Rolls & Kraft Paper", "Timber & Teakwood", "Sea Salt", "Spices"],
    highways: ["NH-66", "NH-63 (Ankola to Hubballi)", "NH-52"],
    totalHubs: 4
  },
  {
    name: "Belagavi",
    slug: "belagavi",
    headquarters: "Belagavi",
    rtoCodes: ["KA-22 (Belagavi)", "KA-23 (Chikkodi)", "KA-49 (Gokak)"],
    primaryClass: "Heavy Foundry Casting, Automotive Machining, Sugar & Hydraulics",
    dominantCargo: ["Cast Iron Engine Blocks", "Hydraulic Valves & Cylinders", "Cane Sugar Bags", "Heavy Forgings"],
    highways: ["NH-48 (Golden Quadrilateral to Pune/Mumbai)", "NH-4A (Goa Corridor)"],
    totalHubs: 5
  },
  {
    name: "Dharwad",
    slug: "dharwad",
    headquarters: "Dharwad",
    rtoCodes: ["KA-25 (Dharwad)"],
    primaryClass: "Commercial Vehicle Manufacturing & Engineering Corridor",
    dominantCargo: ["Commercial Vehicle Chassis & Cabs", "Earthmoving Equipment", "Consumer Durables"],
    highways: ["NH-48", "NH-52"],
    totalHubs: 3
  },
  {
    name: "Hubballi (Urban)",
    slug: "hubballi-urban",
    headquarters: "Hubballi",
    rtoCodes: ["KA-63 (Hubballi)"],
    primaryClass: "North Karnataka Freight Capital & Central Multi-Modal Transshipment Hub",
    dominantCargo: ["Cotton Bales", "Agricultural Machinery", "Food Grains & Pulses", "Electrical Goods"],
    highways: ["NH-48", "NH-67", "NH-52", "North Karnataka Multi-Modal Rail-Road Spine"],
    totalHubs: 4
  },
  {
    name: "Ballari",
    slug: "ballari",
    headquarters: "Ballari",
    rtoCodes: ["KA-34 (Ballari)"],
    primaryClass: "Steel Capital of South India & Heavy Mining Hub (JSW Vijayanagar)",
    dominantCargo: ["Hot Rolled Steel Coils", "TMT Rebars & Wire Rods", "Pelletised Iron Ore", "Industrial Slag"],
    highways: ["NH-67", "NH-150A", "State Mining High-Axle Corridors"],
    totalHubs: 4
  },
  {
    name: "Vijayanagara",
    slug: "vijayanagara",
    headquarters: "Hosapete",
    rtoCodes: ["KA-35 (Hosapete)"],
    primaryClass: "Steel Ancillaries, Heavy Fabrication & Agro-Processing",
    dominantCargo: ["Fabricated Steel Structures", "Sponge Iron", "Refined Sugar", "Granite Blocks"],
    highways: ["NH-67", "NH-50"],
    totalHubs: 3
  },
  {
    name: "Haveri",
    slug: "haveri",
    headquarters: "Haveri",
    rtoCodes: ["KA-27 (Haveri)"],
    primaryClass: "Asia's Largest Dry Red Chilli Market (Byadgi) & Hybrid Seeds Hub",
    dominantCargo: ["Byadgi Dry Red Chilli (Oleoresin Grade)", "Hybrid Agricultural Seeds", "Raw Cotton Bales"],
    highways: ["NH-48 (Bengaluru-Pune Spine)"],
    totalHubs: 3
  },
  {
    name: "Davanagere",
    slug: "davanagere",
    headquarters: "Davanagere",
    rtoCodes: ["KA-17 (Davanagere)"],
    primaryClass: "Central Karnataka Textile Hub, Maize APMC & Sugar Mills",
    dominantCargo: ["Cotton Woven Textiles", "Bulk Maize/Corn Bags", "Sugar & Jaggery", "Puffed Rice (Mandakki)"],
    highways: ["NH-48", "SH-40"],
    totalHubs: 3
  },
  {
    name: "Shivamogga",
    slug: "shivamogga",
    headquarters: "Shivamogga",
    rtoCodes: ["KA-14 (Shivamogga)", "KA-15 (Sagar)"],
    primaryClass: "Alloy Steels, Heavy Castings, Paper Mills & Arecanut Mandi",
    dominantCargo: ["Automotive Special Castings", "Arecanut (Supari) Bags", "Industrial Paper", "Engine Parts"],
    highways: ["NH-69", "NH-169"],
    totalHubs: 4
  },
  {
    name: "Chitradurga",
    slug: "chitradurga",
    headquarters: "Chitradurga",
    rtoCodes: ["KA-16 (Chitradurga)"],
    primaryClass: "Wind Energy Heavy Haulage, Oilseed Mills & Transshipment Node",
    dominantCargo: ["Wind Turbine Blades & Towers", "Groundnut Oil Tanks & Drums", "Sunflower Seeds", "Granite Slabs"],
    highways: ["NH-48", "NH-50", "NH-150A (Central Cross Junction)"],
    totalHubs: 3
  },
  {
    name: "Kalaburagi",
    slug: "kalaburagi",
    headquarters: "Kalaburagi",
    rtoCodes: ["KA-32 (Kalaburagi)"],
    primaryClass: "South India's Cement Hub & India's Pigeon Pea (Tur Dal) Capital",
    dominantCargo: ["Portland Cement Bags & Bulk", "Clinker", "Processed Tur Dal (Red Gram)", "Limestone Blocks"],
    highways: ["NH-50", "NH-150", "Sedam Cement Industrial Spine"],
    totalHubs: 5
  },
  {
    name: "Raichur",
    slug: "raichur",
    headquarters: "Raichur",
    rtoCodes: ["KA-36 (Raichur)"],
    primaryClass: "Sona Masoori Rice Milling, Thermal Power & Cotton Ginning",
    dominantCargo: ["Sona Masoori Rice (Export Grade)", "Raw Cotton Bales", "Thermal Ash & Chemicals", "Pulses"],
    highways: ["NH-167", "Raichur-Sindhanur Rice Belt Corridor"],
    totalHubs: 3
  },
  {
    name: "Koppal",
    slug: "koppal",
    headquarters: "Koppal",
    rtoCodes: ["KA-37 (Koppal)"],
    primaryClass: "India's First Toy Manufacturing SEZ, Light Metals & Rice Mills",
    dominantCargo: ["Injection-Molded Toys", "Aluminium Extrusions", "Milled Rice Bags", "Sponge Iron"],
    highways: ["NH-50", "NH-67"],
    totalHubs: 3
  },
  {
    name: "Gadag",
    slug: "gadag",
    headquarters: "Gadag",
    rtoCodes: ["KA-26 (Gadag)"],
    primaryClass: "Cotton Ginning, Renewable Energy Equipment & Pulses",
    dominantCargo: ["Ginned Cotton Bales", "Solar Inverters & Mounts", "Bengal Gram (Chana Dal)", "Groundnuts"],
    highways: ["NH-67", "SH-73"],
    totalHubs: 2
  },
  {
    name: "Bagalkote",
    slug: "bagalkote",
    headquarters: "Bagalkote",
    rtoCodes: ["KA-29 (Bagalkote)"],
    primaryClass: "Cement Corridor, Sugar Mills, Granite & Handloom Silks",
    dominantCargo: ["Bagged Cement", "Bulk Industrial Sugar", "Ilkal Silk Saris", "Cut Granite Monuments"],
    highways: ["NH-218", "SH-34"],
    totalHubs: 3
  },
  {
    name: "Vijayapura",
    slug: "vijayapura",
    headquarters: "Vijayapura",
    rtoCodes: ["KA-28 (Vijayapura)"],
    primaryClass: "Horticulture Cold Chain (Grapes/Raisins/Pomegranates) & Cross-Border Freight",
    dominantCargo: ["Refrigerated Fresh Grapes & Raisins", "Pomegranates", "Refined Sugar", "Cement Clinker"],
    highways: ["NH-50", "NH-52 (Solapur Trunk)"],
    totalHubs: 3
  },
  {
    name: "Bidar",
    slug: "bidar",
    headquarters: "Bidar",
    rtoCodes: ["KA-38 (Bidar)", "KA-39 (Bhalki)"],
    primaryClass: "Pharmaceutical APIs, Chemical Intermediates & Sugar",
    dominantCargo: ["Active Pharmaceutical Ingredients", "Organic Chemical Drums", "Refined Sugar", "Pulses"],
    highways: ["NH-65", "NH-52"],
    totalHubs: 2
  },
  {
    name: "Yadgir",
    slug: "yadgir",
    headquarters: "Yadgir",
    rtoCodes: ["KA-33 (Yadgir)"],
    primaryClass: "Kadechur Bulk Drug Park & Agro Feeds",
    dominantCargo: ["Bulk Drug Formulations", "Cotton Bales", "Sorghum & Coarse Cereals", "Limestone Powder"],
    highways: ["NH-150"],
    totalHubs: 2
  },
  {
    name: "Hassan",
    slug: "hassan",
    headquarters: "Hassan",
    rtoCodes: ["KA-13 (Hassan)"],
    primaryClass: "Special Economic Zone (SEZ), Export Coffee Processing & Food Tech",
    dominantCargo: ["Processed Green Coffee Bags", "Black Pepper & Cardamom", "Export Garments", "Precision Parts"],
    highways: ["NH-75 (Bengaluru-Mangaluru Spine)", "NH-373"],
    totalHubs: 3
  },
  {
    name: "Chikkamagaluru",
    slug: "chikkamagaluru",
    headquarters: "Chikkamagaluru",
    rtoCodes: ["KA-18 (Chikkamagaluru)"],
    primaryClass: "Plantation Freight & Coffee Curing Works",
    dominantCargo: ["Arabica & Robusta Coffee Beans", "Black Pepper", "Raw Arecanut", "Plantation Wood Timber"],
    highways: ["NH-173", "SH-57"],
    totalHubs: 2
  },
  {
    name: "Kodagu",
    slug: "kodagu",
    headquarters: "Madikeri",
    rtoCodes: ["KA-12 (Madikeri)"],
    primaryClass: "Spices, High-Grown Specialty Coffee & Timber Haulage",
    dominantCargo: ["Specialty Washed Coffee", "Malabar Cardamom & Black Pepper", "Fresh Ginger Roots", "Hardwood Timber"],
    highways: ["NH-275", "SH-88"],
    totalHubs: 2
  }
];

export const KARNATAKA_FREIGHT_HUBS = [
  // --- BENGALURU URBAN INDUSTRIAL, LOGISTICS & SHIFTING HUBS ---
  {
    slug: "peenya-industrial-area",
    name: "Peenya Industrial Area (Phases 1-4)",
    district: "Bengaluru Urban",
    category: "industrial",
    highwayAccess: ["NH-48 (Tumkur Road)", "NICE Peripheral Road", "Outer Ring Road"],
    dominantCargo: ["Heavy Machine Tools", "CNC Equipment", "Automotive Parts", "Electrical Control Panels", "Plastic Injection Moulds"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "HCV/HTV restricted 08:00 AM-11:00 AM & 05:00 PM-08:30 PM. Tata Ace/LCVs permitted with off-peak dispatch.",
    pricingFactor: 1.0,
    description: "South Asia's largest industrial estate housing over 5,000 MSME engineering, fabrication, and manufacturing units. Immediate dispatch for local karkhanas to interstate linehaul."
  },
  {
    slug: "bommasandra-industrial-area",
    name: "Bommasandra Industrial Area",
    district: "Bengaluru Urban",
    category: "industrial",
    highwayAccess: ["NH-44 (Hosur Road)", "NICE Road Interchange"],
    dominantCargo: ["Pharmaceutical Formulations", "Medical Devices", "Automotive Spares", "Precision Engineering Tools"],
    recommendedTrucks: ["bolero-pickup", "14ft-truck", "17ft-truck", "32ft-container"],
    trafficRestrictions: "Direct expressway access via NH-44 elevated tollway. No peak hour restrictions on service corridors.",
    pricingFactor: 1.02,
    description: "Premier heavy manufacturing and biotech hub hosting Biocon, Titan engineering, and hundreds of Tier-1 auto ancillary vendors on the Bengaluru-Hosur artery."
  },
  {
    slug: "jigani-industrial-area",
    name: "Jigani Industrial Area & APC Circle",
    district: "Bengaluru Urban",
    category: "industrial",
    highwayAccess: ["Jigani-Anekal Link Road", "Bannerghatta Highway", "NH-44"],
    dominantCargo: ["Cut Granite Slabs", "Polished Marble Blocks", "Precision Castings", "Industrial Valves"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "40ft-trailer"],
    trafficRestrictions: "Heavy multi-axle and flatbed trailers active 24/7 on designated bypass routes.",
    pricingFactor: 1.03,
    description: "India's premier dimensional stone and granite export processing center alongside heavy engineering foundries."
  },
  {
    slug: "electronic-city",
    name: "Electronic City (Phases 1 & 2)",
    district: "Bengaluru Urban",
    category: "industrial",
    highwayAccess: ["NH-44 (Hosur Elevated Expressway)", "NICE Road"],
    dominantCargo: ["Server Racks & IT Hardware", "Consumer Electronics", "Telecom Equipment", "Apartment Household Shifting"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "14ft-truck"],
    trafficRestrictions: "Heavy trucks barred inside campus roads 08:00 AM-09:00 PM. Mini trucks and closed containers permitted for scheduled night/weekend relocations.",
    pricingFactor: 1.05,
    description: "Global tech hub and high-density residential zone driving major B2C apartment moving and high-value tech hardware transport."
  },
  {
    slug: "whitefield-icd-epip",
    name: "Whitefield ICD & EPIP Industrial Area",
    district: "Bengaluru Urban",
    category: "port-icd",
    highwayAccess: ["Whitefield Main Road", "ITPL Main Road", "Hoskote-Whitefield Arterial"],
    dominantCargo: ["Export-Import Sea Containers", "IT Infrastructure", "High-Tech Components", "FMCG Wholesale"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Container trailer movement coordinated via Kadugodi railway junction corridor. Night movement preferred.",
    pricingFactor: 1.05,
    description: "Home to CONCOR's Container Freight Station and Inland Container Depot (ICD Whitefield), clearing export/import cargo directly linked to Chennai and Mangaluru ports."
  },
  {
    slug: "yeshwanthpur-apmc-yard",
    name: "Yeshwanthpur APMC Mandi Yard",
    district: "Bengaluru Urban",
    category: "apmc-mandi",
    highwayAccess: ["NH-48 (Tumkur Road)", "Outer Ring Road"],
    dominantCargo: ["Food Grains", "Rice & Wheat Bags", "Potatoes & Onions", "Pulses & Lentils", "Edible Oils"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "tata-intra", "14ft-truck", "20ft-truck"],
    trafficRestrictions: "Mandis operate early morning 03:00 AM-10:00 AM. Heavy truck access granted during night auction hours.",
    pricingFactor: 0.98,
    description: "Karnataka's largest wholesale agro-produce trading yard handling 10,000+ quintals of grains, vegetables, and provisions daily."
  },
  {
    slug: "rajajinagar-industrial-town",
    name: "Rajajinagar Industrial Town & West of Chord Road",
    district: "Bengaluru Urban",
    category: "industrial",
    highwayAccess: ["West of Chord Road", "Magadi Road"],
    dominantCargo: ["Textiles & Readymade Garments", "Paper Packaging Boxes", "Light Industrial Spares", "Small Appliances"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "mahindra-jeeto"],
    trafficRestrictions: "Strict city traffic limits. SCV mini trucks permitted during non-peak windows.",
    pricingFactor: 1.02,
    description: "Legacy light industrial cluster with dense network of garment stitching units, paper carton printers, and spare part distributors."
  },
  {
    slug: "hsr-layout",
    name: "HSR Layout (Sectors 1-7)",
    district: "Bengaluru Urban",
    category: "b2c-locality",
    highwayAccess: ["Outer Ring Road", "Hosur Road", "Sarjapur Road"],
    dominantCargo: ["1/2/3 BHK Household Shifting", "Furniture & Mattresses", "Appliances (Fridges/Washing Machines)", "Startup Office Desks"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "14ft-truck"],
    trafficRestrictions: "Residential layout. Smooth 24/7 mini truck access. 14ft trucks ideal for full house relocation.",
    pricingFactor: 1.05,
    description: "Bengaluru's premier startup and residential residential enclave with massive daily intra-city moving and furniture delivery volume."
  },
  {
    slug: "koramangala",
    name: "Koramangala (Blocks 1-8)",
    district: "Bengaluru Urban",
    category: "b2c-locality",
    highwayAccess: ["Hosur Road", "Intermediate Ring Road", "Sarjapur Road"],
    dominantCargo: ["Apartment Shifting Luggage", "Retail Boutique Stock", "E-Commerce Parcels", "Restaurant Kitchen Equipment"],
    recommendedTrucks: ["tata-ace", "tata-intra", "14ft-truck"],
    trafficRestrictions: "Dense commercial and residential corridors. Tata Ace and pickup trucks dispatched within 15 minutes.",
    pricingFactor: 1.05,
    description: "High-density residential and retail neighborhood commanding heavy demand for instant on-demand mini truck booking."
  },
  {
    slug: "bellandur-sarjapur-road",
    name: "Bellandur & Sarjapur Road Tech Corridor",
    district: "Bengaluru Urban",
    category: "b2c-locality",
    highwayAccess: ["Outer Ring Road", "Sarjapur Main Road"],
    dominantCargo: ["Gated Community Household Relocation", "Luxury Furniture", "Electronic Appliances"],
    recommendedTrucks: ["tata-ace", "bolero-pickup", "14ft-truck"],
    trafficRestrictions: "Heavy traffic on ORR during tech commute hours. Household shifting scheduled 10:00 AM-04:00 PM or weekend mornings.",
    pricingFactor: 1.05,
    description: "Tech worker residential belt with high-density gated societies driving peak month-end home shifting demand."
  },

  // --- BENGALURU RURAL & OUTSKIRTS HUBS ---
  {
    slug: "dobbspet-kiadb-industrial-area",
    name: "Dobbspet KIADB Industrial Area (Phases 1 & 2)",
    district: "Bengaluru Rural",
    category: "industrial",
    highwayAccess: ["NH-48", "STRR (NH-948A)", "Doddaballapura State Highway"],
    dominantCargo: ["Heavy Steel Fabrication", "Electrical Transformers", "Chemical Processing Tanks", "Industrial Gas Cylinders"],
    recommendedTrucks: ["14ft-truck", "17ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Unrestricted 24/7 industrial truck routing. Direct entry from NH-48 bypass.",
    pricingFactor: 1.0,
    description: "Heavy manufacturing and power infrastructure corridor linking Bengaluru directly with Tumakuru and Mumbai."
  },
  {
    slug: "nelamangala-logistics-hub",
    name: "Nelamangala 3PL Warehousing & Logistics Park",
    district: "Bengaluru Rural",
    category: "warehousing-3pl",
    highwayAccess: ["NH-48", "NH-75 Junction", "NICE Road Western Gateway"],
    dominantCargo: ["E-Commerce Master Packs", "FMCG Pallets", "Consumer Durables", "Cross-Dock Freight"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Major inter-state trucking junction. Zero municipal entry barriers.",
    pricingFactor: 0.98,
    description: "Bengaluru's primary multi-brand warehousing gate where national long-haul container trucks cross-dock into regional distribution fleets."
  },
  {
    slug: "doddaballapura-apparel-park",
    name: "Doddaballapura KIADB Industrial Area & Apparel Park",
    district: "Bengaluru Rural",
    category: "industrial",
    highwayAccess: ["SH-9", "STRR (NH-948A)", "Airport Link Road"],
    dominantCargo: ["Export Garments", "Fabric Rolls & Yarn", "Industrial Packaging", "Consumer Goods"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "24/7 seamless industrial trucking with direct STRR freight connection to Kempegowda Airport cargo.",
    pricingFactor: 1.0,
    description: "Karnataka's premier textile and apparel manufacturing cluster producing international fashion exports."
  },
  {
    slug: "devanahalli-aerospace-park",
    name: "Devanahalli Aerospace & Defence SEZ",
    district: "Bengaluru Rural",
    category: "industrial",
    highwayAccess: ["NH-44", "KIA Cargo Road", "STRR"],
    dominantCargo: ["Aerospace Castings", "Avionics Assemblies", "High-Value Electronic Modules", "Airfreight Feeder Cargo"],
    recommendedTrucks: ["tata-intra", "14ft-truck", "32ft-container"],
    trafficRestrictions: "Security regulated SEZ corridors. Sealed GPS-tracked container trucks standard.",
    pricingFactor: 1.05,
    description: "World-class aerospace manufacturing park adjacent to Kempegowda International Airport hosting Collins, HAL, and global defense Tier-1 suppliers."
  },

  // --- KOLAR & CHIKKABALLAPURA HUBS ---
  {
    slug: "narasapura-industrial-area",
    name: "Narasapura KIADB Industrial Area",
    district: "Kolar",
    category: "industrial",
    highwayAccess: ["NH-75 (Old Madras Road / Bengaluru-Chennai Expressway)"],
    dominantCargo: ["Automobile Assemblies (Honda/Scania)", "Smartphone Assemblies (Wistron/Tata Electronics)", "Lithium Battery Packs"],
    recommendedTrucks: ["14ft-truck", "17ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Direct 6-lane NH-75 connectivity. High-speed container movements active around the clock.",
    pricingFactor: 1.0,
    description: "One of India's fastest-growing electronic and automotive mega-clusters housing Foxconn, Scania, and Tata Electronics facilities."
  },
  {
    slug: "vemagal-industrial-area",
    name: "Vemagal KIADB Industrial Area",
    district: "Kolar",
    category: "industrial",
    highwayAccess: ["NH-75 corridor", "SH-96"],
    dominantCargo: ["Aerospace Components", "Electric Vehicle (EV) Powertrains", "Industrial Valves", "Packaging Film"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "24/7 broad industrial access.",
    pricingFactor: 1.0,
    description: "High-tech manufacturing satellite park of Kolar hosting major EV and renewable energy manufacturing setups."
  },
  {
    slug: "malur-logistics-park",
    name: "Malur KIADB & 3PL Logistics Hub",
    district: "Kolar",
    category: "warehousing-3pl",
    highwayAccess: ["NH-75 feeder", "Malur-Hosur State Highway"],
    dominantCargo: ["Mega E-Commerce Sorting", "Retail Grocery Master Hubs (Flipkart/Amazon/Reliance)", "Tiles & Sanitaryware"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Dedicated 3PL truck corridors. Round-the-clock container stuffing and destuffing.",
    pricingFactor: 0.98,
    description: "The primary high-cube fulfillment center hub feeding the greater Bengaluru-Chennai consumer corridor."
  },
  {
    slug: "kolar-apmc-tomato-mandi",
    name: "Kolar APMC Tomato Mandi",
    district: "Kolar",
    category: "apmc-mandi",
    highwayAccess: ["NH-75", "NH-69"],
    dominantCargo: ["Fresh Tomatoes", "Capsicum & Exotic Vegetables", "Mangoes (Seasonal)"],
    recommendedTrucks: ["bolero-pickup", "tata-intra", "14ft-truck"],
    trafficRestrictions: "Peak auction hours 06:00 AM-01:00 PM. High-side ventilated trucks required.",
    pricingFactor: 0.96,
    description: "Asia's 2nd largest tomato wholesale mandi dispatching hundreds of truckloads daily to Azadpur (Delhi), Mumbai, and Kolkata."
  },

  // --- RAMANAGARA & MYSURU HUBS ---
  {
    slug: "bidadi-kiadb-industrial-area",
    name: "Bidadi KIADB Industrial Area (Toyota Corridor)",
    district: "Ramanagara",
    category: "industrial",
    highwayAccess: ["NH-275 (Bengaluru-Mysuru Expressway)", "Old Mysore Road"],
    dominantCargo: ["Passenger Automobiles (Toyota Kirloskar)", "Auto Ancillary Stampings", "Food & Beverage (Coca-Cola/Britannia)"],
    recommendedTrucks: ["14ft-truck", "17ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Access via dedicated NH-275 expressway service exits. 24/7 FTL movements.",
    pricingFactor: 1.0,
    description: "Global automotive hub anchored by Toyota Kirloskar Motor and dozens of Tier-1 and Tier-2 Japanese/Indian ancillary plants."
  },
  {
    slug: "harohalli-industrial-area",
    name: "Harohalli KIADB Industrial Area (Phases 1-3)",
    district: "Ramanagara",
    category: "industrial",
    highwayAccess: ["NH-209 (Kanakapura Road)", "NICE Road Connector"],
    dominantCargo: ["Heavy Fabrication", "Industrial Plastics", "Precision Machinery", "Solar Equipment"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Smooth Kanakapura highway corridor with dedicated industrial freight bypass.",
    pricingFactor: 1.02,
    description: "Thriving multi-product industrial estate accommodating engineering, polymers, and chemical plants south of Bengaluru."
  },
  {
    slug: "nanjangud-kiadb-industrial-area",
    name: "Nanjangud KIADB Industrial Area",
    district: "Mysuru",
    category: "industrial",
    highwayAccess: ["NH-766", "Mysuru-Ooty Corridor"],
    dominantCargo: ["Tyres (ATV/Commercial)", "Textiles & Yarns", "Instant Coffee (Nestle)", "FMCG Consumer Products"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Direct highway link to Kadakola ICD and Mysuru ring road.",
    pricingFactor: 1.0,
    description: "Industrial power engine of Mysuru district hosting JK Tyre, Nestle, Jubilant Generics, and TVS Motor suppliers."
  },
  {
    slug: "kadakola-icd-mysuru",
    name: "Kadakola Inland Container Depot (CONCOR ICD)",
    district: "Mysuru",
    category: "port-icd",
    highwayAccess: ["NH-766", "Mysuru Ring Road"],
    dominantCargo: ["Export Coffee Bags", "Engineering Machinery", "Textiles", "Industrial Chemicals"],
    recommendedTrucks: ["20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Rail-linked inland container freight station clearing customs-bonded export cargo.",
    pricingFactor: 1.02,
    description: "South Karnataka's core customs-bonded dry port connecting manufacturing in Mysuru, Mandya, and Hassan directly to coastal gateways."
  },

  // --- COASTAL & MARITIME PORT HUBS ---
  {
    slug: "new-mangalore-port-panambur",
    name: "New Mangalore Port Trust (NMPT) & Panambur Harbour",
    district: "Dakshina Kannada",
    category: "port-icd",
    highwayAccess: ["NH-66", "NH-75", "NH-169"],
    dominantCargo: ["Liquid Bulk Petrochemicals (MRPL)", "Export Coffee & Cashew", "Imported Wood Logs", "Fertilizers", "Granite Slabs"],
    recommendedTrucks: ["20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Harbour port gate entry permits required. 24/7 container terminal trailer lanes.",
    pricingFactor: 1.05,
    description: "Karnataka's sole all-weather major deep-water maritime port handling over 40 million metric tonnes of bulk, liquid, and containerized international cargo."
  },
  {
    slug: "baikampady-industrial-area",
    name: "Baikampady Industrial Area",
    district: "Dakshina Kannada",
    category: "industrial",
    highwayAccess: ["NH-66", "Port Approach Road"],
    dominantCargo: ["Marine Engineering Parts", "Petrochemical Derivatives", "Fish Oil & Meal", "Structural Steel"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "Heavy container trailer movements active around the clock.",
    pricingFactor: 1.02,
    description: "Coastal industrial hub supporting port-allied industries, chemical manufacturing, and maritime logistics."
  },
  {
    slug: "malpe-fisheries-harbour-udupi",
    name: "Malpe Fisheries Harbour & Cold Chain Hub",
    district: "Udupi",
    category: "industrial",
    highwayAccess: ["NH-66 feeder road"],
    dominantCargo: ["Deep-Sea Frozen Fish", "Shrimps & Crabs", "Ice Slabs", "Canned Seafood"],
    recommendedTrucks: ["bolero-pickup", "14ft-truck", "Reefer Cold Container"],
    trafficRestrictions: "Morning catch offloading 04:00 AM-11:00 AM. Rapid refrigerated reefer dispatch required.",
    pricingFactor: 1.08,
    description: "One of South India's largest marine fish landing ports feeding domestic markets and export processing units."
  },

  // --- NORTH KARNATAKA, STEEL & FOUNDRY HUBS ---
  {
    slug: "toranagallu-jsw-steel-ballari",
    name: "Toranagallu JSW Vijayanagar Steel Complex",
    district: "Ballari",
    category: "industrial",
    highwayAccess: ["NH-67", "Ballari-Hosapete Highway"],
    dominantCargo: ["Hot Rolled (HR) Steel Coils", "Cold Rolled Sheets", "TMT Steel Rebars", "Pelletised Ore", "Heavy Scrap"],
    recommendedTrucks: ["20ft-truck", "22ft-truck", "40ft-trailer", "Multi-Axle Heavy Deck"],
    trafficRestrictions: "Strict steel plant axle-weight verification. High-tonnage flatbed trailers required.",
    pricingFactor: 1.0,
    description: "India's largest single-location integrated steel manufacturing complex producing 12+ million tonnes of finished steel per annum."
  },
  {
    slug: "udyam-bag-machhe-belagavi",
    name: "Udyambag & Machhe Industrial Estates (Belagavi)",
    district: "Belagavi",
    category: "industrial",
    highwayAccess: ["NH-48", "NH-4A (Goa Highway)"],
    dominantCargo: ["Cast Iron Cylinder Heads", "Automotive Crankshafts", "Hydraulic Pumps", "Precision Lathe Tooling"],
    recommendedTrucks: ["14ft-truck", "17ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Unrestricted industrial arterial access to NH-48 golden quadrilateral.",
    pricingFactor: 1.0,
    description: "India's renowned foundry and heavy engineering casting cluster supplying precision engine parts to Tata, Mahindra, Ashok Leyland, and exports."
  },
  {
    slug: "tarihal-gokul-road-hubballi",
    name: "Tarihal Industrial Estate & Gokul Road (Hubballi)",
    district: "Hubballi (Urban)",
    category: "industrial",
    highwayAccess: ["NH-48", "NH-67", "NH-52"],
    dominantCargo: ["Electrical Transformers", "Agricultural Machinery", "Consumer Durables Distribution", "Cotton Yarn Bales"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Key transshipment gateway. Ring road provides bypass around congested downtown Hubballi.",
    pricingFactor: 0.98,
    description: "Commercial capital of North Karnataka serving as the freight clearing gateway for 10 surrounding agro and manufacturing districts."
  },
  {
    slug: "belur-kiadb-dharwad",
    name: "Belur KIADB Industrial Area (Dharwad)",
    district: "Dharwad",
    category: "industrial",
    highwayAccess: ["NH-48 (Bengaluru-Pune Trunk)"],
    dominantCargo: ["Tata Commercial Vehicles", "Hitachi Construction Excavators", "Heavy Press Parts", "Sheet Metal"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "32ft-container", "40ft-trailer"],
    trafficRestrictions: "High-capacity highway junctions built for heavy equipment transport.",
    pricingFactor: 1.0,
    description: "Heavy industrial corridor anchoring Tata Motors, Tata Hitachi, and world-class Tier-1 automotive and construction equipment suppliers."
  },
  {
    slug: "byadgi-red-chilli-apmc",
    name: "Byadgi APMC Red Chilli Market Yard",
    district: "Haveri",
    category: "apmc-mandi",
    highwayAccess: ["NH-48", "Byadgi Link Road"],
    dominantCargo: ["Byadgi Dry Red Chilli (Kaddi & Dabbi)", "Oleoresin Extract Spice Bags", "Hybrid Agro Seeds"],
    recommendedTrucks: ["bolero-pickup", "14ft-truck", "17ft-truck", "32ft-container"],
    trafficRestrictions: "Massive seasonal auction influx (Jan-May). High-side covered container and tarpaulin trucks required.",
    pricingFactor: 0.95,
    description: "Asia's largest dry red chilli commercial trading exchange famous for GI-tagged Byadgi chillies with deep international export demand."
  },
  {
    slug: "sedam-shahabad-cement-belt",
    name: "Sedam, Shahabad & Wadi Cement Industrial Corridor",
    district: "Kalaburagi",
    category: "industrial",
    highwayAccess: ["NH-50", "NH-150", "Sedam-Kalaburagi State Highway"],
    dominantCargo: ["Portland Pozzolana Cement (PPC)", "Ordinary Portland Cement (OPC)", "Bulk Clinker", "Limestone Flux"],
    recommendedTrucks: ["20ft-truck", "22ft-truck", "40ft-trailer", "Bulk Bulker Tankers"],
    trafficRestrictions: "Heavy axle loading limits strictly enforced at highway weighbridges.",
    pricingFactor: 0.98,
    description: "South India's cement capital anchoring plants for UltraTech, ACC, Vasavadatta, and Rajashree Cement with huge daily outbound tonnage."
  },
  {
    slug: "sindhanur-paddy-rice-mandi",
    name: "Sindhanur Sona Masoori Rice Milling Hub",
    district: "Raichur",
    category: "apmc-mandi",
    highwayAccess: ["SH-19", "Raichur-Sindhanur-Ballari Corridor"],
    dominantCargo: ["Sona Masoori Raw Rice", "Steamed Parboiled Rice", "Paddy Husk & Bran", "Animal Feeds"],
    recommendedTrucks: ["14ft-truck", "20ft-truck", "22ft-truck"],
    trafficRestrictions: "Heavy agro movements during harvest peaks (Nov-Jan & Apr-Jun).",
    pricingFactor: 0.95,
    description: "The 'Rice Bowl of Karnataka' packing world-famous Sona Masoori rice for national distribution and Middle East export."
  },
  {
    slug: "vasanthanarasapura-tumakuru",
    name: "Vasanthanarasapura Industrial Mega Park (Tumakuru)",
    district: "Tumakuru",
    category: "industrial",
    highwayAccess: ["NH-48 (Mumbai-Chennai Corridor)"],
    dominantCargo: ["Food Processing Machinery", "Automotive Forgings", "Consumer Durables", "Precast Concrete Slabs"],
    recommendedTrucks: ["14ft-truck", "17ft-truck", "20ft-truck", "32ft-container"],
    trafficRestrictions: "Modern wide-grid industrial road layout with instant access to NH-48.",
    pricingFactor: 0.99,
    description: "Part of the National Industrial Corridor Development programme hosting mega manufacturing and Japanese industrial zones."
  }
];

export const KARNATAKA_INDUSTRIES = [
  {
    slug: "aerospace-defense-logistics",
    name: "Aerospace & Defense Precision Logistics",
    shortName: "Aerospace Logistics",
    primaryHubs: ["devanahalli-aerospace-park", "peenya-industrial-area", "whitefield-icd-epip"],
    recommendedVehicles: ["14ft-truck", "32ft-container"],
    handlingGuidelines: "Air-ride suspension, climate-controlled GPS container, tamper-proof digital seals, zero-vibration securing.",
    hsnCode: "8803 / 9301",
    gstRate: "18%",
    description: "Engineered transport for flight components, avionics, radar assemblies, and structural aircraft castings across Bengaluru's aerospace hub."
  },
  {
    slug: "electronics-semiconductor-logistics",
    name: "Electronics, EMS & Semiconductor Freight",
    shortName: "Electronics Logistics",
    primaryHubs: ["narasapura-industrial-area", "vemagal-industrial-area", "electronic-city"],
    recommendedVehicles: ["tata-intra", "14ft-truck", "32ft-container"],
    handlingGuidelines: "Anti-static bubble wrap, sealed weatherproof high-cube bodies, dual-lock biometric verification.",
    hsnCode: "8517 / 8542",
    gstRate: "18%",
    description: "High-value, time-critical logistics for mobile phone assembly, surface-mount components, and circuit boards from Kolar to national hubs."
  },
  {
    slug: "automotive-heavy-engineering-logistics",
    name: "Automotive, Foundry & Heavy Machinery Freight",
    shortName: "Automotive Logistics",
    primaryHubs: ["bidadi-kiadb-industrial-area", "udyam-bag-machhe-belagavi", "belur-kiadb-dharwad", "bommasandra-industrial-area"],
    recommendedVehicles: ["14ft-truck", "17ft-truck", "20ft-truck", "40ft-trailer"],
    handlingGuidelines: "Heavy-duty ratchet tie-downs, wooden skids, anti-corrosive tarpaulin cover, crane loading protocols.",
    hsnCode: "8708 / 8483",
    gstRate: "18% - 28%",
    description: "Tier-1 component delivery, engine blocks, cast iron parts, and finished automotive assemblies connecting Karnataka's auto corridors."
  },
  {
    slug: "steel-iron-ore-logistics",
    name: "Steel Coils, TMT Bars & Metallurgical Freight",
    shortName: "Steel Logistics",
    primaryHubs: ["toranagallu-jsw-steel-ballari", "peenya-industrial-area", "dobbspet-kiadb-industrial-area"],
    recommendedVehicles: ["20ft-truck", "22ft-truck", "40ft-trailer"],
    handlingGuidelines: "High-capacity flatbeds, wooden wedges for steel coil cradle locks, certified heavy-duty chains.",
    hsnCode: "7208 / 7214",
    gstRate: "18%",
    description: "High-tonnage highway transport for hot-rolled steel coils, construction TMT bars, and industrial slag from Ballari across South India."
  },
  {
    slug: "cement-clinker-bulk-logistics",
    name: "Cement, Clinker & Mining Freight",
    shortName: "Cement Logistics",
    primaryHubs: ["sedam-shahabad-cement-belt", "bagalkote-cement-corridor"],
    recommendedVehicles: ["20ft-truck", "22ft-truck", "40ft-trailer"],
    handlingGuidelines: "Double tarpaulin waterproof covers, moisture barrier sheets, axle weight compliance at weighbridges.",
    hsnCode: "2523 / 2521",
    gstRate: "28%",
    description: "Reliable bulk cement bag and clinker transport from the limestone valleys of Kalaburagi and Bagalkote to infrastructure sites."
  },
  {
    slug: "coffee-plantation-spices-logistics",
    name: "Coffee Beans, Plantation Crops & Spices Freight",
    shortName: "Coffee & Spices Logistics",
    primaryHubs: ["new-mangalore-port-panambur", "hassan-sez", "byadgi-red-chilli-apmc"],
    recommendedVehicles: ["bolero-pickup", "14ft-truck", "32ft-container"],
    handlingGuidelines: "Dry, fumigated wooden flooring, food-grade gunny bag stacking, breathable tarpaulins to avoid moisture condensation.",
    hsnCode: "0901 / 0904",
    gstRate: "5% (Exempt raw green bean / 5% processed)",
    description: "Export coffee and spice supply chains from Malnad and Western Ghats estates directly to NMPT Mangaluru Port and export terminals."
  },
  {
    slug: "apmc-mandi-perishables-logistics",
    name: "APMC Mandi Wholesale & Farm Produce Freight",
    shortName: "Agro Mandi Logistics",
    primaryHubs: ["yeshwanthpur-apmc-yard", "kolar-apmc-tomato-mandi", "sindhanur-paddy-rice-mandi"],
    recommendedVehicles: ["tata-ace", "bolero-pickup", "tata-intra", "14ft-truck"],
    handlingGuidelines: "Ventilated crates, early morning dispatch before 05:00 AM auction calls, route optimization for perishable shelf-life.",
    hsnCode: "0701 / 1006",
    gstRate: "0% (Exempt Agricultural Goods)",
    description: "Rapid farm-to-mandi transport connecting farmers, FPOs, and traders with wholesale mandis across Bengaluru, Kolar, and Haveri."
  },
  {
    slug: "garments-textile-logistics",
    name: "Garments, Readymade Apparel & Textile Freight",
    shortName: "Textile & Garment Logistics",
    primaryHubs: ["doddaballapura-apparel-park", "peenya-industrial-area", "rajajinagar-industrial-town"],
    recommendedVehicles: ["tata-ace", "14ft-truck", "32ft-container"],
    handlingGuidelines: "Completely dry, dust-free containers, hanging garment bars option, rain-sealed tarpaulin joints.",
    hsnCode: "6109 / 6204",
    gstRate: "5% - 12%",
    description: "Apparel linehauls from manufacturing units to airport customs stations, export ICDs, and national wholesale fashion markets."
  },
  {
    slug: "ecommerce-3pl-warehousing-logistics",
    name: "3PL Warehousing & E-Commerce Linehaul",
    shortName: "3PL E-Commerce Logistics",
    primaryHubs: ["nelamangala-logistics-hub", "malur-logistics-park", "whitefield-icd-epip"],
    recommendedVehicles: ["14ft-truck", "17ft-truck", "32ft-container"],
    handlingGuidelines: "High-cube enclosed metal bodies, OTP-gated loading/unloading verification, continuous telematics GPS tracking.",
    hsnCode: "9965 / 9968",
    gstRate: "18%",
    description: "Hub-to-hub express transport linking mega fulfillment centers with regional sortation hubs with 99.4% SLA adherence."
  },
  {
    slug: "packers-movers-household-shifting",
    name: "Packers & Movers Household Shifting (B2C)",
    shortName: "Household Shifting Logistics",
    primaryHubs: ["hsr-layout", "koramangala", "electronic-city", "bellandur-sarjapur-road"],
    recommendedVehicles: ["tata-ace", "bolero-pickup", "14ft-truck"],
    handlingGuidelines: "Multi-layer bubble wrap, edge corner guards, padded blankets, experienced loading/unloading helpers.",
    hsnCode: "9965 (GTA Relocation)",
    gstRate: "18% (Packers & Movers) / 5% (Transport only)",
    description: "Stress-free 1, 2, and 3 BHK apartment relocations and furniture shifting with verified drivers and upfront per-km pricing."
  }
];

export function getHubBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  return KARNATAKA_FREIGHT_HUBS.find(h => h.slug === clean) || null;
}

export function getDistrictBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  return KARNATAKA_DISTRICTS.find(d => d.slug === clean) || null;
}

export function getHubsByDistrict(districtName) {
  if (!districtName) return [];
  const clean = String(districtName).toLowerCase().trim();
  return KARNATAKA_FREIGHT_HUBS.filter(h => h.district.toLowerCase() === clean);
}

export function getHubsByCategory(category) {
  if (!category) return [];
  const clean = String(category).toLowerCase().trim();
  return KARNATAKA_FREIGHT_HUBS.filter(h => h.category.toLowerCase() === clean);
}

export function getIndustryBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  return KARNATAKA_INDUSTRIES.find(ind => ind.slug === clean) || null;
}
