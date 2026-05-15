export type HouseRuleIcon =
  | "checkin"
  | "checkout"
  | "info"
  | "children"
  | "age"
  | "smoking"
  | "party"
  | "pets";

export type HouseRuleSection = {
  id: string;
  icon: HouseRuleIcon;
  label: string;
};

export type SimpleRule = HouseRuleSection & {
  type: "simple";
  main: string;
  note?: string;
  link?: { text: string; href: string };
  mainSuffix?: string;
};

export type ChildrenRule = HouseRuleSection & {
  type: "children";
};

export type HouseRule = SimpleRule | ChildrenRule;

export const houseRulesData: HouseRule[] = [
  {
    id: "checkin",
    type: "simple",
    icon: "checkin",
    label: "Prijava",
    main: "Od 15:00 do 23:00",
    note: "Molimo vas da unaprijed obavijestite objekt o vremenu dolaska.",
  },
  {
    id: "checkout",
    type: "simple",
    icon: "checkout",
    label: "Odjava",
    main: "Od 00:00 do 10:00",
  },
  {
    id: "cancellation",
    type: "simple",
    icon: "info",
    label: "Otkazivanje / plaćanje unaprijed",
    main:
      "Pravila otkazivanja i plaćanja unaprijed razlikuju se ovisno o vrsti smještaja. ",
    link: { text: "Unesite datume boravka", href: "#kontakt" },
    mainSuffix: " i dogovorite uvjete izravno s domaćinom.",
  },
  {
    id: "children",
    type: "children",
    icon: "children",
    label: "Djeca i kreveti",
  },
  {
    id: "age",
    type: "simple",
    icon: "age",
    label: "Bez dobne granice",
    main: "Za prijavu nema dobne granice",
  },
  {
    id: "smoking",
    type: "simple",
    icon: "smoking",
    label: "Za pušače",
    main: "Pušenje nije dozvoljeno.",
  },
  {
    id: "party",
    type: "simple",
    icon: "party",
    label: "Zabave",
    main: "Zabave nisu dozvoljene.",
  },
  {
    id: "pets",
    type: "simple",
    icon: "pets",
    label: "Kućni ljubimci",
    main: "Boravak kućnih ljubimaca nije dozvoljen.",
  },
];
