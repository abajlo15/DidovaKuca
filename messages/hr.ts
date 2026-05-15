import { amenitiesData } from "@/data/amenities";
import { buildHeroHighlights } from "@/data/heroHighlights";
import { houseRulesData } from "@/data/houseRules";
import { propertyData } from "@/data/property";
import { surroundingsData } from "@/data/surroundings";
import type { Messages } from "./types";

export const hr: Messages = {
  ui: {
    countrySuffix: "Hrvatska",
    sendInquiry: "Pošalji upit",
    callUs: "Nazovi nas",
    gallery: "Galerija",
    galleryOpen: "Otvori galeriju",
    galleryMorePhotos: "fotografija",
    galleryClickAll: "Klikni za sve fotografije",
    galleryClose: "Zatvori",
    galleryPhotoAlt: "Fotografija apartmana",
    about: "O apartmanu",
    host: "Domaćin",
    pricing: "Cjenik",
    amenitiesTitle: "Sadržaji",
    location: "Lokacija",
    surroundingsTitle: "Okolica objekta",
    showMap: "Prikaži na karti",
    mapAriaLabel: "Karta lokacije apartmana",
    houseRulesTitle: "Kućni red",
    contactTitle: "Kontakt i rezervacija",
    contactText:
      "Za dostupnost, točnu cijenu i rezervaciju javite se izravno domaćinu — bez provizije posrednika.",
    phone: "Telefon",
    email: "E-mail",
    pricingIntro:
      "Cijene su po noći za cijeli apartman. Za točnu ponudu i dostupnost za vaše datume, pošaljite upit.",
    pricingFrom: "Od",
    pricingPerNight: "/ noć",
    pricingSeason: "Sezona",
    pricingPeriod: "Razdoblje",
    pricingPricePerNight: "Cijena / noć",
    pricingMostPopular: "Najtraženije razdoblje",
    pricingMostPopularPeriod: "Visoka sezona",
    pricingDisclaimer:
      "Cijene su informativne. Konačna ponuda ovisi o datumu, broju gostiju i duljini boravka.",
    pricingHighlightBadge: "Najtraženije",
    pricingSeasonNote:
      "Cijene vrijede za sezonu {year}., do {peak} € u vrhu sezone. Konačna cijena potvrđuje se pri rezervaciji.",
    pricingInquiry: "Upit za rezervaciju",
    amenitiesPopular: "Najpopularniji sadržaji",
    amenitiesPropertyTitle: "Sadržaji objekta Didova Kuća",
    galleryEmpty: "Ovdje će se prikazati slika",
    galleryCount: "Galerija · {count} fotografija",
    mailtoSubject: "Upit za Didova Kuća – Zadar",
    mailtoBody:
      "Pozdrav,\n\nZanima me dostupnost apartmana Didova Kuća za sljedeće datume:\n\nDolazak: \nOdlazak: \nBroj gostiju: \n\nHvala!",
    languageSelect: "Odaberi jezik",
    heroHighlights: buildHeroHighlights({
      entireProperty: "Cijeli je objekt samo vaš",
      size: "120 m² veličina",
      kitchen: "kuhinja",
      garden: "vrt",
      washingMachine: "perilica rublja",
      wifi: "Besplatni WiFi",
      terrace: "terasa",
      parking: "besplatno parkiralište",
      ac: "klima-uređaj",
      bathroom: "vlastita kupaonica",
    }),
  },
  property: {
    name: propertyData.name,
    brandName: propertyData.brandName,
    locationLine: propertyData.locationLine,
    city: propertyData.city,
    address: propertyData.address,
    tagline: propertyData.tagline,
    description: propertyData.description,
    hostDescription: propertyData.hostDescription,
    locationDescription: propertyData.locationDescription,
    contact: propertyData.contact,
    priceRanges: propertyData.priceRanges,
  },
  amenities: amenitiesData,
  surroundings: surroundingsData,
  houseRules: {
    rules: houseRulesData,
    children: {
      stayTitle: "Pravila za boravak djece",
      stayText1: "U objektu mogu boraviti djeca svih dobi.",
      stayText2:
        "Za prikaz točnih cijena i informacija o kapacitetu navedite broj djece koja putuju s vama i njihovu dob u upitu za rezervaciju.",
      bedsTitle: "Pravila o dječjim krevetima i pomoćnim ležajevima",
      ageRange: "0 – 3 godine",
      cotLabel: "Dječji krevet na zahtjev",
      cotFree: "Besplatno",
      bedsNote1:
        "Broj dopuštenih dječjih kreveta ovisi o raspoloživosti. Za više informacija kontaktirajte domaćina putem kontakta na stranici.",
      bedsNote2: "U ovom objektu nema dostupnih pomoćnih ležajeva.",
      bedsNote3: "Svi dječji kreveti ovise o raspoloživosti.",
    },
  },
};
