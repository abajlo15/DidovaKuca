export type PopularAmenity = {
  label: string;
  icon: "parking" | "wifi" | "family" | "nosmoke" | "terrace" | "garden" | "ac";
};

export type AmenityCategory = {
  title: string;
  icon:
    | "star"
    | "parking"
    | "wifi"
    | "kitchen"
    | "bed"
    | "bath"
    | "living"
    | "tv"
    | "room"
    | "access"
    | "outdoor"
    | "wellness"
    | "food"
    | "view"
    | "reception"
    | "family"
    | "misc"
    | "safe"
    | "lang";
  intro?: string;
  items: string[];
};

export type AmenitiesData = {
  popular: PopularAmenity[];
  columns: [AmenityCategory[], AmenityCategory[], AmenityCategory[]];
};

export const amenitiesData: AmenitiesData = {
  popular: [
    { label: "Besplatno parkiralište", icon: "parking" },
    { label: "Besplatni WiFi", icon: "wifi" },
    { label: "Obiteljski apartman", icon: "family" },
    { label: "Apartman za nepušače", icon: "nosmoke" },
    { label: "Terasa", icon: "terrace" },
    { label: "Vrt i dvorište", icon: "garden" },
    { label: "Klima-uređaj", icon: "ac" },
  ],
  columns: [
    [
      {
        title: "Odlično za vaš boravak",
        icon: "star",
        items: [
          "Parkiralište",
          "Privatna kupaonica",
          "Besplatan WiFi",
          "Klima-uređaj",
          "TV",
          "Obiteljski apartman",
          "Terasa",
          "Privatno dvorište",
          "Perilica rublja",
          "Potpuno opremljena kuhinja",
        ],
      },
      {
        title: "Parkiralište",
        icon: "parking",
        intro:
          "Besplatno privatno parkiralište dostupno je u okviru objekta – dva parkirna mjesta za goste.",
        items: [],
      },
      {
        title: "Internet",
        icon: "wifi",
        intro: "Bežični pristup internetu dostupan je u cijelom objektu i ne naplaćuje se.",
        items: [],
      },
      {
        title: "Kuhinja",
        icon: "kitchen",
        items: [
          "Blagovaonica",
          "Stol za objedovanje",
          "Aparat za kavu",
          "Toster",
          "Štednjak",
          "Pećnica",
          "Kuhinjski pribor",
          "Vodno grijalo",
          "Perilica rublja",
          "Perilica posuđa",
          "Mikrovalna",
          "Hladnjak",
        ],
      },
      {
        title: "Spavaća soba",
        icon: "bed",
        items: [
          "Dvije spavaće sobe",
          "Bračni kreveti",
          "Garderoba ili ormar",
          "Posteljina i ručnici",
        ],
      },
    ],
    [
      {
        title: "Kupaonica",
        icon: "bath",
        items: [
          "Toaletni papir",
          "Kada ili tuš",
          "Privatna kupaonica",
          "WC",
          "Besplatni toaletni pribor",
          "Tuš kabina",
        ],
      },
      {
        title: "Dnevni boravak",
        icon: "living",
        items: ["Prostor za objedovanje", "Sofa", "Sjedala", "Veliki i svijetli dnevni boravak"],
      },
      {
        title: "Mediji i tehnologija",
        icon: "tv",
        items: ["TV s ravnim ekranom", "TV"],
      },
      {
        title: "Sadržaji sobe",
        icon: "room",
        items: [
          "Utičnica blizu kreveta",
          "Sušilo za rublje",
          "Parket ili drveni pod",
          "Pločice / mramorni pod",
          "Glačalo i daska za glačanje",
        ],
      },
      {
        title: "Dostupnost",
        icon: "access",
        items: ["Cijela jedinica smještena u prizemlju"],
      },
      {
        title: "Dvorište",
        icon: "outdoor",
        items: [
          "Vanjski namještaj",
          "Prostor za objedovanje na otvorenom",
          "Pergola",
          "Ležaljke za sunčanje",
          "Terasa",
          "Vrt",
          "Privatno dvorište (100 m²)",
        ],
      },
    ],
    [
      {
        title: "Wellness",
        icon: "wellness",
        items: ["Ležaljke za sunčanje"],
      },
      {
        title: "Hrana i piće",
        icon: "food",
        items: ["Aparat za kavu / čaj", "Vanjski prostor za objedovanje"],
      },
      {
        title: "Dvorište i pogled",
        icon: "view",
        items: ["Pogled na dvorište", "Pogled na vrt"],
      },
      {
        title: "Usluge",
        icon: "reception",
        items: ["Privatna prijava i odjava", "Brza komunikacija s domaćinom"],
      },
      {
        title: "Razno",
        icon: "misc",
        items: [
          "Klima-uređaj",
          "Apartman za nepušače",
          "Grijanje",
          "Obiteljski apartman",
        ],
      },
      {
        title: "Jezici",
        icon: "lang",
        items: ["Hrvatski", "Engleski", "Talijanski"],
      },
    ],
  ],
};
