import React from "react"
import { Link } from "react-router-dom"
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Smartphone } from "lucide-react"
// Curated major transport hubs featured in footer to optimize page speed, reduce HTML payload, and avoid link dilution
const FEATURED_HUBS = [
  { name: "Kolkata", to: "/kolkata" },
  { name: "Howrah", to: "/howrah" },
  { name: "Barrackpore", to: "/barrackpore" },
  { name: "Dankuni", to: "/dankuni" },
  { name: "Durgapur", to: "/durgapur" },
  { name: "Asansol", to: "/asansol" },
  { name: "Siliguri", to: "/siliguri" },
  { name: "Haldia", to: "/haldia" },
  { name: "Kharagpur", to: "/kharagpur" },
  { name: "Delhi NCR", to: "/new-delhi" },
  { name: "Mumbai", to: "/mumbai" },
  { name: "Bengaluru", to: "/bengaluru" },
  { name: "Chennai", to: "/chennai" },
  { name: "Hyderabad", to: "/hyderabad" },
  { name: "Ahmedabad", to: "/ahmedabad" },
  { name: "Pune", to: "/pune" },
  { name: "Patna", to: "/patna" },
  { name: "Bhubaneswar", to: "/bhubaneswar" },
  { name: "Ranchi", to: "/ranchi" },
  { name: "Guwahati", to: "/guwahati" },
  { name: "Lucknow", to: "/lucknow" },
  { name: "Kanpur", to: "/kanpur" },
  { name: "Jaipur", to: "/jaipur" },
  { name: "Indore", to: "/indore" },
  { name: "Nagpur", to: "/nagpur" },
  { name: "Visakhapatnam", to: "/visakhapatnam" },
  { name: "Coimbatore", to: "/coimbatore" },
  { name: "Surat", to: "/surat" },
  { name: "Vadodara", to: "/vadodara" },
  { name: "Ludhiana", to: "/ludhiana" },
  { name: "Chandigarh", to: "/chandigarh" },
  { name: "Kochi", to: "/kochi" },
  { name: "Raipur", to: "/raipur" },
  { name: "Cuttack", to: "/cuttack" },
  { name: "Jamshedpur", to: "/jamshedpur" },
  { name: "Dhanbad", to: "/dhanbad" },
]

export default function Footer({ onScrollToSection }) {

  // Popular Searches — consolidated to prevent Link Equity Dilution
  const popularSearches = [
    { label: "Online Truck Booking",         to: "/book-truck-online" },
    { label: "Mini Truck Booking Near Me",   to: "/mini-truck-booking" },
    { label: "Tata Ace on Rent",             to: "/kolkata/tata-ace-booking" },
    { label: "Goods Transport Services",     to: "/goods-transport-services" },
    { label: "Local Transport Near Me",      to: "/local-transport/kolkata" },
    { label: "Intercity Transport",          to: "/intercity/kolkata" },
    { label: "Find Return Load Online",      to: "/driver-partner" },
    { label: "Attach Truck to Company",      to: "/fleet-partner-registration" },
    { label: "B2B Logistics Services",       to: "/enterprise" },
    { label: "Truck Booking Kolkata",        to: "/kolkata/truck-booking" },
    { label: "Truck Booking Barrackpore",    to: "/barrackpore/truck-booking" },
    { label: "Pickup Truck Near Me",         to: "/kolkata/pickup-truck-booking" },
    { label: "GoMyTruck Verified",           to: "/gomytruck-verified" },
    { label: "Direct Driver Contact",        to: "/direct-driver-contact" },
    { label: "Driver Onboarding",            to: "/driver-onboarding" },
    { label: "Enterprise Dispatch (DMP)",    to: "/enterprise-dispatch" },
    { label: "Tata Ace EV Fleet Solutions",  to: "/ev-fleet-solutions" },
  ]

  return (
    <footer id="support" className="bg-[#050505] text-white pt-16 pb-12 text-left relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Left Side / Right Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-12">
          
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 sm:gap-3 cursor-pointer" onClick={() => onScrollToSection('home')}>
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 shrink-0">
                <img 
                  src="/go-my-truck-logo.png"
                  alt="GoMyTruck - Online Truck Booking & Goods Transport Services India" 
                  loading="lazy"
                  className="w-full h-full object-cover rounded-xl shadow-sm" 
                />
              </div>
              <div className="flex flex-col justify-center items-start">
                <span className="font-sans font-bold text-[20px] sm:text-[24px] tracking-tight leading-none text-white">
                  Go<span className="text-orange-500">My</span>Truck
                </span>
                <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.15em] uppercase mt-1 leading-none text-gray-400 whitespace-nowrap">
                  ASAN JARIYA TRANSPORT KA
                </span>
              </div>
            </div>

            {/* Company Description with WB & KA Local SEO signals */}
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              A digital marketplace for truck booking, goods transport and linked logistics services.
              Operating from <strong className="text-gray-300">West Bengal (Barrackpore)</strong> and <strong className="text-gray-300">Karnataka (Bengaluru)</strong>. Route and vehicle availability are confirmed during booking.
            </p>

            <div className="border-t border-dashed border-gray-700 w-full max-w-[200px]"></div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm">Follow us on</h4>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/gomytruck" rel="noopener noreferrer" aria-label="GoMyTruck on Facebook" className="p-2 rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"><Facebook size={16} fill="currentColor" className="text-gray-400" /></a>
                <a href="https://twitter.com/gomytruck" rel="noopener noreferrer" aria-label="GoMyTruck on Twitter" className="p-2 rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"><Twitter size={16} fill="currentColor" className="text-gray-400" /></a>
                <a href="https://www.instagram.com/gomytruck" rel="noopener noreferrer" aria-label="GoMyTruck on Instagram" className="p-2 rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"><Instagram size={16} className="text-gray-400" /></a>
                <a href="https://www.linkedin.com/company/gomytruck" rel="noopener noreferrer" aria-label="GoMyTruck on LinkedIn" className="p-2 rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"><Linkedin size={16} fill="currentColor" className="text-gray-400" /></a>
                <a href="https://www.youtube.com/@gomytruck" rel="noopener noreferrer" aria-label="GoMyTruck on YouTube" className="p-2 rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"><Youtube size={16} fill="currentColor" className="text-gray-400" /></a>
              </div>
            </div>

            <div className="border-t border-dashed border-gray-700 w-full max-w-[200px]"></div>

            <div className="space-y-4">
              <div className="flex flex-col gap-3">
                <img 
                  src="/download-qr.webp" 
                  alt="Scan to Download GoMyTruck App" 
                  className="w-48 h-auto rounded-xl drop-shadow-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 flex flex-col gap-14">
            
            {/* Top Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-wide">Company</h4>
                <ul className="space-y-3">
                  <li><Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="About GoMyTruck - Online Truck Booking Company India">About Us</Link></li>
                  <li><Link to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Contact Us</Link></li>
                  <li><Link to="/plans" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Partner Plans</Link></li>
                  <li><Link to="/blog" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Blog</Link></li>
                  <li><Link to="/gomytruck-verified" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">GoMyTruck Verified</Link></li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-wide">Services</h4>
                <ul className="space-y-3">
                  <li><Link to="/truck" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Online truck booking & mini truck hire">Mini Truck Booking</Link></li>
                  <li><Link to="/services" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="FTL full truck load transport services">FTL Transport</Link></li>
                  <li><Link to="/services" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Part load transport PTL logistics">Part Load (PTL)</Link></li>
                  <li><Link to="/enterprise" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="B2B enterprise logistics solutions">Enterprise Logistics</Link></li>
                  <li><Link to="/bike" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Two-wheeler courier & delivery service">Two Wheeler Courier</Link></li>
                  <li><Link to="/packers-and-movers" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Packers and movers service – GoMyTruck">Packers & Movers</Link></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-wide">Support</h4>
                <ul className="space-y-3">
                  <li><Link to="/support" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Support Center</Link></li>
                  <li><Link to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Contact Us</Link></li>
                  {/* <li><Link to="/pricing" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Pricing & Fare Estimate</Link></li> */}
                  <li><Link to="/legal/privacy-policy" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Privacy Policy</Link></li>
                  <li><Link to="/legal/terms" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium">Terms of Service</Link></li>
                  <li><Link to="/legal/partner-terms" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Driver partner terms and conditions">Partner Agreement</Link></li>
                  <li><Link to="/legal/refund-cancellation" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Cancellation and refund rules">Refund & Cancellation</Link></li>
                  <li><Link to="/legal/community-guidelines" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Community Guidelines">Community Guidelines</Link></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-wide">Partner Programs</h4>
                <ul className="space-y-3">
                  <li><Link to="/direct-driver-contact" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors text-[13px]" title="Direct Driver Contact Directory">Direct Driver Connect</Link></li>
                  <li><Link to="/driver-onboarding" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Online Driver Onboarding & KYC">Driver Onboarding</Link></li>
                  <li><Link to="/enterprise-dispatch" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="B2B Dispatch Management Platform & TReDS">Enterprise DMP</Link></li>
                  <li><Link to="/ev-fleet-solutions" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Tata Ace EV Fleet Management & TCO Savings">EV Fleet Solutions</Link></li>
                  <li><Link to="/driver-partner" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Driver partner attachment">Driver Partner Program</Link></li>
                  <li><Link to="/fleet-partner-registration" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors text-[13px] font-medium" title="Attach commercial vehicle to GoMyTruck">Attach Commercial Truck</Link></li>
                </ul>
              </div>
            </div>

            {/* Popular Searches — keyword-rich SEO block */}
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm tracking-wide">Popular Searches</h4>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item, i) => (
                  <Link
                    key={i}
                    to={item.to}
                    title={item.label}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="px-2.5 py-1 bg-gray-900 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 text-[11px] font-medium rounded-full transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Pan-India Service Coverage Grid (Curated Major Hubs + Full Directory Link) */}
        <div className="pt-8 pb-10 border-t border-[#1a1a1a] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">
                Key Transport Hubs &amp; Industrial Corridors
              </h4>
              <p className="text-[11px] text-gray-500 mt-0.5">Primary logistics centers across India with active fleet capacity</p>
            </div>
            <Link
              to="/directory"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-orange-400 hover:text-orange-300 text-xs font-bold transition-colors inline-flex items-center gap-1"
            >
              Explore All 900+ Cities in Directory →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-3 gap-y-2 text-left">
            {FEATURED_HUBS.map((hub, index) => (
              <Link
                key={index}
                to={hub.to}
                title={`Truck booking & transport in ${hub.name}`}
                className="text-gray-400 hover:text-orange-400 transition-colors text-xs py-0.5 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gray-700 shrink-0" />
                <span className="truncate">{hub.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Footer Section */}
        <div className="pt-8 border-t border-[#222222] text-left">
          <div className="space-y-3 text-gray-500 text-[11px] leading-relaxed max-w-5xl">
            <h4 className="text-gray-200 font-bold text-xs">Our Offices — Parther Technologies Private Limited (GoMyTruck):</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="rounded-lg border border-gray-800 bg-[#141414] p-3">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-400 mb-1">
                  West Bengal Office (Registered HQ)
                </span>
                <p className="text-gray-400">
                  1/2 Bhattacharjee Para, Chiriyamore, Barrackpore, North 24 Parganas, West Bengal - 700120, India
                </p>
              </div>
              <div className="rounded-lg border border-gray-800 bg-[#141414] p-3">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-400 mb-1">
                  Karnataka Office (Bengaluru)
                </span>
                <p className="text-gray-400">
                  No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102, India
                </p>
              </div>
            </div>
            <p className="pt-1 text-gray-400 font-medium">
              Support: <a href="tel:+919331488999" className="hover:text-gray-300 transition-colors">+91 93314 88999</a> · Email: <a href="mailto:support@gomytruck.com" className="hover:text-gray-300 transition-colors">support@gomytruck.com</a> · Privacy: <a href="mailto:privacy@gomytruck.com" className="hover:text-gray-300 transition-colors">privacy@gomytruck.com</a>
            </p>
            <p className="text-gray-600">
              GoMyTruck connects customers with independent logistics partners. Coverage, assignment, price and service scope are confirmed for each booking.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-gray-500">
            <p>© 2026 GoMyTruck. All rights reserved.</p>
            <p>
              Developed by{' '}
              <a
                href="https://parthertech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 font-semibold transition-colors hover:underline"
              >
                Parther Technologies Private Limited
              </a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}
