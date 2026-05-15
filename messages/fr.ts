import { buildHeroHighlights } from "@/data/heroHighlights";
import { propertyData } from "@/data/property";
import type { Messages } from "./types";

export const fr: Messages = {
  ui: {
    countrySuffix: "Croatie",
    sendInquiry: "Envoyer une demande",
    callUs: "Nous appeler",
    gallery: "Galerie",
    galleryOpen: "Ouvrir la galerie",
    galleryMorePhotos: "photos",
    galleryClickAll: "Cliquez pour toutes les photos",
    galleryClose: "Fermer",
    galleryPhotoAlt: "Photo de l'appartement",
    about: "L'appartement",
    host: "Hôte",
    pricing: "Tarifs",
    amenitiesTitle: "Équipements",
    location: "Emplacement",
    surroundingsTitle: "Environs",
    showMap: "Afficher sur la carte",
    mapAriaLabel: "Carte de l'emplacement de l'appartement",
    houseRulesTitle: "Règlement intérieur",
    contactTitle: "Contact et réservation",
    contactText:
      "Pour la disponibilité, le prix exact et la réservation, contactez directement l'hôte — sans commission d'intermédiaire.",
    phone: "Téléphone",
    email: "E-mail",
    pricingIntro:
      "Les prix sont par nuit pour l'appartement entier. Pour une offre précise et la disponibilité à vos dates, envoyez une demande.",
    pricingFrom: "À partir de",
    pricingPerNight: "/ nuit",
    pricingSeason: "Saison",
    pricingPeriod: "Période",
    pricingPricePerNight: "Prix / nuit",
    pricingMostPopular: "Période la plus demandée",
    pricingMostPopularPeriod: "Haute saison",
    pricingDisclaimer:
      "Les prix sont indicatifs. L'offre finale dépend de la date, du nombre de voyageurs et de la durée du séjour.",
    pricingHighlightBadge: "Très demandé",
    pricingSeasonNote:
      "Les prix s'appliquent pour la saison {year}, jusqu'à {peak} € en haute saison. Le prix final est confirmé lors de la réservation.",
    pricingInquiry: "Demande de réservation",
    amenitiesPopular: "Équipements les plus populaires",
    amenitiesPropertyTitle: "Équipements de Didova Kuća",
    galleryEmpty: "L'image s'affichera ici",
    galleryCount: "Galerie · {count} photos",
    mailtoSubject: "Demande pour Didova Kuća – Zadar",
    mailtoBody:
      "Bonjour,\n\nJe suis intéressé(e) par la disponibilité de l'appartement Didova Kuća pour les dates suivantes :\n\nArrivée : \nDépart : \nNombre de voyageurs : \n\nMerci !",
    languageSelect: "Choisir la langue",
    heroHighlights: buildHeroHighlights({
      entireProperty: "Logement entier pour vous",
      size: "120 m² de superficie",
      kitchen: "cuisine",
      garden: "jardin",
      washingMachine: "lave-linge",
      wifi: "WiFi gratuit",
      terrace: "terrasse",
      parking: "parking gratuit",
      ac: "climatisation",
      bathroom: "salle de bain privée",
    }),
  },
  property: {
    name: "Didova Kuća Arbanasi Zadar",
    brandName: propertyData.brandName,
    locationLine: propertyData.locationLine,
    city: "Zadar",
    address: propertyData.address,
    tagline:
      "Didova Kuća propose un hébergement avec vue sur le jardin, une terrasse et une cour pavée, à environ 27 km de la marina de Kornati. L'établissement se trouve à 2 minutes à pied de la plage Podbrig et dispose d'un jardin et d'un parking privé gratuit.\n\nCet appartement climatisé comprend plusieurs chambres (2), un salon, une cuisine entièrement équipée avec réfrigérateur et machine à café, ainsi qu'une salle de bain (1) avec douche et articles de toilette gratuits. Une télévision à écran plat est disponible.",
    description:
      "Ce spacieux appartement de 120 m² est idéal pour les familles ou les groupes d'amis à la recherche de confort et d'intimité. Il comprend deux chambres avec lits doubles, une cuisine entièrement équipée, un grand salon lumineux et une salle à manger spacieuse. Une salle de bain/WC moderne est également à disposition. L'atout particulier de l'appartement est une cour privée de 100 m² 🌿 offrant une intimité totale et un espace pour se détendre. Dans la cour se trouvent une pergola avec espace repas extérieur 🍽️, idéal pour le petit-déjeuner ou le dîner en plein air, ainsi que des transats ☀️ pour un repos complet. Deux places de parking privées 🚗🚗 sont également mises à disposition des hôtes, pour un séjour encore plus pratique. Le jardin et l'espace généreux à l'intérieur comme à l'extérieur font de cet appartement le choix parfait pour des vacances détendues et agréables.",
    hostDescription:
      "Antonio est un hôte accueillant et professionnel, toujours à la disposition de ses invités. Il s'engage à ce que chaque séjour se déroule agréablement et sans souci, avec une communication rapide et claire. Il partage volontiers des recommandations locales et aide pour tout ce dont vous avez besoin afin que vous vous sentiez les bienvenus et détendus dès votre arrivée.",
    locationDescription:
      "L'appartement est situé dans le quartier calme et agréable d'Arbanasi, idéal pour un séjour relaxant près de la mer 🌊. L'avantage particulier de l'emplacement est que la mer et la plage ne sont qu'à 2 minutes à pied 🏖️, parfait pour une baignade matinale et des promenades en soirée au bord de l'eau. Les plages de Kolovare et Karma sont à proximité, tandis que le centre historique de Zadar est à environ 20 minutes de marche tranquille 🚶‍♂️. Vous pourrez y visiter les Orgues marines et le Salut au Soleil 🌅 et profiter de l'offre gastronomique ☕🍽️. Les commerces et boulangeries sont tout près 🛒, et l'arrêt de bus se trouve juste devant l'appartement 🚌, pour des liaisons simples et rapides avec le reste de la ville. Arbanasi est réputé pour son environnement calme et sûr, idéal pour les familles, les couples et tous ceux qui souhaitent des vacances détendues à proximité de tous les services ✨.",
    contact: propertyData.contact,
    priceRanges: [
      { label: "Pré-saison", period: "1. 6. – 15. 6.", pricePerNight: 150, currency: "EUR" },
      { label: "Début de saison", period: "15. 6. – 15. 7.", pricePerNight: 200, currency: "EUR" },
      {
        label: "Haute saison",
        period: "15. 7. – 31. 8.",
        pricePerNight: 250,
        currency: "EUR",
        highlight: true,
      },
      { label: "Début d'automne", period: "1. 9. – 15. 9.", pricePerNight: 200, currency: "EUR" },
      { label: "Automne", period: "16. 9. – 30. 9.", pricePerNight: 180, currency: "EUR" },
      { label: "Fin de saison", period: "1. 10. – 15. 10.", pricePerNight: 150, currency: "EUR" },
    ],
  },
  amenities: {
    popular: [
      { label: "Parking gratuit", icon: "parking" },
      { label: "WiFi gratuit", icon: "wifi" },
      { label: "Appartement familial", icon: "family" },
      { label: "Appartement non-fumeurs", icon: "nosmoke" },
      { label: "Terrasse", icon: "terrace" },
      { label: "Jardin et cour", icon: "garden" },
      { label: "Climatisation", icon: "ac" },
    ],
    columns: [
      [
        {
          title: "Idéal pour votre séjour",
          icon: "star",
          items: [
            "Parking",
            "Salle de bain privée",
            "WiFi gratuit",
            "Climatisation",
            "TV",
            "Appartement familial",
            "Terrasse",
            "Cour privée",
            "Machine à laver",
            "Cuisine entièrement équipée",
          ],
        },
        {
          title: "Parking",
          icon: "parking",
          intro:
            "Un parking privé gratuit est disponible sur place — deux places pour les hôtes.",
          items: [],
        },
        {
          title: "Internet",
          icon: "wifi",
          intro: "L'accès Internet sans fil est disponible dans tout l'établissement et est gratuit.",
          items: [],
        },
        {
          title: "Cuisine",
          icon: "kitchen",
          items: [
            "Salle à manger",
            "Table à manger",
            "Machine à café",
            "Grille-pain",
            "Plaques de cuisson",
            "Four",
            "Ustensiles de cuisine",
            "Bouilloire",
            "Machine à laver",
            "Lave-vaisselle",
            "Micro-ondes",
            "Réfrigérateur",
          ],
        },
        {
          title: "Chambre",
          icon: "bed",
          items: [
            "Deux chambres",
            "Lits doubles",
            "Armoire ou penderie",
            "Draps et serviettes",
          ],
        },
      ],
      [
        {
          title: "Salle de bain",
          icon: "bath",
          items: [
            "Papier toilette",
            "Baignoire ou douche",
            "Salle de bain privée",
            "WC",
            "Articles de toilette gratuits",
            "Douche",
          ],
        },
        {
          title: "Salon",
          icon: "living",
          items: ["Coin repas", "Canapé", "Sièges", "Grand salon lumineux"],
        },
        {
          title: "Médias et technologie",
          icon: "tv",
          items: ["TV écran plat", "TV"],
        },
        {
          title: "Équipements de la chambre",
          icon: "room",
          items: [
            "Prise près du lit",
            "Étendoir à linge",
            "Parquet ou sol en bois",
            "Carrelage / sol en marbre",
            "Fer et planche à repasser",
          ],
        },
        {
          title: "Accessibilité",
          icon: "access",
          items: ["L'unité entière est située au rez-de-chaussée"],
        },
        {
          title: "Cour",
          icon: "outdoor",
          items: [
            "Mobilier d'extérieur",
            "Espace repas en plein air",
            "Pergola",
            "Transats",
            "Terrasse",
            "Jardin",
            "Cour privée (100 m²)",
          ],
        },
      ],
      [
        {
          title: "Bien-être",
          icon: "wellness",
          items: ["Transats"],
        },
        {
          title: "Restauration",
          icon: "food",
          items: ["Machine à café / thé", "Espace repas extérieur"],
        },
        {
          title: "Cour et vue",
          icon: "view",
          items: ["Vue sur la cour", "Vue sur le jardin"],
        },
        {
          title: "Services",
          icon: "reception",
          items: ["Enregistrement et départ privés", "Communication rapide avec l'hôte"],
        },
        {
          title: "Divers",
          icon: "misc",
          items: [
            "Climatisation",
            "Appartement non-fumeurs",
            "Chauffage",
            "Appartement familial",
          ],
        },
        {
          title: "Langues",
          icon: "lang",
          items: ["Croate", "Anglais", "Italien"],
        },
      ],
    ],
  },
  surroundings: {
    disclaimer:
      "Les distances affichées sont les estimations les plus courtes à pied ou en voiture ; les distances réelles peuvent varier.",
    columns: [
      [
        {
          title: "Attractions les plus populaires",
          icon: "attractions",
          items: [
            { name: "Porte de la ville de Zadar", distance: "2,2 km" },
            { name: "Tour du Capitaine", distance: "2,3 km" },
            { name: "Architecture des jardins des bastions", distance: "2,4 km" },
            { name: "Basilique Saint-Donat", distance: "2,5 km" },
            { name: "Cathédrale Saint-Anastase", distance: "2,6 km" },
            { name: "Musée du verre antique", distance: "2,6 km" },
            { name: "Salut au Soleil", distance: "2,7 km" },
            { name: "Musée d'art sacré", distance: "2,7 km" },
            { name: "Musée archéologique de Zadar", distance: "2,7 km" },
            { name: "Parc de la reine Hélène", distance: "2,8 km" },
          ],
        },
      ],
      [
        {
          title: "Restaurants et cafés",
          icon: "restaurant",
          items: [
            { name: "Restaurant • Kuzina", distance: "1,2 km" },
            { name: "Café • Popaj", distance: "1,4 km" },
            { name: "Café • Mokambo", distance: "1,8 km" },
          ],
        },
        {
          title: "Plages à proximité",
          icon: "beach",
          items: [
            { name: "Plage Podbrig", distance: "300 m" },
            { name: "Plage Kolovare", distance: "2,1 km" },
            { name: "Plage Maestral", distance: "2,1 km" },
            { name: "Plage Poluotok", distance: "2,5 km" },
            { name: "Plage Komuna", distance: "2,7 km" },
          ],
        },
      ],
      [
        {
          title: "Transports en commun",
          icon: "transport",
          items: [
            { name: "Bus • Devant l'appartement", distance: "50 m" },
            { name: "Train • Zadar", distance: "2,2 km" },
            { name: "Bus • Gare routière de Zadar", distance: "2,7 km" },
            { name: "Ferry • Gaženica", distance: "4,8 km" },
            { name: "Ferry • Preko", distance: "25 km" },
          ],
        },
        {
          title: "Aéroports les plus proches",
          icon: "airport",
          items: [{ name: "Aéroport de Zadar", distance: "12 km" }],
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
        label: "Arrivée",
        main: "De 15:00 à 23:00",
        note: "Veuillez informer l'établissement à l'avance de votre heure d'arrivée.",
      },
      {
        id: "checkout",
        type: "simple",
        icon: "checkout",
        label: "Départ",
        main: "De 00:00 à 10:00",
      },
      {
        id: "cancellation",
        type: "simple",
        icon: "info",
        label: "Annulation / paiement anticipé",
        main: "Les politiques d'annulation et de paiement anticipé varient selon le type d'hébergement. ",
        link: { text: "Saisissez vos dates de séjour", href: "#kontakt" },
        mainSuffix: " et convenez des conditions directement avec l'hôte.",
      },
      {
        id: "children",
        type: "children",
        icon: "children",
        label: "Enfants et lits",
      },
      {
        id: "age",
        type: "simple",
        icon: "age",
        label: "Sans limite d'âge",
        main: "Il n'y a pas de limite d'âge pour l'enregistrement",
      },
      {
        id: "smoking",
        type: "simple",
        icon: "smoking",
        label: "Fumeurs",
        main: "Il est interdit de fumer.",
      },
      {
        id: "party",
        type: "simple",
        icon: "party",
        label: "Fêtes",
        main: "Les fêtes ne sont pas autorisées.",
      },
      {
        id: "pets",
        type: "simple",
        icon: "pets",
        label: "Animaux domestiques",
        main: "Les animaux domestiques ne sont pas admis.",
      },
    ],
    children: {
      stayTitle: "Règles pour le séjour des enfants",
      stayText1: "Des enfants de tous âges peuvent séjourner dans l'établissement.",
      stayText2:
        "Pour des tarifs et une capacité précis, indiquez dans votre demande de réservation le nombre d'enfants qui voyagent avec vous et leur âge.",
      bedsTitle: "Règles concernant les lits bébé et lits supplémentaires",
      ageRange: "0 – 3 ans",
      cotLabel: "Lit bébé sur demande",
      cotFree: "Gratuit",
      bedsNote1:
        "Le nombre de lits bébé autorisés dépend de la disponibilité. Pour plus d'informations, contactez l'hôte via la section contact de cette page.",
      bedsNote2: "Aucun lit supplémentaire n'est disponible dans cet établissement.",
      bedsNote3: "Tous les lits bébé sont soumis à disponibilité.",
    },
  },
};
