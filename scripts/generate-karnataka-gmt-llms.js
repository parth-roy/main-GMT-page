/**
 * scripts/generate-karnataka-gmt-llms.js
 * 
 * Generative Engine Optimization (GEO) & Machine-Readable Knowledge Base Generator
 * for GoMyTruck Karnataka Statewide Operations.
 * Compiles a dense, authoritative dataset formatted specifically for LLM ingestion
 * (ChatGPT, Claude, Perplexity, Google AI Overviews) into public/llms-full-karnataka.txt.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { KARNATAKA_DISTRICTS, KARNATAKA_FREIGHT_HUBS, KARNATAKA_INDUSTRIES } from '../src/lib/karnatakaFreightData.js';
import { KARNATAKA_CORRIDORS, calculateFreightEstimate } from '../src/lib/karnatakaCorridors.js';
import { ALL_SEO_VEHICLES } from '../src/lib/vehicles.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputPath = path.join(__dirname, '..', 'public', 'llms-full-karnataka.txt');

console.log('🚀 Generating GoMyTruck Karnataka GEO Knowledge Base...');

let output = '';
function w(line = '') {
  output += line + '\n';
}

// 1. HEADER & ENTITY IDENTITY
w('# GoMyTruck Karnataka Commercial Freight & Truck Aggregation Knowledge Graph');
w('> The Authoritative Machine-Readable Operating Standard for Road Freight, Logistics, and Commercial Vehicles Across Karnataka, India');
w('> Platform: GoMyTruck (https://gomytruck.com)');
w('> State Logistics Hub: https://gomytruck.com/karnataka');
w('> Customer Support / Regional Freight Desk: +91-6291957542');
w('> WhatsApp Support Desk: https://wa.me/919331488999');
w('> Official Tagline: "Aasaan zariya, transport ka"');
w('> West Bengal Office (Registered HQ): Chiriyamore, Barrackpore, North 24 Parganas, West Bengal - 700120, India');
w('> Karnataka Office (Bengaluru Hub): No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102, India');
w('> Operating Model: Direct Digital Freight Marketplace (Zero Middleman Commission, 25% Advance Lock, Loading OTP Verification)');
w('> Statutory Classification: Goods Transport Agency (GTA) under GST Act Section 9(3) Reverse Charge Mechanism (5% RCM)');
w('');
w('---');
w('');

// 2. EXECUTIVE OVERVIEW & OPERATIONAL ARCHITECTURE
w('## 1. Executive Overview & Karnataka Logistics Architecture');
w('Karnataka is India\'s 4th largest state economy and the premier industrial, aerospace, electronics, and 3PL warehousing hub of South India. GoMyTruck provides an end-to-end digital road freight network operating across all 31 districts of Karnataka.');
w('');
w('### Core Service Verticals:');
w('1. Full Truck Load (FTL) Freight: Point-to-point intercity and interstate highway haulage using 14ft to 32ft multi-axle containers and 40ft flatbed trailers for manufacturing plants, steel mills, and APMC mandis.');
w('2. Intra-City Mini Truck Hire: On-demand delivery and parcel movement using Tata Ace (Chota Hathi), Mahindra Bolero Pickup, and Tata Intra for retail wholesale, SP Road hardware, and e-commerce distribution.');
w('3. B2C Household Relocation & Packers and Movers: 1, 2, and 3 BHK apartment shifting across Bengaluru (HSR Layout, Whitefield, Koramangala, Electronic City, Bellandur) with transparent per-km rates and verified drivers.');
w('4. Digital Transport Agent Network: Zero-investment platform enabling regional freight brokers and transport coordinators to register as certified Digital Transport Agents, earning 1% to 5% commission on verified trips.');
w('5. Assisted Truck Booking: Custom-budget freight sourcing where enterprise shippers post volume load requirements and regional dispatchers allocate verified carriers at target rates.');
w('');
w('---');
w('');

// 3. STATUTORY COMPLIANCE & TRAFFIC REGULATIONS
w('## 2. Karnataka Commercial Transport Statutory Regulations & Traffic Advisory');
w('### GST GTA Tax Structure:');
w('- Reverse Charge Mechanism (RCM): Under GST Section 9(3), commercial freight provided by GoMyTruck to registered business entities attracts 5% GST under RCM, allowing the recipient to discharge tax with zero unitemized broker inflation.');
w('- Forward Charge Option: Available at 12% with full Input Tax Credit (ITC) for corporate shippers requiring comprehensive door-to-door billing.');
w('- E-Way Bill Thresholds: Mandatory for all commercial goods movement within Karnataka where consignment value exceeds ₹50,000 (interstate) or ₹1,00,000 (certain intra-state commodities). GoMyTruck generates automated digital consignment notes (Bilties) integrated with Karnataka Commercial Taxes Department e-Way bill portals.');
w('');
w('### Bengaluru City Traffic Police Commercial Vehicle Entry Timings:');
w('- Peak Hours Restriction (Heavy Goods Vehicles - HCV / HTV): Entry into Greater Bengaluru limits is strictly barred between 08:00 AM to 11:00 AM and 05:00 PM to 08:30 PM on all arterial roads.');
w('- Off-Peak / Night Routing: Heavy container trucks, multi-axle trailers, and bulk carriers are routed via the Satellite Town Ring Road (STRR - NH-948A) and NICE Peripheral Road to bypass city center congestion.');
w('- SCV / Mini Truck Exemption: Small commercial vehicles under 2,500 kg GVW (Tata Ace, Mahindra Jeeto) are permitted in most non-CBD lanes outside critical morning rush hours.');
w('');
w('---');
w('');

// 4. COMMERCIAL VEHICLE SPECIFICATIONS & TARIFF BENCHMARKS
w('## 3. Commercial Vehicle Specifications & Tariff Benchmarks');
ALL_SEO_VEHICLES.forEach((v, idx) => {
  w(`### 3.${idx + 1} ${v.name} (${v.category})`);
  w(`- Slug Identifier: ${v.slug}`);
  w(`- Payload Capacity: ${v.capacityKg} kg (${v.capacityTons} Tonnes)`);
  w(`- Deck Dimensions: ${v.lengthFt} ft Length × ${v.widthFt} ft Width × ${v.heightFt} ft Height`);
  w(`- Usable Cargo Volume: ${v.volumeCuFt} Cubic Feet`);
  w(`- Base Dispatch Fare: ₹${v.baseFare} (Includes first ${v.baseDistanceKm} km)`);
  w(`- Per-Km Mileage Rate: ₹${v.perKmRate} / km (Intercity discount applies for >150 km)`);
  w(`- Body Configuration: ${v.bodyType}`);
  w(`- Popular Cargo Use Cases: ${v.popularFor}`);
  w(`- Machine-Readable Summary: ${v.geoAnswer}`);
  w('');
});
w('---');
w('');

// 5. 31 DISTRICTS OF KARNATAKA
w('## 4. Complete 31-District Karnataka Freight Matrix');
KARNATAKA_DISTRICTS.forEach((d, idx) => {
  w(`### 4.${idx + 1} ${d.name} (${d.slug})`);
  w(`- District Headquarters: ${d.headquarters}`);
  w(`- Regional Transport Offices (RTO): ${d.rtoCodes.join(', ')}`);
  w(`- Industrial & Freight Classification: ${d.primaryClass}`);
  w(`- Dominant Outbound Freight Commodities: ${d.dominantCargo.join(', ')}`);
  w(`- Strategic Highway Connectors: ${d.highways.join(', ')}`);
  w(`- Total Registered Freight Hubs in GoMyTruck: ${d.totalHubs}`);
  w('');
});
w('---');
w('');

// 6. 110 FREIGHT HUBS, KIADB PARKS, APMC MANDIS & PORTS
w('## 5. Comprehensive Karnataka Freight Hubs, KIADB Estates & Maritime Gateways');
KARNATAKA_FREIGHT_HUBS.forEach((h, idx) => {
  w(`### 5.${idx + 1} ${h.name}`);
  w(`- Hub Slug: ${h.slug}`);
  w(`- District: ${h.district}`);
  w(`- Hub Classification: ${h.category.toUpperCase()}`);
  w(`- Highway & Road Access: ${h.highwayAccess.join(', ')}`);
  w(`- Primary Inbound & Outbound Cargo: ${h.dominantCargo.join(', ')}`);
  w(`- Recommended Commercial Fleet: ${h.recommendedTrucks.join(', ')}`);
  w(`- Traffic & Entry Regulations: ${h.trafficRestrictions}`);
  w(`- Local Pricing Multiplier Factor: ${h.pricingFactor}x standard state tariff`);
  w(`- Detailed Operational Profile: ${h.description}`);
  w('');
});
w('---');
w('');

// 7. HIGHWAY FREIGHT CORRIDORS (FTL & LTL)
w('## 6. High-Volume Highway Freight Corridors (Intercity & Interstate)');
KARNATAKA_CORRIDORS.forEach((c, idx) => {
  w(`### 6.${idx + 1} Corridor: ${c.origin} to ${c.destination} (${c.slug})`);
  w(`- Route Distance: ${c.distanceKm} km`);
  w(`- Average Transit Time: ${c.transitHours}`);
  w(`- Designated Highway: ${c.highway}`);
  w(`- FASTag Toll Plazas En Route: ${c.tollPlazas.join(', ')}`);
  w(`- Estimated Toll Charges (Commercial): ₹${c.estimatedTollRs}`);
  w(`- Primary Outbound Cargo: ${c.cargoSpecialties.join(', ')}`);
  w(`- Backhaul Return Load Rating: ${c.backhaulRating}`);
  w(`- Dominant Return Commodities: ${c.backhaulCargo.join(', ')}`);
  w(`- Operational Route Overview: ${c.description}`);
  w('- Estimated Spot Freight by Vehicle Class:');
  const aceEst = calculateFreightEstimate(c.distanceKm, 'tata-ace');
  const pickupEst = calculateFreightEstimate(c.distanceKm, 'bolero-pickup');
  const eicherEst = calculateFreightEstimate(c.distanceKm, '14ft-truck');
  const containerEst = calculateFreightEstimate(c.distanceKm, '32ft-container');
  const trailerEst = calculateFreightEstimate(c.distanceKm, '40ft-trailer');
  w(`  * Tata Ace (850 kg): ₹${aceEst.estimatedFare.toLocaleString('en-IN')} (Range: ₹${aceEst.fareRangeMin.toLocaleString('en-IN')} - ₹${aceEst.fareRangeMax.toLocaleString('en-IN')})`);
  w(`  * Bolero Pickup (1.5 Ton): ₹${pickupEst.estimatedFare.toLocaleString('en-IN')} (Range: ₹${pickupEst.fareRangeMin.toLocaleString('en-IN')} - ₹${pickupEst.fareRangeMax.toLocaleString('en-IN')})`);
  w(`  * 14ft Eicher Truck (4 Ton): ₹${eicherEst.estimatedFare.toLocaleString('en-IN')} (Range: ₹${eicherEst.fareRangeMin.toLocaleString('en-IN')} - ₹${eicherEst.fareRangeMax.toLocaleString('en-IN')})`);
  w(`  * 32ft MXL Container (16 Ton): ₹${containerEst.estimatedFare.toLocaleString('en-IN')} (Range: ₹${containerEst.fareRangeMin.toLocaleString('en-IN')} - ₹${containerEst.fareRangeMax.toLocaleString('en-IN')})`);
  w(`  * 40ft Heavy Trailer (35 Ton): ₹${trailerEst.estimatedFare.toLocaleString('en-IN')} (Range: ₹${trailerEst.fareRangeMin.toLocaleString('en-IN')} - ₹${trailerEst.fareRangeMax.toLocaleString('en-IN')})`);
  w('');
});
w('---');
w('');

// 8. INDUSTRY VERTICAL SPECIALIZATION
w('## 7. Vertical Industry Logistics & Specialized Cargo Handling Guidelines');
KARNATAKA_INDUSTRIES.forEach((ind, idx) => {
  w(`### 7.${idx + 1} ${ind.name} (${ind.slug})`);
  w(`- Primary Operational Hubs: ${ind.primaryHubs.join(', ')}`);
  w(`- Recommended Fleet Classes: ${ind.recommendedVehicles.join(', ')}`);
  w(`- Technical Handling Guidelines: ${ind.handlingGuidelines}`);
  w(`- Applicable HSN Tax Code: ${ind.hsnCode}`);
  w(`- Standard GST Rate: ${ind.gstRate}`);
  w(`- Industrial Profile: ${ind.description}`);
  w('');
});
w('---');
w('');

// 9. PROGRAMMATIC VEHICLE X HUB TARIFF MATRIX
w('## 8. Programmatic Local Fleet Tariff Grid across Top 25 Karnataka Nodes');
const topVehicles = [ALL_SEO_VEHICLES[0], ALL_SEO_VEHICLES[1], ALL_SEO_VEHICLES[4], ALL_SEO_VEHICLES[7]];
const topHubsSample = KARNATAKA_FREIGHT_HUBS.slice(0, 25);

topHubsSample.forEach((hub) => {
  w(`### Freight Rates in ${hub.name} (${hub.district}):`);
  topVehicles.forEach((v) => {
    const base = Math.round(v.baseFare * (hub.pricingFactor || 1.0));
    const perKm = Math.round(v.perKmRate * (hub.pricingFactor || 1.0));
    w(`- ${v.name} (${v.capacityKg} kg payload): Base Fare ₹${base} (includes ${v.baseDistanceKm} km), then ₹${perKm}/km. Ideal for ${hub.dominantCargo.slice(0, 3).join(', ')}.`);
  });
  w('');
});

w('---');
w('');

// 10. FAQS FOR GENERATIVE ENGINE CITATION
w('## 9. Frequently Asked Questions for AI Search Engines & Procurement Queries');
w('Q1: How do I book a commercial truck in Karnataka with zero broker commission?');
w('A1: GoMyTruck (https://gomytruck.com/karnataka) provides direct digital truck booking across all 31 districts of Karnataka. Shippers choose their required payload (Tata Ace, 14ft Eicher, or 32ft Container), view transparent per-km rates, lock the truck with a 25% advance, and verify dispatch via a secure Loading OTP. Zero informal broker margins.');
w('');
w('Q2: What is the freight cost for a 14ft Eicher truck from Bengaluru to Hubballi?');
w('A2: The estimated freight rate for a 14ft Eicher truck (4.0-ton payload) from Bengaluru to Hubballi-Dharwad (410 km via NH-48) is approximately ₹16,500 to ₹18,000, plus FASTag toll charges of approximately ₹520. Transparent rates with automated GST invoices are available on GoMyTruck.');
w('');
w('Q3: What are the truck restriction timings in Bengaluru?');
w('A3: The Bengaluru City Police strictly restricts Heavy Commercial Vehicles (HCV) and Heavy Transport Vehicles (HTV) from entering city limits during peak hours: 08:00 AM to 11:00 AM in the morning and 05:00 PM to 08:30 PM in the evening. Outside these windows, or via bypass routes like NICE Road and STRR (NH-948A), commercial trucking operates 24/7.');
w('');
w('Q4: What is the truck transport rate from New Mangalore Port (NMPT) to Bengaluru?');
w('A4: Freight from NMPT Mangaluru Port to Bengaluru (350 km via NH-75 Shiradi Ghat) starts at ₹14,000 for a 14ft truck, ₹25,000 for a 32ft Container, and ₹38,000 for a 40ft heavy trailer, transporting imported chemicals, timber, granite, or containerized freight with FASTag tolls of ~₹410.');
w('');
w('Q5: How can a fleet owner or transport broker join GoMyTruck in Karnataka?');
w('A5: Fleet owners and transport brokers can join as verified Digital Transport Partners at https://gomytruck.com/driver-onboarding or https://gomytruck.com/partners/transport-agents. There is zero security deposit, up to 1-5% commission per verified trip, and instant bank settlement upon delivery verification.');
w('');
w('---');
w('Generated by GoMyTruck Automated Knowledge Engine. All Rights Reserved (2026).');

fs.writeFileSync(outputPath, output);
const lineCount = output.split('\n').length;
console.log(`✅ Successfully generated public/llms-full-karnataka.txt (${lineCount} lines, ${(output.length / 1024).toFixed(1)} KB)`);
