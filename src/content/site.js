/**
 * Centralized site configuration, contact details, and shared asset/route targets.
 * Update contact links or production domain here; both English and Bangla pages read from this source of truth.
 */

export const SITE_CONFIG = {
  // Set productionDomain (e.g. "https://mirzalawassociates.com") once confirmed by the client.
  // Leave empty during pre-launch so no placeholder domain is emitted in metadata.
  productionDomain: "",
  logo: {
    src: "/brand/logo.png",
    width: 500,
    height: 500,
  },
  images: {
    hero: {
      src: "/images/courthouse-columns.jpg",
      width: 1920,
      height: 1152,
    },
    about: {
      src: "/images/law-library.jpg",
      width: 1920,
      height: 1900,
    },
    practiceHighlight: {
      src: "/images/law-book-desk.jpg",
      width: 1920,
      height: 1440,
    },
    chambers: {
      src: "/images/chambers-gavel.jpg",
      width: 1920,
      height: 1280,
    },
    // Replace with "/images/chairman.jpg" once the client supplies an approved portrait.
    chairmanPortrait: "/chairman.jpeg"
    
  },
  contact: {
    phoneDisplay: "+880 1886335544",
    phoneHref: "tel:+8801886335544",
    whatsappHref: "https://wa.me/8801886335544",
    email: "mirzalawassociates7@gmail.com",
    emailHref: "mailto:mirzalawassociates7@gmail.com",
    // Client verification required: confirm the exact Facebook page URL before launch.
    facebookHref: "https://www.facebook.com/",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Green+City+Regency%2C+26-27+Kakrail%2C+Dhaka-1000",
  },
  sectionIds: {
    about: "about",
    practiceAreas: "practice-areas",
    chairman: "chairman",
    contact: "contact",
  },
  routes: {
    root: "/",
    en: "/en/",
    bn: "/bn/",
  },
};
