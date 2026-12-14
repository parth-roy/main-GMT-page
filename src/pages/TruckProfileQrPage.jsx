import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Package,
  Phone,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Star,
  Truck,
  User,
  Navigation,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import SEOHead from "../seo/SEOHead";
import TruckPosterCard from "../components/TruckPosterCard";

const API_BASE =
  import.meta.env.VITE_API_URL || "https://api.gomytruck.com/api/v1";

export default function TruckProfileQrPage() {
  const { truckSlug } = useParams();
  const [searchParams] = useSearchParams();
  const src = searchParams.get("src") || "direct";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [truck, setTruck] = useState(null);
  const [similarTrucks, setSimilarTrucks] = useState([]);
  const [showPosterTools, setShowPosterTools] = useState(false);

  // Direct booking form state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [goodsType, setGoodsType] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function loadTruck() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${API_BASE}/trucks/${encodeURIComponent(truckSlug || "")}?src=${encodeURIComponent(src)}`
        );
        const json = await res.json();
        if (!res.ok || !json.success || !json.data?.truck) {
          throw new Error(json.message || "Truck QR profile not found.");
        }
        if (!cancelled) {
          setTruck(json.data.truck);
          setSimilarTrucks(json.data.similarTrucks || []);
          setPickupLocation(json.data.truck.city || "");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load truck profile.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    if (truckSlug) loadTruck();
    return () => {
      cancelled = true;
    };
  }, [truckSlug, src]);

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    setBookingError("");

    const cleanPhone = customerPhone.replace(/\D/g, "").slice(-10);
    if (!customerName.trim()) {
      setBookingError("Please enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setBookingError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setBookingSubmitting(true);
    try {
      const res = await fetch(
        `${API_BASE}/trucks/${encodeURIComponent(truck?.truckSlug || truckSlug)}/book`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: customerName.trim(),
            customerPhone: cleanPhone,
            pickupLocation: pickupLocation.trim(),
            dropLocation: dropLocation.trim(),
            goodsType: goodsType.trim(),
            notes: notes.trim(),
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to submit booking request.");
      }
      setBookingSuccess(json.data);
    } catch (err) {
      setBookingError(err.message || "Could not submit booking request.");
    } finally {
      setBookingSubmitting(false);
    }
  };

  if (loading) {
    return (
      <>
        <SEOHead
          title={`Truck ${truckSlug || ""} | Direct Booking`}
          description="Verify truck KYC status and book directly on GoMyTruck with 0% commission."
          canonical={`https://gomytruck.com/t/${truckSlug || ""}`}
          noIndex={true}
        />
        <div className="min-h-[80vh] flex flex-col items-center justify-center pt-24 pb-28 px-4 bg-slate-50 text-center">
          <Loader2 className="w-10 h-10 text-[#0B2241] animate-spin mb-3" />
          <p className="text-sm font-bold text-slate-700">
            Loading live truck details &amp; KYC verification...
          </p>
        </div>
      </>
    );
  }

  if (error || !truck) {
    return (
      <>
        <SEOHead
          title="Truck Profile Not Found"
          description="This truck QR profile was not found on GoMyTruck."
          canonical={`https://gomytruck.com/t/${truckSlug || ""}`}
          noIndex={true}
        />
        <div className="min-h-[80vh] flex items-start justify-center pt-24 sm:pt-28 pb-16 px-4 bg-slate-50">
          <div className="max-w-md w-full bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-slate-200 p-6 sm:p-7 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <QrCode className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-slate-900">
              Truck QR Profile Not Found
            </h1>
            <p className="text-sm text-slate-600">
              {error || "This QR code may be outdated or not activated yet."}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                to="/driver-onboarding"
                className="flex-1 bg-[#0B2241] text-[#FBBF24] font-black text-xs py-3 px-4 rounded-xl text-center"
              >
                Register Truck &amp; Get QR
              </Link>
              <Link
                to="/direct-driver-contact"
                className="flex-1 bg-slate-100 text-slate-800 font-bold text-xs py-3 px-4 rounded-xl text-center"
              >
                Browse Live Trucks
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const isBusy = truck.availability === "BUSY";

  return (
    <>
      <SEOHead
        title={`${truck.driverName} — ${truck.vehicleLabel} (${truck.truckCode})`}
        description={`Book ${truck.driverName}'s ${truck.vehicleLabel} (${truck.capacityLabel}) based in ${truck.city} directly via GoMyTruck at 0% commission.`}
        canonical={`https://gomytruck.com/t/${truck.truckSlug}`}
        noIndex={true}
      />

      <div className="min-h-screen bg-slate-50 pt-24 sm:pt-28 pb-16 sm:pb-20 px-3.5 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Primary Truck Partner Profile Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            {/* Dark Navy Brand Bar matching physical sticker */}
            <div className="bg-[#0B2241] px-4 sm:px-7 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FBBF24] text-[#0B2241] mb-2 max-w-full break-all leading-tight">
                  GoMyTruck Partner • {truck.truckCode}
                </span>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase break-words leading-tight">
                  {truck.driverName}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 font-semibold mt-1 leading-snug">
                  {truck.vehicleLabel} • {truck.capacityLabel}
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-1.5">
                {truck.isKycVerified ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-black">
                    <ShieldCheck className="w-4 h-4" />
                    KYC &amp; RC Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    KYC Verification Pending
                  </span>
                )}

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black ${
                    isBusy
                      ? "bg-rose-500/20 text-rose-200 border border-rose-400/40"
                      : "bg-emerald-500 text-slate-950"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isBusy ? "bg-rose-400" : "bg-slate-950 animate-pulse"
                    }`}
                  />
                  {isBusy ? "Currently On Trip — Similar Trucks Below" : "Available for Direct Booking"}
                </span>
              </div>
            </div>

            {/* Key Specs Grid */}
            <div className="p-4 sm:p-7 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Home Base</p>
                  <p className="text-xs sm:text-sm font-black text-slate-900 mt-0.5 flex items-start gap-1 leading-snug">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                    <span className="break-words min-w-0">{truck.city}</span>
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Plate (Masked)</p>
                  <p className="text-xs sm:text-sm font-mono font-black text-slate-900 mt-0.5 break-words">
                    {truck.maskedRegNumber}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Permit Scope</p>
                  <p className="text-xs sm:text-sm font-black text-slate-900 mt-0.5 break-words leading-snug">
                    {truck.permitLabel || "All India Permit"}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
                  <p className="text-[10px] font-bold uppercase text-slate-400">QR Scans</p>
                  <p className="text-xs sm:text-sm font-black text-slate-900 mt-0.5">
                    {truck.totalScans || 1} verified scan{(truck.totalScans || 1) === 1 ? "" : "s"}
                  </p>
                </div>
              </div>

              {truck.totalTrips && (
                <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                  <span className="flex items-center gap-1.5">
                    <BadgeCheck className="w-4 h-4 text-emerald-600" />
                    {truck.totalTrips} Completed Trips
                  </span>
                  {truck.rating && (
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                      {Number(truck.rating).toFixed(1)} Partner Rating
                    </span>
                  )}
                  <span className="ml-auto text-emerald-700 font-black">0% Broker Commission</span>
                </div>
              )}

              {/* Direct Booking Form */}
              <div className="rounded-2xl border-2 border-[#0B2241]/15 bg-gradient-to-br from-white to-slate-50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                      <Truck className="w-5 h-5 text-[#0B2241]" />
                      <span>{isBusy ? "Request Booking or Backup Truck" : "Book This Truck Directly"}</span>
                    </h2>
                    <p className="text-xs text-slate-500">
                      Share your pickup &amp; drop route — our dispatch team connects you with {truck.driverName} directly (no broker markup).
                    </p>
                  </div>
                </div>

                {bookingSuccess ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-center">
                    <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                    <h3 className="text-base font-black text-emerald-950">
                      Booking Request Confirmed!
                    </h3>
                    <p className="text-xs text-emerald-800">
                      Request ID <strong>{bookingSuccess.leadId}</strong> for{" "}
                      <strong>{bookingSuccess.driverName}</strong> ({bookingSuccess.truckCode}) has been logged. We are connecting you right away!
                    </p>
                    <button
                      type="button"
                      onClick={() => setBookingSuccess(null)}
                      className="text-xs font-bold text-emerald-700 underline cursor-pointer pt-1"
                    >
                      Submit another load enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookSubmit} className="space-y-3">
                    {bookingError && (
                      <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>{bookingError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Your Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Suresh Gupta"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Mobile Number (10 digits) *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            placeholder="e.g. 9876543210"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ""))}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Pickup Location
                        </label>
                        <div className="relative">
                          <Navigation className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="e.g. Peenya, Bengaluru"
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Drop Location
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="e.g. Bhiwandi, Mumbai"
                            value={dropLocation}
                            onChange={(e) => setDropLocation(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Goods / Material Type
                        </label>
                        <div className="relative">
                          <Package className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="e.g. Industrial Machinery, FMCG"
                            value={goodsType}
                            onChange={(e) => setGoodsType(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Extra Notes (Weight / Timing)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 4 Ton, urgent loading today"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0B2241]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="w-full bg-[#0B2241] hover:bg-[#13325b] text-[#FBBF24] font-black text-sm py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {bookingSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Connecting to Driver...</span>
                        </>
                      ) : (
                        <>
                          <span>Book This Truck Directly (0% Commission)</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Expandable Driver Owner Download Bar */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowPosterTools((v) => !v)}
                  className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-2.5 text-left text-xs font-black text-slate-700 cursor-pointer"
                >
                  <span className="flex items-start sm:items-center gap-2 leading-snug">
                    <QrCode className="w-4 h-4 text-[#0B2241] shrink-0 mt-0.5 sm:mt-0" />
                    <span>Are you {truck.driverName}? Download / Reprint Your QR Sticker</span>
                  </span>
                  {showPosterTools ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                </button>
                {showPosterTools && (
                  <div className="p-3 sm:p-4 bg-white">
                    <TruckPosterCard
                      poster={{
                        ...truck,
                        downloadPngUrl: `${API_BASE}/trucks/${truck.truckSlug}/poster.png`,
                        downloadPdfUrl: `${API_BASE}/trucks/${truck.truckSlug}/sticker.pdf`,
                        qrTargetUrl: `https://gomytruck.com/t/${truck.truckSlug}`,
                      }}
                      guidance={truck.guidance}
                      city={truck.city}
                      state={truck.state}
                      compact
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3 Similar Trucks Nearby Fallback */}
          {similarTrucks.length > 0 && (
            <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    {similarTrucks.length} Similar Trucks Nearby ({truck.city})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Backup verified trucks matching {truck.vehicleLabel} near {truck.city}
                  </p>
                </div>
                <Link
                  to="/direct-driver-contact"
                  className="text-xs font-black text-[#0B2241] underline"
                >
                  View Full Directory
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarTrucks.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-xs font-black text-slate-900 truncate">
                          {item.name}
                        </span>
                        {item.isVerified && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] font-semibold text-slate-600 truncate">
                        {item.vehicleType}
                      </p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 truncate">
                        <MapPin className="w-3 h-3 text-orange-500 shrink-0" />
                        <span>{item.city || truck.city}</span>
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
                      <span className="font-mono font-bold text-slate-500">
                        {item.phoneMasked || "+91 ••••••"}
                      </span>
                      <Link
                        to={`/direct-driver-contact?city=${encodeURIComponent(item.city || truck.city)}`}
                        className="font-black text-[#0B2241] hover:underline"
                      >
                        Connect →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
