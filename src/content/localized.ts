// Non-English landing pages, created where Search Console shows real demand in that language:
// Dutch "priapus-shot behandeling" and Danish penile Doppler queries (Aug-Nov 2026).
// Each page is a faithful adaptation of its English source page: same evidence labels, risks and prices.
// The medical wording should be reviewed by a native speaker before it is promoted further.
import { formatPrice, itemPrice, packagePrice, REFERENCE_RATES_DATE } from "@/lib/pricing";
import type { FaqItem } from "./types";
import { DATE } from "./shared";

export type Lang = "nl" | "da" | "de" | "sv" | "ar";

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

const deUi: LocalizedPage["ui"] = {
  home: "Startseite",
  takeaways: "Kurz zusammengefasst",
  faq: "Häufige Fragen",
  sources: "Quellen",
  cta: "Vertrauliche Einschätzung anfragen",
  ctaText: "Schicken Sie Ihre Situation per WhatsApp oder über das Formular. Eine Patientenkoordinatorin meldet sich, und der Urologe beurteilt, ob eine Behandlung sinnvoll ist.",
  whatsapp: "Der Klinik per WhatsApp schreiben",
  englishVersion: "Diese Seite ist eine deutsche Zusammenfassung. Der vollständige englische Ratgeber:",
  englishLink: "Full guide in English",
  confidential: "Privat und vertraulich. Sie müssen nicht anrufen.",
  doctorHeading: "Wer Sie beurteilt: Op. Dr. Niyazi Umut Özdemir",
  doctorText: "Urologe und urologischer Chirurg in Antalya, Gründer der UZ Clinic. Medizinstudium an der Ege-Universität, Facharzt für Urologie, anerkannt von der Türkischen Gesellschaft für Urologie. Schwerpunkte: Erektionsstörungen, penile Rehabilitation und sexuelle Gesundheit des Mannes.",
  disclaimer: "Diese Seite bietet allgemeine Informationen und stellt keine Diagnose. Eignung und zu erwartender Nutzen sind individuell verschieden und werden erst nach einer ärztlichen Untersuchung festgelegt. Suchen Sie sofort ärztliche Hilfe bei Brustschmerzen, plötzlichen neurologischen Beschwerden, einer Verletzung des Penis oder einer Erektion, die länger als vier Stunden anhält.",
  related: "Mehr erfahren (auf Englisch)",
  moreInLanguage: "Weitere Seiten auf Deutsch",
};

const svUi: LocalizedPage["ui"] = {
  home: "Startsida",
  takeaways: "I korthet",
  faq: "Vanliga frågor",
  sources: "Källor",
  cta: "Få en konfidentiell bedömning",
  ctaText: "Skicka din historik och eventuella tidigare rapporter via WhatsApp eller formuläret. En patientkoordinator kontaktar dig och urologen bedömer vad som är relevant.",
  whatsapp: "Skriv till kliniken på WhatsApp",
  englishVersion: "Den här sidan är en svensk sammanfattning. Den fullständiga engelska guiden:",
  englishLink: "Full guide in English",
  confidential: "Privat och konfidentiellt. Du behöver inte ringa.",
  doctorHeading: "Vem som bedömer dig: Op. Dr. Niyazi Umut Özdemir",
  doctorText: "Urolog och urologisk kirurg i Antalya och grundare av UZ Clinic. Läkarutbildning vid Ege-universitetet och specialist i urologi godkänd av Turkiska urologiska föreningen. Fokus: erektionsproblem, penil rehabilitering och mäns sexuella hälsa.",
  disclaimer: "Den här sidan ger allmän information och ställer ingen diagnos. Lämplighet och förväntat resultat varierar och avgörs först efter en medicinsk bedömning. Sök akut vård vid bröstsmärta, plötsliga neurologiska symtom, skada på penis eller en erektion som varar längre än fyra timmar.",
  related: "Läs mer (på engelska)",
  moreInLanguage: "Fler sidor på svenska",
};

const arUi: LocalizedPage["ui"] = {
  home: "الرئيسية",
  takeaways: "باختصار",
  faq: "أسئلة شائعة",
  sources: "المصادر",
  cta: "اطلب تقييمًا سريًا",
  ctaText: "أرسل تاريخك المرضي وأي تقارير سابقة عبر واتساب أو النموذج. يتواصل معك منسق المرضى، ويقيّم طبيب المسالك البولية ما إذا كان الفحص مناسبًا لك.",
  whatsapp: "راسل العيادة على واتساب",
  englishVersion: "هذه الصفحة ملخص باللغة العربية. الدليل الكامل باللغة الإنجليزية:",
  englishLink: "Penile Doppler ultrasound for erectile dysfunction",
  confidential: "خاص وسري. لا تحتاج إلى الاتصال هاتفيًا.",
  doctorHeading: "من يقيّم حالتك: الدكتور نيازي أوموت أوزدمير",
  doctorText: "طبيب وجرّاح مسالك بولية في أنطاليا ومؤسس عيادة UZ Clinic. درس الطب في جامعة إيجه، وهو اختصاصي مسالك بولية معتمد من الجمعية التركية لجراحة المسالك البولية. يركّز على ضعف الانتصاب وإعادة التأهيل القضيبي والصحة الجنسية للرجل.",
  disclaimer: "تقدّم هذه الصفحة معلومات عامة ولا تضع تشخيصًا. تختلف الملاءمة والنتيجة المتوقعة من شخص لآخر ولا تُحدَّد إلا بعد تقييم طبي. اطلب المساعدة الطبية فورًا عند ألم الصدر أو أعراض عصبية مفاجئة أو إصابة في القضيب أو انتصاب يستمر أكثر من أربع ساعات.",
  related: "اقرأ المزيد (باللغة الإنجليزية)",
  moreInLanguage: "صفحات أخرى بالعربية",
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
const dopplerUsd = formatPrice(itemPrice("doppler", "USD"), "USD");
const bloodDopplerUsd = formatPrice(packagePrice("bloodDoppler", "USD"), "USD");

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
  {
    lang: "de",
    path: "/de/priapus-shot",
    enPath: "/p-shot",
    metaTitle: "Priapus-Shot (P-Shot) in Antalya: Ablauf, Risiken, Kosten",
    description: `Priapus-Shot (P-Shot, Eigenblut-PRP) bei Erektionsstörungen: Ablauf, Risiken, Studienlage und Kosten in Antalya (${pshotEur}). Beurteilung durch einen Urologen.`,
    h1: "Priapus-Shot (P-Shot) in Antalya, Türkei: Ablauf, Risiken und Kosten",
    breadcrumb: "Priapus-Shot",
    eyebrow: "Behandlungsratgeber auf Deutsch",
    evidenceLabel: "Studienlage: experimentell",
    answer: {
      q: "Was ist der Priapus-Shot?",
      a: "Der Priapus-Shot, auch P-Shot oder PRP-Behandlung des Penis genannt, ist eine Injektion von plättchenreichem Plasma (PRP) aus Ihrem eigenen Blut in das Gewebe des Penis. Manche Kliniken setzen ihn als regenerative Behandlung bei Erektionsstörungen ein. Die Behandlung ist experimentell: Die Europäische Gesellschaft für Urologie (EAU) empfiehlt PRP bei Erektionsstörungen in ihrer Leitlinie von 2026 nur im Rahmen klinischer Studien. Ob sie für Sie in Frage kommt, entscheidet der Urologe nach einer Untersuchung.",
    },
    takeaways: [
      "Ihr eigenes Blut wird zu plättchenreichem Plasma aufbereitet und nach örtlicher Betäubung injiziert. Sie gehen am selben Tag nach Hause.",
      "Die Studienlage ist uneinheitlich, die Behandlung ist experimentell. Ein Ergebnis wird nicht garantiert.",
      `Standard-P-Shot bei der UZ Clinic Antalya: ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}).`,
    ],
    sections: [
      {
        heading: "Wie läuft eine Priapus-Shot-Behandlung ab?",
        id: "ablauf",
        steps: [
          { title: "Untersuchung und Einwilligung", text: "Der Urologe bespricht Ihre Beschwerden und Vorgeschichte, untersucht Sie und erklärt Studienlage, Risiken und Alternativen. Sie geben vor der Behandlung Ihre schriftliche Einwilligung." },
          { title: "Blutentnahme", text: "Eine kleine Menge Blut wird steril aus dem Arm entnommen." },
          { title: "PRP-Aufbereitung", text: "Das Blut wird zentrifugiert, sodass die Blutplättchen zu plättchenreichem Plasma konzentriert werden." },
          { title: "Betäubung und Injektion", text: "Nach örtlicher Betäubung injiziert der Arzt das PRP in das Gewebe des Penis. Die Behandlung ist ambulant." },
          { title: "Nachsorge", text: "Sie erhalten schriftliche Nachsorgehinweise, Warnzeichen und einen Ansprechpartner für Fragen, auch nach Ihrer Rückkehr." },
        ],
      },
      {
        heading: "Für wen kommt der Priapus-Shot in Frage, und für wen nicht?",
        id: "eignung",
        bullets: [
          "Möglich: Männer mit körperlicher Ursache der Erektionsstörung, die wissen, dass die Behandlung experimentell ist, und die bewährten Optionen bereits besprochen haben.",
          "Abhängig von der Ursache: Bei schweren Nervenschäden oder fortgeschrittener Gefäßerkrankung kann die Wirkung begrenzt sein.",
          "Eher nicht geeignet: aktive Infektion, Gerinnungsstörung oder Blutverdünner, niedrige Blutplättchen, Krebsbehandlung oder geschwächtes Immunsystem.",
          "Vorher abklären: Schmerzen, Krümmung oder ein Knoten im Penis (mögliche Induratio penis plastica) sowie unbehandelte Herz- oder Zuckerkrankheit.",
        ],
      },
      {
        heading: "Was sagt die Forschung?",
        id: "studienlage",
        paragraphs: [
          "Einige randomisierte Studien berichten nach PRP bessere Werte in Erektionsfragebögen als nach Placebo. Eine randomisierte, placebokontrollierte Studie von 2023 fand jedoch nach sechs Monaten keinen Unterschied und keine Veränderung der Doppler-Messwerte. Übersichtsarbeiten sehen vielversprechende Signale, aber kleine und sehr unterschiedliche Studien.",
          "Deshalb bespricht die Klinik PRP nur als experimentelle Option nach einer Untersuchung. Der Priapus-Shot vergrößert den Penis nicht, und eine dauerhafte Wirkung kann nicht versprochen werden.",
        ],
      },
      {
        heading: "Mögliche Nebenwirkungen",
        id: "nebenwirkungen",
        bullets: [
          "Häufig: vorübergehende Schmerzen, Empfindlichkeit, blaue Flecken, Rötung oder Schwellung an der Einstichstelle.",
          "Blutung oder Bluterguss, mit höherem Risiko bei Blutverdünnern oder Gerinnungsstörungen.",
          "Infektion, wie bei jeder Injektion.",
          "Suchen Sie sofort Hilfe bei Fieber, sich ausbreitender Rötung, Eiter, starken oder zunehmenden Schmerzen, deutlicher Blutung, Problemen beim Wasserlassen oder einer Erektion, die länger als vier Stunden anhält.",
        ],
      },
      {
        heading: "Was kostet ein Priapus-Shot in der Türkei?",
        id: "kosten",
        paragraphs: [
          `Bei der UZ Clinic Antalya kostet der Standard-P-Shot ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}) und der G-Cell Power P-Shot ${gbp(itemPrice("gcell", "GBP"))} (ca. ${gcellEur}). Blutuntersuchung und Penis-Doppler zusammen kosten ${bloodDopplerEur}.`,
          `Euro-Beträge sind mit festen Referenzkursen vom ${REFERENCE_RATES_DATE} umgerechnet, nicht mit tagesaktuellen Kursen. Ihr schriftlicher Behandlungsplan bestätigt die Gesamtsumme vor der Buchung. Der Preis sagt nichts über das Ergebnis aus.`,
        ],
      },
      {
        heading: "Behandlung in Antalya: so läuft es aus Deutschland, Österreich und der Schweiz",
        id: "reise",
        bullets: [
          "Beginnen Sie mit einer vertraulichen Einschätzung aus der Ferne: Alter, Beschwerden, Medikamente und vorhandene Befunde.",
          "Die Koordinatorin plant die Reise erst, wenn der Urologe einen Plan für sinnvoll hält. Es gibt viele Direktflüge nach Antalya aus Deutschland, Österreich und der Schweiz.",
          "Die Klinik liegt im Kanyon Plaza, Bülent-Ecevit-Boulevard, Muratpaşa, Antalya. Es gibt außerdem eine Partnerklinik in Istanbul.",
          "Nach Ihrer Rückkehr bleiben Sie für Fragen und Nachsorge in Kontakt.",
        ],
      },
    ],
    faqs: [
      { q: "Ist der Priapus-Shot bei Erektionsstörungen nachweislich wirksam?", a: "Nein. Manche Studien berichten Verbesserungen, andere fanden keinen Unterschied zu Placebo. Die EAU-Leitlinie von 2026 empfiehlt PRP bei Erektionsstörungen nur im Rahmen klinischer Studien." },
      { q: "Was ist der Unterschied zwischen Priapus-Shot, P-Shot und PRP?", a: "Es handelt sich um dieselbe Art von Behandlung. Priapus-Shot und P-Shot sind markenähnliche Namen; medizinisch ist es eine Injektion von plättchenreichem Plasma (PRP) in den Penis." },
      { q: "Tut der Priapus-Shot weh?", a: "Vorher wird örtlich betäubt. Viele Männer spüren ein leichtes Unbehagen, die Erfahrungen sind unterschiedlich." },
      { q: "Vergrößert der Priapus-Shot den Penis?", a: "Nein. Es ist keine Behandlung zur Penisvergrößerung, und die Klinik behauptet das auch nicht." },
      { q: "Was kostet ein Priapus-Shot in Antalya?", a: `Der Standard-P-Shot kostet ${gbp(itemPrice("pshot", "GBP"))} (ca. ${pshotEur}). Der Behandlungsplan bestätigt die Gesamtsumme vor der Buchung.` },
      { q: "Spricht die Klinik Deutsch?", a: "Die Kommunikation erfolgt auf Englisch oder Türkisch. Sie können Ihre Fragen auf Englisch per WhatsApp oder über das Formular senden." },
    ],
    sources: ["eau2026", "masterson2023"],
    faqHeading: "Häufige Fragen zum Priapus-Shot",
    englishLink: "P-Shot PRP treatment for erectile dysfunction",
    whatsappMessage: "Hello, I found you via the German page and I am interested in P-Shot. I would like a confidential assessment.",
    modified: DATE,
    ui: deUi,
  },
  {
    lang: "de",
    path: "/de/venoeses-leck",
    enPath: "/venous-leak",
    metaTitle: "Venöses Leck bei Erektionsstörungen: Symptome, Behandlung",
    description: `Venöses Leck (venöse Insuffizienz): Die Erektion lässt schnell nach. Symptome, Diagnose mit Penis-Doppler (${dopplerEur}) und Behandlungsmöglichkeiten.`,
    h1: "Venöses Leck (venogene Erektionsstörung): Symptome, Diagnose und Behandlung",
    breadcrumb: "Venöses Leck",
    eyebrow: "Ratgeber auf Deutsch",
    evidenceLabel: "Individuelle Behandlung",
    answer: {
      q: "Was ist ein venöses Leck?",
      a: "Ein venöses Leck, auch venöse Insuffizienz, kavernöse Insuffizienz oder veno-okklusive Dysfunktion genannt, bedeutet, dass der Penis das Blut nicht gut genug halten kann, um eine Erektion aufrechtzuerhalten. Die Erektion entsteht, lässt dann aber schnell nach. Die Symptome allein bestätigen die Diagnose nicht: Ein Urologe beurteilt sie, häufig mit einer Doppler-Ultraschalluntersuchung des Penis.",
    },
    takeaways: [
      "Typisch ist eine Erektion, die entsteht und dann schnell wieder nachlässt.",
      "Ähnliche Beschwerden können andere Ursachen haben. Eine ärztliche Abklärung ist nötig.",
      "Keine Behandlung ist als Heilung des venösen Lecks belegt. Ziel ist eine zuverlässige, nutzbare Erektion.",
    ],
    sections: [
      {
        heading: "Wie entsteht ein venöses Leck?",
        id: "entstehung",
        paragraphs: [
          "Für eine Erektion muss Blut in den Penis einströmen, und die abführenden Venen müssen zusammengedrückt werden, damit das Blut im Penis bleibt. Beim venösen Leck funktioniert dieser Verschlussmechanismus nicht gut genug, sodass das Blut zu schnell wieder abfließt.",
        ],
      },
      {
        heading: "Welche Symptome hat ein venöses Leck?",
        id: "symptome",
        bullets: [
          "Eine Erektion, die entsteht, aber nicht gehalten werden kann.",
          "Mehr Stimulation nötig oder schneller Verlust der Erektion.",
          "Schlechtes Ansprechen auf Tabletten.",
          "Diese Muster sind nicht spezifisch: Durchblutungs-, Nerven-, Hormon- und psychische Ursachen können ähnlich aussehen.",
        ],
      },
      {
        heading: "Wie wird ein venöses Leck diagnostiziert?",
        id: "diagnose",
        paragraphs: [
          `Die Penis-Doppler-Sonographie (Duplex-Ultraschall), meist nach einer Injektion, die eine Erektion auslöst, misst den Blutfluss in den Penis hinein und hinaus. Ein hoher Blutfluss am Ende der Herzaktion (enddiastolisch) kann auf ein venöses Leck hindeuten. Bei der UZ Clinic Antalya kostet die Untersuchung ${dopplerEur}.`,
        ],
      },
      {
        heading: "Welche Behandlungsmöglichkeiten gibt es?",
        id: "behandlung",
        bullets: [
          "Risikofaktoren behandeln und Tabletten richtig einsetzen: Dosis und Einnahme, Diabetes, Blutdruck, Rauchen und Lebensstil.",
          "Beckenbodentraining: Die Muskeln an der Peniswurzel helfen, das Blut im Penis zu halten.",
          "Vakuumpumpe und Schwellkörper-Injektionen: bewährte Optionen, die unabhängig von der Ursache eine Erektion ermöglichen.",
          "Stoßwellen- und regenerative Therapien: Die Studienlage bei gesichertem venösem Leck ist begrenzt. Sie werden nur besprochen, wenn sie sinnvoll sind, und nicht als Heilung dargestellt.",
          "Penisprothese: bei schwerer Erektionsstörung, die auf andere Behandlungen nicht anspricht.",
        ],
      },
      {
        heading: "Ist ein venöses Leck heilbar?",
        id: "heilbar",
        paragraphs: [
          "Keine Behandlung ist als Heilung belegt. Versprechen, dass ein Naturmittel, ein Nahrungsergänzungsmittel, PRP oder eine feste Zahl von Stoßwellen-Sitzungen das venöse Leck rückgängig macht, sind nicht durch gute Studien gestützt. Fragen Sie jeden Anbieter nach den Belegen für seine Empfehlung.",
        ],
      },
      {
        heading: "Abklärung in Antalya: so läuft es aus dem deutschsprachigen Raum",
        id: "reise",
        bullets: [
          "Schicken Sie Ihre Vorgeschichte und vorhandene Doppler-Befunde für eine vertrauliche Einschätzung aus der Ferne.",
          "Der Urologe beurteilt, ob eine neue Untersuchung nötig ist oder ein früherer Befund ausreicht.",
          "Die Klinik liegt im Kanyon Plaza, Bülent-Ecevit-Boulevard, Muratpaşa, Antalya.",
        ],
      },
    ],
    faqs: [
      { q: "Kann ein venöses Leck plötzlich auftreten?", a: "Die Beschwerden entwickeln sich meist über Monate. Ein plötzlicher Beginn spricht eher für andere Ursachen, etwa Stress, Medikamente oder eine Verletzung, und sollte ärztlich abgeklärt werden." },
      { q: "Kann ein venöses Leck auf natürliche Weise geheilt werden?", a: "Kein Naturmittel und kein Nahrungsergänzungsmittel heilt nachweislich ein venöses Leck. Gesunde Gewohnheiten und Beckenbodentraining können die Erektion unterstützen." },
      { q: "Wie wird ein venöses Leck festgestellt?", a: "Mit einer Penis-Doppler-Sonographie, meist nach einer Injektion, die eine Erektion auslöst, zusammen mit Vorgeschichte und Untersuchung." },
      { q: "Spricht die Klinik Deutsch?", a: "Die Kommunikation erfolgt auf Englisch oder Türkisch. Sie können Ihre Fragen auf Englisch per WhatsApp oder über das Formular senden." },
    ],
    sources: ["eau2026", "aua2018"],
    faqHeading: "Häufige Fragen zum venösen Leck",
    englishLink: "Venous leak: symptoms, diagnosis and treatment",
    whatsappMessage: "Hello, I found you via the German page and I am interested in venous leak assessment. I would like a confidential assessment.",
    modified: DATE,
    ui: deUi,
  },
  {
    lang: "sv",
    path: "/sv/doppler-ultraljud-penis",
    enPath: "/penile-doppler-ultrasound",
    metaTitle: "Ultraljud av penis (Doppler): blodflöde vid erektionsproblem",
    description: `Doppler-ultraljud av penis mäter blodflödet vid erektionsproblem. Så går undersökningen till, gör det ont och pris i Antalya (${dopplerEur}).`,
    h1: "Ultraljud av penis (Doppler): blodflöde vid erektionsproblem",
    breadcrumb: "Doppler-ultraljud av penis",
    eyebrow: "Undersökning, guide på svenska",
    evidenceLabel: "Etablerad undersökning",
    answer: {
      q: "Vad är ett Doppler-ultraljud av penis?",
      a: "Ett Doppler-ultraljud av penis (duplexundersökning) mäter hur blodet strömmar in i och ut ur penis. Det hjälper urologen att avgöra om erektionsproblem beror på nedsatt blodtillförsel i artärerna eller på ett venöst läckage, och det kan påverka vilka behandlingar som är relevanta. Undersökningen används hos utvalda män, inte hos alla, och den behandlar inte erektionsproblem i sig.",
    },
    takeaways: [
      "Visar hur bra blodet strömmar in i och stannar kvar i penis.",
      "Kan skilja mellan nedsatt arteriell tillförsel och venöst läckage.",
      `Pris hos UZ Clinic Antalya: ${dopplerEur}.`,
    ],
    sections: [
      {
        heading: "Hur går undersökningen till?",
        id: "forlopp",
        steps: [
          { title: "Förberedelse", text: "Läkaren går igenom din sjukhistoria och förklarar undersökningen. Du får besked om någon medicin behöver justeras." },
          { title: "Framkallad erektion", text: "Oftast injiceras en liten dos kärlvidgande läkemedel i penis för att framkalla en erektion." },
          { title: "Ultraljud", text: "En ultraljudsgivare mäter blodets hastighet i penis artärer och bedömer om blodet hålls kvar." },
          { title: "Tolkning", text: "Urologen bedömer resultaten tillsammans med din sjukhistoria och undersökning." },
        ],
      },
      {
        heading: "Undersökning av blodflödet i penis",
        id: "blodflode",
        paragraphs: [
          "Vid erektionsproblem är Doppler-ultraljud den vanligaste undersökningen av blodflödet i penis. Den mäter hur snabbt blodet strömmar in och visar om blodet hålls kvar under erektionen. Det hjälper till att skilja mellan ett problem med tillförseln (artärerna) och ett venöst läckage, där blodet rinner ut för snabbt.",
          "Ultraljudet kan samtidigt visa förkalkningar eller ett plack i penis, som vid Peyronies sjukdom (krokig penis).",
        ],
      },
      {
        heading: "Gör det ont, och vilka är riskerna?",
        id: "risker",
        bullets: [
          "Injektionen kan ge ett kort obehag. Själva ultraljudet gör inte ont.",
          "Läkemedlet kan i sällsynta fall ge en för långvarig erektion. Sök akut vård om en erektion varar längre än fyra timmar.",
          "Nervositet under undersökningen kan begränsa erektionen och mätvärdena, vilket läkaren tar hänsyn till.",
          "Många män behandlas utan Doppler-ultraljud. Det är mest användbart när man misstänker ett problem med blodflödet.",
        ],
      },
      {
        heading: "Vad kostar ett Doppler-ultraljud av penis i Turkiet?",
        id: "pris",
        paragraphs: [
          `Hos UZ Clinic Antalya kostar ett Doppler-ultraljud av penis ${dopplerEur}. Tillsammans med ett omfattande blodprov kostar paketet ${bloodDopplerEur}. Samma priser gäller i Istanbul.`,
          `Din skriftliga behandlingsplan bekräftar totalen innan du bokar. Belopp i euro bygger på fasta referenskurser från ${REFERENCE_RATES_DATE}.`,
        ],
      },
      {
        heading: "Undersökning i Antalya: så går det till från Sverige",
        id: "resa",
        bullets: [
          "Börja med en konfidentiell bedömning på distans: skicka din historik, medicinering och eventuella tidigare ultraljudsrapporter.",
          "Urologen bedömer om en ny undersökning behövs eller om en tidigare rapport räcker.",
          "Undersökningen kan ingå i den personliga bedömningen i Antalya, så den kräver ingen extra resa.",
          "Kliniken ligger i Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya. Det finns också en samarbetande klinik i Istanbul.",
        ],
      },
    ],
    faqs: [
      { q: "Gör ett Doppler-ultraljud av penis ont?", a: "Injektionen kan ge ett kort obehag. Själva ultraljudet gör inte ont. Upplevelsen varierar." },
      { q: "Kan ultraljud visa ett plack i penis?", a: "Ja. Ultraljud kan visa ett plack eller en förkalkning i penis, som vid Peyronies sjukdom, och samtidigt mäta blodflödet." },
      { q: "Vad kostar ett Doppler-ultraljud av penis i Antalya?", a: `Ett Doppler-ultraljud av penis kostar ${dopplerEur} hos UZ Clinic Antalya. Med ett omfattande blodprov kostar paketet ${bloodDopplerEur}.` },
      { q: "Behöver jag ett Doppler-ultraljud före behandling?", a: "Inte alltid. Det är mest användbart när man misstänker ett problem med blodflödet eller före vissa behandlingar. Urologen avgör det." },
      { q: "Talar kliniken svenska?", a: "Kommunikationen sker på engelska eller turkiska. Du kan skicka dina frågor på engelska via WhatsApp eller formuläret." },
    ],
    sources: ["eau2026", "aua2018"],
    faqHeading: "Vanliga frågor om ultraljud av penis",
    englishLink: "Penile Doppler ultrasound for erectile dysfunction",
    whatsappMessage: "Hello, I found you via the Swedish page and I am interested in a penile Doppler ultrasound. I would like a confidential assessment.",
    modified: DATE,
    ui: svUi,
  },
  {
    lang: "sv",
    path: "/sv/p-shot",
    enPath: "/p-shot",
    metaTitle: "P-Shot (Priapus Shot) i Antalya: behandling, risker, pris",
    description: `P-Shot (Priapus Shot, PRP) vid erektionsproblem: så går det till, risker, vad forskningen visar och pris i Antalya (${pshotEur}). Bedömning av urolog.`,
    h1: "P-Shot (Priapus Shot) i Antalya, Turkiet: behandling, risker och pris",
    breadcrumb: "P-Shot",
    eyebrow: "Behandlingsguide på svenska",
    evidenceLabel: "Evidensläge: experimentell",
    answer: {
      q: "Vad är P-Shot?",
      a: "P-Shot, även kallad Priapus Shot eller PRP-behandling av penis, är en injektion av trombocytrik plasma (PRP) från ditt eget blod i penis vävnad. Vissa kliniker använder den som regenerativ behandling vid erektionsproblem. Behandlingen är experimentell: Europeiska urologföreningen (EAU) rekommenderar i sina riktlinjer från 2026 PRP vid erektionsproblem endast inom kliniska studier. Om den passar dig avgör urologen efter en bedömning.",
    },
    takeaways: [
      "Ditt eget blod bereds till trombocytrik plasma och injiceras efter lokalbedövning. Du går hem samma dag.",
      "Forskningen är splittrad och behandlingen är experimentell. Inget resultat garanteras.",
      `Standard P-Shot hos UZ Clinic Antalya: ${gbp(itemPrice("pshot", "GBP"))} (ca ${pshotEur}).`,
    ],
    sections: [
      {
        heading: "Hur går en P-Shot-behandling till?",
        id: "forlopp",
        steps: [
          { title: "Bedömning och samtycke", text: "Urologen går igenom dina besvär och din sjukhistoria, undersöker dig och förklarar evidens, risker och alternativ. Du ger skriftligt samtycke före behandlingen." },
          { title: "Blodprov", text: "En liten mängd blod tas sterilt från armen." },
          { title: "Beredning av PRP", text: "Blodet centrifugeras så att blodplättarna koncentreras till trombocytrik plasma." },
          { title: "Bedövning och injektion", text: "Efter lokalbedövning injicerar läkaren PRP i penis vävnad. Behandlingen sker polikliniskt." },
          { title: "Eftervård", text: "Du får skriftliga eftervårdsråd, varningstecken och en kontaktperson för frågor, även efter hemkomsten." },
        ],
      },
      {
        heading: "Vem kan den passa, och vem inte?",
        id: "lamplighet",
        bullets: [
          "Möjligt: män med en fysisk orsak till erektionsproblem som förstår att behandlingen är experimentell och redan har diskuterat beprövade alternativ.",
          "Beror på orsaken: vid svår nervskada eller långt gången kärlsjukdom kan effekten bli begränsad.",
          "Troligen inte lämpligt: aktiv infektion, blodkoagulationsrubbning eller blodförtunnande, lågt antal blodplättar, cancerbehandling eller nedsatt immunförsvar.",
          "Utred först: smärta, krökning eller en knöl i penis (möjlig Peyronies sjukdom) och obehandlad hjärtsjukdom eller diabetes.",
        ],
      },
      {
        heading: "Vad visar forskningen?",
        id: "forskning",
        paragraphs: [
          "Några randomiserade studier rapporterar bättre resultat på erektionsformulär efter PRP än efter placebo. En randomiserad, placebokontrollerad studie från 2023 fann dock ingen skillnad och ingen förändring i Doppler-mätningar efter sex månader. Översiktsstudier ser lovande signaler men små och olikartade studier.",
          "Därför diskuterar kliniken PRP endast som ett experimentellt alternativ efter bedömning. P-Shot förstorar inte penis och en bestående effekt kan inte utlovas.",
        ],
      },
      {
        heading: "Möjliga biverkningar",
        id: "biverkningar",
        bullets: [
          "Vanligt: tillfällig smärta, ömhet, blåmärke, rodnad eller svullnad vid injektionsstället.",
          "Blödning eller blåmärke, med högre risk vid blodförtunnande eller koagulationsrubbningar.",
          "Infektion, som vid alla injektioner.",
          "Sök vård direkt vid feber, spridande rodnad, var, svår eller tilltagande smärta, kraftig blödning, svårt att kissa eller en erektion som varar längre än fyra timmar.",
        ],
      },
      {
        heading: "Vad kostar en P-Shot i Turkiet?",
        id: "pris",
        paragraphs: [
          `Hos UZ Clinic Antalya kostar standard P-Shot ${gbp(itemPrice("pshot", "GBP"))} (ca ${pshotEur}) och G-Cell Power P-Shot ${gbp(itemPrice("gcell", "GBP"))} (ca ${gcellEur}). Blodprov och Doppler-ultraljud av penis kostar tillsammans ${bloodDopplerEur}.`,
          `Belopp i euro bygger på fasta referenskurser från ${REFERENCE_RATES_DATE}, inte dagsaktuella kurser. Din skriftliga behandlingsplan bekräftar totalen innan du bokar. Priset säger inget om resultatet.`,
        ],
      },
      {
        heading: "Behandling i Antalya: så går det till från Sverige",
        id: "resa",
        bullets: [
          "Börja med en konfidentiell bedömning på distans: ålder, besvär, mediciner och eventuella provsvar.",
          "Koordinatorn planerar resan först när urologen bedömer att en plan är rimlig. Det finns direktflyg till Antalya från Sverige.",
          "Kliniken ligger i Kanyon Plaza, Bülent Ecevit Boulevard, Muratpaşa, Antalya. Det finns också en samarbetande klinik i Istanbul.",
          "Efter hemkomsten har du fortsatt kontakt för frågor och eftervård.",
        ],
      },
    ],
    faqs: [
      { q: "Är P-Shot bevisat effektiv vid erektionsproblem?", a: "Nej. Vissa studier rapporterar förbättring, andra fann ingen skillnad mot placebo. EAU:s riktlinjer från 2026 rekommenderar PRP vid erektionsproblem endast inom kliniska studier." },
      { q: "Vad är skillnaden mellan P-Shot, Priapus Shot och PRP?", a: "Det är samma typ av behandling. P-Shot och Priapus Shot är varumärkesliknande namn; den medicinska termen är en injektion av trombocytrik plasma (PRP) i penis." },
      { q: "Gör P-Shot ont?", a: "Området bedövas lokalt först. Många män känner ett lätt obehag, men upplevelsen varierar." },
      { q: "Förstorar P-Shot penis?", a: "Nej. Det är ingen penisförstoring och kliniken påstår inte det." },
      { q: "Vad kostar en P-Shot i Antalya?", a: `Standard P-Shot kostar ${gbp(itemPrice("pshot", "GBP"))} (ca ${pshotEur}). Behandlingsplanen bekräftar totalen innan bokning.` },
      { q: "Talar kliniken svenska?", a: "Kommunikationen sker på engelska eller turkiska. Du kan skicka dina frågor på engelska via WhatsApp eller formuläret." },
    ],
    sources: ["eau2026", "masterson2023"],
    faqHeading: "Vanliga frågor om P-Shot",
    englishLink: "P-Shot PRP treatment for erectile dysfunction",
    whatsappMessage: "Hello, I found you via the Swedish page and I am interested in P-Shot. I would like a confidential assessment.",
    modified: DATE,
    ui: svUi,
  },
  {
    lang: "ar",
    path: "/ar/penile-doppler",
    enPath: "/penile-doppler-ultrasound",
    metaTitle: "فحص دوبلر القضيب لضعف الانتصاب في تركيا | أنطاليا",
    description: `فحص دوبلر القضيب يقيس تدفق الدم لمعرفة سبب ضعف الانتصاب. كيف يُجرى الفحص، هل هو مؤلم، والسعر في أنطاليا (${dopplerUsd}).`,
    h1: "فحص دوبلر القضيب لمعرفة سبب ضعف الانتصاب",
    breadcrumb: "فحص دوبلر القضيب",
    eyebrow: "فحص تشخيصي، دليل بالعربية",
    evidenceLabel: "فحص معتمد",
    answer: {
      q: "ما هو فحص دوبلر القضيب؟",
      a: "فحص دوبلر القضيب (الموجات فوق الصوتية الدوبلرية) يقيس كيف يتدفق الدم إلى القضيب ويخرج منه. يساعد طبيب المسالك البولية على معرفة ما إذا كان ضعف الانتصاب ناتجًا عن ضعف تدفق الدم في الشرايين أو عن تسرّب وريدي، وهذا قد يغيّر العلاج المناسب. يُستخدم الفحص لدى بعض الرجال وليس للجميع، ولا يعالج ضعف الانتصاب بحد ذاته.",
    },
    takeaways: [
      "يُظهر مدى جودة تدفق الدم إلى القضيب وبقائه فيه أثناء الانتصاب.",
      "يميّز بين ضعف التروية الشريانية والتسرّب الوريدي.",
      `السعر في UZ Clinic أنطاليا: ${dopplerUsd} (حوالي ${dopplerEur}).`,
    ],
    sections: [
      {
        heading: "كيف يُجرى فحص دوبلر القضيب؟",
        id: "procedure",
        steps: [
          { title: "التحضير", text: "يراجع الطبيب تاريخك المرضي ويشرح الفحص، ويخبرك إذا كان أي دواء يحتاج إلى تعديل." },
          { title: "إحداث الانتصاب", text: "في الغالب تُحقن جرعة صغيرة من دواء موسّع للأوعية في القضيب لإحداث انتصاب." },
          { title: "الفحص بالموجات فوق الصوتية", text: "يقيس المسبار سرعة تدفق الدم في شرايين القضيب ويقيّم ما إذا كان الدم يبقى داخله." },
          { title: "تفسير النتائج", text: "يقيّم طبيب المسالك البولية النتائج مع تاريخك المرضي والفحص السريري." },
        ],
      },
      {
        heading: "ماذا تُظهر نتائج الفحص؟",
        id: "results",
        paragraphs: [
          "ينظر الطبيب عادةً إلى سرعة دخول الدم إلى القضيب (السرعة الانقباضية القصوى) وإلى سرعة التدفق في المرحلة الانبساطية. انخفاض السرعة القصوى قد يشير إلى ضعف التروية الشريانية، بينما ارتفاع السرعة الانبساطية قد يشير إلى تسرّب وريدي. يمكن للفحص أيضًا أن يُظهر تكلّسات أو لويحة في القضيب كما في مرض بيروني (انحناء القضيب).",
        ],
      },
      {
        heading: "هل الفحص مؤلم؟ وما هي المخاطر؟",
        id: "risks",
        bullets: [
          "قد تسبب الحقنة انزعاجًا قصيرًا، أما الفحص نفسه فلا يسبب ألمًا.",
          "نادرًا ما يسبب الدواء انتصابًا يطول أكثر من اللازم. اطلب المساعدة الطبية فورًا إذا استمر الانتصاب أكثر من أربع ساعات.",
          "التوتر أثناء الفحص قد يحدّ من الانتصاب ومن دقة القياسات، ويأخذ الطبيب ذلك في الاعتبار.",
          "كثير من الرجال يُعالَجون دون فحص دوبلر. يكون الفحص أكثر فائدة عند الاشتباه بمشكلة في تدفق الدم.",
        ],
      },
      {
        heading: "كم سعر فحص دوبلر القضيب في تركيا؟",
        id: "price",
        paragraphs: [
          `في UZ Clinic أنطاليا يبلغ سعر فحص دوبلر القضيب ${dopplerUsd} (حوالي ${dopplerEur}). ومع تحاليل الدم الشاملة يبلغ سعر الباقة ${bloodDopplerUsd} (حوالي ${bloodDopplerEur}). الأسعار نفسها في إسطنبول.`,
          `تؤكد خطة العلاج المكتوبة المبلغ الإجمالي قبل الحجز. تعتمد الأسعار بالدولار واليورو على أسعار صرف مرجعية ثابتة بتاريخ ${REFERENCE_RATES_DATE}.`,
        ],
      },
      {
        heading: "الفحص في أنطاليا: كيف تتم الرحلة من دول الخليج",
        id: "travel",
        bullets: [
          "ابدأ بتقييم سري عن بُعد: أرسل تاريخك المرضي وأدويتك وأي تقارير دوبلر سابقة.",
          "يقرر الطبيب ما إذا كان فحص جديد ضروريًا أم أن تقريرًا سابقًا يكفي.",
          "يمكن إجراء الفحص ضمن التقييم الشخصي في أنطاليا دون الحاجة إلى رحلة إضافية.",
          "تقع العيادة في كانيون بلازا، شارع بولنت أجاويد، موراتباشا، أنطاليا، وهناك عيادة شريكة في إسطنبول. يمكن للمنسق ترتيب الفندق والتنقلات.",
        ],
      },
    ],
    faqs: [
      { q: "هل فحص دوبلر القضيب مؤلم؟", a: "قد تسبب الحقنة انزعاجًا قصيرًا، أما الفحص نفسه فلا يسبب ألمًا. تختلف التجربة من شخص لآخر." },
      { q: "كم سعر فحص دوبلر القضيب في أنطاليا؟", a: `يبلغ السعر ${dopplerUsd} (حوالي ${dopplerEur}) في UZ Clinic أنطاليا، ومع تحاليل الدم الشاملة ${bloodDopplerUsd}.` },
      { q: "هل أحتاج إلى فحص دوبلر قبل العلاج؟", a: "ليس دائمًا. يكون الفحص أكثر فائدة عند الاشتباه بمشكلة في تدفق الدم أو قبل بعض العلاجات، ويقرر الطبيب ذلك." },
      { q: "هل يمكنني إرسال تقرير دوبلر قديم؟", a: "نعم. أرسله مع حالتك وسيقيّم الطبيب ما إذا كان كافيًا أم أن فحصًا جديدًا سيعطي معلومات أكثر." },
      { q: "هل تتحدث العيادة العربية؟", a: "يتم التواصل باللغة الإنجليزية أو التركية. يمكنك إرسال أسئلتك بالإنجليزية عبر واتساب أو النموذج." },
    ],
    sources: ["eau2026", "aua2018"],
    faqHeading: "أسئلة شائعة عن فحص دوبلر القضيب",
    whatsappMessage: "Hello, I found you via the Arabic page and I am interested in a penile Doppler ultrasound. I would like a confidential assessment.",
    modified: DATE,
    ui: arUi,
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
  "/p-shot": [{ lang: "nl", label: "Lees deze gids in het Nederlands", path: "/nl/priapus-shot" }, { lang: "de", label: "Diesen Ratgeber auf Deutsch lesen", path: "/de/priapus-shot" }, { lang: "sv", label: "Läs guiden på svenska", path: "/sv/p-shot" }],
  "/price": [{ lang: "nl", label: "Priapus-shot prijs in het Nederlands", path: "/nl/priapus-shot" }, { lang: "de", label: "Priapus-Shot Kosten (Deutsch)", path: "/de/priapus-shot" }, { lang: "sv", label: "P-Shot pris (svenska)", path: "/sv/p-shot" }],
  "/p-shot-turkey": [{ lang: "nl", label: "Priapus-shot in Turkije (Nederlands)", path: "/nl/priapus-shot" }, { lang: "de", label: "Priapus-Shot in der Türkei (Deutsch)", path: "/de/priapus-shot" }, { lang: "sv", label: "P-Shot i Turkiet (svenska)", path: "/sv/p-shot" }],
  "/p-shot-antalya": [{ lang: "nl", label: "Priapus-shot in Antalya (Nederlands)", path: "/nl/priapus-shot" }, { lang: "de", label: "Priapus-Shot in Antalya (Deutsch)", path: "/de/priapus-shot" }, { lang: "sv", label: "P-Shot i Antalya (svenska)", path: "/sv/p-shot" }],
  "/penile-doppler-ultrasound": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/penil-doppler-ultralyd" }, { lang: "sv", label: "Läs guiden på svenska", path: "/sv/doppler-ultraljud-penis" }, { lang: "de", label: "Venöses Leck und Penis-Doppler (Deutsch)", path: "/de/venoeses-leck" }, { lang: "ar", label: "اقرأ هذا الدليل بالعربية", path: "/ar/penile-doppler" }],
  "/penile-doppler-antalya": [{ lang: "da", label: "Penil Doppler-ultralyd i Antalya (dansk)", path: "/da/penil-doppler-ultralyd" }, { lang: "sv", label: "Doppler-ultraljud av penis i Antalya (svenska)", path: "/sv/doppler-ultraljud-penis" }, { lang: "ar", label: "فحص دوبلر القضيب في أنطاليا (بالعربية)", path: "/ar/penile-doppler" }],
  "/venous-leak": [{ lang: "da", label: "Penil Doppler-ultralyd (dansk)", path: "/da/penil-doppler-ultralyd" }, { lang: "de", label: "Diesen Ratgeber auf Deutsch lesen", path: "/de/venoeses-leck" }, { lang: "sv", label: "Doppler-ultraljud av penis (svenska)", path: "/sv/doppler-ultraljud-penis" }, { lang: "ar", label: "فحص دوبلر القضيب (بالعربية)", path: "/ar/penile-doppler" }],
  "/peyronies-disease": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/peyronies-sygdom" }, { lang: "ar", label: "فحص دوبلر القضيب (بالعربية)", path: "/ar/penile-doppler" }],
  "/penile-implant": [
    { lang: "da", label: "Peyronies sygdom (dansk)", path: "/da/peyronies-sygdom" },
    { lang: "da", label: "Rejsning efter prostataoperation (dansk)", path: "/da/rejsning-efter-prostataoperation" },
  ],
  "/erectile-dysfunction-after-prostate-surgery": [{ lang: "da", label: "Læs denne guide på dansk", path: "/da/rejsning-efter-prostataoperation" }],
  "/penile-rehabilitation": [{ lang: "da", label: "Rejsning efter prostataoperation (dansk)", path: "/da/rejsning-efter-prostataoperation" }],
};
