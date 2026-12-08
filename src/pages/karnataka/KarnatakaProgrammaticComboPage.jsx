import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link, Navigate, useLocation } from "react-router-dom";
import { 
  Truck, ArrowRight, ShieldCheck, CheckCircle, 
  HelpCircle, ChevronDown, ChevronUp, Zap, Clock, 
  Navigation, IndianRupee, MapPin, Phone, Building2
} from "lucide-react";
import SEOHead from "../../seo/SEOHead";
import { KARNATAKA_FREIGHT_HUBS, KARNATAKA_DISTRICTS, getHubBySlug, getDistrictBySlug } from "../../lib/karnatakaFreightData";
import { ALL_SEO_VEHICLES, getVehicleBySlug } from "../../lib/vehicles";

export default function KarnatakaProgrammaticComboPage() {
  const { comboSlug } = useParams();
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [comboSlug]);

  // Parse comboSlug: e.g. "tata-ace-hire-in-peenya" or "32ft-container-truck-in-hoskote"
  const parsed = useMemo(() => {
    if (!comboSlug) return null;
    const clean = String(comboSlug).toLowerCase().trim();

    // 1. Identify vehicle
    let matchedVehicle = null;
    for (const v of ALL_SEO_VEHICLES) {
      if (clean.includes(v.slug) || clean.includes(v.shortName.toLowerCase().replace(/\s+/g, '-'))) {
        matchedVehicle = v;
        break;
      }
    }
    if (!matchedVehicle) {
      if (clean.includes("ace") || clean.includes("chota-hathi")) matchedVehicle = ALL_SEO_VEHICLES[0];
      else if (clean.includes("pickup") || clean.includes("bolero")) matchedVehicle = ALL_SEO_VEHICLES[1];
      else if (clean.includes("intra")) matchedVehicle = ALL_SEO_VEHICLES[2];
      else if (clean.includes("14") || clean.includes("eicher")) matchedVehicle = ALL_SEO_VEHICLES[4];
      else if (clean.includes("17") || clean.includes("19")) matchedVehicle = ALL_SEO_VEHICLES[5];
      else if (clean.includes("20") || clean.includes("22")) matchedVehicle = ALL_SEO_VEHICLES[6];
      else if (clean.includes("32") || clean.includes("container")) matchedVehicle = ALL_SEO_VEHICLES[7];
      else if (clean.includes("40") || clean.includes("trailer")) matchedVehicle = ALL_SEO_VEHICLES[8];
      else matchedVehicle = ALL_SEO_VEHICLES[0]; // fallback to Tata Ace
    }

    // 2. Identify Hub or District
    let matchedHub = null;
    for (const hub of KARNATAKA_FREIGHT_HUBS) {
      const simplifiedSlug = hub.slug.replace('-industrial-area', '').replace('-logistics-hub', '').replace('-apmc-yard', '');
      if (clean.includes(hub.slug) || clean.includes(simplifiedSlug)) {
        matchedHub = hub;
        break;
      }
    }

    // Fallback to district if hub not found
    let matchedDistrict = null;
    if (!matchedHub) {
      for (const dist of KARNATAKA_DISTRICTS) {
        if (clean.includes(dist.slug) || clean.includes(dist.name.toLowerCase().replace(/\s+/g, '-'))) {
          matchedDistrict = dist;
          break;
        }
      }
    }

    // Final fallback to Peenya
    if (!matchedHub && !matchedDistrict) {
      matchedHub = KARNATAKA_FREIGHT_HUBS[0]; // Peenya
    }

    return {
      vehicle: matchedVehicle,
      hub: matchedHub,
      district: matchedDistrict || (matchedHub ? getDistrictBySlug(matchedHub.district.toLowerCase().replace(/\s+/g, '-')) : null)
    };
  }, [comboSlug]);

  if (!parsed) {
    return <Navigate to="/karnataka" replace />;
  }

  const { vehicle, hub, district } = parsed;
  const hubName = hub ? hub.name : district.name;
  const districtName = hub ? hub.district : district.name;
  const isB2C = hub?.category === "b2c-locality" || comboSlug.includes("packers") || comboSlug.includes("shifting");

  const pageTitle = isB2C
    ? `${vehicle.name} for House Shifting in ${hubName}, Bengaluru | GoMyTruck`
    : `${vehicle.name} Hire in ${hubName}, Karnataka | Commercial Truck Booking | GoMyTruck`;

  const pageDesc = isB2C
    ? `Hire ${vehicle.name} for 1/2/3 BHK household shifting and furniture transport in ${hubName}. Upfront per-km rates, verified local drivers, on-time doorstep arrival.`
    : `Book verified ${vehicle.name} (${vehicle.capacityKg} kg payload) in ${hubName}, ${districtName}. Direct driver matching, zero broker commission, GST invoice, and live tracking.`;

  const location = useLocation();
  const canonicalUrl = `https://gomytruck.com${location.pathname.replace(/\/$/, '')}`;

  const baseFare = Math.round(vehicle.baseFare * (hub?.pricingFactor || 1.0));
  const perKmRate = Math.round(vehicle.perKmRate * (hub?.pricingFactor || 1.0));

  const faqs = [
    {
      question: `How much does it cost to hire a ${vehicle.name} in ${hubName}?`,
      answer: `Hiring a ${vehicle.name} in ${hubName} starts from a base fare of ₹${baseFare} (covering the first ${vehicle.baseDistanceKm} km), followed by a transparent rate of approximately ₹${perKmRate}/km. There are zero broker margins or hidden toll surcharges.`
    },
    {
      question: `What are the commercial vehicle entry restrictions in ${hubName}?`,
      answer: hub?.trafficRestrictions || `Standard Karnataka commercial vehicle guidelines apply. For city limits, heavy vehicles are restricted during morning and evening rush hours (08:00 AM-11:00 AM & 05:00 PM-08:30 PM), while mini trucks like ${vehicle.name} operate with minimal restriction.`
    },
    {
      question: `What types of cargo are commonly transported via ${vehicle.name} in this area?`,
      answer: `In ${hubName}, the ${vehicle.name} is commonly booked for: ${hub?.dominantCargo?.join(', ') || 'industrial machinery, retail parcels, electronics, and household goods'}.`
    },
    {
      question: `How quickly can a ${vehicle.name} be placed at my warehouse or doorstep in ${hubName}?`,
      answer: `With our dedicated network of verified drivers across ${districtName}, local mini trucks and pickups can typically arrive within 20 to 45 minutes of booking confirmation. Heavy container trucks are scheduled on 2 to 4-hour dispatch windows.`
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LogisticsService",
        "@id": `${canonicalUrl}#service`,
        "name": `${vehicle.name} Commercial Transport in ${hubName}`,
        "provider": {
          "@type": "Organization",
          "name": "GoMyTruck",
          "url": "https://gomytruck.com",
          "logo": "https://gomytruck.com/logo.png",
          "telephone": "+91-9331488999"
        },
        "areaServed": {
          "@type": "Place",
          "name": `${hubName}, ${districtName}, Karnataka`
        },
        "description": pageDesc,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": baseFare,
          "priceValidUntil": "2026-12-31"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gomytruck.com" },
          { "@type": "ListItem", "position": 2, "name": "Karnataka Logistics", "item": "https://gomytruck.com/karnataka" },
          { "@type": "ListItem", "position": 3, "name": `${vehicle.shortName} in ${hubName}`, "item": canonicalUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 pb-16">
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonical={canonicalUrl}
        jsonLd={jsonLdGraph}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-xs sm:text-sm text-blue-200/80 mb-6 font-medium">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/karnataka" className="hover:text-white transition">Karnataka</Link>
            <span>/</span>
            <span className="text-amber-400">{vehicle.shortName} in {hubName}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Instant Local Placement
            </span>
            <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs px-3 py-1 rounded-full font-medium">
              {districtName} District
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            {vehicle.name} Hire in {hubName}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
            {hub?.description || `Commercial truck booking and goods transport services in ${hubName}, ${districtName}. Verified fleet with transparent pricing and direct driver connect.`}
          </p>

          {/* Rate Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white/5 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium mb-1">Base Fare</div>
              <div className="text-xl sm:text-2xl font-bold text-white">₹{baseFare}</div>
              <div className="text-xs text-slate-400">First {vehicle.baseDistanceKm} km</div>
            </div>
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium mb-1">Per-Km Rate</div>
              <div className="text-xl sm:text-2xl font-bold text-amber-400">₹{perKmRate}/km</div>
              <div className="text-xs text-slate-400">After base km</div>
            </div>
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium mb-1">Payload Capacity</div>
              <div className="text-xl sm:text-2xl font-bold text-white">{vehicle.capacityKg} kg</div>
              <div className="text-xs text-slate-400">{vehicle.capacityTons} Ton</div>
            </div>
            <div>
              <div className="text-xs text-blue-200/70 font-medium mb-1">Driver Placement</div>
              <div className="text-xl sm:text-2xl font-bold text-emerald-400">20 - 45 min</div>
              <div className="text-xs text-slate-400">Doorstep / Warehouse</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Vehicle Technical Specifications */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" /> Vehicle Dimensions & Technical Capabilities
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block text-xs">Deck Dimensions</span>
                  <strong className="text-slate-800">{vehicle.lengthFt}ft L × {vehicle.widthFt}ft W × {vehicle.heightFt}ft H</strong>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block text-xs">Cargo Volume</span>
                  <strong className="text-slate-800">{vehicle.volumeCuFt} Cu. Ft.</strong>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block text-xs">Body Configuration</span>
                  <strong className="text-slate-800">{vehicle.bodyType}</strong>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50/70 rounded-xl border border-blue-100 text-xs sm:text-sm text-blue-900">
                <strong>Ideal Use Cases in {hubName}:</strong> {vehicle.popularFor}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://gomytruck.com/book-truck-online"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-4 rounded-xl text-center text-sm shadow-sm transition flex items-center justify-center gap-2"
                >
                  Book {vehicle.shortName} Now <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+919331488999"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-xl text-center text-sm shadow-sm transition flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Instant Quote Desk
                </a>
              </div>
            </div>

            {/* Local Hub Logistics Guide */}
            {hub && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-600" /> Logistics Intelligence for {hub.name}
                </h2>
                
                <div className="space-y-4 text-sm text-slate-700">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Highway & Arterial Access</h4>
                    <div className="flex flex-wrap gap-2">
                      {hub.highwayAccess.map((hw, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-md border border-slate-200">
                          {hw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Local Traffic & Entry Rules</h4>
                    <p className="text-xs sm:text-sm text-slate-600 bg-amber-50 p-3 rounded-lg border border-amber-200">
                      {hub.trafficRestrictions}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Major Inbound/Outbound Cargo Handled</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {hub.dominantCargo.map((cg, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{cg}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-600" /> Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left p-4 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between font-semibold text-sm text-slate-900"
                    >
                      <span>{faq.question}</span>
                      {openFaq === idx ? <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                    </button>
                    {openFaq === idx && (
                      <div className="p-4 bg-white text-sm text-slate-600 border-t border-slate-200 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (1 Col) */}
          <div className="space-y-6">
            
            {/* Direct Connect Guarantee */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 shadow-md border border-slate-800">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2 block">
                GoMyTruck Trust Seal
              </span>
              <h3 className="text-lg font-bold mb-3">Direct Marketplace Model</h3>
              <p className="text-xs text-blue-200/90 leading-relaxed mb-5">
                Zero middleman commissions. Pay drivers directly at verified digital rates with Loading OTP security.
              </p>
              
              <div className="space-y-2.5 text-xs mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Verified Commercial RC & Insurance
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Loading OTP Verification
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Automated GST GTA Invoice
                </div>
              </div>

              <a
                href="https://gomytruck.com/driver-onboarding"
                className="block text-center text-xs text-blue-300 hover:text-white underline"
              >
                Are you a truck driver in {hubName}? Join Partner Network →
              </a>
            </div>

            {/* Other Available Vehicles in this Hub */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3">
                Other Vehicles in {hubName}
              </h3>
              <div className="space-y-2">
                {ALL_SEO_VEHICLES.filter(v => v.slug !== vehicle.slug).slice(0, 5).map((v, idx) => (
                  <Link
                    key={idx}
                    to={`/karnataka/transport/${v.slug}-in-${hub?.slug || 'peenya'}`}
                    className="block p-2.5 rounded-lg text-xs hover:bg-slate-50 transition border border-transparent hover:border-slate-200"
                  >
                    <div className="font-semibold text-blue-600">{v.name}</div>
                    <div className="text-slate-500">Payload: {v.capacityKg} kg • ₹{v.perKmRate}/km</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* State Hub Link */}
            <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200 text-center">
              <p className="text-xs text-slate-600 mb-3">
                Explore all freight corridors and industrial estates across Karnataka.
              </p>
              <Link
                to="/karnataka"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800"
              >
                View Karnataka State Hub <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
