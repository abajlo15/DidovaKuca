import { buildHeroHighlights } from "@/data/heroHighlights";
import { propertyData } from "@/data/property";
import type { Messages } from "./types";

export const en: Messages = {
  ui: {
    countrySuffix: "Croatia",
    sendInquiry: "Send inquiry",
    callUs: "Call us",
    gallery: "Gallery",
    galleryOpen: "Open gallery",
    galleryMorePhotos: "photos",
    galleryClickAll: "Click for all photos",
    galleryClose: "Close",
    galleryPhotoAlt: "Apartment photo",
    about: "About the apartment",
    host: "Host",
    pricing: "Prices",
    amenitiesTitle: "Amenities",
    location: "Location",
    surroundingsTitle: "Surroundings",
    showMap: "Show on map",
    mapAriaLabel: "Map showing apartment location",
    houseRulesTitle: "House rules",
    contactTitle: "Contact & booking",
    contactText:
      "For availability, exact price and booking contact the host directly — no agency commission.",
    phone: "Phone",
    email: "E-mail",
    pricingIntro:
      "Prices are per night for the entire apartment. For an exact quote and availability for your dates, send an inquiry.",
    pricingFrom: "From",
    pricingPerNight: "/ night",
    pricingSeason: "Season",
    pricingPeriod: "Period",
    pricingPricePerNight: "Price / night",
    pricingMostPopular: "Most popular period",
    pricingMostPopularPeriod: "High season",
    pricingDisclaimer:
      "Prices are indicative. Final offer depends on date, number of guests and length of stay.",
    pricingHighlightBadge: "Most popular",
    pricingSeasonNote:
      "Prices apply for the {year} season, up to {peak} € at peak season. Final price is confirmed upon booking.",
    pricingInquiry: "Booking inquiry",
    amenitiesPopular: "Most popular amenities",
    amenitiesPropertyTitle: "Amenities at Didova Kuća",
    galleryEmpty: "Image will appear here",
    galleryCount: "Gallery · {count} photos",
    mailtoSubject: "Inquiry for Didova Kuća – Zadar",
    mailtoBody:
      "Hello,\n\nI would like to check availability at Didova Kuća for the following dates:\n\nArrival: \nDeparture: \nNumber of guests: \n\nThank you!",
    languageSelect: "Select language",
    heroHighlights: buildHeroHighlights({
      entireProperty: "Entire place is yours",
      size: "120 m² size",
      kitchen: "kitchen",
      garden: "garden",
      washingMachine: "washing machine",
      wifi: "Free WiFi",
      terrace: "terrace",
      parking: "free parking",
      ac: "air conditioning",
      bathroom: "private bathroom",
    }),
  },
  property: {
    name: "Didova Kuća Arbanasi Zadar",
    brandName: propertyData.brandName,
    locationLine: propertyData.locationLine,
    city: "Zadar",
    address: propertyData.address,
    tagline:
      "Didova Kuća offers accommodation with garden views, a terrace and a paved courtyard area, about 27 km from Kornati Marina. The property is a 2-minute walk from Podbrig Beach and features a garden and free private parking.\n\nThis air-conditioned apartment has multiple bedrooms (2), a living room, a fully equipped kitchen with a refrigerator and coffee machine, and a bathroom (1) with a shower and free toiletries. A flat-screen TV is available.",
    description:
      "This spacious 120 m² apartment is ideal for families or groups of friends looking for comfort and privacy. It has two bedrooms with double beds, a fully equipped kitchen, a large bright living room and a spacious dining area. There is also one modern bathroom/WC. A special highlight is the 100 m² private courtyard 🌿 offering complete privacy and space to relax. The courtyard features a pergola with outdoor dining 🍽️, perfect for breakfast or dinner in the fresh air, plus sun loungers ☀️ for total relaxation. Guests also have two private parking spaces 🚗🚗, adding extra convenience. The garden setting and generous indoor and outdoor space make this apartment a perfect choice for a relaxed and pleasant stay.",
    hostDescription:
      "Antonio is a friendly and professional host who is always available to his guests. He is committed to making every stay pleasant and worry-free, with quick and clear communication. He is happy to share local recommendations and help with anything you need so you feel welcome and relaxed from the moment you arrive.",
    locationDescription:
      "The apartment is in the quiet and pleasant Arbanasi neighbourhood, ideal for a relaxing stay by the sea 🌊. A key advantage of the location is that the sea and beach are just a 2-minute walk away 🏖️, perfect for morning swims and evening strolls along the shore. Nearby beaches include Kolovare and Karma, while Zadar’s historic centre is about a 20-minute easy walk 🚶‍♂️. There you can visit the Sea Organ and Greeting to the Sun 🌅 and enjoy a rich choice of restaurants ☕🍽️. Shops and bakeries are close by 🛒, and the bus stop is right in front of the apartment 🚌, making it easy to reach the rest of the city. Arbanasi are known for a peaceful and safe setting, ideal for families, couples and anyone who wants a relaxed stay close to everything ✨.",
    contact: propertyData.contact,
    priceRanges: [
      { label: "Pre-season", period: "1. 6. – 15. 6.", pricePerNight: 150, currency: "EUR" },
      { label: "Early season", period: "15. 6. – 15. 7.", pricePerNight: 200, currency: "EUR" },
      {
        label: "High season",
        period: "15. 7. – 31. 8.",
        pricePerNight: 250,
        currency: "EUR",
        highlight: true,
      },
      { label: "Early autumn", period: "1. 9. – 15. 9.", pricePerNight: 200, currency: "EUR" },
      { label: "Autumn", period: "16. 9. – 30. 9.", pricePerNight: 180, currency: "EUR" },
      { label: "Late season", period: "1. 10. – 15. 10.", pricePerNight: 150, currency: "EUR" },
    ],
  },
  amenities: {
    popular: [
      { label: "Free parking", icon: "parking" },
      { label: "Free WiFi", icon: "wifi" },
      { label: "Family apartment", icon: "family" },
      { label: "Non-smoking apartment", icon: "nosmoke" },
      { label: "Terrace", icon: "terrace" },
      { label: "Garden and courtyard", icon: "garden" },
      { label: "Air conditioning", icon: "ac" },
    ],
    columns: [
      [
        {
          title: "Great for your stay",
          icon: "star",
          items: [
            "Parking",
            "Private bathroom",
            "Free WiFi",
            "Air conditioning",
            "TV",
            "Family apartment",
            "Terrace",
            "Private courtyard",
            "Washing machine",
            "Fully equipped kitchen",
          ],
        },
        {
          title: "Parking",
          icon: "parking",
          intro:
            "Free private parking is available on the property – two parking spaces for guests.",
          items: [],
        },
        {
          title: "Internet",
          icon: "wifi",
          intro: "Wireless internet access is available throughout the property at no charge.",
          items: [],
        },
        {
          title: "Kitchen",
          icon: "kitchen",
          items: [
            "Dining area",
            "Dining table",
            "Coffee machine",
            "Toaster",
            "Stove",
            "Oven",
            "Kitchenware",
            "Electric kettle",
            "Washing machine",
            "Dishwasher",
            "Microwave",
            "Refrigerator",
          ],
        },
        {
          title: "Bedroom",
          icon: "bed",
          items: [
            "Two bedrooms",
            "Double beds",
            "Wardrobe or closet",
            "Bed linen and towels",
          ],
        },
      ],
      [
        {
          title: "Bathroom",
          icon: "bath",
          items: [
            "Toilet paper",
            "Bathtub or shower",
            "Private bathroom",
            "Toilet",
            "Free toiletries",
            "Shower",
          ],
        },
        {
          title: "Living area",
          icon: "living",
          items: ["Dining space", "Sofa", "Seating", "Large and bright living room"],
        },
        {
          title: "Media & technology",
          icon: "tv",
          items: ["Flat-screen TV", "TV"],
        },
        {
          title: "Room amenities",
          icon: "room",
          items: [
            "Socket near the bed",
            "Clothes dryer",
            "Parquet or wooden floor",
            "Tiled / marble floor",
            "Iron and ironing board",
          ],
        },
        {
          title: "Accessibility",
          icon: "access",
          items: ["Entire unit located on ground floor"],
        },
        {
          title: "Courtyard",
          icon: "outdoor",
          items: [
            "Outdoor furniture",
            "Outdoor dining area",
            "Pergola",
            "Sun loungers",
            "Terrace",
            "Garden",
            "Private courtyard (100 m²)",
          ],
        },
      ],
      [
        {
          title: "Wellness",
          icon: "wellness",
          items: ["Sun loungers"],
        },
        {
          title: "Food & drink",
          icon: "food",
          items: ["Coffee / tea maker", "Outdoor dining area"],
        },
        {
          title: "Courtyard & views",
          icon: "view",
          items: ["Courtyard view", "Garden view"],
        },
        {
          title: "Services",
          icon: "reception",
          items: ["Private check-in and check-out", "Quick communication with the host"],
        },
        {
          title: "Miscellaneous",
          icon: "misc",
          items: [
            "Air conditioning",
            "Non-smoking apartment",
            "Heating",
            "Family apartment",
          ],
        },
        {
          title: "Languages",
          icon: "lang",
          items: ["Croatian", "English", "Italian"],
        },
      ],
    ],
  },
  surroundings: {
    disclaimer:
      "Distances shown are the shortest estimated walking or driving distances; actual distances may differ.",
    columns: [
      [
        {
          title: "Top attractions",
          icon: "attractions",
          items: [
            { name: "Gradska vrata u Zadru", distance: "2,2 km" },
            { name: "Kapetanova kula", distance: "2,3 km" },
            { name: "Bastionska vrtna arhitektura", distance: "2,4 km" },
            { name: "Bazilika sv. Donata", distance: "2,5 km" },
            { name: "Katedrala sv. Stošije", distance: "2,6 km" },
            { name: "Muzej antičkog stakla", distance: "2,6 km" },
            { name: "Pozdrav suncu", distance: "2,7 km" },
            { name: "Muzej sakralne umjetnosti", distance: "2,7 km" },
            { name: "Arheološki muzej Zadar", distance: "2,7 km" },
            { name: "Perivoj kraljice Jelene", distance: "2,8 km" },
          ],
        },
      ],
      [
        {
          title: "Restaurants & cafés",
          icon: "restaurant",
          items: [
            { name: "Restoran • Kuzina", distance: "1,2 km" },
            { name: "Kafić • Popaj", distance: "1,4 km" },
            { name: "Kafić • Mokambo", distance: "1,8 km" },
          ],
        },
        {
          title: "Nearby beaches",
          icon: "beach",
          items: [
            { name: "Plaža Podbrig", distance: "300 m" },
            { name: "Plaža Kolovare", distance: "2,1 km" },
            { name: "Plaža Maestral", distance: "2,1 km" },
            { name: "Plaža Poluotok", distance: "2,5 km" },
            { name: "Plaža Komuna", distance: "2,7 km" },
          ],
        },
      ],
      [
        {
          title: "Public transport",
          icon: "transport",
          items: [
            { name: "Bus • In front of the apartment", distance: "50 m" },
            { name: "Train • Zadar", distance: "2,2 km" },
            { name: "Bus • Zadar bus station", distance: "2,7 km" },
            { name: "Ferry • Gaženica", distance: "4,8 km" },
            { name: "Ferry • Preko", distance: "25 km" },
          ],
        },
        {
          title: "Nearest airports",
          icon: "airport",
          items: [{ name: "Zadar Airport", distance: "12 km" }],
        },
      ],
    ],
  },
  houseRules: {
    rules: [
      {
        id: "checkin",
        type: "simple",
        icon: "checkin",
        label: "Check-in",
        main: "From 15:00 to 23:00",
        note: "Please inform the property in advance of your expected arrival time.",
      },
      {
        id: "checkout",
        type: "simple",
        icon: "checkout",
        label: "Check-out",
        main: "From 00:00 to 10:00",
      },
      {
        id: "cancellation",
        type: "simple",
        icon: "info",
        label: "Cancellation / prepayment",
        main: "Cancellation and prepayment policies vary depending on the type of accommodation. ",
        link: { text: "Enter your stay dates", href: "#kontakt" },
        mainSuffix: " and agree terms directly with the host.",
      },
      {
        id: "children",
        type: "children",
        icon: "children",
        label: "Children & beds",
      },
      {
        id: "age",
        type: "simple",
        icon: "age",
        label: "No age restriction",
        main: "There is no age requirement for check-in",
      },
      {
        id: "smoking",
        type: "simple",
        icon: "smoking",
        label: "Smoking",
        main: "Smoking is not allowed.",
      },
      {
        id: "party",
        type: "simple",
        icon: "party",
        label: "Parties",
        main: "Parties are not allowed.",
      },
      {
        id: "pets",
        type: "simple",
        icon: "pets",
        label: "Pets",
        main: "Pets are not allowed.",
      },
    ],
    children: {
      stayTitle: "Children's stay policy",
      stayText1: "Children of all ages are welcome at the property.",
      stayText2:
        "For accurate prices and capacity information, include the number of children travelling with you and their ages in your booking inquiry.",
      bedsTitle: "Cots and extra beds policy",
      ageRange: "0 – 3 years",
      cotLabel: "Cot on request",
      cotFree: "Free",
      bedsNote1:
        "The number of cots allowed depends on availability. For more information, contact the host via the contact section on this page.",
      bedsNote2: "No extra beds are available at this property.",
      bedsNote3: "All cots are subject to availability.",
    },
  },
};
