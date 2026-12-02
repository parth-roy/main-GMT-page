export const COMPANY_OFFICES = [
  {
    key: "west-bengal",
    badge: "West Bengal Office (Registered HQ)",
    shortLabel: "Barrackpore, West Bengal",
    streetAddress: "Chiriyamore, Barrackpore",
    addressLocality: "North 24 Parganas",
    addressRegion: "West Bengal",
    postalCode: "700120",
    addressCountry: "IN",
    fullAddress:
      "Chiriyamore, Barrackpore, North 24 Parganas, West Bengal - 700120, India",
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
