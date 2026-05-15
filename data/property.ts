export type MapCoordinates = {
  lat: number;
  lng: number;
};

export type ContactInfo = {
  phone: string;
  email: string;
  /** Google Maps link (opcionalno). */
  mapsUrl?: string;
  coordinates?: MapCoordinates;
};

/** Za buduću tablicu cijena – popuni kada pošalješ raspone i cijene. */
export type PriceRange = {
  label: string;
  /** Prikaz razdoblja, npr. "1. 6. – 15. 6." */
  period: string;
  pricePerNight: number;
  currency: "EUR";
  highlight?: boolean;
  minNights?: number;
};

export type PropertyData = {
  name: string;
  /** Kratki naziv u hero sekciji. */
  brandName: string;
  /** Podnaslov lokacije u hero sekciji. */
  locationLine: string;
  city: string;
  /** Ulica i kućni broj za kartu i navigaciju. */
  streetAddress: string;
  postalCode: string;
  addressRegion: string;
  /** Puni prikaz adrese (ulica, poštanski broj, grad). */
  address: string;
  tagline: string;
  description: string;
  hostDescription: string;
  locationDescription: string;
  contact: ContactInfo;
  /** Prazan niz dok ne uneseš sezonske cijene. */
  priceRanges: PriceRange[];
};

export const propertyData: PropertyData = {
  name: "Didova Kuća Arbanasi Zadar",
  brandName: "Didova Kuća",
  locationLine: "Arbanasi · Zadar",
  city: "Zadar",
  streetAddress: "Put Bajla 2a",
  postalCode: "23000",
  addressRegion: "Zadarska županija",
  address: "Put Bajla 2a, 23000 Zadar",
  tagline:
    "Objekt Didova Kuća s pogledom na vrt sadrži smještaj s terasom i popločanim dijelom dvorišta na oko 27 km od znamenitosti Marina Kornati. Ovaj objekt nalazi se na 2 min hoda od znamenitosti Plaža Podbrig te nudi vrt i besplatno privatno parkiralište.\n\nOvaj apartman s klima-uređajem sadrži više spavaćih soba (2), dnevnu sobu, potpuno opremljenu kuhinju s hladnjakom i aparatom za kavu te kupaonicu (1) s tušem i besplatnim toaletnim priborom. Dostupan je TV ravnog ekrana.",
  description:
    "Prostrani apartman površine 120 m² idealan je za obitelji ili grupe prijatelja koji traže udobnost i privatnost. Sastoji se od dvije spavaće sobe s bračnim krevetima, potpuno opremljene kuhinje, velikog i svijetlog dnevnog boravka te prostrane blagovaonice. Na raspolaganju je i jedna moderno uređena kupaonica/WC. Posebna prednost apartmana je privatno dvorište od 100 m² 🌿 koje pruža potpunu intimu i prostor za opuštanje. U dvorištu se nalazi pergola s vanjskim prostorom za objedovanje 🍽️, idealna za doručak ili večeru na svježem zraku, kao i ležaljke za sunčanje ☀️ za potpuni odmor. Gostima su osigurana i dva privatna parkirna mjesta 🚗🚗, što dodatno doprinosi praktičnosti boravka. Vrtno okruženje i prostranost interijera i eksterijera čine ovaj apartman savršenim izborom za opušten i ugodan odmor.",
  hostDescription:
    "Antonio je susretljiv i profesionalan domaćin koji svojim gostima uvijek stoji na raspolaganju. Posvećen je tome da svaki boravak protekne ugodno i bezbrižno, uz brzu i jasnu komunikaciju. Rado će podijeliti lokalne preporuke i pomoći oko svega što vam je potrebno kako biste se osjećali dobrodošlo i opušteno od samog dolaska.",
  locationDescription:
    "Apartman se nalazi u mirnom i ugodnom kvartu Arbanasi, idealnom za opuštajući boravak uz more 🌊. Posebna prednost lokacije je što su more i plaža udaljeni svega 2 minute hoda 🏖️, savršeno za jutarnje kupanje i večernje šetnje uz obalu. U blizini se nalaze plaže Kolovare i Karma, dok je povijesna jezgra Zadra udaljena oko 20 minuta lagane šetnje 🚶‍♂️. Tamo možete posjetiti Morske orgulje i Pozdrav Suncu 🌅 te uživati u bogatoj gastronomskoj ponudi ☕🍽️. Trgovine i pekare nalaze se u neposrednoj blizini 🛒, a autobusna stanica smještena je točno ispred apartmana 🚌, što omogućuje jednostavnu i brzu povezanost s ostalim dijelovima grada. Arbanasi su poznati po mirnom i sigurnom okruženju, idealnom za obitelji, parove i sve koji žele opušten odmor nadomak svih sadržaja ✨.",
  contact: {
    phone: "+385 99 349 1399",
    email: "abajlo16@gmail.com",
    coordinates: { lat: 44.0987406500859, lng: 15.245988274796394 },
    mapsUrl: "https://www.google.com/maps?q=44.0987406500859,15.245988274796394",
  },
  priceRanges: [
    { label: "Predsezona", period: "1. 6. – 15. 6.", pricePerNight: 150, currency: "EUR" },
    { label: "Rana sezona", period: "15. 6. – 15. 7.", pricePerNight: 200, currency: "EUR" },
    {
      label: "Visoka sezona",
      period: "15. 7. – 31. 8.",
      pricePerNight: 250,
      currency: "EUR",
      highlight: true,
    },
    { label: "Rana jesen", period: "1. 9. – 15. 9.", pricePerNight: 200, currency: "EUR" },
    { label: "Jesen", period: "16. 9. – 30. 9.", pricePerNight: 180, currency: "EUR" },
    { label: "Kasna sezona", period: "1. 10. – 15. 10.", pricePerNight: 150, currency: "EUR" },
  ],
};
