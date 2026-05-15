import { buildHeroHighlights } from "@/data/heroHighlights";
import { propertyData } from "@/data/property";
import type { Messages } from "./types";

export const es: Messages = {
  ui: {
    countrySuffix: "Croacia",
    sendInquiry: "Enviar consulta",
    callUs: "Llámanos",
    gallery: "Galería",
    galleryOpen: "Abrir galería",
    galleryMorePhotos: "fotos",
    galleryClickAll: "Haz clic para ver todas las fotos",
    galleryClose: "Cerrar",
    galleryPhotoAlt: "Foto del apartamento",
    about: "El apartamento",
    host: "Anfitrión",
    pricing: "Tarifas",
    amenitiesTitle: "Servicios",
    location: "Ubicación",
    surroundingsTitle: "Alrededores",
    showMap: "Mostrar en el mapa",
    mapAriaLabel: "Mapa con la ubicación del apartamento",
    houseRulesTitle: "Normas de la casa",
    contactTitle: "Contacto y reserva",
    contactText:
      "Para disponibilidad, precio exacto y reserva, contacte directamente con el anfitrión — sin comisión de intermediarios.",
    phone: "Teléfono",
    email: "Correo electrónico",
    pricingIntro:
      "Los precios son por noche para todo el apartamento. Para una oferta exacta y disponibilidad en sus fechas, envíe una consulta.",
    pricingFrom: "Desde",
    pricingPerNight: "/ noche",
    pricingSeason: "Temporada",
    pricingPeriod: "Período",
    pricingPricePerNight: "Precio / noche",
    pricingMostPopular: "Período más solicitado",
    pricingMostPopularPeriod: "Temporada alta",
    pricingDisclaimer:
      "Los precios son orientativos. La oferta final depende de la fecha, el número de huéspedes y la duración de la estancia.",
    pricingHighlightBadge: "Más demandado",
    pricingSeasonNote:
      "Los precios aplican para la temporada {year}, hasta {peak} € en temporada alta. El precio final se confirma al reservar.",
    pricingInquiry: "Consulta de reserva",
    amenitiesPopular: "Servicios más populares",
    amenitiesPropertyTitle: "Servicios de Didova Kuća",
    galleryEmpty: "La imagen aparecerá aquí",
    galleryCount: "Galería · {count} fotos",
    mailtoSubject: "Consulta para Didova Kuća – Zadar",
    mailtoBody:
      "Hola,\n\nMe interesa la disponibilidad del apartamento Didova Kuća para las siguientes fechas:\n\nLlegada: \nSalida: \nNúmero de huéspedes: \n\n¡Gracias!",
    languageSelect: "Seleccionar idioma",
    heroHighlights: buildHeroHighlights({
      entireProperty: "Todo el alojamiento es suyo",
      size: "120 m² de tamaño",
      kitchen: "cocina",
      garden: "jardín",
      washingMachine: "lavadora",
      wifi: "WiFi gratis",
      terrace: "terraza",
      parking: "aparcamiento gratuito",
      ac: "aire acondicionado",
      bathroom: "baño privado",
    }),
  },
  property: {
    name: "Didova Kuća Arbanasi Zadar",
    brandName: propertyData.brandName,
    locationLine: propertyData.locationLine,
    city: "Zadar",
    address: propertyData.address,
    tagline:
      "Didova Kuća ofrece alojamiento con vistas al jardín, terraza y zona de patio pavimentado, a unos 27 km del puerto deportivo de Kornati. El alojamiento está a 2 minutos a pie de la playa Podbrig y cuenta con jardín y aparcamiento privado gratuito.\n\nEste apartamento con aire acondicionado dispone de varios dormitorios (2), salón, cocina totalmente equipada con nevera y cafetera, y un baño (1) con ducha y artículos de aseo gratuitos. Hay TV de pantalla plana.",
    description:
      "Este amplio apartamento de 120 m² es ideal para familias o grupos de amigos que buscan comodidad y privacidad. Consta de dos dormitorios con camas dobles, una cocina totalmente equipada, un salón amplio y luminoso y un comedor espacioso. También dispone de un baño/WC moderno. La ventaja especial del apartamento es un patio privado de 100 m² 🌿 que ofrece total intimidad y espacio para relajarse. En el patio hay una pérgola con zona de comedor exterior 🍽️, ideal para desayunar o cenar al aire libre, así como tumbonas ☀️ para un descanso completo. Los huéspedes disponen además de dos plazas de aparcamiento privadas 🚗🚗, lo que hace la estancia aún más práctica. El jardín y la amplitud del interior y exterior hacen de este apartamento la elección perfecta para unas vacaciones relajadas y agradables.",
    hostDescription:
      "Antonio es un anfitrión amable y profesional, siempre a disposición de sus huéspedes. Se compromete a que cada estancia transcurra de forma agradable y sin preocupaciones, con comunicación rápida y clara. Comparte con gusto recomendaciones locales y ayuda con todo lo que necesiten para que se sientan bienvenidos y relajados desde su llegada.",
    locationDescription:
      "El apartamento está situado en el tranquilo y agradable barrio de Arbanasi, ideal para una estancia relajante junto al mar 🌊. La ventaja especial de la ubicación es que el mar y la playa están a solo 2 minutos a pie 🏖️, perfectos para un baño matutino y paseos nocturnos por el paseo marítimo. Cerca se encuentran las playas de Kolovare y Karma, mientras que el casco histórico de Zadar está a unos 20 minutos de paseo tranquilo 🚶‍♂️. Allí puede visitar los Órganos marinos y el Saludo al Sol 🌅 y disfrutar de la oferta gastronómica ☕🍽️. Tiendas y panaderías están en las inmediaciones 🛒, y la parada de autobús se encuentra justo delante del apartamento 🚌, lo que permite conexiones sencillas y rápidas con el resto de la ciudad. Arbanasi es conocido por su entorno tranquilo y seguro, ideal para familias, parejas y quienes deseen unas vacaciones relajadas cerca de todos los servicios ✨.",
    contact: propertyData.contact,
    priceRanges: [
      { label: "Pre-temporada", period: "1. 6. – 15. 6.", pricePerNight: 150, currency: "EUR" },
      { label: "Inicio de temporada", period: "15. 6. – 15. 7.", pricePerNight: 200, currency: "EUR" },
      {
        label: "Temporada alta",
        period: "15. 7. – 31. 8.",
        pricePerNight: 250,
        currency: "EUR",
        highlight: true,
      },
      { label: "Inicio de otoño", period: "1. 9. – 15. 9.", pricePerNight: 200, currency: "EUR" },
      { label: "Otoño", period: "16. 9. – 30. 9.", pricePerNight: 180, currency: "EUR" },
      { label: "Final de temporada", period: "1. 10. – 15. 10.", pricePerNight: 150, currency: "EUR" },
    ],
  },
  amenities: {
    popular: [
      { label: "Aparcamiento gratuito", icon: "parking" },
      { label: "WiFi gratuito", icon: "wifi" },
      { label: "Apartamento familiar", icon: "family" },
      { label: "Apartamento para no fumadores", icon: "nosmoke" },
      { label: "Terraza", icon: "terrace" },
      { label: "Jardín y patio", icon: "garden" },
      { label: "Aire acondicionado", icon: "ac" },
    ],
    columns: [
      [
        {
          title: "Ideal para su estancia",
          icon: "star",
          items: [
            "Aparcamiento",
            "Baño privado",
            "WiFi gratuito",
            "Aire acondicionado",
            "TV",
            "Apartamento familiar",
            "Terraza",
            "Patio privado",
            "Lavadora",
            "Cocina totalmente equipada",
          ],
        },
        {
          title: "Aparcamiento",
          icon: "parking",
          intro:
            "Hay aparcamiento privado gratuito en el establecimiento — dos plazas para los huéspedes.",
          items: [],
        },
        {
          title: "Internet",
          icon: "wifi",
          intro: "Hay acceso inalámbrico a Internet en todo el establecimiento y es gratuito.",
          items: [],
        },
        {
          title: "Cocina",
          icon: "kitchen",
          items: [
            "Comedor",
            "Mesa de comedor",
            "Cafetera",
            "Tostadora",
            "Placa de cocina",
            "Horno",
            "Utensilios de cocina",
            "Hervidor de agua",
            "Lavadora",
            "Lavavajillas",
            "Microondas",
            "Nevera",
          ],
        },
        {
          title: "Dormitorio",
          icon: "bed",
          items: [
            "Dos dormitorios",
            "Camas dobles",
            "Armario o ropero",
            "Ropa de cama y toallas",
          ],
        },
      ],
      [
        {
          title: "Baño",
          icon: "bath",
          items: [
            "Papel higiénico",
            "Bañera o ducha",
            "Baño privado",
            "WC",
            "Artículos de aseo gratuitos",
            "Ducha",
          ],
        },
        {
          title: "Salón",
          icon: "living",
          items: ["Zona de comedor", "Sofá", "Asientos", "Salón amplio y luminoso"],
        },
        {
          title: "Medios y tecnología",
          icon: "tv",
          items: ["TV de pantalla plana", "TV"],
        },
        {
          title: "Servicios de la habitación",
          icon: "room",
          items: [
            "Enchufe cerca de la cama",
            "Tendedero",
            "Parquet o suelo de madera",
            "Baldosas / suelo de mármol",
            "Plancha y tabla de planchar",
          ],
        },
        {
          title: "Accesibilidad",
          icon: "access",
          items: ["Toda la unidad está en la planta baja"],
        },
        {
          title: "Patio",
          icon: "outdoor",
          items: [
            "Mobiliario de exterior",
            "Zona de comedor al aire libre",
            "Pérgola",
            "Tumbonas",
            "Terraza",
            "Jardín",
            "Patio privado (100 m²)",
          ],
        },
      ],
      [
        {
          title: "Bienestar",
          icon: "wellness",
          items: ["Tumbonas"],
        },
        {
          title: "Comida y bebida",
          icon: "food",
          items: ["Cafetera / té", "Zona de comedor exterior"],
        },
        {
          title: "Patio y vistas",
          icon: "view",
          items: ["Vista al patio", "Vista al jardín"],
        },
        {
          title: "Servicios",
          icon: "reception",
          items: ["Registro de entrada y salida privados", "Comunicación rápida con el anfitrión"],
        },
        {
          title: "Varios",
          icon: "misc",
          items: [
            "Aire acondicionado",
            "Apartamento para no fumadores",
            "Calefacción",
            "Apartamento familiar",
          ],
        },
        {
          title: "Idiomas",
          icon: "lang",
          items: ["Croata", "Inglés", "Italiano"],
        },
      ],
    ],
  },
  surroundings: {
    disclaimer:
      "Se muestran las distancias estimadas más cortas a pie o en coche; las distancias reales pueden variar.",
    columns: [
      [
        {
          title: "Atracciones más populares",
          icon: "attractions",
          items: [
            { name: "Puerta de la ciudad de Zadar", distance: "2,2 km" },
            { name: "Torre del Capitán", distance: "2,3 km" },
            { name: "Arquitectura de jardines de los bastiones", distance: "2,4 km" },
            { name: "Basílica de San Donato", distance: "2,5 km" },
            { name: "Catedral de San Anastasio", distance: "2,6 km" },
            { name: "Museo del vidrio antiguo", distance: "2,6 km" },
            { name: "Saludo al Sol", distance: "2,7 km" },
            { name: "Museo de arte sacro", distance: "2,7 km" },
            { name: "Museo arqueológico de Zadar", distance: "2,7 km" },
            { name: "Parque de la reina Helena", distance: "2,8 km" },
          ],
        },
      ],
      [
        {
          title: "Restaurantes y cafeterías",
          icon: "restaurant",
          items: [
            { name: "Restaurante • Kuzina", distance: "1,2 km" },
            { name: "Cafetería • Popaj", distance: "1,4 km" },
            { name: "Cafetería • Mokambo", distance: "1,8 km" },
          ],
        },
        {
          title: "Playas cercanas",
          icon: "beach",
          items: [
            { name: "Playa Podbrig", distance: "300 m" },
            { name: "Playa Kolovare", distance: "2,1 km" },
            { name: "Playa Maestral", distance: "2,1 km" },
            { name: "Playa Poluotok", distance: "2,5 km" },
            { name: "Playa Komuna", distance: "2,7 km" },
          ],
        },
      ],
      [
        {
          title: "Transporte público",
          icon: "transport",
          items: [
            { name: "Autobús • Delante del apartamento", distance: "50 m" },
            { name: "Tren • Zadar", distance: "2,2 km" },
            { name: "Autobús • Estación de autobuses de Zadar", distance: "2,7 km" },
            { name: "Ferry • Gaženica", distance: "4,8 km" },
            { name: "Ferry • Preko", distance: "25 km" },
          ],
        },
        {
          title: "Aeropuertos más cercanos",
          icon: "airport",
          items: [{ name: "Aeropuerto de Zadar", distance: "12 km" }],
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
        label: "Entrada",
        main: "De 15:00 a 23:00",
        note: "Por favor, informe al establecimiento con antelación de su hora de llegada.",
      },
      {
        id: "checkout",
        type: "simple",
        icon: "checkout",
        label: "Salida",
        main: "De 00:00 a 10:00",
      },
      {
        id: "cancellation",
        type: "simple",
        icon: "info",
        label: "Cancelación / pago por adelantado",
        main: "Las políticas de cancelación y pago por adelantado varían según el tipo de alojamiento. ",
        link: { text: "Introduzca las fechas de estancia", href: "#kontakt" },
        mainSuffix: " y acuerde las condiciones directamente con el anfitrión.",
      },
      {
        id: "children",
        type: "children",
        icon: "children",
        label: "Niños y camas",
      },
      {
        id: "age",
        type: "simple",
        icon: "age",
        label: "Sin límite de edad",
        main: "No hay límite de edad para el registro de entrada",
      },
      {
        id: "smoking",
        type: "simple",
        icon: "smoking",
        label: "Fumadores",
        main: "No está permitido fumar.",
      },
      {
        id: "party",
        type: "simple",
        icon: "party",
        label: "Fiestas",
        main: "No se permiten fiestas.",
      },
      {
        id: "pets",
        type: "simple",
        icon: "pets",
        label: "Mascotas",
        main: "No se admiten mascotas.",
      },
    ],
    children: {
      stayTitle: "Normas para la estancia de niños",
      stayText1: "En el establecimiento pueden alojarse niños de todas las edades.",
      stayText2:
        "Para precios y capacidad exactos, indique en su consulta de reserva el número de niños que viajan con usted y su edad.",
      bedsTitle: "Normas sobre cunas y camas supletorias",
      ageRange: "0 – 3 años",
      cotLabel: "Cuna bajo petición",
      cotFree: "Gratis",
      bedsNote1:
        "El número de cunas permitidas depende de la disponibilidad. Para más información, contacte con el anfitrión a través de la sección de contacto de esta página.",
      bedsNote2: "No hay camas supletorias disponibles en este establecimiento.",
      bedsNote3: "Todas las cunas están sujetas a disponibilidad.",
    },
  },
};
