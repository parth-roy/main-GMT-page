import { SEO_CITIES } from './src/lib/cities.js';
import { POPULAR_CORRIDORS } from './src/lib/corridors.js';
import { KARNATAKA_CORRIDORS } from './src/lib/karnatakaCorridors.js';
import { KARNATAKA_FREIGHT_HUBS, KARNATAKA_INDUSTRIES } from './src/lib/karnatakaFreightData.js';

export const INDEXABLE_ROUTES = [
  "/",
  "/truck",
  "/driver-onboarding",
  "/bike",
  "/packers-and-movers",
  "/enterprise",
  "/about",
  "/support",
  "/driver-partner",
  "/contact",
  "/blog",
  "/plans",
  "/book-truck-online",
  "/mini-truck-booking",
  "/goods-transport-services",
  "/fleet-partner-registration",
  "/gomytruck-verified",
  "/direct-driver-contact",
  "/kolkata",
  "/barrackpore",
  "/howrah",
  "/salt-lake",
  "/new-town",
  "/kolkata/truck-booking",
  "/barrackpore/truck-booking",
  "/kolkata/mini-truck-booking",
  "/kolkata/pickup-truck-booking",
  "/kolkata/goods-transport",
  "/kolkata/tata-ace-booking",
  "/kolkata/14-feet-truck-rental",
  "/kolkata/packers-and-movers",
  "/barrackpore/goods-transport",
  "/barrackpore/loading-unloading-labour",
  "/howrah/goods-transport",
  "/salt-lake/goods-transport",
  "/new-town/goods-transport",
  "/services/transport-for-msmes",
  "/services/commercial-goods-transport",
  "/intercity/kolkata",
  "/local-transport/kolkata",
  "/routes/kolkata-to-asansol",
  "/legal/privacy-policy",
  "/legal/terms",
  "/legal/partner-terms",
  "/legal/refund-cancellation",
  "/legal/community-guidelines",

  // --- PHASE 1 ROUTES (West Bengal & Core Corridors) ---
  "/dankuni", "/uluberia", "/sankrail", "/durgapur", "/asansol", "/kharagpur", "/haldia", "/siliguri", "/burrabazar",
  "/routes/kolkata-to-guwahati", "/routes/kolkata-to-patna", "/routes/kolkata-to-bhubaneswar", "/routes/kolkata-to-siliguri", "/routes/kolkata-to-cuttack", "/routes/kolkata-to-ranchi", "/routes/kolkata-to-dhanbad", "/routes/kolkata-to-haldia", "/routes/kolkata-to-durgapur",
  "/kolkata/32ft-container-truck", "/kolkata/bolero-pickup-rent", "/kolkata/14-feet-eicher-truck",
  "/industries/steel-logistics/durgapur", "/industries/jute-logistics/barrackpore", "/industries/fmcg-logistics/west-bengal", "/industries/pharma-logistics/kolkata", "/industries/agri-logistics/east-india",

  // --- PHASE 2 ROUTES ---
  "/cuttack", "/bhubaneswar", "/guwahati", "/patna", "/ranchi", "/dhanbad", "/bardhaman", "/dumdum-barasat", "/paradeep", "/krishnanagar",
  "/routes/kolkata-to-delhi", "/routes/kolkata-to-mumbai", "/routes/kolkata-to-hyderabad", "/routes/kolkata-to-bangalore", "/routes/kolkata-to-chennai", "/routes/kolkata-to-paradeep", "/routes/guwahati-to-kolkata", "/routes/cuttack-to-kolkata",
  "/west-bengal", "/odisha", "/bihar", "/assam-northeast", "/karnataka",
  "/resources/gst-for-goods-transport-agency", "/resources/e-way-bill-guide", "/resources/gst-rcm-transporters", "/resources/ftl-vs-ptl", "/resources/motor-vehicle-aggregator-guidelines-2025",
  "/industries/coal-logistics/dhanbad", "/industries/tea-logistics/siliguri", "/industries/textile-logistics/kolkata", "/industries/ecommerce-logistics/kolkata", "/industries/construction-logistics/west-bengal",

  // --- PHASE 3 ROUTES ---
  "/freight-rate-index",
  "/blog/kolkata-northeast-freight-market-report",
  "/resources/hsn-codes-for-logistics",
  "/resources/section-9-5-vs-52-gta",
  "/directory"
];

function addRoute(r) {
  if (!INDEXABLE_ROUTES.includes(r)) {
    INDEXABLE_ROUTES.push(r);
  }
}

// Restrict dynamic PSEO indexing strictly to verified active-supply states (West Bengal & Karnataka).
// Zero-supply pan-India cities render `noindex, follow` at runtime and stay pruned from sitemaps.
const ACTIVE_STATES = new Set(['West Bengal', 'Karnataka']);
const activeSupplyCities = SEO_CITIES.filter(c => ACTIVE_STATES.has(c.state));
const core5Vehicles = ['tata-ace', 'bolero-pickup', '14ft-truck', '20ft-truck', '32ft-container'];
const cargo5Types = ['mandi-agri-produce', 'industrial-machinery', 'fmcg-goods', 'textile-garments', 'construction-materials'];

activeSupplyCities.forEach(city => {
  const slug = city.slug;
  addRoute(`/${slug}`);
  addRoute(`/${slug}/truck-booking`);
  addRoute(`/${slug}/pickup-truck-for-rent`);
  addRoute(`/${slug}/moving-truck-hire`);
  addRoute(`/${slug}/tata-ace-booking`);
  addRoute(`/${slug}/mini-truck-booking`);
  addRoute(`/${slug}/14-feet-truck-rental`);
  addRoute(`/${slug}/goods-transport`);
  addRoute(`/${slug}/ftl-transport`);

  core5Vehicles.forEach(vehicleSlug => {
    addRoute(`/${slug}/truck-booking/${vehicleSlug}`);
    addRoute(`/drivers/${slug}/${vehicleSlug}`);
    addRoute(`/loads/${slug}/${vehicleSlug}`);
  });

  cargo5Types.forEach(cgSlug => {
    addRoute(`/cargo/${slug}/${cgSlug}`);
  });
});

// Verified curated corridors originating in or terminating at active-supply states (WB & Karnataka)
const activeCuratedCorridors = POPULAR_CORRIDORS.filter(
  c => ACTIVE_STATES.has(c.originState) || ACTIVE_STATES.has(c.destState)
);

activeCuratedCorridors.forEach(c => {
  core5Vehicles.forEach(vehicleSlug => {
    addRoute(`/transport/${c.slug}/${vehicleSlug}`);
  });
  addRoute(`/return-loads/${c.slug}`);
});

// Active Supply Agent & Assisted Booking Hubs (National + Active WB/KA Cities)
addRoute('/partners/transport-agents');
addRoute('/services/assisted-truck-booking');
activeSupplyCities.forEach(city => {
  addRoute(`/partners/transport-agents/${city.slug}`);
  addRoute(`/services/assisted-truck-booking/${city.slug}`);
});

// --- PILLAR 5: KARNATAKA STATEWIDE FREIGHT & CORRIDOR ENGINE ---
addRoute('/karnataka');
addRoute('/karnataka/calculators/freight-rate-calculator');

KARNATAKA_CORRIDORS.forEach(c => {
  addRoute(`/karnataka/corridors/${c.slug}`);
});

KARNATAKA_INDUSTRIES.forEach(ind => {
  addRoute(`/karnataka/industries/${ind.slug}`);
});

const topKaVehicles = ['tata-ace', 'bolero-pickup', '14ft-truck', '20ft-truck', '32ft-container', '40ft-trailer'];
KARNATAKA_FREIGHT_HUBS.forEach(hub => {
  topKaVehicles.forEach(vSlug => {
    addRoute(`/karnataka/transport/${vSlug}-in-${hub.slug}`);
  });
});

export const NOINDEX_ROUTES = [
  "/delete-account",
  "/agent/loads",
  "/agent/post",
  "/agent/track",
  "/agent/wallet",
  "/agent/profile",
  // Zero-supply sample city hubs explicitly kept out of sitemaps & marked noindex
  "/pithampur",
  "/warangal",
  "/tadepalligudem",
];

export const PRERENDER_ROUTES = [...INDEXABLE_ROUTES, ...NOINDEX_ROUTES];
