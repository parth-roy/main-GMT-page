import React, { useState, useEffect, Suspense, lazy } from "react"
import { Routes, Route, useNavigate, Navigate, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import GlobalFABs from "./components/GlobalFABs"
import RouteAnalytics from "./components/RouteAnalytics"
import LoginModal from "./components/LoginModal"
import DriverPremiumWelcomeModal from "./components/driver/DriverPremiumWelcomeModal"
import WhatsAppIntentModal from "./components/WhatsAppIntentModal"
import AppDownloadModal from "./components/AppDownloadModal"

import Home from "./pages/Home"

// Code splitting — keep the home shell small and load route/modal code on demand.
const TruckPage = lazy(() => import("./pages/TruckPage"))
const PricingPage = lazy(() => import("./pages/PricingPage"))
const PlansPage = lazy(() => import("./pages/PlansPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const BikePage = lazy(() => import("./pages/BikePage"))
const ServicesPage = lazy(() => import("./pages/ServicesPage"))
const EnterprisePage = lazy(() => import("./pages/EnterprisePage"))
const AboutPage = lazy(() => import("./pages/AboutPage"))
const SupportPage = lazy(() => import("./pages/SupportPage"))
const DriversPage = lazy(() => import("./pages/DriversPage"))
const EnterpriseDMPPage = lazy(() => import("./pages/EnterpriseDMPPage"))
const EVFleetSaaSPage = lazy(() => import("./pages/EVFleetSaaSPage"))

const PackersAndMoversPage = lazy(() => import("./pages/PackersAndMoversPage"))
const BookTruckOnlinePage = lazy(() => import("./pages/BookTruckOnlinePage"))
const MiniTruckBookingPage = lazy(() => import("./pages/MiniTruckBookingPage"))
const GoodsTransportPage = lazy(() => import("./pages/GoodsTransportPage"))
const FleetPartnerPage = lazy(() => import("./pages/FleetPartnerPage"))
const GoMyTruckVerifiedPage = lazy(() => import("./pages/GoMyTruckVerifiedPage"))
const TransportKolkataPage = lazy(() => import("./pages/TransportKolkataPage"))
const TransportBarrackporePage = lazy(() => import("./pages/TransportBarrackporePage"))
const LocalTransportPage = lazy(() => import("./pages/LocalTransportPage"))
const IntercityTransportPage = lazy(() => import("./pages/IntercityTransportPage"))
const BlogPage = lazy(() => import("./pages/BlogPage"))
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"))
const DynamicSeoPage = lazy(() => import("./pages/DynamicSeoPage"))

const MiniTruckKolkataPage = lazy(() => import("./pages/MiniTruckKolkataPage"))
const PickupTruckKolkataPage = lazy(() => import("./pages/PickupTruckKolkataPage"))
const GoodsTransportKolkataPage = lazy(() => import("./pages/GoodsTransportKolkataPage"))
const TransportMSMEPage = lazy(() => import("./pages/TransportMSMEPage"))
const CommercialGoodsTransportPage = lazy(() => import("./pages/CommercialGoodsTransportPage"))
const TataAceKolkataPage = lazy(() => import("./pages/TataAceKolkataPage"))
const GoodsTransportBarrackporePage = lazy(() => import("./pages/GoodsTransportBarrackporePage"))

const StaticLegalDocument = lazy(() => import("./pages/StaticLegalDocument"))
const LocalSeoPage = lazy(() => import("./pages/LocalSeoPage"))
const DeleteAccountPage = lazy(() => import("./pages/DeleteAccountPage"))
const VehicleTypePage = lazy(() => import("./pages/VehicleTypePage"))
const IndustryLogisticsPage = lazy(() => import("./pages/IndustryLogisticsPage"))
const StateHubPage = lazy(() => import("./pages/StateHubPage"))
const KarnatakaCorridorPage = lazy(() => import("./pages/karnataka/KarnatakaCorridorPage"))
const KarnatakaProgrammaticComboPage = lazy(() => import("./pages/karnataka/KarnatakaProgrammaticComboPage"))
const KarnatakaFreightRateCalculatorPage = lazy(() => import("./pages/karnataka/KarnatakaFreightRateCalculatorPage"))
const ResourcesPage = lazy(() => import("./pages/ResourcesPage"))
const FreightRateIndexPage = lazy(() => import("./pages/FreightRateIndexPage"))
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"))
const DriverOnboardingPage = lazy(() => import("./pages/DriverOnboardingPage"))
const DirectoryPage = lazy(() => import("./pages/DirectoryPage"))
const DirectContactPage = lazy(() => import("./pages/DirectContactPage"))
const CityVehiclePage = lazy(() => import("./pages/CityVehiclePage"))
const RouteVehiclePage = lazy(() => import("./pages/RouteVehiclePage"))
const DriverLoadHubPage = lazy(() => import("./pages/DriverLoadHubPage"))
const CargoReturnLoadPage = lazy(() => import("./pages/CargoReturnLoadPage"))
const TransportAgentCityPage = lazy(() => import("./pages/TransportAgentCityPage"))
const AssistedTruckBookingPage = lazy(() => import("./pages/AssistedTruckBookingPage"))
const TruckProfileQrPage = lazy(() => import("./pages/TruckProfileQrPage"))

const AgentLoadsPage = lazy(() => import("./pages/agent/AgentLoadsPage"))
const AgentPostPage = lazy(() => import("./pages/agent/AgentPostPage"))
const AgentTrackPage = lazy(() => import("./pages/agent/AgentTrackPage"))
const AgentWalletPage = lazy(() => import("./pages/agent/AgentWalletPage"))
const AgentProfilePage = lazy(() => import("./pages/agent/AgentProfilePage"))
const MiddlemanLayout = lazy(() => import("./components/middleman/MiddlemanLayout"))
const ProtectedAgentRoute = lazy(() => import("./components/middleman/ProtectedAgentRoute"))

// A simple premium spinner for Suspense fallback
const PageLoader = () => (
  <div className="py-32 w-full flex items-center justify-center bg-transparent">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
    </div>
  </div>
)

export default function App() {
  const [selectedService, setSelectedService] = useState(null)
  const [isAppDownloadOpen, setIsAppDownloadOpen] = useState(false)
  const [appDownloadTrack, setAppDownloadTrack] = useState("customer")
  const navigate = useNavigate()
  const location = useLocation()

  const isAgentRoute = location.pathname.startsWith('/agent')
  const isTruckQrRoute = location.pathname.startsWith('/t/')
  const hasMobileStickyBar = !isAgentRoute && !isTruckQrRoute && !location.pathname.startsWith('/driver-onboarding')

  // Global app install intercept event listener + first-visit engagement trigger
  useEffect(() => {
    const handleOpenAppModal = (e) => {
      const track = e?.detail?.track || "customer"
      setAppDownloadTrack(track)
      setIsAppDownloadOpen(true)
    }
    window.addEventListener("open-app-modal", handleOpenAppModal)

    // Trigger on first visit to any page (desktop & mobile) after 2.5 seconds if not yet dismissed
    const alreadySeen = typeof window !== "undefined" && sessionStorage.getItem("gmt_app_intercept_dismissed")
    let timer = null
    if (!alreadySeen && !isAgentRoute && !isTruckQrRoute) {
      timer = setTimeout(() => {
        setAppDownloadTrack("customer")
        setIsAppDownloadOpen(true)
      }, 2500)
    }

    return () => {
      window.removeEventListener("open-app-modal", handleOpenAppModal)
      if (timer) clearTimeout(timer)
    }
  }, [isAgentRoute, isTruckQrRoute])

  const handleOpenEstimate = () => {
    setAppDownloadTrack("customer")
    setIsAppDownloadOpen(true)
  }

  const handleScrollToSection = (id) => {
    if (id === "enterprise") {
      navigate("/enterprise")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else if (id === "services") {
      navigate("/")
      setTimeout(() => {
        const element = document.getElementById("services")
        if (element) element.scrollIntoView({ behavior: "smooth" })
        else window.scrollTo({ top: 0, behavior: "smooth" })
      }, 100)
    } else if (id === "driver-partner") {
      navigate("/driver-partner")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else if (id === "support") {
      navigate("/support")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else if (id === "about") {
      navigate("/about")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      navigate("/")
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleSelectVehicle = (category) => {
    setSelectedService(category)
    if (category === "truck") navigate("/truck")
    else if (category === "bike") navigate("/bike")
    else if (category === "movers") navigate("/packers-and-movers")
    else navigate("/")
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100)
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans ${hasMobileStickyBar ? "pb-20 md:pb-0" : ""}`}>
      <RouteAnalytics />
      
      {!isAgentRoute && (
        <Navbar
          onOpenEstimate={handleOpenEstimate}
          onScrollToSection={handleScrollToSection}
        />
      )}
      
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/agent/*" element={
              <ProtectedAgentRoute>
                <MiddlemanLayout>
                  <Routes>
                    <Route path="loads" element={<AgentLoadsPage />} />
                    <Route path="post" element={<AgentPostPage />} />
                    <Route path="track" element={<AgentTrackPage />} />
                    <Route path="wallet" element={<AgentWalletPage />} />
                    <Route path="profile" element={<AgentProfilePage />} />
                  </Routes>
                </MiddlemanLayout>
              </ProtectedAgentRoute>
            } />

            <Route path="/" element={
              <Home
                selectedService={selectedService}
                setSelectedService={setSelectedService}
                onOpenEstimate={handleOpenEstimate}
                onSelectVehicle={handleSelectVehicle}
              />
            } />
            <Route path="/truck" element={<TruckPage />} />
            <Route path="/driver-onboarding" element={<DriverOnboardingPage />} />
            <Route path="/bike" element={<BikePage />} />
            <Route path="/packers-and-movers" element={<PackersAndMoversPage />} />
            <Route path="/services" element={<Navigate to="/goods-transport-services" replace />} />
            <Route path="/enterprise" element={<EnterprisePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/driver-partner" element={<DriversPage />} />
            {/* SEO Landing Pages */}
            <Route path="/book-truck-online" element={<BookTruckOnlinePage />} />
            <Route path="/mini-truck-booking" element={<MiniTruckBookingPage />} />
            <Route path="/goods-transport-services" element={<GoodsTransportPage />} />
            <Route path="/fleet-partner-registration" element={<FleetPartnerPage />} />
            <Route path="/gomytruck-verified" element={<GoMyTruckVerifiedPage />} />
            <Route path="/direct-driver-contact" element={<DirectContactPage />} />
            <Route path="/direct-contact" element={<Navigate to="/direct-driver-contact" replace />} />
            <Route path="/transport-services-kolkata" element={<Navigate to="/kolkata/truck-booking" replace />} />
            <Route path="/transport-services-barrackpore" element={<Navigate to="/barrackpore/truck-booking" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/plans" element={<PlansPage />} />
            {/* <Route path="/pricing" element={<PricingPage />} /> */}
            <Route path="/local-transport" element={<Navigate to="/local-transport/kolkata" replace />} />
            <Route path="/intercity-transport" element={<Navigate to="/intercity/kolkata" replace />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/freight-rate-index" element={<FreightRateIndexPage />} />
            <Route path="/directory" element={<DirectoryPage />} />

            {/* NEW SILO ARCHITECTURE ROUTES */}
            <Route path="/kolkata/truck-booking" element={<TransportKolkataPage />} />
            <Route path="/barrackpore/truck-booking" element={<TransportBarrackporePage />} />
            <Route path="/kolkata/mini-truck-booking" element={<MiniTruckKolkataPage />} />
            <Route path="/kolkata/pickup-truck-rent" element={<PickupTruckKolkataPage />} />
            <Route path="/kolkata/goods-transport" element={<GoodsTransportKolkataPage />} />
            <Route path="/kolkata/tata-ace-booking" element={<TataAceKolkataPage />} />
            <Route path="/barrackpore/goods-transport" element={<GoodsTransportBarrackporePage />} />
            <Route path="/kolkata" element={<LocalSeoPage pageKey="kolkata" />} />
            <Route path="/barrackpore" element={<LocalSeoPage pageKey="barrackpore" />} />
            <Route path="/howrah" element={<LocalSeoPage pageKey="howrah" />} />
            <Route path="/salt-lake" element={<LocalSeoPage pageKey="salt-lake" />} />
            <Route path="/new-town" element={<LocalSeoPage pageKey="new-town" />} />
            <Route path="/kolkata/pickup-truck-booking" element={<PickupTruckKolkataPage />} />
            <Route path="/kolkata/14-feet-truck-rental" element={<LocalSeoPage pageKey="kolkata-14ft" />} />
            <Route path="/kolkata/packers-and-movers" element={<LocalSeoPage pageKey="kolkata-packers" />} />
            <Route path="/barrackpore/loading-unloading-labour" element={<LocalSeoPage pageKey="barrackpore-labour" />} />
            <Route path="/howrah/goods-transport" element={<LocalSeoPage pageKey="howrah-goods" />} />
            <Route path="/salt-lake/goods-transport" element={<LocalSeoPage pageKey="salt-lake-goods" />} />
            <Route path="/new-town/goods-transport" element={<LocalSeoPage pageKey="new-town-goods" />} />
            <Route path="/routes/kolkata-to-asansol" element={<LocalSeoPage pageKey="kolkata-asansol" />} />

            {/* PHASE 2 STATE HUBS */}
            <Route path="/west-bengal" element={<StateHubPage stateKey="west-bengal" />} />
            <Route path="/odisha" element={<StateHubPage stateKey="odisha" />} />
            <Route path="/bihar" element={<StateHubPage stateKey="bihar" />} />
            <Route path="/assam-northeast" element={<StateHubPage stateKey="assam-northeast" />} />

            {/* KARNATAKA STATE LOGISTICS EXPANSION */}
            <Route path="/karnataka" element={<StateHubPage stateKey="karnataka" />} />
            <Route path="/karnataka/corridors/:corridorSlug" element={<KarnatakaCorridorPage />} />
            <Route path="/karnataka/transport/:comboSlug" element={<KarnatakaProgrammaticComboPage />} />
            <Route path="/karnataka/industries/:comboSlug" element={<KarnatakaProgrammaticComboPage />} />
            <Route path="/karnataka/calculators/freight-rate-calculator" element={<KarnatakaFreightRateCalculatorPage />} />

            {/* NEW PHASE 1 CITY HUBS */}
            <Route path="/dankuni" element={<LocalSeoPage pageKey="dankuni" />} />
            <Route path="/uluberia" element={<LocalSeoPage pageKey="uluberia" />} />
            <Route path="/sankrail" element={<LocalSeoPage pageKey="sankrail" />} />
            <Route path="/durgapur" element={<LocalSeoPage pageKey="durgapur" />} />
            <Route path="/asansol" element={<LocalSeoPage pageKey="asansol" />} />
            <Route path="/kharagpur" element={<LocalSeoPage pageKey="kharagpur" />} />
            <Route path="/haldia" element={<LocalSeoPage pageKey="haldia" />} />
            <Route path="/siliguri" element={<LocalSeoPage pageKey="siliguri" />} />
            <Route path="/burrabazar" element={<LocalSeoPage pageKey="burrabazar" />} />

            {/* NEW PHASE 2 CITY HUBS */}
            <Route path="/cuttack" element={<LocalSeoPage pageKey="cuttack" />} />
            <Route path="/bhubaneswar" element={<LocalSeoPage pageKey="bhubaneswar" />} />
            <Route path="/guwahati" element={<LocalSeoPage pageKey="guwahati" />} />
            <Route path="/patna" element={<LocalSeoPage pageKey="patna" />} />
            <Route path="/ranchi" element={<LocalSeoPage pageKey="ranchi" />} />
            <Route path="/dhanbad" element={<LocalSeoPage pageKey="dhanbad" />} />
            <Route path="/bardhaman" element={<LocalSeoPage pageKey="bardhaman" />} />
            <Route path="/dumdum-barasat" element={<LocalSeoPage pageKey="dumdum-barasat" />} />
            <Route path="/paradeep" element={<LocalSeoPage pageKey="paradeep" />} />
            <Route path="/krishnanagar" element={<LocalSeoPage pageKey="krishnanagar" />} />

            {/* NEW PHASE 1 INTERCITY ROUTE PAGES */}
            <Route path="/routes/kolkata-to-guwahati" element={<LocalSeoPage pageKey="kolkata-guwahati" />} />
            <Route path="/routes/kolkata-to-patna" element={<LocalSeoPage pageKey="kolkata-patna" />} />
            <Route path="/routes/kolkata-to-bhubaneswar" element={<LocalSeoPage pageKey="kolkata-bhubaneswar" />} />
            <Route path="/routes/kolkata-to-siliguri" element={<LocalSeoPage pageKey="kolkata-siliguri" />} />
            <Route path="/routes/kolkata-to-cuttack" element={<LocalSeoPage pageKey="kolkata-cuttack" />} />
            <Route path="/routes/kolkata-to-ranchi" element={<LocalSeoPage pageKey="kolkata-ranchi" />} />
            <Route path="/routes/kolkata-to-dhanbad" element={<LocalSeoPage pageKey="kolkata-dhanbad" />} />
            <Route path="/routes/kolkata-to-haldia" element={<LocalSeoPage pageKey="kolkata-haldia-route" />} />
            <Route path="/routes/kolkata-to-durgapur" element={<LocalSeoPage pageKey="kolkata-durgapur-route" />} />

            {/* NEW PHASE 2 INTERCITY ROUTE PAGES */}
            <Route path="/routes/kolkata-to-delhi" element={<LocalSeoPage pageKey="kolkata-delhi" />} />
            <Route path="/routes/kolkata-to-mumbai" element={<LocalSeoPage pageKey="kolkata-mumbai" />} />
            <Route path="/routes/kolkata-to-hyderabad" element={<LocalSeoPage pageKey="kolkata-hyderabad" />} />
            <Route path="/routes/kolkata-to-bangalore" element={<LocalSeoPage pageKey="kolkata-bangalore" />} />
            <Route path="/routes/kolkata-to-chennai" element={<LocalSeoPage pageKey="kolkata-chennai" />} />
            <Route path="/routes/kolkata-to-paradeep" element={<LocalSeoPage pageKey="kolkata-paradeep" />} />
            <Route path="/routes/guwahati-to-kolkata" element={<LocalSeoPage pageKey="guwahati-kolkata" />} />
            <Route path="/routes/cuttack-to-kolkata" element={<LocalSeoPage pageKey="cuttack-kolkata" />} />

            {/* NEW PHASE 1 VEHICLE TYPE PAGES */}
            <Route path="/kolkata/32ft-container-truck" element={<VehicleTypePage vehicleKey="32ft-container" />} />
            <Route path="/kolkata/bolero-pickup-rent" element={<VehicleTypePage vehicleKey="bolero-pickup" />} />
            <Route path="/kolkata/14-feet-eicher-truck" element={<VehicleTypePage vehicleKey="14ft-eicher" />} />

            {/* NEW PHASE 1 INDUSTRY LOGISTICS PAGES */}
            <Route path="/industries/steel-logistics/durgapur" element={<IndustryLogisticsPage industryKey="steel-durgapur" />} />
            <Route path="/industries/jute-logistics/barrackpore" element={<IndustryLogisticsPage industryKey="jute-barrackpore" />} />
            <Route path="/industries/fmcg-logistics/west-bengal" element={<IndustryLogisticsPage industryKey="fmcg-west-bengal" />} />
            <Route path="/industries/pharma-logistics/kolkata" element={<IndustryLogisticsPage industryKey="pharma-kolkata" />} />
            <Route path="/industries/agri-logistics/east-india" element={<IndustryLogisticsPage industryKey="agri-east-india" />} />

            {/* NEW PHASE 2 INDUSTRY LOGISTICS PAGES */}
            <Route path="/industries/coal-logistics/dhanbad" element={<IndustryLogisticsPage industryKey="coal-dhanbad" />} />
            <Route path="/industries/tea-logistics/siliguri" element={<IndustryLogisticsPage industryKey="tea-siliguri" />} />
            <Route path="/industries/textile-logistics/kolkata" element={<IndustryLogisticsPage industryKey="textile-kolkata" />} />
            <Route path="/industries/ecommerce-logistics/kolkata" element={<IndustryLogisticsPage industryKey="ecommerce-kolkata" />} />
            <Route path="/industries/construction-logistics/west-bengal" element={<IndustryLogisticsPage industryKey="construction-westbengal" />} />

            {/* PHASE 2 RESOURCES / KNOWLEDGE BASE */}
            <Route path="/resources/gst-for-goods-transport-agency" element={<ResourcesPage resourceKey="gst-for-gta" />} />
            <Route path="/resources/e-way-bill-guide" element={<ResourcesPage resourceKey="e-way-bill-guide" />} />
            <Route path="/resources/gst-rcm-transporters" element={<ResourcesPage resourceKey="gst-rcm-transporters" />} />
            <Route path="/resources/ftl-vs-ptl" element={<ResourcesPage resourceKey="ftl-vs-ptl" />} />
            <Route path="/resources/motor-vehicle-aggregator-guidelines-2025" element={<ResourcesPage resourceKey="mv-aggregator-guidelines" />} />
            <Route path="/resources/hsn-codes-for-logistics" element={<ResourcesPage resourceKey="hsn-codes-for-logistics" />} />
            <Route path="/resources/section-9-5-vs-52-gta" element={<ResourcesPage resourceKey="section-9-5-vs-52-gta" />} />
            <Route path="/freight-rate-index" element={<FreightRateIndexPage />} />
            <Route path="/data/freight-rate-index-2026" element={<Navigate to="/freight-rate-index" replace />} />

            
            <Route path="/services/transport-for-msmes" element={<TransportMSMEPage />} />
            <Route path="/services/commercial-goods-transport" element={<CommercialGoodsTransportPage />} />
            <Route path="/services/fleet-partner-registration-india" element={<Navigate to="/fleet-partner-registration" replace />} />
            
            <Route path="/intercity/:city" element={<IntercityTransportPage />} />
            <Route path="/intercity" element={<IntercityTransportPage />} />
            <Route path="/local-transport/:city" element={<LocalTransportPage />} />
            <Route path="/local-transport" element={<LocalTransportPage />} />

            {/* REDIRECTS FROM OLD FLAT ARCHITECTURE TO NEW SILOS */}
            <Route path="/truck-booking-kolkata" element={<Navigate to="/kolkata/truck-booking" replace />} />
            <Route path="/truck-booking-barrackpore" element={<Navigate to="/barrackpore/truck-booking" replace />} />
            <Route path="/mini-truck-booking-kolkata" element={<Navigate to="/kolkata/mini-truck-booking" replace />} />
            <Route path="/pickup-truck-booking-kolkata" element={<Navigate to="/kolkata/pickup-truck-booking" replace />} />
            <Route path="/pickup-truck-booking-in-kolkata" element={<Navigate to="/kolkata/pickup-truck-booking" replace />} />
            <Route path="/kolkata/pickup-truck-rent" element={<Navigate to="/kolkata/pickup-truck-booking" replace />} />
            <Route path="/goods-transport-kolkata" element={<Navigate to="/kolkata/goods-transport" replace />} />
            <Route path="/local-transport-kolkata" element={<Navigate to="/local-transport/kolkata" replace />} />
            <Route path="/intercity-transport-from-kolkata" element={<Navigate to="/intercity/kolkata" replace />} />
            <Route path="/tata-ace-booking-kolkata" element={<Navigate to="/kolkata/tata-ace-booking" replace />} />
            <Route path="/goods-transport-kolkata" element={<Navigate to="/kolkata/goods-transport" replace />} />
            <Route path="/local-transport-kolkata" element={<Navigate to="/local-transport/kolkata" replace />} />
            <Route path="/intercity-transport-from-kolkata" element={<Navigate to="/intercity/kolkata" replace />} />
            <Route path="/tata-ace-booking-kolkata" element={<Navigate to="/kolkata/tata-ace-booking" replace />} />

            <Route path="/goods-transport-barrackpore" element={<Navigate to="/barrackpore/goods-transport" replace />} />
            <Route path="/transport-service-for-msmes" element={<Navigate to="/services/transport-for-msmes" replace />} />
            <Route path="/commercial-goods-transport" element={<Navigate to="/services/commercial-goods-transport" replace />} />
            <Route path="/fleet-partner-registration-india" element={<Navigate to="/fleet-partner-registration" replace />} />
            
            {/* Legal Pages */}
            <Route path="/legal/privacy-policy" element={<StaticLegalDocument documentId="privacy-policy" />} />
            <Route path="/privacy-policy" element={<Navigate to="/legal/privacy-policy" replace />} />
            
            <Route path="/legal/terms" element={<StaticLegalDocument documentId="terms-conditions" />} />
            <Route path="/legal/terms-conditions" element={<Navigate to="/legal/terms" replace />} />
            <Route path="/terms" element={<Navigate to="/legal/terms" replace />} />
            <Route path="/terms-conditions" element={<Navigate to="/legal/terms" replace />} />
            
            <Route path="/legal/partner-terms" element={<StaticLegalDocument documentId="partner-agreement" />} />
            <Route path="/partner-terms" element={<Navigate to="/legal/partner-terms" replace />} />
            <Route path="/partner-agreement" element={<Navigate to="/legal/partner-terms" replace />} />
            
            <Route path="/legal/refund-cancellation" element={<StaticLegalDocument documentId="cancellation-policy" />} />
            <Route path="/refund-policy" element={<Navigate to="/legal/refund-cancellation" replace />} />
            <Route path="/cancellation-policy" element={<Navigate to="/legal/refund-cancellation" replace />} />
            
            <Route path="/legal/community-guidelines" element={<StaticLegalDocument documentId="community-guidelines" />} />
            <Route path="/community-guidelines" element={<Navigate to="/legal/community-guidelines" replace />} />
            
            <Route path="/delete-account" element={<DeleteAccountPage />} />

            {/* AGENT (TRANSPORT CONNECTOR / MIDDLEMAN) ROUTES */}
            <Route path="/agent" element={<Navigate to="/agent/loads" replace />} />

            {/* PAN-INDIA TRANSPORT AGENT NETWORK (SUPPLY) */}
            <Route path="/partners/transport-agents" element={<TransportAgentCityPage />} />
            <Route path="/partners/transport-agents/:city" element={<TransportAgentCityPage />} />

            {/* PAN-INDIA ASSISTED TRUCK BOOKING (DEMAND) */}
            <Route path="/services/assisted-truck-booking" element={<AssistedTruckBookingPage />} />
            <Route path="/services/assisted-truck-booking/:city" element={<AssistedTruckBookingPage />} />

            {/* STRATEGIC BLUEPRINT INITIATIVES & ASSET-LIGHT OFFERINGS */}
            <Route path="/minimum-earnings-guarantee" element={<Navigate to="/driver-partner" replace />} />
            <Route path="/driver-guarantee" element={<Navigate to="/driver-partner" replace />} />
            <Route path="/fleet-attachment" element={<Navigate to="/fleet-partner-registration" replace />} />
            <Route path="/fleet-attachment-bonus" element={<Navigate to="/fleet-partner-registration" replace />} />
            <Route path="/enterprise-dispatch" element={<EnterpriseDMPPage />} />
            <Route path="/ev-fleet-solutions" element={<EVFleetSaaSPage />} />

            {/* DYNAMIC TRUCK QR PROFILE SHOWCASE PAGE */}
            <Route path="/t/:truckSlug" element={<TruckProfileQrPage />} />

            {/* PROGRAMMATIC SEO & GEO TEMPLATE ROUTES */}
            <Route path="/:city/truck-booking/:vehicle" element={<CityVehiclePage />} />
            <Route path="/transport/:route/:vehicle" element={<RouteVehiclePage />} />
            <Route path="/transport/:route/:vehicle/:cargo" element={<RouteVehiclePage />} />
            <Route path="/routes/:route/:vehicle" element={<RouteVehiclePage />} />
            <Route path="/loads/:city/:vehicle" element={<DriverLoadHubPage />} />
            <Route path="/drivers/:city/:vehicle" element={<DriverLoadHubPage />} />
            <Route path="/return-loads/:route" element={<CargoReturnLoadPage mode="return-load" />} />
            <Route path="/cargo/:city/:cargoType" element={<CargoReturnLoadPage mode="cargo" />} />
            <Route path="/industrial/:city/:vehicle" element={<CityVehiclePage />} />
            <Route path="/industrial/:route" element={<RouteVehiclePage />} />
            <Route path="/local/:city/:vehicle" element={<CityVehiclePage />} />

            {/* DYNAMIC PSEO ROUTES FOR ALL CITIES */}
            <Route path="/:city" element={<DynamicSeoPage serviceType="hub" />} />
            <Route path="/:city/truck-booking" element={<DynamicSeoPage serviceType="truck-booking" />} />
            <Route path="/:city/mini-truck-booking" element={<DynamicSeoPage serviceType="mini-truck" />} />
            <Route path="/:city/pickup-truck-for-rent" element={<DynamicSeoPage serviceType="pickup-rent" />} />
            <Route path="/:city/pickup-truck-booking" element={<DynamicSeoPage serviceType="pickup-rent" />} />
            <Route path="/:city/tata-ace-booking" element={<DynamicSeoPage serviceType="tata-ace" />} />
            <Route path="/:city/14-feet-truck-rental" element={<DynamicSeoPage serviceType="14ft-truck" />} />
            <Route path="/:city/moving-truck-hire" element={<DynamicSeoPage serviceType="moving-truck" />} />
            <Route path="/:city/goods-transport" element={<DynamicSeoPage serviceType="goods-transport" />} />
            <Route path="/:city/ftl-transport" element={<DynamicSeoPage serviceType="ftl-transport" />} />

            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      {!isAgentRoute && <Footer onScrollToSection={handleScrollToSection} />}
      
      {/* Global Floating Action Buttons for WhatsApp and Booking */}
      {!isAgentRoute && <GlobalFABs onOpenEstimate={handleOpenEstimate} />}
      
      {/* Global Authentication Modal */}
      <LoginModal />

      {/* Driver 90-Day Premium Membership Welcome Alert */}
      <DriverPremiumWelcomeModal />

      <WhatsAppIntentModal />

      {/* Global App Install Intercept Modal */}
      <AppDownloadModal 
        isOpen={isAppDownloadOpen} 
        onClose={() => { 
          setIsAppDownloadOpen(false) 
          if (typeof window !== "undefined") {
            sessionStorage.setItem("gmt_app_intercept_dismissed", "true")
          }
        }} 
        initialTrack={appDownloadTrack} 
      />
    </div>
  )
}
