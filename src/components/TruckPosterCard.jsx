import React, { useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Printer,
  QrCode,
  Share2,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const LANGUAGE_GUIDANCE = {
  en: {
    code: "en",
    name: "English",
    headline: "Stick this QR poster on the back or side of your truck",
    description:
      "When any factory owner, trader, or shipper scans this QR code, they see YOUR truck details, routes, and live availability — not a generic ad — so they can book your truck directly at 0% commission.",
  },
  hi: {
    code: "hi",
    name: "हिन्दी",
    headline: "यह QR पोस्टर अपने ट्रक के पीछे या साइड में लगाएं",
    description:
      "जब कोई भी व्यापारी या ग्राहक इस QR कोड को स्कैन करेगा, तो उन्हें सीधे आपके ट्रक की जानकारी, रूट और बुकिंग लिंक दिखेगा — जिससे वे 0% कमीशन पर आपका ट्रक बुक कर सकेंगे।",
  },
  bn: {
    code: "bn",
    name: "বাংলা",
    headline: "এই QR পোস্টারটি আপনার ট্রাকের পিছনে বা পাশে লাগান",
    description:
      "যেকোনো ব্যবসায়ী বা গ্রাহক এই QR কোড স্ক্যান করলে সরাসরি আপনার ট্রাকের বিবরণ, রুট ও বুকিং তথ্য দেখতে পাবেন এবং 0% কমিশনে আপনার ট্রাক বুক করতে পারবেন।",
  },
  kn: {
    code: "kn",
    name: "ಕನ್ನಡ",
    headline: "ಈ QR ಪೋಸ್ಟರ್ ಅನ್ನು ನಿಮ್ಮ ಟ್ರಕ್ ಹಿಂದೆ ಅಥವಾ ಬದಿಯಲ್ಲಿ ಅಂಟಿಸಿ",
    description:
      "ಯಾವುದೇ ವ್ಯಾಪಾರಿ ಅಥವಾ ಗ್ರಾಹಕರು ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದಾಗ ನಿಮ್ಮ ಟ್ರಕ್ ವಿವರಗಳು, ರೂಟ್ ಮತ್ತು ಬುಕಿಂಗ್ ಲಿಂಕ್ ನೇರವಾಗಿ ಕಾಣಿಸುತ್ತದೆ (0% ಕಮಿಷನ್).",
  },
  mr: {
    code: "mr",
    name: "मराठी",
    headline: "हा QR पोस्टर तुमच्या ट्रकच्या मागे किंवा बाजूला चिकटवा",
    description:
      "कोणताही व्यापारी किंवा ग्राहक हा QR कोड स्कॅन करेल तेव्हा त्यांना थेट तुमच्या ट्रकची माहिती, मार्ग आणि 0% कमिशन बुकिंग लिंक दिसेल.",
  },
  ta: {
    code: "ta",
    name: "தமிழ்",
    headline: "இந்த QR போஸ்டரை உங்கள் லாரியின் பின்புறம் அல்லது பக்கவாட்டில் ஒட்டவும்",
    description:
      "யாராவது இந்த QR குறியீட்டை ஸ்கேன் செய்தால், உங்கள் லாரி விவரம், வழித்தடம் மற்றும் 0% கமிஷன் நேரடி முன்பதிவு பக்கம் உடனே தெரியும்.",
  },
  te: {
    code: "te",
    name: "తెలుగు",
    headline: "ఈ QR పోస్టర్‌ను మీ ట్రక్ వెనుక లేదా పక్కన అతికించండి",
    description:
      "ఎవరైనా ఈ QR కోడ్‌ను స్కాన్ చేసినప్పుడు మీ ట్రక్ వివరాలు, రూట్ మరియు 0% కమిషన్ డైరెక్ట్ బుకింగ్ లింక్ వెంటనే కనిపిస్తాయి.",
  },
  gu: {
    code: "gu",
    name: "ગુજરાતી",
    headline: "આ QR પોસ્ટર તમારા ટ્રકની પાછળ અથવા બાજુમાં લગાવો",
    description:
      "કોઈપણ વેપારી કે ગ્રાહક આ QR કોડ સ્કેન કરશે ત્યારે તેમને સીધી તમારા ટ્રકની માહિતી, રૂટ અને 0% કમિશન બુકિંગ લિંક દેખાશે.",
  },
  pa: {
    code: "pa",
    name: "ਪੰਜਾਬੀ",
    headline: "ਇਹ QR ਪੋਸਟਰ ਆਪਣੇ ਟਰੱਕ ਦੇ ਪਿੱਛੇ ਜਾਂ ਸਾਈਡ ਤੇ ਲਗਾਓ",
    description:
      "ਜਦੋਂ ਕੋਈ ਵਪਾਰੀ ਜਾਂ ਗਾਹਕ ਇਹ QR ਕੋਡ ਸਕੈਨ ਕਰੇਗਾ, ਤਾਂ ਉਸਨੂੰ ਸਿੱਧਾ ਤੁਹਾਡੇ ਟਰੱਕ ਦੀ ਜਾਣਕਾਰੀ, ਰੂਟ ਅਤੇ 0% ਕਮਿਸ਼ਨ ਬੁਕਿੰਗ ਲਿੰਕ ਦਿਖੇਗਾ।",
  },
  ml: {
    code: "ml",
    name: "മലയാളം",
    headline: "ഈ QR പോസ്റ്റർ നിങ്ങളുടെ ട്രക്കിന്റെ പിന്നിലോ വശത്തോ ഒട്ടിക്കുക",
    description:
      "ആരെങ്കിലും ഈ QR കോഡ് സ്കാൻ ചെയ്താൽ നിങ്ങളുടെ ട്രക്ക് വിവരങ്ങളും റൂട്ടും 0% കമ്മീഷൻ ബുക്കിംഗ് പേജും നേരിട്ട് കാണാം.",
  },
  or: {
    code: "or",
    name: "ଓଡ଼ିଆ",
    headline: "ଏହି QR ପୋଷ୍ଟରକୁ ଆପଣଙ୍କ ଟ୍ରକ୍ ପଛରେ କିମ୍ବା ପାଖରେ ଲଗାନ୍ତୁ",
    description:
      "ଯେତେବେଳେ କୌଣସି ଗ୍ରାହକ ଏହି QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରିବେ, ସେମାନେ ସିଧାସଳଖ ଆପଣଙ୍କ ଟ୍ରକ୍ ବିବରଣୀ ଓ 0% କମିଶନ୍ ବୁକିଂ ଲିଙ୍କ୍ ଦେଖିପାରିବେ।",
  },
};

function inferClientLang(city = "", state = "") {
  const s = `${city} ${state}`.toLowerCase();
  if (/bengaluru|bangalore|mysuru|mysore|hubballi|hubli|mangaluru|mangalore|belagavi|belgaum|tumakuru|shimoga|karnataka/.test(s)) return "kn";
  if (/kolkata|howrah|siliguri|durgapur|asansol|haldia|kharagpur|malda|24 parganas|nadia|hooghly|bardhaman|burdwan|bankura|murshidabad|midnapore|medinipur|jalpaiguri|krishnanagar|barrackpore|barasat|dankuni|uluberia|sankrail|west bengal|bengal|\bwb\b/.test(s)) return "bn";
  if (/mumbai|pune|nagpur|nashik|thane|aurangabad|kolhapur|solapur|bhiwandi|maharashtra/.test(s)) return "mr";
  if (/chennai|coimbatore|madurai|salem|trichy|tiruppur|hosur|tamil/.test(s)) return "ta";
  if (/hyderabad|vijayawada|visakhapatnam|vizag|guntur|tirupati|telangana|andhra/.test(s)) return "te";
  if (/ahmedabad|surat|vadodara|rajkot|vapi|morbi|jamnagar|gujarat/.test(s)) return "gu";
  if (/ludhiana|amritsar|jalandhar|chandigarh|mohali|patiala|punjab/.test(s)) return "pa";
  if (/kochi|ernakulam|trivandrum|kozhikode|thrissur|kerala/.test(s)) return "ml";
  if (/bhubaneswar|cuttack|rourkela|odisha|orissa/.test(s)) return "or";
  return "hi";
}

function normalizeGuideEntry(entry, fallbackCode = "hi") {
  const fallback = LANGUAGE_GUIDANCE[fallbackCode] || LANGUAGE_GUIDANCE.hi;
  if (!entry || typeof entry !== "object") return fallback;
  const code = entry.code || entry.langCode || fallback.code;
  const canonicalFallback = LANGUAGE_GUIDANCE[code] || fallback;
  const headline = entry.headline || entry.title || canonicalFallback.headline;
  const description = entry.description || entry.body || canonicalFallback.description;
  const name = entry.name || entry.langName || canonicalFallback.name;
  return { code, name, headline, description };
}

export async function triggerAssetDownload(url, filename) {
  if (!url) return;
  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) throw new Error("Direct fetch failed");
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export default function TruckPosterCard({
  poster,
  guidance,
  city = "",
  state = "",
  compact = false,
}) {
  if (!poster) return null;

  const detectedLang = useMemo(() => {
    const gCode =
      guidance?.preferredLang ||
      guidance?.detectedLangCode ||
      guidance?.regional?.langCode ||
      guidance?.regional?.code ||
      poster.preferredLang;
    if (gCode && LANGUAGE_GUIDANCE[gCode]) return gCode;
    return inferClientLang(city || poster.city, state || poster.state);
  }, [
    guidance?.preferredLang,
    guidance?.detectedLangCode,
    guidance?.regional?.langCode,
    guidance?.regional?.code,
    poster.preferredLang,
    city,
    poster.city,
    state,
    poster.state,
  ]);

  const [selectedLang, setSelectedLang] = useState(
    detectedLang && detectedLang !== "en" ? detectedLang : "hi"
  );
  const [imgSrc, setImgSrc] = useState(poster.posterPngUrl || poster.downloadPngUrl);
  const [downloadingType, setDownloadingType] = useState("");
  const [shareFeedback, setShareFeedback] = useState("");

  const englishGuide = normalizeGuideEntry(guidance?.en || guidance?.english, "en");
  const regionalGuide =
    selectedLang === detectedLang && guidance?.regional
      ? normalizeGuideEntry(guidance.regional, selectedLang)
      : LANGUAGE_GUIDANCE[selectedLang] || LANGUAGE_GUIDANCE.hi;

  const langChoices = useMemo(() => {
    const base = [detectedLang, "hi", "kn", "bn", "mr", "ta", "te", "gu", "pa"];
    return [...new Set(base)].filter((code) => Boolean(LANGUAGE_GUIDANCE[code]));
  }, [detectedLang]);

  const pngUrl = poster.downloadPngUrl || poster.posterPngUrl;
  const pdfUrl = poster.downloadPdfUrl || poster.stickerPdfUrl;
  const stickerInches = poster.stickerSize === "6x6" ? '6" × 6" LCV Sticker' : '12" × 12" HCV Sticker';

  const handleDownload = async (type) => {
    setDownloadingType(type);
    try {
      if (type === "png") {
        await triggerAssetDownload(pngUrl, `GoMyTruck-${poster.truckSlug}-Poster.png`);
      } else {
        await triggerAssetDownload(pdfUrl, `GoMyTruck-${poster.truckSlug}-Sticker.pdf`);
      }
    } finally {
      setDownloadingType("");
    }
  };

  const handleNativeShare = async () => {
    setShareFeedback("");
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Book ${poster.driverName} (${poster.vehicleLabel}) on GoMyTruck`,
          text: `Scan or open my direct truck booking link (${poster.truckCode}): ${poster.qrTargetUrl}`,
          url: poster.qrTargetUrl,
        });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(poster.qrTargetUrl);
        setShareFeedback("Link copied!");
        setTimeout(() => setShareFeedback(""), 2500);
      }
    } catch {
      // User cancelled share
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-amber-50/40 border border-slate-200 rounded-2xl p-3.5 sm:p-5 text-left space-y-4 shadow-sm">
      <div className="flex flex-wrap items-start sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#0B2241] text-[#FBBF24] flex items-center justify-center shrink-0">
            <QrCode className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-black text-slate-900 leading-snug">
              Your Direct Truck QR Poster &amp; Print Sticker
            </h4>
            <p className="text-[11px] font-bold text-slate-500 break-words">
              Truck ID: <span className="text-[#0B2241] break-all">{poster.truckCode}</span> • {stickerInches}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
          <CheckCircle2 className="w-3 h-3" />
          Ready to Print
        </span>
      </div>

      <div className={`grid gap-4 ${compact ? "grid-cols-1 sm:grid-cols-[175px_1fr]" : "grid-cols-1 sm:grid-cols-[210px_1fr]"} items-start`}>
        {/* Poster Thumbnail */}
        <div className="mx-auto sm:mx-0 w-full max-w-[190px] sm:max-w-[210px] rounded-xl overflow-hidden border-2 border-[#0B2241]/20 shadow-md bg-white">
          <img
            src={imgSrc}
            alt={`GoMyTruck Partner Poster for ${poster.driverName} (${poster.truckCode})`}
            className="w-full h-auto block object-contain bg-white"
            onError={() => {
              if (imgSrc !== poster.downloadPngUrl && poster.downloadPngUrl) {
                setImgSrc(poster.downloadPngUrl);
              }
            }}
          />
        </div>

        {/* Instructions + Download Buttons */}
        <div className="space-y-3">
          {/* Language Switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 mr-1">
              <Globe className="w-3 h-3" /> Language:
            </span>
            {langChoices.map((code) => {
              const info = LANGUAGE_GUIDANCE[code];
              const isSelected = selectedLang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedLang(code)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#0B2241] text-[#FBBF24] border-[#0B2241]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {info.name}
                </button>
              );
            })}
          </div>

          {/* English Instruction Box */}
          <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
            <p className="text-xs font-extrabold text-slate-900">
              {englishGuide.headline}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {englishGuide.description}
            </p>
          </div>

          {/* Regional Language Instruction Box */}
          {regionalGuide && regionalGuide.code !== "en" && (
            <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1">
              <p className="text-xs font-extrabold text-amber-950">
                {regionalGuide.headline}
              </p>
              <p className="text-[11px] text-amber-900 leading-relaxed">
                {regionalGuide.description}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleDownload("png")}
              disabled={downloadingType === "png"}
              className="flex items-center justify-center gap-1.5 px-3.5 py-3 min-h-[44px] rounded-xl bg-[#0B2241] hover:bg-[#13325b] text-white text-xs font-bold shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              {downloadingType === "png" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              )}
              <span>Download Image (PNG)</span>
            </button>

            <button
              type="button"
              onClick={() => handleDownload("pdf")}
              disabled={downloadingType === "pdf"}
              className="flex items-center justify-center gap-1.5 px-3.5 py-3 min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B2241] text-xs font-black shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              {downloadingType === "pdf" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : (
                <Printer className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>Download Print PDF ({poster.stickerSize || "12x12"})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
            <a
              href={`/t/${poster.truckSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-900 underline break-all"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Preview Live Scan Page (/t/{poster.truckSlug})</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{shareFeedback || "Share / Copy Link"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
