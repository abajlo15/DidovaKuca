import { propertyData } from "@/data/property";
import { getGalleryImagePaths } from "@/lib/gallery";
import { SITE_URL } from "@/lib/site";

const JSON_LD_ID = `${SITE_URL}/#vacation-rental`;
const MIN_SCHEMA_IMAGES = 8;
const MAX_OCCUPANCY = 6;

const siteDescription =
  "Apartman Didova Kuća u Arbanasima, Zadar – 120 m², privatno dvorište, parking i 2 minute hoda do mora.";

/** Google VacationRental amenityFeature.name values (English). */
const AMENITY_FEATURES = [
  "ac",
  "beachAccess",
  "childFriendly",
  "crib",
  "heating",
  "kitchen",
  "microwave",
  "ovenStove",
  "patio",
  "tv",
  "washerDryer",
  "wifi",
] as const;

function toAbsoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function buildSchemaImages(): string[] {
  const galleryUrls = getGalleryImagePaths().map(toAbsoluteUrl);
  const logoUrl = `${SITE_URL}/logo.png`;

  if (galleryUrls.length >= MIN_SCHEMA_IMAGES) {
    return galleryUrls;
  }

  const images = [...galleryUrls];
  const seen = new Set(images);

  if (!seen.has(logoUrl)) {
    images.push(logoUrl);
    seen.add(logoUrl);
  }

  while (images.length < MIN_SCHEMA_IMAGES && galleryUrls.length > 0) {
    for (const url of galleryUrls) {
      if (images.length >= MIN_SCHEMA_IMAGES) {
        break;
      }
      if (!seen.has(url)) {
        images.push(url);
        seen.add(url);
      }
    }
    if (images.length < MIN_SCHEMA_IMAGES) {
      break;
    }
  }

  return images.length > 0 ? images : [logoUrl];
}

function buildAmenityFeatures() {
  return AMENITY_FEATURES.map((name) => ({
    "@type": "LocationFeatureSpecification" as const,
    name,
    value: true,
  }));
}

export function buildVacationRentalJsonLd() {
  const { contact, streetAddress, city, postalCode, addressRegion, name, brandName } = propertyData;
  const coordinates = contact.coordinates;

  if (!coordinates) {
    throw new Error("propertyData.contact.coordinates is required for VacationRental schema");
  }

  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    "@id": JSON_LD_ID,
    identifier: JSON_LD_ID,
    additionalType: "Apartment",
    name,
    url: SITE_URL,
    description: siteDescription,
    image: buildSchemaImages(),
    telephone: contact.phone,
    email: contact.email,
    geo: {
      "@type": "GeoCoordinates",
      latitude: coordinates.lat,
      longitude: coordinates.lng,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality: city,
      addressRegion,
      postalCode,
      addressCountry: "HR",
    },
    containsPlace: {
      "@type": "Accommodation",
      additionalType: "EntirePlace",
      name: `${brandName} – apartman`,
      numberOfBedrooms: 2,
      numberOfBathroomsTotal: 1,
      floorSize: {
        "@type": "QuantitativeValue",
        value: 120,
        unitCode: "MTK",
      },
      occupancy: {
        "@type": "QuantitativeValue",
        value: MAX_OCCUPANCY,
      },
      amenityFeature: buildAmenityFeatures(),
    },
  };
}
