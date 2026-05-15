export type NearbyPlace = {
  name: string;
  distance: string;
};

export type SurroundingsGroup = {
  title: string;
  icon: "attractions" | "restaurant" | "beach" | "transport" | "airport";
  items: NearbyPlace[];
};

export type SurroundingsData = {
  disclaimer: string;
  columns: SurroundingsGroup[][];
};

export const surroundingsData: SurroundingsData = {
  disclaimer:
    "Prikazane su najkraće procijenjene udaljenosti pješice ili vozilom, stvarne udaljenosti mogu se razlikovati od njih.",
  columns: [
    [
      {
        title: "Najpopularnije atrakcije",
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
        title: "Restorani i kafići",
        icon: "restaurant",
        items: [
          { name: "Restoran • Kuzina", distance: "1,2 km" },
          { name: "Kafić • Popaj", distance: "1,4 km" },
          { name: "Kafić • Mokambo", distance: "1,8 km" },
        ],
      },
      {
        title: "Plaže u okolici",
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
        title: "Javni prijevoz",
        icon: "transport",
        items: [
          { name: "Autobus • Ispred apartmana", distance: "50 m" },
          { name: "Vlak • Zadar", distance: "2,2 km" },
          { name: "Autobus • Autobusni kolodvor u Zadru", distance: "2,7 km" },
          { name: "Trajekt • Gaženica", distance: "4,8 km" },
          { name: "Trajekt • Preko", distance: "25 km" },
        ],
      },
      {
        title: "Najbliže zračne luke",
        icon: "airport",
        items: [{ name: "Zračna luka Zadar", distance: "12 km" }],
      },
    ],
  ],
};
