import { projects, type Project } from "@/data/projects";

export type Place = {
  slug: string;
  name: string;
  /** Custom SEO/UX intro. When omitted a templated intro is generated. */
  intro?: string;
  /** Featured places are shown as chips on the homepage werkgebied section. */
  featured?: boolean;
  /** Eigen inhoud voor plaatsen waar we actief adverteren. */
  body?: { title: string; text: string }[];
  /** Kernen in de buurt waarvan we projecten tonen als lokaal bewijs. */
  nearby?: string[];
};

// Featured werkgebied — also rendered as chips on the homepage. Order matters there.
const featured: Place[] = [
  {
    slug: "enter",
    name: "Enter",
    featured: true,
    intro:
      "Enter is onze thuisbasis sinds 1982. Vanuit ons kantoor aan de rand van het dorp bouwen en verbouwen we hier al ruim 40 jaar woningen, landhuizen en bedrijfspanden.",
  },
  {
    slug: "wierden",
    name: "Wierden",
    featured: true,
    intro:
      "Wierden ligt op nog geen tien minuten van ons kantoor in Enter. Korte lijnen, vakmensen uit de buurt en snel ter plekke bij vragen.",
    body: [
      {
        title: "Bouwen in de gemeente Wierden",
        text: "Enter, onze thuisbasis, hoort bij de gemeente Wierden. We kennen het omgevingsplan, de welstandsregels en de mensen bij de gemeente dus goed. Dat scheelt tijd en verrassingen, of je nu bouwt in Wierden zelf, in Enter of in het buitengebied rond Hoge Hexel, Notter of Zuna.",
      },
      {
        title: "Van vrijstaande woning tot landhuis",
        text: "In en rond Wierden bouwen we vrijstaande woningen, landhuizen en schuurwoningen, met eigen timmerlieden en metselaars. Op nieuwbouwlocaties als De Berghorst in Enter bouwden we zowel vrijstaande woningen als twee-onder-een-kapwoningen. Heb je een kavel op het oog? We kijken vrijblijvend mee naar de mogelijkheden.",
      },
    ],
    nearby: ["Enter"],
  },
  {
    slug: "rijssen",
    name: "Rijssen",
    featured: true,
    intro:
      "In Rijssen realiseren we woningbouw, utiliteit en renovaties met dezelfde zorgvuldige aanpak waar Bouwbedrijf Homan om bekendstaat.",
    body: [
      {
        title: "Bouwen in de gemeente Rijssen-Holten",
        text: "Rijssen ligt op een paar minuten van ons kantoor in Enter. In de gemeente Rijssen-Holten bouwen we vrijstaande woningen en landhuizen, van de rand van Rijssen tot de bosrijke omgeving van de Holterberg. Korte lijnen en snel ter plekke, ook tijdens de bouw.",
      },
      {
        title: "Ervaring met het buitengebied",
        text: "Wil je bouwen in het buitengebied rond Rijssen of Holten? Dan bepalen het omgevingsplan en welstand wat er mag, vaak met eisen voor landschappelijke inpassing. We kennen die trajecten en nemen het vergunningswerk je uit handen, van eerste schets tot omgevingsvergunning.",
      },
    ],
    nearby: ["Holten", "Enter"],
  },
  {
    slug: "almelo",
    name: "Almelo",
    featured: true,
    intro:
      "Almelo valt ruim binnen onze werkstraal van 50 km. Van particuliere woningbouw tot bedrijfspanden, we bouwen er met oog voor detail.",
  },
  {
    slug: "hengelo",
    name: "Hengelo",
    featured: true,
    intro:
      "Hengelo is een vast onderdeel van ons werkgebied in Twente. We bouwen, verbouwen en onderhouden er woningen en utiliteit.",
    body: [
      {
        title: "Nieuwbouw en verbouw in Hengelo",
        text: "In Hengelo bouwen we vrijstaande woningen en villa's, en verbouwen we bestaande woningen. Zo plaatsten we in een nieuwbouwvilla een glazen wand die van de kelder tot aan de verdiepingsvloer loopt. Zulk precisiewerk doen we met eigen vakmensen.",
      },
      {
        title: "Stedelijke kavels en het buitengebied",
        text: "Bouwen in de stad vraagt om goede logistiek en inpassing tussen de buren, bouwen in het buitengebied rond Beckum en Oele om kennis van omgevingsplan en welstand. Beide doen we al jaren. Vanuit Enter zijn we snel in Hengelo, ook voor overleg op de bouwplaats.",
      },
    ],
    nearby: ["Enter"],
  },
  {
    slug: "borne",
    name: "Borne",
    featured: true,
    intro:
      "In Borne staan we klaar voor nieuwbouw, verbouw en renovatie, met eigen vakmensen en korte communicatielijnen.",
  },
  {
    slug: "enschede",
    name: "Enschede",
    featured: true,
    intro:
      "In Enschede realiseerden we onder meer herenhuizen en stadswoningen. Stedelijk bouwen met hetzelfde vakmanschap als op het platteland.",
  },
  {
    slug: "oldenzaal",
    name: "Oldenzaal",
    featured: true,
    intro:
      "Oldenzaal ligt binnen onze werkstraal vanuit Enter. Woningbouw, utiliteit, verbouw en onderhoud, alles onder één dak.",
  },
  {
    slug: "haaksbergen",
    name: "Haaksbergen",
    featured: true,
    intro:
      "In Haaksbergen bouwden we onder andere een luxe badhuis en diverse woningen. Maatwerk met respect voor het landschap.",
  },
  {
    slug: "delden",
    name: "Delden",
    featured: true,
    intro:
      "Delden hoort bij ons vertrouwde werkgebied in Twente. Van schetsontwerp tot oplevering begeleiden we het hele traject.",
  },
  {
    slug: "goor",
    name: "Goor",
    featured: true,
    intro:
      "In Goor realiseerden we onder meer een dubbele woning. Vakmanschap, heldere afspraken en nazorg na oplevering.",
    body: [
      {
        title: "Bouwen in Hof van Twente",
        text: "Goor hoort bij de gemeente Hof van Twente, waar we veel bouwen. In Markelo bouwden we onder meer landhuizen, villa's en een appartementencomplex, in Diepenheim een vrijstaande woning en in Goor zelf een dubbele woning. We kennen de regels en de gemeente dus goed.",
      },
      {
        title: "Landelijk wonen, vakkundig gebouwd",
        text: "Rond Goor wonen veel mensen landelijk, op een royale kavel of in het buitengebied. Landhuizen met rieten kap, schuurwoningen en bijgebouwen zoals een koetshuis horen bij ons vaste werk. We nemen de vergunning, het ontwerp en de bouw uit handen.",
      },
    ],
    nearby: ["Markelo", "Diepenheim"],
  },
  {
    slug: "markelo",
    name: "Markelo",
    featured: true,
    intro:
      "Markelo is een van onze meest actieve plaatsen: landhuizen, woningen en een appartementencomplex dragen hier onze handtekening.",
  },
  {
    slug: "holten",
    name: "Holten",
    featured: true,
    intro:
      "In Holten bouwen we woningen op maat, ingepast in de bosrijke omgeving aan de voet van de Holterberg.",
  },
  {
    slug: "bathmen",
    name: "Bathmen",
    featured: true,
    intro:
      "Bathmen ligt aan de westrand van ons werkgebied. Ook hier bouwen we met eigen vakmensen en vaste onderaannemers.",
  },
  {
    slug: "raalte",
    name: "Raalte",
    featured: true,
    intro:
      "In Raalte realiseerden we meerdere woningen. Energiezuinig, duurzaam en gebouwd om generaties mee te gaan.",
  },
  {
    slug: "lemele",
    name: "Lemele",
    featured: true,
    intro:
      "In Lemele bouwden we een vrijstaande woning, zorgvuldig ingepast in het Sallandse landschap.",
  },
  {
    slug: "hellendoorn",
    name: "Hellendoorn",
    featured: true,
    intro:
      "Hellendoorn valt binnen onze werkstraal vanuit Enter. Nieuwbouw, verbouw en onderhoud met een duidelijke handtekening.",
  },
  {
    slug: "nijverdal",
    name: "Nijverdal",
    featured: true,
    intro:
      "In Nijverdal realiseerden we onder meer een kantoor met bedrijfshal. Functioneel, representatief en gebouwd om mee te groeien.",
  },
];

// Aanvullend werkgebied rondom Enter en omstreken (bron: Bouwbedrijf Homan).
// Krijgen een gegenereerde SEO-intro via placeIntro().
const extraNames = [
  "Aadorp",
  "Bornerbroek",
  "Hulsen",
  "Mariaparochie",
  "Harbrinkhoek",
  "Vriezenveen",
  "Albergen",
  "Fleringen",
  "Zenderen",
  "Hertme",
  "Haarle",
  "Heeten",
  "Nieuw Heeten",
  "Luttenberg",
  "Mariënheem",
  "Daarlerveen",
  "Daarle",
  "Lemelerveld",
  "Heino",
  "Reutum",
  "Rossum",
  "Denekamp",
  "Weerselo",
  "De Lutte",
  "Saasveld",
  "Ootmarsum",
  "Oud Ootmarsum",
  "Geesteren",
  "Tubbergen",
  "Agelo",
  "Dijkerhoek",
  "Laren Gld.",
  "Gelselaar",
  "Lonneker",
  "Losser",
  "Beckum",
  "Boekelo",
  "Deurningen",
  "Diepenheim",
  "St. Isidorushoeve",
  "Hengevelde",
  "Borculo",
  "Geesteren Gld.",
  "Noordijk",
  "Haarlo",
  "Neede",
  "Rietmolen",
  "Buurse",
] as const;

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents (Mariënheem -> marienheem)
    .replace(/\./g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const extra: Place[] = extraNames.map((name) => ({
  slug: toSlug(name),
  name,
}));

export const places: Place[] = [...featured, ...extra];

export function getPlace(slug: string): Place | undefined {
  return places.find((p) => p.slug === slug);
}

/** Custom intro when present, otherwise a templated SEO intro. */
export function placeIntro(place: Place): string {
  return (
    place.intro ??
    `Bouwbedrijf Homan is ook actief in ${place.name}. Vanuit ons kantoor in Enter realiseren we hier woningbouw, utiliteitsbouw, verbouw, renovatie en onderhoud, met eigen vakmensen en korte lijnen.`
  );
}

/**
 * Projects are not tagged with a location field — the place is derived from
 * the project title (e.g. "Landhuis te Markelo"). Word-boundary, case
 * insensitive so "Enter" doesn't match inside another word.
 */
export function projectsInPlace(name: string): Project[] {
  const re = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  return projects.filter((p) => re.test(p.title));
}
