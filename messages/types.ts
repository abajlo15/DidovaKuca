import type { AmenitiesData } from "@/data/amenities";
import type { HouseRule, HouseRuleIcon } from "@/data/houseRules";
import type { HeroHighlight } from "@/components/HeroHighlightChip";
import type { SurroundingsData } from "@/data/surroundings";

export type PriceRangeMessage = {
  label: string;
  period: string;
  pricePerNight: number;
  currency: "EUR";
  highlight?: boolean;
};

export type Messages = {
  ui: {
    countrySuffix: string;
    sendInquiry: string;
    callUs: string;
    gallery: string;
    galleryOpen: string;
    galleryMorePhotos: string;
    galleryClickAll: string;
    galleryClose: string;
    galleryPhotoAlt: string;
    about: string;
    host: string;
    pricing: string;
    amenitiesTitle: string;
    location: string;
    surroundingsTitle: string;
    showMap: string;
    mapAriaLabel: string;
    houseRulesTitle: string;
    contactTitle: string;
    contactText: string;
    phone: string;
    email: string;
    pricingIntro: string;
    pricingFrom: string;
    pricingPerNight: string;
    pricingSeason: string;
    pricingPeriod: string;
    pricingPricePerNight: string;
    pricingMostPopular: string;
    pricingMostPopularPeriod: string;
    pricingDisclaimer: string;
    pricingHighlightBadge: string;
    pricingSeasonNote: string;
    pricingInquiry: string;
    amenitiesPopular: string;
    amenitiesPropertyTitle: string;
    galleryEmpty: string;
    galleryCount: string;
    mailtoSubject: string;
    mailtoBody: string;
    languageSelect: string;
    heroHighlights: HeroHighlight[];
  };
  property: {
    name: string;
    brandName: string;
    locationLine: string;
    city: string;
    address: string;
    tagline: string;
    description: string;
    hostDescription: string;
    locationDescription: string;
    contact: {
      phone: string;
      email: string;
      mapsUrl?: string;
      coordinates?: { lat: number; lng: number };
    };
    priceRanges: PriceRangeMessage[];
  };
  amenities: AmenitiesData;
  surroundings: SurroundingsData;
  houseRules: {
    rules: Array<
      | {
          id: string;
          type: "simple";
          icon: HouseRuleIcon;
          label: string;
          main: string;
          note?: string;
          link?: { text: string; href: string };
          mainSuffix?: string;
        }
      | {
          id: string;
          type: "children";
          icon: HouseRuleIcon;
          label: string;
        }
    >;
    children: {
      stayTitle: string;
      stayText1: string;
      stayText2: string;
      bedsTitle: string;
      ageRange: string;
      cotLabel: string;
      cotFree: string;
      bedsNote1: string;
      bedsNote2: string;
      bedsNote3: string;
    };
  };
};
