// Non-English landing pages, created where Search Console shows real demand in that language:
// Dutch "priapus-shot behandeling" and Danish penile Doppler queries (Aug-Nov 2026).
// Each page is a faithful adaptation of its English source page: same evidence labels, risks and prices.
// The medical wording should be reviewed by a native speaker before it is promoted further.
import { formatPrice, itemPrice, packagePrice, REFERENCE_RATES_DATE } from "@/lib/pricing";
import type { FaqItem } from "./types";
import { DATE } from "./shared";

export type Lang = "nl" | "da";

export type LocalizedSection = { heading: string; id: string; paragraphs?: string[]; bullets?: string[]; steps?: { title: string; text: string }[] };

export type LocalizedPage = {
  lang: Lang;
  path: string;
  /** The English page this one adapts. Used for hreflang in both directions. */
  enPath: string;
  metaTitle: string;
  description: string;
  h1: string;
  /** Short breadcrumb label (32 characters or fewer). */
  breadcrumb: string;
  eyebrow: string;
  evidenceLabel: string;
  answer: { q: string; a: string };
  takeaways: string[];
  sections: LocalizedSection[];
  faqs: FaqItem[];
  sources: string[];
  /** Per-page overrides of the shared language UI text. */
  faqHeading?: string;
  englishLink?: string;
  whatsappMessage: string;
  modified: string;
  ui: {
    home: string;
    takeaways: string;
    faq: string;
    sources: string;
    cta: string;
    ctaText: string;
    whatsapp: string;
    englishVersion: string;
    englishLink: string;
    confidential: string;
    doctorHeading: string;
    doctorText: string;
    disclaimer: string;
    related: string;
    /** Heading of the list of other pages in the same language. */
    moreInLanguage: string;
  };
};

const eur = (n: number) => formatPrice(n, "EUR");
const gbp = (n: number) => formatPrice(n, "GBP");

const nlUi: LocalizedPage["ui"] = {
  home: "Home",
  takeaways: "In het kort",
  faq: "Veelgestelde vragen over de priapus-shot",
  sources: "Bronnen",
  cta: "Vraag een vertrouwelijke beoordeling aan",
  ctaText: "Stuur uw situatie via WhatsApp of het formulier. Een patiëntcoördinator neemt contact op en de uroloog beoordeelt of behandeling zinvol is.",
  whatsapp: "WhatsApp de kliniek",
  englishVersion: "Deze pagina is een Nederlandse samenvatting. De volledige Engelse gids:",
  englishLink: "P-Shot PRP treatment for erectile dysfunction",
  confidential: "Privé en vertrouwelijk. U hoeft niet te bellen.",
  doctorHeading: "Wie u beoordeelt: Op. Dr. Niyazi Umut Özdemir",
  doctorText: "Uroloog en urologisch chirurg in Antalya, oprichter van UZ Clinic. Opleiding geneeskunde aan de Ege Universiteit en registratie als uroloog bij de Turkse Vereniging voor Urologie. Focus: erectiestoornissen, penile revalidatie en mannelijke seksuele gezondheid.",
  disclaimer: "Deze pagina geeft algemene informatie en stelt geen diagnose. Geschiktheid en verwacht resultaat verschillen per patiënt en worden pas na medische beoordeling bepaald. Zoek dringend medische hulp bij pijn op de borst, plotselinge neurologische klachten, letsel aan de penis of een erectie die langer dan vier uur duurt.",
  related: "Meer informatie (Engels)",
  moreInLanguage: "Meer in het Nederlands",
};

const daUi: LocalizedPage["ui"] = {
  home: "Forside",
  takeaways: "Kort fortalt",
  faq: "Ofte stillede spørgsmål om penil Doppler-ultralyd",
  sources: "Kilder",
  cta: "Få en fortrolig vurdering",
  ctaText: "Send din historik og eventuelle tidligere rapporter via WhatsApp eller formularen. En patientkoordinator kontakter dig, og urologen vurderer, om en scanning er relevant.",
  whatsapp: "Skriv til klinikken på WhatsApp",
  englishVersion: "Denne side er et dansk resumé. Den fulde engelske guide:",
  englishLink: "Penile Doppler ultrasound for erectile dysfunction",
  confidential: "Privat og fortroligt. Du behøver ikke at ringe.",
  doctorHeading: "Hvem vurderer dig: Op. Dr. Niyazi Umut Özdemir",
  doctorText: "Urolog og urologisk kirurg i Antalya og grundlægger af UZ Clinic. Medicinsk uddannelse fra Ege Universitet og speciallæge i urologi godkendt af Det Tyrkiske Urologiske Selskab. Fokus: rejsningsproblemer, penil rehabilitering og mænds seksuelle sundhed.",
  disclaimer: "Denne side giver generel information og stiller ikke en diagnose. Egnethed og forventet udbytte varierer og afgøres først efter en lægelig vurdering. Søg akut lægehjælp ved brystsmerter, pludselige neurologiske symptomer, skade på penis eller en rejsning, der varer mere end fire timer.",
  related: "Læs mere (på engelsk)",
  moreInLanguage: "Flere sider på dansk",
};

const pshotEur = eur(itemPrice("pshot", "EUR"));
const gcellEur = eur(itemPrice("gcell", "EUR"));
const dopplerEur = eur(itemPrice("doppler", "EUR"));
const bloodDopplerEur = eur(packagePrice("bloodDoppler", "EUR"));

export const localizedPages: LocalizedPage[] = [
  {
    lang: "nl",
    path: "/nl/priapus-shot",
    enPath: "/p-shot",
    metaTitle: "Priapus-shot behandeling in Antalya, Turkije | UZ Clinic",
    description: `Priapus-shot (P-Shot, PRP) bij erectiestoornissen: werkwijze, risico's, wat het onderzoek zegt en de prijs in Antalya (${pshotEur}). Door een uroloog beoordeeld.`,
    h1: "Priapus-shot (P-Shot) behandeling in Antalya, Turkije",
    breadcrumb: "Priapus-shot",
    eyebrow: "Behandelgids in het Nederlands",
    evidenceLabel: "Bewijsstatus: experimenteel",
    answer: {
      q: "Wat is de priapus-shot?",
      a: "De priapus-shot, ook P-Shot of penis-PRP genoemd, is een injectie met plaatjesrijk plasma (PRP) uit uw eigen bloed in het weefsel van de penis. Sommige klinieken gebruiken het als regeneratieve behandeling bij erectiestoornissen. Het is een experimentele behandeling: de Europese Vereniging voor Urologie (EAU) adviseert in haar richtlijn van 2026 PRP bij erectiestoornissen alleen binnen klinisch onderzoek te gebruiken. Of het voor u zinvol is, bepaalt een uroloog na beoordeling.",
    },
    takeaways: [
      "Uw eigen bloed wordt bewerkt tot plaatjesrijk plasma en na verdoving geïnjecteerd. U gaat dezelfde dag naar huis.",
      "Het bewijs is wisselend en de behandeling is experimenteel. Er worden geen resultaten gegarandeerd.",
      `Standaard P-Shot bij UZ Clinic Antalya: ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}).`,
    ],
    sections: [
      {
        heading: "Hoe verloopt een priapus-shot behandeling?",
        id: "werkwijze",
        steps: [
          { title: "Beoordeling en toestemming", text: "De uroloog bespreekt uw klachten en voorgeschiedenis, onderzoekt u en legt bewijs, risico's en alternatieven uit. U geeft schriftelijke toestemming vóór de behandeling." },
          { title: "Bloedafname", text: "Er wordt een kleine hoeveelheid bloed uit uw arm afgenomen, steriel." },
          { title: "PRP bereiden", text: "Het bloed wordt in een centrifuge gedraaid, zodat de bloedplaatjes worden geconcentreerd tot plaatjesrijk plasma." },
          { title: "Verdoving en injectie", text: "Na plaatselijke verdoving injecteert de arts het PRP in het weefsel van de penis. Het is een poliklinische behandeling." },
          { title: "Nazorg", text: "U krijgt schriftelijke nazorginstructies, waarschuwingssignalen en een contactpersoon voor vragen, ook na thuiskomst." },
        ],
      },
      {
        heading: "Voor wie kan het in aanmerking komen, en voor wie niet?",
        id: "geschiktheid",
        bullets: [
          "Mogelijk: mannen met een lichamelijke oorzaak van erectiestoornissen die begrijpen dat de behandeling experimenteel is en de bewezen opties al hebben besproken.",
          "Afhankelijk van de oorzaak: bij ernstige zenuwschade of gevorderde vaatziekte kan het effect beperkt zijn.",
          "Mogelijk niet geschikt: actieve infectie, stollingsstoornissen of bloedverdunners, laag aantal bloedplaatjes, kankerbehandeling of een verzwakt immuunsysteem.",
          "Eerst onderzoeken: pijn, kromming of een knobbel in de penis (mogelijk de ziekte van Peyronie) en onbehandelde hart- of suikerziekte.",
        ],
      },
      {
        heading: "Wat zegt het onderzoek?",
        id: "bewijs",
        paragraphs: [
          "Sommige gerandomiseerde studies melden betere scores op erectievragenlijsten na PRP dan na placebo. Een gerandomiseerde placebogecontroleerde studie uit 2023 vond echter geen verschil in effect en geen verandering in Doppler-metingen na zes maanden. Overzichtsstudies zien veelbelovende signalen, maar ook grote verschillen in bereiding, dosis en kwaliteit van de studies.",
          "Daarom bespreekt de kliniek PRP alleen als experimentele optie, na beoordeling. Een priapus-shot vergroot de penis niet en een blijvend effect kan niet worden beloofd.",
        ],
      },
      {
        heading: "Mogelijke bijwerkingen",
        id: "bijwerkingen",
        bullets: [
          "Vaak: tijdelijke pijn, gevoeligheid, blauwe plek, roodheid of zwelling op de injectieplek.",
          "Bloeding of bloeduitstorting, met meer risico bij bloedverdunners of stollingsstoornissen.",
          "Infectie, zoals bij elke injectie.",
          "Zoek direct hulp bij koorts, uitbreidende roodheid, pus, hevige of toenemende pijn, flinke bloeding, moeite met plassen of een erectie die langer dan vier uur duurt.",
        ],
      },
      {
        heading: "Wat kost een priapus-shot in Turkije?",
        id: "prijs",
        paragraphs: [
          `Bij UZ Clinic Antalya kost de standaard P-Shot ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}) en de G-Cell Power P-Shot ${gbp(itemPrice("gcell", "GBP"))} (ca. ${gcellEur}). Bloedonderzoek met een penis-Doppler-onderzoek kost samen ${bloodDopplerEur}.`,
          `Bedragen in euro zijn omgerekend met vaste referentiekoersen van ${REFERENCE_RATES_DATE}, niet met actuele wisselkoersen. Uw schriftelijke behandelplan bevestigt het totaal voordat u boekt. Een prijs zegt niets over het resultaat.`,
        ],
      },
      {
        heading: "Behandeling in Antalya: zo werkt het vanuit Nederland of België",
        id: "reizen",
        bullets: [
          "Begin met een vertrouwelijke beoordeling op afstand: stuur uw leeftijd, klachten, medicijnen en eventuele uitslagen.",
          "De coördinator plant de reis pas als de uroloog een plan zinvol vindt. Er zijn directe vluchten naar Antalya vanuit Nederland en België.",
          "De kliniek ligt in Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya. Er is ook een samenwerkende kliniek in Istanbul.",
          "Na thuiskomst blijft u contact houden voor vragen en nazorg.",
        ],
      },
    ],
    faqs: [
      { q: "Is de priapus-shot bewezen effectief bij erectiestoornissen?", a: "Nee. Sommige studies melden verbetering, andere vonden geen verschil met placebo. De EAU-richtlijn van 2026 adviseert PRP bij erectiestoornissen alleen binnen klinisch onderzoek te gebruiken." },
      { q: "Wat is het verschil tussen de priapus-shot, de P-Shot en PRP?", a: "Het gaat om dezelfde soort behandeling. Priapus-shot en P-Shot zijn merkachtige namen; de medische term is een injectie met plaatjesrijk plasma (PRP) in de penis." },
      { q: "Doet een priapus-shot pijn?", a: "Er wordt vooraf plaatselijk verdoofd. Veel mannen voelen een licht ongemak, maar ervaringen verschillen." },
      { q: "Vergroot de priapus-shot de penis?", a: "Nee. Het is geen behandeling om de penis te vergroten en de kliniek beweert dat ook niet." },
      { q: "Hoeveel kost een priapus-shot in Antalya?", a: `De standaard P-Shot kost ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}). Het behandelplan bevestigt het totaal vóór de boeking.` },
      { q: "Spreekt de kliniek Nederlands?", a: "Communicatie gaat in het Engels of Turks. U kunt uw vragen in het Engels via WhatsApp of het formulier sturen." },
    ],
    sources: ["eau2026", "aua2018", "masterson2023", "panunzio2024"],
    whatsappMessage: "Hello, I found you via the Dutch page and I am interested in P-Shot. I would like a confidential assessment.",
    modified: DATE,
    ui: nlUi,
  },
  {
    lang: "da",
    path: "/da/penil-doppler-ultralyd",
    enPath: "/penile-doppler-ultrasound",
    metaTitle: "Ultralydsscanning af penis (Doppler) ved rejsningsproblemer",
    description: `Doppler-scanning ved rejsningsproblemer: ultralyd undersøger blodflow og blodtilførsel til penis. Sådan foregår det, gør det ondt, og pris (${dopplerEur}).`,
    h1: "Ultralydsscanning af penis (Doppler) ved rejsningsproblemer",
    breadcrumb: "Penil Doppler-ultralyd",
    eyebrow: "Undersøgelse, guide på dansk",
    evidenceLabel: "Etableret undersøgelse",
    answer: {
      q: "Hvad er en Doppler-ultralydsscanning af penis?",
      a: "En penil Doppler-ultralyd (duplex-scanning) måler, hvordan blodet strømmer ind i og ud af penis. Den hjælper urologen med at afgøre, om rejsningsproblemer skyldes nedsat blodtilførsel i arterierne eller et venøst læk, og det kan påvirke, hvilke behandlinger der er relevante. Scanningen bruges hos udvalgte mænd, ikke hos alle, og den behandler ikke i sig selv rejsningsproblemer.",
    },
    takeaways: [
      "Viser, hvor godt blodet strømmer ind i og bliver i penis.",
      "Kan skelne mellem nedsat arteriel tilførsel og venøst læk.",
      `Pris hos UZ Clinic Antalya: ${dopplerEur}.`,
    ],
    sections: [
      {
        heading: "Hvordan foregår scanningen?",
        id: "forloeb",
        steps: [
          { title: "Forberedelse", text: "Lægen gennemgår din sygehistorie og forklarer undersøgelsen. Du får besked, hvis medicin skal justeres." },
          { title: "Fremkaldt rejsning", text: "Som regel injiceres en lille dosis karudvidende medicin i penis for at fremkalde en rejsning." },
          { title: "Scanning", text: "En ultralydsprobe måler blodets hastighed i penis' arterier og vurderer, om blodet holdes tilbage." },
          { title: "Fortolkning", text: "Urologen vurderer resultaterne sammen med din sygehistorie og undersøgelse." },
        ],
      },
      {
        heading: "Undersøgelse af blodtilførsel og blodflow til penis",
        id: "blodflow",
        paragraphs: [
          "Ved rejsningsproblemer er Doppler-ultralyd den mest brugte undersøgelse af blodtilførslen til penis. Scanningen måler blodflowet i arterierne, når blodet strømmer ind, og viser, om blodet holdes tilbage under rejsningen. Det hjælper med at skelne mellem et problem med tilførslen (arterierne) og et venøst læk, hvor blodet løber for hurtigt ud igen.",
          "Ultralyden kan samtidig vise forkalkninger eller en plaque i penis, som ses ved Peyronies sygdom (skæv penis).",
        ],
      },
      {
        heading: "Hvad kan resultaterne vise?",
        id: "resultater",
        paragraphs: [
          "Lægen ser typisk på, hvor hurtigt blodet strømmer ind (peak systolic velocity), og hvor meget der strømmer i den diastoliske fase. En lav maksimal hastighed kan tyde på nedsat arteriel tilførsel, mens en høj diastolisk hastighed kan tyde på venøst læk. Grænseværdier og fortolkning afhænger af metoden og den samlede kliniske vurdering.",
        ],
      },
      {
        heading: "Gør det ondt, og hvad er risiciene?",
        id: "risici",
        bullets: [
          "Injektionen kan give et kort ubehag. Selve scanningen gør ikke ondt.",
          "Den injicerede medicin kan i sjældne tilfælde give en for langvarig rejsning. Søg akut hjælp, hvis en rejsning varer mere end fire timer.",
          "Nervøsitet under undersøgelsen kan begrænse rejsningen og målingerne, hvilket lægen tager højde for.",
          "Mange mænd behandles uden en Doppler-scanning. Den er mest nyttig, når der mistænkes et problem med blodgennemstrømningen.",
        ],
      },
      {
        heading: "Hvad koster en penil Doppler-ultralyd i Tyrkiet?",
        id: "pris",
        paragraphs: [
          `Hos UZ Clinic Antalya koster en penil Doppler-ultralyd ${dopplerEur}. Sammen med en omfattende blodprøve koster pakken ${bloodDopplerEur}. Samme priser gælder i Istanbul.`,
          `Dit skriftlige behandlingsforløb bekræfter totalen, før du booker. Priser i andre valutaer bruger faste referencekurser fra ${REFERENCE_RATES_DATE}.`,
        ],
      },
      {
        heading: "Scanning i Antalya: sådan foregår det fra Danmark",
        id: "rejse",
        bullets: [
          "Start med en fortrolig vurdering på afstand: send din historik, medicin og eventuelle tidligere scanningsrapporter.",
          "Urologen vurderer, om en ny scanning er nødvendig, eller om en tidligere rapport er nok.",
          "Scanningen kan foregå som en del af den personlige vurdering i Antalya, så den kræver ikke en ekstra rejse.",
          "Klinikken ligger i Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya. Der er også en samarbejdende klinik i Istanbul.",
        ],
      },
    ],
    faqs: [
      { q: "Gør en penil Doppler-scanning ondt?", a: "Injektionen kan give et kort ubehag. Selve scanningen gør ikke ondt. Oplevelsen varierer." },
      { q: "Kan ultralyd vise en plaque i penis?", a: "Ja. Ultralyd kan vise en plaque eller forkalkning i penis, som ved Peyronies sygdom, og samtidig måle blodflowet, hvis der også er rejsningsproblemer." },
      { q: "Hvad koster en penil Doppler-ultralyd i Antalya?", a: `En penil Doppler-ultralyd koster ${dopplerEur} hos UZ Clinic Antalya. Med en omfattende blodprøve koster pakken ${bloodDopplerEur}.` },
      { q: "Har jeg brug for en Doppler-scanning før behandling?", a: "Ikke altid. Scanningen er mest nyttig, når der mistænkes et problem med blodgennemstrømningen eller før visse behandlinger. Urologen afgør det." },
      { q: "Kan jeg sende en gammel Doppler-rapport?", a: "Ja. Send den med din sag, så vurderer urologen, om den er tilstrækkelig, eller om en ny scanning vil give mere information." },
      { q: "Taler klinikken dansk?", a: "Kommunikation foregår på engelsk eller tyrkisk. Du kan sende dine spørgsmål på engelsk via WhatsApp eller formularen." },
    ],
    sources: ["eau2026", "aua2018"],
    faqHeading: "Ofte stillede spørgsmål om ultralydsscanning af penis",
    whatsappMessage: "Hello, I found you via the Danish page and I am interested in a penile Doppler ultrasound. I would like a confidential assessment.",
    modified: DATE,
    ui: daUi,
  },
  {
    lang: "da",
    path: "/da/peyronies-sygdom",
    enPath: "/peyronies-disease",
    metaTitle: "Peyronies sygdom (skæv penis): årsager og behandling",
    description: "Peyronies sygdom giver en plaque og en skæv penis, nogle gange smerter eller rejsningsproblemer. Faser, ultralyd og behandlingsmuligheder hos en urolog.",
    h1: "Peyronies sygdom (skæv penis): årsager, undersøgelse og behandling",
    breadcrumb: "Peyronies sygdom",
    eyebrow: "Sygdom, guide på dansk",
    evidenceLabel: "Individuel behandling",
    answer: {
      q: "Hvad er Peyronies sygdom?",
      a: "Peyronies sygdom er en tilstand, hvor der dannes arvæv, en såkaldt plaque, i den stramme hinde omkring svamplegemerne i penis. Det kan give en skæv eller krum penis under rejsning, en knude, en indsnævring eller forkortelse, smerter i den tidlige fase og nogle gange rejsningsproblemer. Sygdommen har typisk en aktiv fase og derefter en stabil fase. En urolog stiller diagnosen ud fra sygehistorie, undersøgelse og ofte ultralyd, og behandlingen afhænger af fasen, og af hvor meget krumningen generer.",
    },
    takeaways: [
      "En plaque i penis giver krumningen. Det er ikke kræft og ikke smitsomt.",
      "Behandlingen afhænger af fasen: aktiv (krumningen ændrer sig, smerter) eller stabil (uændret i ca. 3 måneder eller mere).",
      "Operation overvejes kun i den stabile fase. Tabletter og kosttilskud som E-vitamin anbefales ikke til at rette penis ud.",
    ],
    sections: [
      {
        heading: "Hvad er symptomerne på Peyronies sygdom?",
        id: "symptomer",
        bullets: [
          "En krum eller skæv penis under rejsning, opad, nedad eller til siden.",
          "En hård knude eller streng, som kan mærkes under huden (plaque i penis).",
          "Smerter ved rejsning, især i den tidlige, aktive fase.",
          "En timeglasform, indsnævring eller kortere penis.",
          "Besvær med samleje eller rejsningsproblemer.",
        ],
      },
      {
        heading: "Aktiv og stabil fase: derfor betyder timingen noget",
        id: "faser",
        paragraphs: [
          "I den aktive fase kan krumningen stadig ændre sig, og rejsninger kan gøre ondt. Den varer ofte omkring 6 til 18 måneder. Her handler behandlingen om smerter og kontrol, og der opereres ikke.",
          "I den stabile fase har krumningen og smerterne været uændrede i ca. 3 måneder eller mere. Først da kan urologen planlægge en endelig behandling, også operation, hvis det er nødvendigt.",
        ],
      },
      {
        heading: "Hvordan undersøges Peyronies sygdom?",
        id: "undersoegelse",
        paragraphs: [
          "Diagnosen stilles ud fra sygehistorien og en undersøgelse af penis. Billeder af den rejste penis taget derhjemme hjælper urologen med at måle krumningen. En ultralydsscanning, nogle gange en Doppler-ultralyd efter en injektion, der giver rejsning, kan vise plaquen, måle krumningen og undersøge blodflowet. Det er vigtigt, hvis operation eller en penisprotese overvejes.",
        ],
      },
      {
        heading: "Hvilke behandlinger findes der for Peyronies sygdom?",
        id: "behandling",
        bullets: [
          "Kontrol og smertebehandling i den aktive fase. En let krumning, der ikke generer samlejet, kræver ofte ingen behandling.",
          "Trækbehandling: en strækanordning, der bæres dagligt i måneder, kan hos nogle mænd mindske krumningen lidt eller begrænse forkortelse.",
          "Injektioner i plaquen kan mindske krumningen hos udvalgte mænd i den stabile fase. Hvilke midler der kan bruges, varierer fra land til land.",
          "Lavintensiv shockwave-behandling kan lindre smerter i den aktive fase, men anbefales ikke til at rette krumningen ud.",
          "Operation i den stabile fase: penis rettes ud ved at afkorte den lange side (plikation) eller forlænge den korte side med et graft.",
          "Penisprotese med udretning, hvis der også er rejsningsproblemer, som ikke kan behandles på anden måde.",
        ],
      },
      {
        heading: "Hvad anbefales ikke?",
        id: "anbefales-ikke",
        paragraphs: [
          "Tabletter som E-vitamin, kaliumaminobenzoat eller tamoxifen anbefales ikke til behandling af krumningen, og PRP og andre regenerative injektioner mod Peyronies sygdom er stadig eksperimentelle. Vær forsigtig med klinikker, der lover en lige penis uden operation.",
        ],
      },
      {
        heading: "Behandling i Antalya: sådan foregår det fra Danmark",
        id: "rejse",
        bullets: [
          "Start med en fortrolig vurdering på afstand: send din historik og, hvis du har det godt med det, en beskrivelse af krumningen.",
          "Urologen vurderer, hvilken fase du er i, og hvilke behandlinger der passer, før du rejser.",
          "Klinikken ligger i Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya. Der er også en samarbejdende klinik i Istanbul.",
        ],
      },
    ],
    faqs: [
      { q: "Kan Peyronies sygdom gå væk af sig selv?", a: "Smerterne aftager ofte, og nogle få mænd oplever en vis bedring, men krumningen forbliver som regel den samme eller bliver værre i den aktive fase. De fleste, der er generet af krumningen, har brug for behandling, når den er stabil." },
      { q: "Er Peyronies sygdom kræft?", a: "Nej. Plaquen er arvæv og ikke kræft, og sygdommen smitter ikke. En ny knude bør dog altid undersøges af en læge." },
      { q: "Hvornår kan man operere for skæv penis?", a: "Operation overvejes normalt først, når krumningen og smerterne har været stabile i ca. 3 måneder eller mere, typisk mindst et år efter de første symptomer." },
      { q: "Retter shockwave-behandling penis ud?", a: "Nej. Lavintensiv shockwave kan hjælpe på smerter i den aktive fase, men anbefales ikke til at mindske krumningen." },
      { q: "Taler klinikken dansk?", a: "Kommunikation foregår på engelsk eller tyrkisk. Du kan sende dine spørgsmål på engelsk via WhatsApp eller formularen." },
    ],
    sources: ["eau2026"],
    faqHeading: "Ofte stillede spørgsmål om Peyronies sygdom",
    englishLink: "Peyronie's disease: causes, diagnosis and treatment",
    whatsappMessage: "Hello, I found you via the Danish page and I am interested in Peyronie's disease treatment. I would like a confidential assessment.",
    modified: DATE,
    ui: daUi,
  },
  {
    lang: "da",
    path: "/da/rejsning-efter-prostataoperation",
    enPath: "/erectile-dysfunction-after-prostate-surgery",
    metaTitle: "Rejsning efter prostataoperation: genoptræning og behandling",
    description: "Rejsningsproblemer efter prostataoperation er almindelige. Hvad bedringen afhænger af, hvor lang tid det tager, og hvilke behandlinger en urolog kan tilbyde.",
    h1: "Rejsningsproblemer efter prostataoperation",
    breadcrumb: "Efter prostataoperation",
    eyebrow: "Efter operation, guide på dansk",
    evidenceLabel: "Etableret behandling",
    answer: {
      q: "Er rejsningsproblemer almindelige efter en prostataoperation?",
      a: "Ja. En radikal prostatektomi kan påvirke de nerver og blodkar, der styrer rejsningen, også ved nervebesparende operation. Bedringen afhænger af rejsningsevnen før operationen, alder, operationen selv og tid, og den kan tage mange måneder, ofte op til to år. En plan for genoptræning hos en urolog kan give struktur, men resultatet kan ikke garanteres.",
    },
    takeaways: [
      "Nerverne kan være mange måneder om at komme sig.",
      "Tidlig og struktureret genoptræning er almindelig og tilpasses af lægen.",
      "PRP er ikke dokumenteret godt nok til at erstatte den anbefalede behandling.",
    ],
    sections: [
      {
        heading: "Hvorfor er bedringen forskellig fra mand til mand?",
        id: "hvorfor",
        bullets: [
          "Rejsningsevne før operationen, alder og hjerte-kar-sundhed har betydning.",
          "Om en eller begge nervestrenge kunne skånes betyder noget, men nervebesparende operation garanterer ikke bevarede rejsninger.",
          "Manglende spontane rejsninger i starten siger ikke i sig selv noget om det endelige resultat.",
        ],
      },
      {
        heading: "Genoptræning og behandling efter prostataoperation",
        id: "behandling",
        bullets: [
          "PDE5-tabletter (som sildenafil eller tadalafil) kan bruges tidligt hos nogle mænd, hvis det er relevant.",
          "Vakuumpumpe kan støtte blodtilførslen og vævet i penis.",
          "Injektioner i penis giver rejsning og kan bruges, når tabletter ikke er nok.",
          "Penisprotese er en operation, der kan overvejes, hvis andre behandlinger ikke virker.",
        ],
      },
      {
        heading: "Hvor passer shockwave og PRP ind?",
        id: "regenerativ",
        paragraphs: [
          "Små studier har undersøgt genopbyggende behandlinger efter prostatektomi, men dokumentationen er ikke stærk nok til at kalde PRP nervegenopbygning eller en sikker vej til bedring. Den europæiske urologforening (EAU) anbefaler i sin retningslinje fra 2026 kun PRP ved rejsningsproblemer i forbindelse med kliniske forsøg.",
        ],
      },
      {
        heading: "Vurdering i Antalya: sådan foregår det fra Danmark",
        id: "rejse",
        bullets: [
          "Send oplysninger om operationen, hvad du har prøvet, og eventuelle rapporter for en fortrolig vurdering på afstand.",
          "Urologen vurderer, om en plan for genoptræning, en Doppler-ultralyd eller en anden behandling er relevant.",
          "Klinikken ligger i Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya.",
        ],
      },
    ],
    faqs: [
      { q: "Kommer rejsningen tilbage efter prostataoperation?", a: "Det er forskelligt. Mange mænd får en vis rejsningsevne tilbage med tiden, men resultatet kan ikke forudsiges eller garanteres." },
      { q: "Hvor lang tid tager det at få rejsning efter prostataoperation?", a: "Nerverne kan være mange måneder om at komme sig, ofte op til to år. Tidlig genoptræning bruges for at holde vævet i penis sundt i mellemtiden." },
      { q: "Hvornår skal genoptræningen starte?", a: "Tidspunktet tilpasses den enkelte. Spørg din kirurg eller urolog, og send dine oplysninger til klinikken, hvis du vil have en second opinion." },
      { q: "Taler klinikken dansk?", a: "Kommunikation foregår på engelsk eller tyrkisk. Du kan sende dine spørgsmål på engelsk via WhatsApp eller formularen." },
    ],
    sources: ["eau2026", "aua2018"],
    faqHeading: "Ofte stillede spørgsmål om rejsning efter prostataoperation",
    englishLink: "Erectile dysfunction after prostate surgery",
    whatsappMessage: "Hello, I found you via the Danish page and I am interested in ED rehabilitation after prostate surgery. I would like a confidential assessment.",
    modified: DATE,
    ui: daUi,
  },
];

export const getLocalizedPage = (path: string) => localizedPages.find((p) => p.path === path);

/** hreflang alternates for an English page that has translations: { "en-GB": "/p-shot", nl: "/nl/priapus-shot" }. */
export function hreflangFor(path: string): Record<string, string> | undefined {
  const localized = getLocalizedPage(path);
  const enPath = localized ? localized.enPath : path;
  const translations = localizedPages.filter((p) => p.enPath === enPath);
  if (!translations.length) return undefined;
  return { "en-GB": enPath, ...Object.fromEntries(translations.map((p) => [p.lang, p.path])), "x-default": enPath };
}

/** In-content links to the translated pages from closely related English pages (navigation only, not hreflang). */
export const languageLinks: Record<string, { lang: Lang; label: string; path: string }[]> = {
  "/p-shot": [{ lang: "nl", label: "Lees deze gids in het Nederlands", path: "/nl/priapus-shot" }],
  "/price": [{ lang: "nl", label: "Priapus-shot prijs in het Nederlands", path: "/nl/priapus-shot" }],
  "/p-shot-turkey": [{ lang: "nl", label: "Priapus-shot in Turkije (Nederlands)", path: "/nl/priapus-shot" }],
  "/p-shot-antalya": [{ lang: "nl", label: "Priapus-shot in Antalya (Nederlands)", path: "/nl/priapus-shot" }],
  "/penile-doppler-ultrasound": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/penil-doppler-ultralyd" }],
  "/penile-doppler-antalya": [{ lang: "da", label: "Penil Doppler-ultralyd i Antalya (dansk)", path: "/da/penil-doppler-ultralyd" }],
  "/venous-leak": [{ lang: "da", label: "Penil Doppler-ultralyd (dansk)", path: "/da/penil-doppler-ultralyd" }],
  "/peyronies-disease": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/peyronies-sygdom" }],
  "/penile-implant": [
    { lang: "da", label: "Peyronies sygdom (dansk)", path: "/da/peyronies-sygdom" },
    { lang: "da", label: "Rejsning efter prostataoperation (dansk)", path: "/da/rejsning-efter-prostataoperation" },
  ],
  "/erectile-dysfunction-after-prostate-surgery": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/rejsning-efter-prostataoperation" }],
  "/penile-rehabilitation": [{ lang: "da", label: "Rejsning efter prostataoperation (dansk)", path: "/da/rejsning-efter-prostataoperation" }],
};
