import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { 
  Calculator, Truck, ArrowRight, ShieldCheck, CheckCircle, 
  IndianRupee, Navigation, Clock, Zap, Phone, Info
} from "lucide-react";
import SEOHead from "../../seo/SEOHead";
import { KARNATAKA_FREIGHT_HUBS } from "../../lib/karnatakaFreightData";
import { ALL_SEO_VEHICLES } from "../../lib/vehicles";
import { calculateFreightEstimate } from "../../lib/karnatakaCorridors";

export default function KarnatakaFreightRateCalculatorPage() {
  const [originHub, setOriginHub] = useState("peenya-industrial-area");
  const [destHub, setDestHub] = useState("tarihal-gokul-road-hubballi");
  const [vehicleSlug, setVehicleSlug] = useState("14ft-truck");
  const [customDistance, setCustomDistance] = useState("410");

  const distance = Math.max(1, Number(customDistance) || 10);
  const selectedVehicle = ALL_SEO_VEHICLES.find(v => v.slug === vehicleSlug) || ALL_SEO_VEHICLES[4];
  const originObj = KARNATAKA_FREIGHT_HUBS.find(h => h.slug === originHub) || KARNATAKA_FREIGHT_HUBS[0];
  const destObj = KARNATAKA_FREIGHT_HUBS.find(h => h.slug === destHub) || KARNATAKA_FREIGHT_HUBS[1];

  const freightCalculation = useMemo(() => {
    return calculateFreightEstimate(distance, vehicleSlug);
  }, [distance, vehicleSlug]);

  const estimatedTolls = useMemo(() => {
    if (distance <= 50) return 0;
    if (distance <= 150) return 180;
    if (distance <= 350) return 410;
    if (distance <= 550) return 650;
    return Math.round(distance * 1.5);
  }, [distance]);

  const transitHoursEst = useMemo(() => {
    const avgSpeed = 45; // 45 km/h commercial truck average
    const hrs = Math.max(1, Math.round(distance / avgSpeed));
    return `${hrs} - ${hrs + 2} hours`;
  }, [distance]);

  const pageTitle = "Karnataka Freight Rate & Commercial Truck Cost Calculator | GoMyTruck";
  const pageDescription = "Calculate transparent commercial truck freight rates across Karnataka. Instant online cost estimates for Tata Ace, Bolero Pickup, 14ft Eicher, and 32ft Containers with zero broker margins.";
  const canonicalUrl = "https://gomytruck.com/karnataka/calculators/freight-rate-calculator";

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "Karnataka Commercial Freight Rate Calculator",
        "url": canonicalUrl,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "description": pageDescription,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gomytruck.com" },
          { "@type": "ListItem", "position": 2, "name": "Karnataka Logistics", "item": "https://gomytruck.com/karnataka" },
          { "@type": "ListItem", "position": 3, "name": "Freight Rate Calculator", "item": canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 pb-16">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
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
            <span className="text-amber-400">Freight Rate Calculator</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" /> 2026 Karnataka Commercial Freight Tariff Engine
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs px-3 py-1 rounded-full font-medium">
              Zero Broker Markup
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Karnataka Freight Rate Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Calculate instant, transparent point-to-point commercial truck freight rates across all 31 districts of Karnataka. Compare mini trucks, LCVs, and multi-axle container fleets with FASTag toll estimations.
          </p>
        </div>
      </section>

      {/* Main Calculator Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Form (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" /> Enter Shipment Parameters
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Pickup Location / Industrial Area
                  </label>
                  <select
                    value={originHub}
                    onChange={(e) => setOriginHub(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {KARNATAKA_FREIGHT_HUBS.map(h => (
                      <option key={h.slug} value={h.slug}>{h.name} ({h.district})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Drop Location / Industrial Destination
                  </label>
                  <select
                    value={destHub}
                    onChange={(e) => setDestHub(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {KARNATAKA_FREIGHT_HUBS.map(h => (
                      <option key={h.slug} value={h.slug}>{h.name} ({h.district})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Distance Slider / Input */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    One-Way Distance (Kilometers)
                  </label>
                  <span className="text-sm font-extrabold text-blue-700">{distance} km</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="1200"
                  step="5"
                  value={distance}
                  onChange={(e) => setCustomDistance(e.target.value)}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>5 km (Local)</span>
                  <span>150 km (Mysuru)</span>
                  <span>410 km (Hubballi)</span>
                  <span>570 km (Kalaburagi)</span>
                  <span>1000+ km (Interstate)</span>
                </div>
              </div>

              {/* Commercial Vehicle Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Select Commercial Vehicle Fleet
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {ALL_SEO_VEHICLES.map(v => (
                    <button
                      key={v.slug}
                      type="button"
                      onClick={() => setVehicleSlug(v.slug)}
                      className={`p-3 text-left rounded-xl transition border text-xs ${
                        vehicleSlug === v.slug
                          ? "bg-blue-600 text-white border-blue-600 shadow-md font-semibold"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <div className="font-bold truncate">{v.name}</div>
                      <div className={`text-[11px] ${vehicleSlug === v.slug ? "text-blue-100" : "text-slate-500"}`}>
                        Cap: {v.capacityKg} kg
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Regulatory Compliance & Transparency Note */}
            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200 flex gap-4 text-xs sm:text-sm text-amber-900">
              <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="block text-amber-950 font-bold">Karnataka Statutory Compliance & FASTag Transparency:</strong>
                <p className="leading-relaxed">
                  All GoMyTruck rates reflect official GST Goods Transport Agency (GTA) guidelines. Under Reverse Charge Mechanism (RCM - Section 9(3)), freight tax is 5% with zero input tax credit loss. FASTag toll charges are itemized directly from NHAI toll gates.
                </p>
              </div>
            </div>

          </div>

          {/* Right Card: Dynamic Price Estimate (1 Col) */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 sticky top-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1 block">
                Live Pricing Estimate
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mb-4">{selectedVehicle.name}</h3>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-5 space-y-3">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Base Fare ({selectedVehicle.baseDistanceKm} km):</span>
                  <strong>₹{selectedVehicle.baseFare}</strong>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Per-Km Freight Rate:</span>
                  <strong>₹{freightCalculation.perKmRate} / km</strong>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Distance ({distance} km):</span>
                  <strong>{transitHoursEst}</strong>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>FASTag Toll Estimate:</span>
                  <strong>~₹{estimatedTolls}</strong>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-800">Total Est. Freight:</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-blue-700">
                      ₹{(freightCalculation.estimatedFare + estimatedTolls).toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[11px] text-slate-400">Exclusive of GST</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 mb-6">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>25% Advance Locks Vehicle Allocation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Loading OTP Verification at Warehouse</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Live Telematics GPS Tracking</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href="https://gomytruck.com/book-truck-online"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 px-4 rounded-xl text-center text-sm shadow transition flex items-center justify-center gap-2"
                >
                  Confirm & Book This Truck <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+919331488999"
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-center text-xs transition flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Dispatch Desk: +91-9331488999
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
