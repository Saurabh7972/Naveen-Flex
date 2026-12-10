export const BUSINESS_CONFIG = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Naveen Printers",
  tagline: "Commercial Printing, Bank Backlit Signage & Flex Studio",
  city: "Ahilyanagar / Ahmednagar",
  shortLocality: "Patwardhan Chowk, Ahilyanagar, Maharashtra 414001",
  fullAddress:
    "Shop No. 9, Karan Court Apartment, Patwardhan Chowk, Near Old Court Dada Choudhari School, Chitale Road, Ahilyanagar, Maharashtra 414001",
  hoursLabel: "Mon - Sat: 9:30 AM - 8:30 PM",
  hoursDetail: "Monday to Saturday, 9:30 AM to 8:30 PM",
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 93268 12797",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919326812797").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "naveenprinters.anagar@gmail.com",
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://www.google.com/maps/search/?api=1&query=Naveen+Printers+Patwardhan+Chowk+Ahilyanagar+414001",
  googleSearchReviewsUrl:
    "https://www.google.com/search?q=Naveen+Printers+Ahilyanagar+reviews",
};
