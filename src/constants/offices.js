export const COMPANY_LEGAL_NAME = "Parther Technologies Private Limited";
export const COMPANY_CIN = "U62099WR2026PTC293183";
export const CANONICAL_PHONE = "+919331488999";
export const CANONICAL_PHONE_DISPLAY = "+91 93314 88999";
export const CANONICAL_EMAIL = "support@gomytruck.com";
export const PRIVACY_EMAIL = "privacy@gomytruck.com";

export const COMPANY_OFFICES = [
  {
    key: "west-bengal",
    badge: "West Bengal Office (Registered HQ)",
    shortLabel: "Barrackpore, West Bengal",
    streetAddress: "1/2 Bhattacharjee Para, Chiriyamore, Barrackpore",
    addressLocality: "North 24 Parganas",
    addressRegion: "West Bengal",
    postalCode: "700120",
    addressCountry: "IN",
    fullAddress:
      "1/2 Bhattacharjee Para, Chiriyamore, Barrackpore, North 24 Parganas, West Bengal - 700120, India",
  },
  {
    key: "karnataka",
    badge: "Karnataka Office (Bengaluru)",
    shortLabel: "HSR Layout, Bengaluru, Karnataka",
    streetAddress:
      "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560102",
    addressCountry: "IN",
    fullAddress:
      "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102, India",
  },
];

export const OFFICE_POSTAL_ADDRESS_SCHEMAS = COMPANY_OFFICES.map((office) => ({
  "@type": "PostalAddress",
  name: office.badge,
  streetAddress: office.streetAddress,
  addressLocality: office.addressLocality,
  addressRegion: office.addressRegion,
  postalCode: office.postalCode,
  addressCountry: office.addressCountry,
}));
