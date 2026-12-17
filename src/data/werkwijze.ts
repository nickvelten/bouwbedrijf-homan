// Stappenplan "van gesprek tot sleutel". Gebruikt op /werkwijze en compact
// op de woningtypepagina's. Doorlooptijden alleen invullen als Homan ze
// bevestigt; nu staat alleen de bekende indicatie tot start bouw erin.

export type Stap = {
  title: string;
  kort: string;
  text: string;
  punten: string[];
};

export const stappen: Stap[] = [
  {
    title: "Kennismaking",
    kort: "Wensen, budget en bouwgrond",
    text: "We beginnen met een persoonlijk gesprek, bij ons op kantoor in Enter of bij jou op de kavel. Je vertelt wat je voor ogen hebt en wij denken mee over wat er mogelijk is, ook als je nog geen grond hebt.",
    punten: [
      "Je woonwensen en het type woning",
      "Je budget en wat daarbinnen haalbaar is",
      "De kavel: heb je grond, of zoek je nog",
    ],
  },
  {
    title: "Ontwerp en begroting",
    kort: "Van schets naar plan, kosten inzichtelijk",
    text: "Met jouw architect of met ons eigen tekenwerk vertalen we de wensen naar een ontwerp dat gebouwd kan worden. Tegelijk maken we de kosten inzichtelijk, zodat je onderbouwde keuzes maakt voordat er iets vastligt.",
    punten: [
      "Schetsontwerp en uitwerking tot bouwtekeningen",
      "Een heldere begroting, zonder verrassingen achteraf",
      "Keuzes in materialen en afwerking, met hun prijskaartje",
    ],
  },
  {
    title: "Vergunningen",
    kort: "Omgevingsplan en welstand",
    text: "We verzorgen de aanvraag van de omgevingsvergunning en stemmen af met gemeente en welstand. Zeker bij bouwen in het buitengebied scheelt onze ervaring met deze trajecten veel tijd.",
    punten: [
      "Toets aan het omgevingsplan (voorheen bestemmingsplan)",
      "Afstemming met welstand en gemeente",
      "Aanvraag omgevingsvergunning uit handen genomen",
    ],
  },
  {
    title: "Bouw",
    kort: "Een planning die wordt gehaald",
    text: "Onze eigen timmerlieden en metselaars bouwen je woning, met materieel in eigen beheer. Je hebt één vast aanspreekpunt dat je op de hoogte houdt. Afspraken over planning en kwaliteit maken we waar.",
    punten: [
      "Eigen vakmensen en vaste onderaannemers",
      "Eén vast aanspreekpunt tijdens de bouw",
      "Een realistische planning, die we halen",
    ],
  },
  {
    title: "Oplevering en nazorg",
    kort: "Sleuteloverdracht en garantie",
    text: "We lopen de woning samen met je door en dragen de sleutel pas over als alles klopt. Ook na de oplevering blijven we bereikbaar. We zijn BouwGarant gecertificeerd.",
    punten: [
      "Samen de woning doorlopen bij oplevering",
      "Sleuteloverdracht als alles klopt",
      "Nazorg en BouwGarant-certificering",
    ],
  },
];

export const doorlooptijdNotitie =
  "Van kennismaking tot start bouw duurt het gemiddeld een half jaar. De bouwtijd zelf hangt af van het ontwerp; die bespreken we in het eerste gesprek.";
