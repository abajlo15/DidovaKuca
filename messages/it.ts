import { buildHeroHighlights } from "@/data/heroHighlights";
import { propertyData } from "@/data/property";
import type { Messages } from "./types";

export const it: Messages = {
  ui: {
    countrySuffix: "Croazia",
    sendInquiry: "Invia richiesta",
    callUs: "Chiamaci",
    gallery: "Galleria",
    galleryOpen: "Apri galleria",
    galleryMorePhotos: "fotografie",
    galleryClickAll: "Clicca per tutte le foto",
    galleryClose: "Chiudi",
    galleryPhotoAlt: "Foto dell'appartamento",
    about: "L'appartamento",
    host: "Host",
    pricing: "Listino prezzi",
    amenitiesTitle: "Servizi",
    location: "Posizione",
    surroundingsTitle: "Dintorni",
    showMap: "Mostra sulla mappa",
    mapAriaLabel: "Mappa con la posizione dell'appartamento",
    houseRulesTitle: "Regolamento",
    contactTitle: "Contatti e prenotazione",
    contactText:
      "Per disponibilità, prezzo esatto e prenotazione contattate direttamente l'host — senza commissioni di intermediari.",
    phone: "Telefono",
    email: "E-mail",
    pricingIntro:
      "I prezzi sono per notte per l'intero appartamento. Per un'offerta precisa e disponibilità per le vostre date, inviate una richiesta.",
    pricingFrom: "Da",
    pricingPerNight: "/ notte",
    pricingSeason: "Stagione",
    pricingPeriod: "Periodo",
    pricingPricePerNight: "Prezzo / notte",
    pricingMostPopular: "Periodo più richiesto",
    pricingMostPopularPeriod: "Alta stagione",
    pricingDisclaimer:
      "I prezzi sono indicativi. L'offerta finale dipende dalla data, dal numero di ospiti e dalla durata del soggiorno.",
    pricingHighlightBadge: "Più richiesto",
    pricingSeasonNote:
      "I prezzi valgono per la stagione {year}, fino a {peak} € in alta stagione. Il prezzo finale viene confermato alla prenotazione.",
    pricingInquiry: "Richiesta di prenotazione",
    amenitiesPopular: "Servizi più popolari",
    amenitiesPropertyTitle: "Servizi di Didova Kuća",
    galleryEmpty: "L'immagine apparirà qui",
    galleryCount: "Galleria · {count} foto",
    mailtoSubject: "Richiesta per Didova Kuća – Zadar",
    mailtoBody:
      "Buongiorno,\n\nSono interessato/a alla disponibilità dell'appartamento Didova Kuća per le seguenti date:\n\nArrivo: \nPartenza: \nNumero di ospiti: \n\nGrazie!",
    languageSelect: "Seleziona lingua",
    heroHighlights: buildHeroHighlights({
      entireProperty: "L'intera struttura è solo vostra",
      size: "120 m² di dimensioni",
      kitchen: "cucina",
      garden: "giardino",
      washingMachine: "lavatrice",
      wifi: "WiFi gratuito",
      terrace: "terrazza",
      parking: "parcheggio gratuito",
      ac: "aria condizionata",
      bathroom: "bagno privato",
    }),
  },
  property: {
    name: "Didova Kuća Arbanasi Zadar",
    brandName: propertyData.brandName,
    locationLine: propertyData.locationLine,
    city: "Zadar",
    address: propertyData.address,
    tagline:
      "Didova Kuća offre alloggio con vista giardino, terrazza e area cortile pavimentata, a circa 27 km dal porto turistico Kornati. La struttura dista 2 minuti a piedi dalla spiaggia Podbrig e dispone di giardino e parcheggio privato gratuito.\n\nQuesto appartamento climatizzato comprende più camere da letto (2), soggiorno, cucina completamente attrezzata con frigorifero e macchina da caffè, e un bagno (1) con doccia e set di cortesia gratuito. È disponibile una TV a schermo piatto.",
    description:
      "Ampio appartamento di 120 m², ideale per famiglie o gruppi di amici che cercano comfort e privacy. È composto da due camere da letto con letti matrimoniali, una cucina completamente attrezzata, un ampio e luminoso soggiorno e una spaziosa sala da pranzo. È disponibile anche un bagno/WC moderno. Il vantaggio speciale dell'appartamento è un cortile privato di 100 m² 🌿 che offre totale privacy e spazio per rilassarsi. Nel cortile c'è una pergola con area pranzo all'aperto 🍽️, ideale per colazione o cena all'aria aperta, nonché lettini prendisole ☀️ per un riposo completo. Per gli ospiti sono disponibili anche due posti auto privati 🚗🚗, che rendono il soggiorno ancora più pratico. Il giardino e la spaziosità degli interni ed esterni rendono questo appartamento la scelta perfetta per una vacanza rilassante e piacevole.",
    hostDescription:
      "Antonio è un host cordiale e professionale, sempre a disposizione dei suoi ospiti. Si impegna a far trascorrere ogni soggiorno in modo piacevole e senza pensieri, con comunicazione rapida e chiara. Condivide volentieri consigli locali e aiuta per tutto ciò di cui avete bisogno, così vi sentirete benvenuti e rilassati fin dal vostro arrivo.",
    locationDescription:
      "L'appartamento si trova nel tranquillo e piacevole quartiere di Arbanasi, ideale per un soggiorno rilassante vicino al mare 🌊. Il vantaggio speciale della posizione è che mare e spiaggia sono a soli 2 minuti a piedi 🏖️, perfetti per una nuotata al mattino e passeggiate serali sul lungomare. Nelle vicinanze si trovano le spiagge di Kolovare e Karma, mentre il centro storico di Zadar è a circa 20 minuti di piacevole passeggiata 🚶‍♂️. Lì potete visitare gli Organi marini e il Saluto al Sole 🌅 e godervi l'offerta gastronomica ☕🍽️. Negozi e panetterie sono nelle immediate vicinanze 🛒, e la fermata dell'autobus si trova proprio davanti all'appartamento 🚌, per collegamenti semplici e rapidi con il resto della città. Arbanasi è noto per un ambiente tranquillo e sicuro, ideale per famiglie, coppie e chiunque desideri una vacanza rilassata a due passi da tutti i servizi ✨.",
    contact: propertyData.contact,
    priceRanges: [
      { label: "Pre-stagione", period: "1. 6. – 15. 6.", pricePerNight: 150, currency: "EUR" },
      { label: "Inizio stagione", period: "15. 6. – 15. 7.", pricePerNight: 200, currency: "EUR" },
      {
        label: "Alta stagione",
        period: "15. 7. – 31. 8.",
        pricePerNight: 250,
        currency: "EUR",
        highlight: true,
      },
      { label: "Inizio autunno", period: "1. 9. – 15. 9.", pricePerNight: 200, currency: "EUR" },
      { label: "Autunno", period: "16. 9. – 30. 9.", pricePerNight: 180, currency: "EUR" },
      { label: "Fine stagione", period: "1. 10. – 15. 10.", pricePerNight: 150, currency: "EUR" },
    ],
  },
  amenities: {
    popular: [
      { label: "Parcheggio gratuito", icon: "parking" },
      { label: "WiFi gratuito", icon: "wifi" },
      { label: "Appartamento per famiglie", icon: "family" },
      { label: "Appartamento per non fumatori", icon: "nosmoke" },
      { label: "Terrazza", icon: "terrace" },
      { label: "Giardino e cortile", icon: "garden" },
      { label: "Aria condizionata", icon: "ac" },
    ],
    columns: [
      [
        {
          title: "Ottimo per il vostro soggiorno",
          icon: "star",
          items: [
            "Parcheggio",
            "Bagno privato",
            "WiFi gratuito",
            "Aria condizionata",
            "TV",
            "Appartamento per famiglie",
            "Terrazza",
            "Cortile privato",
            "Lavatrice",
            "Cucina completamente attrezzata",
          ],
        },
        {
          title: "Parcheggio",
          icon: "parking",
          intro:
            "Parcheggio privato gratuito disponibile nella struttura — due posti auto per gli ospiti.",
          items: [],
        },
        {
          title: "Internet",
          icon: "wifi",
          intro: "L'accesso wireless a Internet è disponibile in tutta la struttura ed è gratuito.",
          items: [],
        },
        {
          title: "Cucina",
          icon: "kitchen",
          items: [
            "Sala da pranzo",
            "Tavolo da pranzo",
            "Macchina da caffè",
            "Tostapane",
            "Fornelli",
            "Forno",
            "Utensili da cucina",
            "Bollitore",
            "Lavatrice",
            "Lavastoviglie",
            "Microonde",
            "Frigorifero",
          ],
        },
        {
          title: "Camera da letto",
          icon: "bed",
          items: [
            "Due camere da letto",
            "Letti matrimoniali",
            "Armadio o guardaroba",
            "Lenzuola e asciugamani",
          ],
        },
      ],
      [
        {
          title: "Bagno",
          icon: "bath",
          items: [
            "Carta igienica",
            "Vasca o doccia",
            "Bagno privato",
            "WC",
            "Set di cortesia gratuito",
            "Doccia",
          ],
        },
        {
          title: "Soggiorno",
          icon: "living",
          items: ["Zona pranzo", "Divano", "Sedute", "Ampio e luminoso soggiorno"],
        },
        {
          title: "Media e tecnologia",
          icon: "tv",
          items: ["TV a schermo piatto", "TV"],
        },
        {
          title: "Servizi in camera",
          icon: "room",
          items: [
            "Presa vicino al letto",
            "Asciugabiancheria",
            "Parquet o pavimento in legno",
            "Piastrelle / pavimento in marmo",
            "Ferro e asse da stiro",
          ],
        },
        {
          title: "Accessibilità",
          icon: "access",
          items: ["L'intera unità si trova al piano terra"],
        },
        {
          title: "Cortile",
          icon: "outdoor",
          items: [
            "Arredi da esterno",
            "Zona pranzo all'aperto",
            "Pergola",
            "Lettini prendisole",
            "Terrazza",
            "Giardino",
            "Cortile privato (100 m²)",
          ],
        },
      ],
      [
        {
          title: "Wellness",
          icon: "wellness",
          items: ["Lettini prendisole"],
        },
        {
          title: "Cibo e bevande",
          icon: "food",
          items: ["Macchina per caffè / tè", "Zona pranzo all'aperto"],
        },
        {
          title: "Cortile e vista",
          icon: "view",
          items: ["Vista sul cortile", "Vista sul giardino"],
        },
        {
          title: "Servizi",
          icon: "reception",
          items: ["Check-in e check-out privati", "Comunicazione rapida con l'host"],
        },
        {
          title: "Varie",
          icon: "misc",
          items: [
            "Aria condizionata",
            "Appartamento per non fumatori",
            "Riscaldamento",
            "Appartamento per famiglie",
          ],
        },
        {
          title: "Lingue",
          icon: "lang",
          items: ["Croato", "Inglese", "Italiano"],
        },
      ],
    ],
  },
  surroundings: {
    disclaimer:
      "Sono mostrate le distanze stimate più brevi a piedi o in auto; le distanze effettive possono variare.",
    columns: [
      [
        {
          title: "Attrazioni più popolari",
          icon: "attractions",
          items: [
            { name: "Porta cittadina di Zadar", distance: "2,2 km" },
            { name: "Torre del Capitano", distance: "2,3 km" },
            { name: "Architettura dei giardini bastioni", distance: "2,4 km" },
            { name: "Basilica di San Donato", distance: "2,5 km" },
            { name: "Cattedrale di San Anastasio", distance: "2,6 km" },
            { name: "Museo del vetro antico", distance: "2,6 km" },
            { name: "Saluto al Sole", distance: "2,7 km" },
            { name: "Museo d'arte sacra", distance: "2,7 km" },
            { name: "Museo archeologico di Zadar", distance: "2,7 km" },
            { name: "Parco della regina Elena", distance: "2,8 km" },
          ],
        },
      ],
      [
        {
          title: "Ristoranti e caffè",
          icon: "restaurant",
          items: [
            { name: "Ristorante • Kuzina", distance: "1,2 km" },
            { name: "Caffè • Popaj", distance: "1,4 km" },
            { name: "Caffè • Mokambo", distance: "1,8 km" },
          ],
        },
        {
          title: "Spiagge nelle vicinanze",
          icon: "beach",
          items: [
            { name: "Spiaggia Podbrig", distance: "300 m" },
            { name: "Spiaggia Kolovare", distance: "2,1 km" },
            { name: "Spiaggia Maestral", distance: "2,1 km" },
            { name: "Spiaggia Poluotok", distance: "2,5 km" },
            { name: "Spiaggia Komuna", distance: "2,7 km" },
          ],
        },
      ],
      [
        {
          title: "Trasporto pubblico",
          icon: "transport",
          items: [
            { name: "Autobus • Davanti all'appartamento", distance: "50 m" },
            { name: "Treno • Zadar", distance: "2,2 km" },
            { name: "Autobus • Stazione degli autobus di Zadar", distance: "2,7 km" },
            { name: "Traghetto • Gaženica", distance: "4,8 km" },
            { name: "Traghetto • Preko", distance: "25 km" },
          ],
        },
        {
          title: "Aeroporti più vicini",
          icon: "airport",
          items: [{ name: "Aeroporto di Zadar", distance: "12 km" }],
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
        main: "Dalle 15:00 alle 23:00",
        note: "Vi preghiamo di informare la struttura in anticipo sull'orario di arrivo.",
      },
      {
        id: "checkout",
        type: "simple",
        icon: "checkout",
        label: "Check-out",
        main: "Dalle 00:00 alle 10:00",
      },
      {
        id: "cancellation",
        type: "simple",
        icon: "info",
        label: "Cancellazione / pagamento anticipato",
        main: "Le politiche di cancellazione e pagamento anticipato variano in base al tipo di alloggio. ",
        link: { text: "Inserisci le date del soggiorno", href: "#kontakt" },
        mainSuffix: " e concorda le condizioni direttamente con l'host.",
      },
      {
        id: "children",
        type: "children",
        icon: "children",
        label: "Bambini e letti",
      },
      {
        id: "age",
        type: "simple",
        icon: "age",
        label: "Nessun limite di età",
        main: "Non c'è limite di età per il check-in",
      },
      {
        id: "smoking",
        type: "simple",
        icon: "smoking",
        label: "Per fumatori",
        main: "Vietato fumare.",
      },
      {
        id: "party",
        type: "simple",
        icon: "party",
        label: "Feste",
        main: "Le feste non sono consentite.",
      },
      {
        id: "pets",
        type: "simple",
        icon: "pets",
        label: "Animali domestici",
        main: "Gli animali domestici non sono ammessi.",
      },
    ],
    children: {
      stayTitle: "Regole per il soggiorno dei bambini",
      stayText1: "Nella struttura possono soggiornare bambini di tutte le età.",
      stayText2:
        "Per prezzi e capacità precisi, indicate nella richiesta di prenotazione il numero di bambini che viaggiano con voi e la loro età.",
      bedsTitle: "Regole su culle e letti aggiuntivi",
      ageRange: "0 – 3 anni",
      cotLabel: "Culla su richiesta",
      cotFree: "Gratuita",
      bedsNote1:
        "Il numero di culle consentite dipende dalla disponibilità. Per maggiori informazioni contattate l'host tramite la sezione contatti su questa pagina.",
      bedsNote2: "In questa struttura non sono disponibili letti aggiuntivi.",
      bedsNote3: "Tutte le culle sono soggette a disponibilità.",
    },
  },
};
