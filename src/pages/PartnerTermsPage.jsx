import React from "react"
import SEOHead from "../seo/SEOHead"

export default function PartnerTermsPage() {
  return (
    <>
      <SEOHead
        title="Fleet & Driver Partner Terms"
        description="Terms and conditions for driver partners and fleet owners attaching their trucks to GoMyTruck."
        canonical="/partner-terms"
      />
      <div className="bg-slate-50 min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white shadow-sm rounded-2xl p-8 md:p-12 mt-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Fleet Partner Terms</h1>
          <p className="text-sm text-slate-500 mb-8">Last updated: December 2026</p>

          <div className="prose prose-blue max-w-none text-slate-700">
            <p>
              These Partner Terms govern the relationship between Parther Technologies Pvt. Ltd. ("GoMyTruck") and commercial transport providers ("Partners", "Driver Partners", "Fleet Owners") who attach their vehicles to the GoMyTruck platform.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Eligibility and Documentation</h2>
            <p>
              To become a verified Partner, you must provide valid and current documentation, including but not limited to: Driving License, Vehicle Registration (RC), Commercial Insurance, Fitness Certificate, and Aadhar/PAN for identity verification.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Independent Contractor Status</h2>
            <p>
              Partners operate as independent contractors. Nothing in these terms creates an employer-employee relationship, partnership, or joint venture between GoMyTruck and the Partner.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Direct Connect Consent (DPDP Act 2023) &amp; Platform Fees</h2>
            <p>
              Partner onboarding on GoMyTruck is free with zero security deposit. By onboarding your DL, RC, and vehicle details, you expressly consent under Section 6 of the DPDP Act 2023 to display a masked preview in your selected city hub and reveal your unmasked phone number strictly to paying shippers who unlock Direct Driver Connect. GoMyTruck charges <strong>0% trip commission</strong> on direct freight deals negotiated with shippers; optional managed bookings carry transparent flat platform fees disclosed before acceptance. Earning projections depend on completed trips and are never guaranteed minimums.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Zero Tolerance Policy</h2>
            <p>
              GoMyTruck strictly prohibits driving under the influence of alcohol or drugs, harassment, discrimination, or transporting illegal/contraband goods. Violation of the Zero Tolerance Policy will result in immediate suspension and potential legal action.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Account Suspension</h2>
            <p>
              We reserve the right to suspend or terminate a Partner's access to the platform for poor performance ratings, policy violations, or fraudulent activity.
            </p>

            <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Contact</h2>
            <p>
              Partner Support: support@gomytruck.com · +91 93314 88999<br/>
              Privacy &amp; Delisting: privacy@gomytruck.com<br/>
              <strong>West Bengal Office (Registered HQ):</strong> 1/2 Bhattacharjee Para, Chiriyamore, Barrackpore, North 24 Parganas, West Bengal - 700120, India<br/>
              <strong>Karnataka Office (Bengaluru):</strong> No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
