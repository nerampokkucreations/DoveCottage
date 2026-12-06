// Owner-editable settings. Verify all contact details before publishing.
export const siteConfig = {
  name: "Dove Cottage",
  shortName: "Dove Cottage",
  tagline: "Your Peaceful Escape by the Coast",
  address: "Cherai Beach–Munambam Road, Cherai, Kerala, India",
  postalCode: "683515",
  whatsappNumber: "+91 90482 89798", // Publicly surfaced listing number; owner must confirm.
  phoneNumber: "+91 90482 89798",    // Confirm this is the correct call number.
  email: "",                      // Add only an owner-confirmed email.
  googleMapsSearch: "https://www.google.com/maps/search/?api=1&query=Dove+Cottage+Cherai+Beach+Kerala",
  socialLinks: { instagram: "", facebook: "" },
  room: {
    name: "Deluxe Family Room",
    referenceBasePrice: 2160,
    referenceTaxes: 108,
    referenceTotal: 2268,
    referenceStay: "1 night · 2 adults",
    note: "Reference figures from the supplied booking-listing details only. They are not a current quote or guaranteed rate."
  },
  // Facilities surfaced in public listing information; owner should verify before launch.
  listedFacilitiesToConfirm: [
    "Air conditioning", "Private bathroom", "Free Wi-Fi",
    "Free private parking", "Family rooms", "Garden / terrace"
  ],
  // Keep false until owner confirms breakfast is currently included.
  breakfastConfirmed: false,
  canonicalUrl: ""
};
