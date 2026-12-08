import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link, Navigate, useLocation } from "react-router-dom";
import { 
  Truck, ArrowRight, ShieldCheck, CheckCircle, 
  HelpCircle, ChevronDown, ChevronUp, Zap, Clock, 
  Navigation, IndianRupee, MapPin, Phone, AlertCircle
} from "lucide-react";
import SEOHead from "../../seo/SEOHead";
import { getCorridorBySlug, calculateFreightEstimate, KARNATAKA_CORRIDORS } from "../../lib/karnatakaCorridors";
import { ALL_SEO_VEHICLES } from "../../lib/vehicles";

export default function KarnatakaCorridorPage() {
  const { corridorSlug } = useParams();
  const [selectedVehicle, setSelectedVehicle] = useState("14ft-truck");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [corridorSlug]);

  const corridor = useMemo(() => getCorridorBySlug(corridorSlug), [corridorSlug]);

  if (!corridor) {
    return <Navigate to="/karnataka" replace />;
  }

  const {
    slug,
    origin,
    destination,
    distanceKm,
    transitHours,
    highway,
    tollPlazas,
    estimatedTollRs,
    dominantTrucks,
    cargoSpecialties,
    backhaulRating,
    backhaulCargo,
    description
  } = corridor;

  const currentVehicleObj = ALL_SEO_VEHICLES.find(v => v.slug === selectedVehicle) || ALL_SEO_VEHICLES[4];
  const freightDetails = calculateFreightEstimate(distanceKm, selectedVehicle);

  const pageTitle = `${origin} to ${destination} Goods Transport & Truck Booking | GoMyTruck Karnataka`;
  const pageDescription = `Hire verified commercial trucks from ${origin} to ${destination} (${distanceKm} km via ${highway}). Instant online booking, transparent per-km rates, 0% broker margin, live GPS tracking.`;
  const location = useLocation();
  const canonicalUrl = `https://gomytruck.com${location.pathname.replace(/\/$/, '')}`;

  const faqs = [
    {
      question: `What is the truck transport rate from ${origin} to ${destination}?`,
      answer: `Freight rates from ${origin} to ${destination} (${distanceKm} km) start from approximately ₹${calculateFreightEstimate(distanceKm, 'tata-ace').estimatedFare.toLocaleString('en-IN')} for a Tata Ace (850kg), ₹${calculateFreightEstimate(distanceKm, '14ft-truck').estimatedFare.toLocaleString('en-IN')} for a 14ft Eicher (4 Ton), and ₹${calculateFreightEstimate(distanceKm, '32ft-container').estimatedFare.toLocaleString('en-IN')} for a 32ft Container truck. Rates are transparent with zero middleman markups.`
    },
    {
      question: `What is the estimated transit time on ${highway}?`,
      answer: `The average driving and transit time between ${origin} and ${destination} is approximately ${transitHours} under standard highway freight conditions, accounting for mandatory FASTag toll clearances and commercial vehicle speed regulators.`
    },
    {
      question: `Which toll plazas are covered between ${origin} and ${destination}?`,
      answer: `Key toll plazas encountered on this route include: ${tollPlazas.join(', ')}. The estimated total toll expense for commercial vehicles is approximately ₹${estimatedTollRs.toLocaleString('en-IN')}.`
    },
    {
      question: `Are return loads (backhaul) available between ${origin} and ${destination}?`,
      answer: `Yes, the backhaul availability on this lane is rated '${backhaulRating}'. Dominant return cargo typically includes: ${backhaulCargo.join(', ')}. Shippers can lock backhaul freight at up to 15-25% discounted rates.`
    },
    {
      question: `How does GoMyTruck ensure cargo safety and compliance on Karnataka highways?`,
      answer: `Every carrier on GoMyTruck holds verified FASTag, national commercial permits, VAHAN fitness records, and goods carrier insurance. Shippers receive automated GST E-Way Bill support, Loading OTP verification, and continuous telematics tracking.`
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LogisticsService",
        "@id": `${canonicalUrl}#service`,
        "name": `${origin} to ${destination} Commercial Freight Service`,
        "provider": {
          "@type": "Organization",
          "name": "GoMyTruck",
          "url": "https://gomytruck.com",
          "logo": "https://gomytruck.com/logo.png",
          "telephone": "+91-9331488999"
        },
        "serviceArea": {
          "@type": "State",
          "name": "Karnataka"
        },
        "description": description,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": freightDetails.estimatedFare,
          "priceValidUntil": "2026-12-31"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gomytruck.com" },
          { "@type": "ListItem", "position": 2, "name": "Karnataka Logistics", "item": "https://gomytruck.com/karnataka" },
          { "@type": "ListItem", "position": 3, "name": `${origin} to ${destination}`, "item": canonicalUrl }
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
        description={pageDescription}
        canonical={canonicalUrl}
        jsonLd={jsonLdGraph}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-xs sm:text-sm text-blue-200/80 mb-6 font-medium">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/karnataka" className="hover:text-white transition">Karnataka</Link>
            <span>/</span>
            <span className="text-amber-400">{origin} to {destination}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Karnataka Priority Freight Corridor
            </span>
            <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs px-3 py-1 rounded-full font-medium">
              {highway}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            {origin} to {destination} Goods Transport & Truck Hire
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
            {description}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white/5 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium flex items-center gap-1 mb-1">
                <Navigation className="w-3.5 h-3.5 text-amber-400" /> Highway Distance
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">{distanceKm} km</div>
            </div>
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium flex items-center gap-1 mb-1">
                <Clock className="w-3.5 h-3.5 text-emerald-400" /> Transit Time
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">{transitHours}</div>
            </div>
            <div className="border-r border-white/10 pr-2">
              <div className="text-xs text-blue-200/70 font-medium flex items-center gap-1 mb-1">
                <IndianRupee className="w-3.5 h-3.5 text-amber-400" /> Toll Estimate
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">₹{estimatedTollRs}</div>
            </div>
            <div>
              <div className="text-xs text-blue-200/70 font-medium flex items-center gap-1 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Backhaul Rating
              </div>
              <div className="text-xl sm:text-2xl font-bold text-emerald-400">{backhaulRating}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (2 Cols): Dynamic Rate Estimator & Fleet Selection */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Interactive Vehicle Fleet Selector */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" /> Compare Commercial Vehicles & Rates
                </h2>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  Zero Broker Commission
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                Select your payload requirements to view estimated transparent freight charges for the {distanceKm} km route via {highway}.
              </p>

              {/* Vehicle Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {[
                  { slug: "tata-ace", label: "Tata Ace", cap: "850 kg" },
                  { slug: "bolero-pickup", label: "Bolero Pickup", cap: "1.5 Ton" },
                  { slug: "14ft-truck", label: "14ft Eicher", cap: "4.0 Ton" },
                  { slug: "32ft-container", label: "32ft Container", cap: "16 Ton" }
                ].map(v => (
                  <button
                    key={v.slug}
                    onClick={() => setSelectedVehicle(v.slug)}
                    className={`p-3 text-left rounded-xl transition border text-xs sm:text-sm ${
                      selectedVehicle === v.slug 
                        ? "bg-blue-600 text-white border-blue-600 shadow-md font-semibold" 
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="font-bold">{v.label}</div>
                    <div className={`text-xs ${selectedVehicle === v.slug ? "text-blue-100" : "text-slate-500"}`}>
                      Capacity: {v.cap}
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Vehicle Cost Breakdown Card */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{currentVehicleObj.name}</h3>
                    <p className="text-xs text-slate-500">Payload: {currentVehicleObj.capacityKg} kg | Dimensions: {currentVehicleObj.lengthFt}ft × {currentVehicleObj.widthFt}ft</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Estimated Total Fare</div>
                    <div className="text-2xl font-extrabold text-blue-700">
                      ₹{freightDetails.estimatedFare.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-slate-500">Range: ₹{freightDetails.fareRangeMin.toLocaleString('en-IN')} - ₹{freightDetails.fareRangeMax.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Per-Km Benchmark:</span>
                    <strong className="text-slate-800">₹{freightDetails.perKmRate} / km</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">FASTag Toll Plazas:</span>
                    <strong className="text-slate-800">~₹{estimatedTollRs}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Advance to Lock:</span>
                    <strong className="text-emerald-700">25% Advance Lock</strong>
                  </div>
                </div>

                {/* Call To Actions */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://gomytruck.com/book-truck-online"
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-4 rounded-xl text-center text-sm shadow-sm transition flex items-center justify-center gap-2"
                  >
                    Book This Truck Online <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:+919331488999"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-xl text-center text-sm shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> Call Freight Desk
                  </a>
                </div>
              </div>
            </div>

            {/* Route & Cargo Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" /> Route & Cargo Specifications
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Dominant Inbound/Outbound Cargo</h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {cargoSpecialties.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Backhaul & Return Load Opportunities</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Backhaul availability on the return leg from {destination} to {origin} is rated <strong>{backhaulRating}</strong>.
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700 bg-emerald-50/70 p-3 rounded-lg border border-emerald-100">
                    {backhaulCargo.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Toll Details */}
              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Highway Toll Plazas En Route</h4>
                <div className="flex flex-wrap gap-2">
                  {tollPlazas.map((toll, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md border border-slate-200">
                      {toll}
                    </span>
                  ))}
                </div>
              </div>
            </div>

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

          {/* Right Column (1 Col): Trust, Statutory Compliance & Other Corridors */}
          <div className="space-y-6">
            
            {/* Direct Booking Desk Card */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md border border-blue-800">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2 block">
                Dedicated Logistics Desk
              </span>
              <h3 className="text-xl font-bold mb-3">Instant Truck Allocation</h3>
              <p className="text-xs text-blue-200/90 leading-relaxed mb-6">
                Need urgent truck placement or an enterprise Annual Rate Contract (ARC) quote between {origin} and {destination}? Connect directly with our regional dispatch desk.
              </p>
              
              <div className="space-y-3 text-xs mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> 25% Advance Locks Vehicle
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Loading OTP Verification
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> GST GTA Invoicing & E-Way Bill
                </div>
              </div>

              <a
                href="tel:+919331488999"
                className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold py-3 px-4 rounded-xl text-center text-sm shadow transition flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> +91-9331488999
              </a>
            </div>

            {/* Other Popular Karnataka Corridors */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3">
                Related Freight Corridors
              </h3>
              <div className="space-y-2">
                {KARNATAKA_CORRIDORS.filter(c => c.slug !== slug).slice(0, 6).map((c, idx) => (
                  <Link
                    key={idx}
                    to={`/karnataka/corridors/${c.slug}`}
                    className="block p-2.5 rounded-lg text-xs hover:bg-slate-50 transition border border-transparent hover:border-slate-200"
                  >
                    <div className="font-semibold text-blue-600">{c.origin} → {c.destination}</div>
                    <div className="text-slate-500">{c.distanceKm} km • {c.highway}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Hub Directory Link */}
            <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200 text-center">
              <p className="text-xs text-slate-600 mb-3">
                Explore all 31 districts, industrial areas, and APMC mandis across Karnataka.
              </p>
              <Link
                to="/karnataka"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800"
              >
                Go to Karnataka State Hub <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
