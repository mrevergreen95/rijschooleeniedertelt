export interface ServiceSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const serviceContent: Record<string, ServiceSEOContent> = {
  'autorijles-schakelauto': {
    metaTitle: 'Autorijles Schakelauto Zaandam | Een Ieder Telt',
    metaDescription:
      'Leer schakelen in een moderne lesauto bij Rijschool Een Ieder Telt in Zaandam. Geduldige begeleiding, les op jouw tempo. Boek nu je proefles en maak kennis.',
    keywords:
      'autorijles schakelauto Zaandam, rijles schakelen Zaandam, rijschool schakelauto Zaanstreek, rijbewijs B schakelauto, handgeschakeld rijlessen Purmerend',
    subheading:
      'In een handgeschakelde auto rijden betekent dat je na je examen in elke auto de weg op kunt. Ik leer je de koppeling, het schakelen en het kijkgedrag daaromhend stap voor stap aan, in een rustig tempo dat bij jou past.',
    benefits: [
      'Lessen in een moderne, goed onderhouden schakelauto',
      'Geduldige uitleg van koppeling en versnellingspook',
      'Oefenen op rustige routes in de Zaanstreek',
      'Elke les een duidelijk leerdoel en eerlijke terugkoppeling',
      'Alleen examen doen als je er echt klaar voor bent',
    ],
    sections: [
      {
        id: 'waarom-schakelen',
        heading: 'Waarom kiezen voor een schakelauto?',
        paragraphs: [
          'Met een rijbewijs B op een handgeschakelde auto mag je straks zowel handgeschakeld als automatisch rijden. Dat geeft vrijheid: je kiest later zelf welke auto je koopt, leent of huurt. Werkgevers die een personenauto ter beschikking stellen, gaan er bovendien vaak van uit dat je kunt schakelen.',
          'Tijdens mijn lessen bouw je de automatisering van schakelen rustig op. Eerst oefenen we koppeling en remmen op een stil terrein, daarna breid ik het uit naar woonwijken, dorpskernen en uiteindelijk de snelweg. Zo groeit schakelen van bewuste handeling naar iets dat vanzelf gaat.',
        ],
        bullets: [
          'Vrije keuze van auto na je examen, handgeschakeld of automaat',
          'Meer controle over de auto in de bergen, bij aanhangers of in de sneeuw',
          'Betere motorbeheersing, wat het examen ten goede komt',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Zo pak ik het lesgeven aan',
        paragraphs: [
          'Elke les begint met een korte voorbespreking en eindigt met een rustige nabespreking. Ik leg bij elke nieuwe handeling uit waarom we die doen, demonstreer hem eerst zelf en laat je daarna in je eigen tempo oefenen. Maak je een fout? Dan is dat juist een leermoment waar we samen van doorgroeien.',
          'Ik houd een persoonlijk lesdossier bij, zodat we precies kunnen zien welke onderdelen al goed gaan en waar we nog aan werken. Zo ben je nooit te vroeg en ook niet onnodig lang onderweg.',
        ],
        bullets: [
          'Les 1 tot en met 5: beheersing van de auto op rustig terrein en in woonwijken',
          'Les 6 tot en met 10: verkeersinzicht in Zaandam, kruispunten en voorrangsregels',
          'Vanaf les 10: bottleneck, parkeren, snelweg en examenroutes',
        ],
      },
      {
        id: 'faqs-schakel',
        heading: 'Wat je verder nog wilt weten',
        paragraphs: [
          'Ik geef mijn lessen in een moderne lesauto met dubbele koppeling, zodat ik veilig kan bijsturen. De auto is voorzien van alle comfort en is altijd netjes onderhouden. Je start je opleiding wanneer jij er klaar voor bent; er is geen minimum- of maximumaantal lessen per week.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel lessen heb ik nodig om te leren schakelen?',
        answer:
          'Dat verschilt per persoon. De meeste leerlingen beheersen de basis van koppelen en schakelen na vijf tot acht lessen. Vanaf dat moment richten we ons op verkeersinzicht en examenvaardigheden.',
      },
      {
        question: 'Kan ik ook lessen volgen als ik nog geen theorie heb gehaald?',
        answer:
          'Zeker, je mag de auto op met lessen zodra je 17 jaar bent. Je hebt alleen je theoriecertificaat nodig voordat je het praktijkexamen mag doen. Ik adviseer je graag hoe je theorie en praktijk slim kunt combineren.',
      },
      {
        question: 'Geef je ook les als ik onhandig ben met koppelen?',
        answer:
          'Ja. Iedereen leert op een eigen manier. Ik gebruik oefenstrategieën die passen bij jouw tempo, zodat je zonder druk een soepele koppeling leert beheersen. Geduld staat bij mij centraal.',
      },
      {
        question: 'Is de lesauto handgeschakeld of kan ik ook automatisch rijden?',
        answer:
          'Ik geef mijn lessen op een handgeschakelde lesauto, zodat je een volwaardig rijbewijs B haalt waarmee je straks in alle personenauto’s mag rijden.',
      },
    ],
  },

  'proefles-intake': {
    metaTitle: 'Proefles en Intake in Zaandam | Een Ieder Telt',
    metaDescription:
      'Ontdek of het klik tussen ons is: neem een proefles van 60 minuten bij Rijschool Een Ieder Telt in Zaandam. Inclusief persoonlijk intakegesprek. Boek nu voor 60 euro.',
    keywords:
      'proefles rijschool Zaandam, proefles rijbewijs Zaanstreek, intakegesprek rijschool, rijles kennismaken Zaandam, proefles 60 minuten',
    subheading:
      'Een proefles is de beste manier om te ontdekken of mijn manier van lesgeven bij jou past. In 60 minuten maken we kennis, bespreken we je wensen en rij je voor het eerst in een lesauto.',
    benefits: [
      'Kennismaken met mijn lesstijl zonder verplichtingen',
      'Persoonlijk intakegesprek over jouw leerdoelen',
      'Bij pakketten krijg je de proefles volledig in lestijd terugvergoed',
      'Eerlijke inschatting van het aantal lessen dat je nodig hebt',
      'Direct een persoonlijk opleidingsplan op maat',
    ],
    sections: [
      {
        id: 'hoe-gaat-een-proefles',
        heading: 'Hoe ziet een proefles eruit?',
        paragraphs: [
          'We beginnen met een kop koffie of thee en een gesprek van ongeveer tien minuten. Ik luister naar je verwachtingen, je planning en eventuele spanningen. Vind je verkeer spannend, heb je een drukke agenda of wil je juist zo snel mogelijk je rijbewijs? Alles is bespreekbaar.',
          'Daarna stappen we samen in de lesauto. Je rijdt een rustige route in Zaandam, waarin je de basis van de auto leert kennen: starten, stoppen, sturen en schakelen. Ik geef je daarbij alle ruimte om vragen te stellen en dingen in je eigen tempo te ontdekken.',
        ],
        bullets: [
          'Kennisgesprek van ongeveer 10 minuten aan het begin',
          'Ongeveer 40 minuten zelf rijden op een rustige oefenroute',
          'Afsluitend eerlijk advies over het aantal lessen dat jij nodig hebt',
        ],
      },
      {
        id: 'wat-levert-het-op',
        heading: 'Wat levert de proefles je op?',
        paragraphs: [
          'Na de proefles weet je precies waar je staat. Ik geef je een persoonlijke adviesopvolging, met een eerlijke inschatting van het aantal lessen dat je waarschijnlijk nodig hebt om je examen te halen. Geen verkooppraatjes, alleen een reëel plan.',
          'Kies je daarna voor een pakket van 10, 20, 30 of 40 lessen? Dan verreken ik de kosten van de proefles volledig in je lestijd. Je betaalt dus uiteindelijk niets extra voor de kennismaking.',
        ],
        bullets: [
          'Persoonlijk opleidingsplan dat je mee naar huis mag nemen',
          'Advies over theorie en praktijk combineren',
          'Ruimte voor al je vragen over examens, pakketten en tarieven',
        ],
      },
      {
        id: 'voor-wie',
        heading: 'Voor wie is de proefles bedoeld?',
        paragraphs: [
          'Voor iedereen die wil beginnen met rijlessen: van leerlingen die nog nooit achter een stuur hebben gezeten tot rijbewijsbezitters die overwegen te gaan opfrissen. Ook ouders van jonge leerlingen die willen ervaren of hun zoon of dochter zich op zijn gemak voelt, zijn van harte welkom om de proefles bij te wonen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost een proefles?',
        answer:
          'Een proefles van 60 minuten kost 60 euro. Neem je daarna een pakket, dan krijg je dit bedrag volledig terugvergoed in je lestijd. Je betaalt de proefles dus in feite alleen als je geen pakket afneemt.',
      },
      {
        question: 'Heb ik theorie nodig voordat ik een proefles kan doen?',
        answer:
          'Nee. Je mag op de openbare weg lessen volgen zonder theoriecertificaat, mits je minimaal 17 jaar bent. Alleen voor het praktijkexamen heb je een geldig theoriecertificaat nodig.',
      },
      {
        question: 'Kunnen ouders of begeleiders meekomen naar de proefles?',
        answer:
          'Ja, dat vind ik juist fijn. Zo kunnen ouders of begeleiders mijn lesstijl ervaren en weet iedereen wat er van de opleiding verwacht mag worden.',
      },
      {
        question: 'Wat als de proefles me niet bevalt?',
        answer:
          'Dan zeg ik dat met alle begrip. Je zit nergens aan vast en kunt vrijblijvend kiezen of je verder gaat. Ik help je dan desgewenst graag met een doorverwijzing naar een collega-rijschool.',
      },
    ],
  },

  'spoedcursus-rijopleiding': {
    metaTitle: 'Spoedcursus Rijbewijs Zaandam | Een Ieder Telt',
    metaDescription:
      'In korte tijd je rijbewijs B halen met een spoedcursus van Rijschool Een Ieder Telt in Zaandam. Versnelde opleiding, persoonlijk plan. Vraag vandaag je optie aan.',
    keywords:
      'spoedcursus rijbewijs Zaandam, versnelde rijopleiding Zaanstreek, spoed rijschool Purmerend, rijbewijs in korte tijd, intensieve rijcursus',
    subheading:
      'Soms moet het snel: een nieuwe baan, een verhuizing of een examenperiode. Met een spoedcursus kom je in een paar weken tot je praktijkexamen, met dezelfde persoonlijke aandacht als tijdens mijn reguliere lessen.',
    benefits: [
      'In korte tijd naar je praktijkexamen',
      'Vaste instructeur gedurende de hele cursus',
      'Persoonlijk lesrooster, ook overdag en in vakanties',
      'Realistische inschatting vooraf van haalbaarheid',
      'Volledig voorbereid, geen korte duur alleen om snelheid',
    ],
    sections: [
      {
        id: 'hoe-werkt-een-spoedcursus',
        heading: 'Hoe werkt een spoedcursus?',
        paragraphs: [
          'We plannen jouw lessen in de korte periode die jij voor ogen hebt, vaak meerdere lessen per dag of per week. Ik stel een lesprogramma samen waarin elk uur effectief wordt gebruikt, zodat je sneller door de leerstof gaat dan in een wekelijkse ritme.',
          'Omdat ik als enige instructeur werk, krijg je in de gehele cursus dezelfde rustige begeleiding en dezelfde lesauto. Dat geeft houvast en zorgt dat je niet twee keer hoeft aan te wennen.',
        ],
        bullets: [
          'Lesprogramma afgestemd op jouw examen datum',
          'Veel oefenen op echte examenroutes in Zaandam en omgeving',
          'Tussentijdse toets als proefexamen om je niveau te meten',
        ],
      },
      {
        id: 'hoe-snel-kan-het',
        heading: 'Hoe snel kun je gereed zijn?',
        paragraphs: [
          'Dat hangt af van je startpunt. Heb je al some ervaring, dan kun je met een korte spoedcursus van een paar dagen tot twee weken examenklaar zijn. Begin je volledig nieuw, dan realistisch rekenen op enkele weken tot ongeveer twee maanden. Ik geef vooraf een eerlijke inschatting en beloof nooit iets dat ik niet waar kan maken.',
          'Belangrijk om te weten: of je je examen haalt, hangt niet alleen af van het aantal lessen maar ook van je beschikbaarheid en de examendruk van het CBR. Ik help je met een plan dat realistisch is, en leg altijd uit waarom ik een bepaald tempo adviseer.',
        ],
        bullets: [
          'Advies over de kans van slagen vooraf, zonder mooie praatjes',
          'Hulp bij het aanvragen van een examen en eventueel tussentijdse toets',
          'Ook voor herexamen of opfrissen van bestaande vaardigheden',
        ],
      },
      {
        id: 'kosten-spoedcursus',
        heading: 'Wat kost een spoedcursus?',
        paragraphs: [
          'Ik rekend bij spoedcursussen met dezelfde tarieven als bij reguliere lessen. Kies je voor een pakket van 10, 20, 30 of 40 lessen, dan betaal je het vaste pakketbedrag en krijg je de proefles gratis. Termijnbetaling is mogelijk, zodat een spoedcursus niet meteen een groot bedrag hoeft te betekenen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik een spoedcursus doen als ik al een keer ben gezakt?',
        answer:
          'Ja, dat komt vaak voor. We kijken dan samen naar de punten waarop je bent afgegaan en richten de spoedcursus daarop. Ook kan ik je een tussentijdse toets aanraden om je niveau objectief te meten.',
      },
      {
        question: 'Hoe snel kan een spoedcursus starten?',
        answer:
          'Dat hangt af van mijn agenda en de beschikbaarheid van een examen bij het CBR. Neem contact op met jouw wensperiode, dan geef ik direct een eerlijke optie. Vaak kan binnen enkele dagen tot een paar weken gestart worden.',
      },
      {
        question: 'Is een spoedcursus minder goed dan gewone rijlessen?',
        answer:
          'Nee, mits je genoeg tijd neemt om tussendoor te herhalen. De lesstof is hetzelfde; we comprimeren alleen de periode. Ik controleer daarbij zorgvuldig of je elk onderdeel echt beheerst voordat we doorgaan.',
      },
      {
        question: 'Kan ik met een spoedcursus ook een tussentijdse toets doen?',
        answer:
          'Ja, dat raak ik zelfs aan. Een tussentijdse toets geeft je echte examenervaring en kan als officiële nieuwste poging tellen, mits tijdig gepland. Dat vermindert examenstress en vergroot je kans van slagen.',
      },
    ],
  },

  '2todrive-rijlessen': {
    metaTitle: '2toDrive Rijlessen vanaf 16,5 Jaar | Een Ieder Telt',
    metaDescription:
      'Met 2toDrive start je bij Rijschool Een Ieder Telt al met rijlessen als je 16,5 jaar bent. Praktijkexamen vanaf je 17e, begeleid rijden tot 18. Vraag nu je proefles aan.',
    keywords:
      '2toDrive Zaandam, rijlessen vanaf 16,5 jaar, begeleid rijden Zaanstreek, rijbewijs met 17 jaar, rijschool jeugd Zaandam, 2toDrive ouders begeleider',
    subheading:
      'Met 2toDrive mag je al starten met rijlessen als je 16,5 jaar bent en je praktijkexamen doen op je 17e verjaardag. Tot je 18e rij je daarna onder begeleiding van een vast begeleider, zodat je in alle rust ervaring opbouwt.',
    benefits: [
      'Alles regelen voor 2toDrive: aanvraag, begeleider en examen',
      'Jong geleerd, oude gedreven: jaren ervaring opbouwen',
      'Rustige begeleiding aangepast aan jonge leerlingen',
      'Hulp bij het invullen van alle CBR-formulieren',
      'Vaste instructeur die je door de hele opleiding begeleidt',
    ],
    sections: [
      {
        id: 'hoe-werkt-2todrive',
        heading: 'Hoe werkt 2toDrive precies?',
        paragraphs: [
          'Bij 2toDrive vraag je je praktijkexamen aan zodra je 16,5 jaar bent. Je mag dan al lessen volgen en je mag je examen doen op de dag dat je 17 wordt. Slag je, dan mag je tot je 18e autorijden, maar alleen onder begeleiding van een geregistreerde begeleider, meestal een van je ouders.',
          'Ik begeleid jonge leerlingen en hun ouders door dit hele traject heen: van het correct aanvragen van het examen tot het registreren van de begeleider bij het CBR. Zo hoef je zelf geen formulieren in te vullen en weet je precies wat er wanneer gebeurt.',
        ],
        bullets: [
          'Start met lessen vanaf 16,5 jaar',
          'Praktijkexamen mogelijk op je 17e verjaardag',
          'Begeleid rijden tot je 18e, met maximaal één begeleider tegelijk in de auto',
          'Vanaf je 18e mag je zelfstandig rijden, zonder begeleider',
        ],
      },
      {
        id: 'voordelen-voor-jongeren',
        heading: 'Waarom is 2toDrive zo waardevol?',
        paragraphs: [
          'Jongere leerlingen leren vaak sneller en zijn minder gefixeerd op slechte gewoonten. Ze hebben meer tijd om verkeersinzicht op te bouwen, wat zorgt voor een veiliger rijstijl op de langere termijn. Ouders die als begeleider meerdere keren samen met hun kind rijden, merken dat het vertrouwen tussen hen en het jonge stuur ook buiten de les groeit.',
          'Ik geef ouders aan het begin van het traject een korte uitleg over wat ze van hun kind kunnen verwachten tijdens begeleid rijden en waar ze het beste mee kunnen helpen. Zo werken we als driehoek leerling-instructeur-begeleider samen aan hetzelfde doel.',
        ],
        bullets: [
          'Ruime tijd om verkeersinzicht op te bouwen zonder druk',
          'Minder examenstress omdat de eerste poging bij een lage leeftijd valt',
          'Begeleider kan gratis meelessen om samen efficiënt te oefenen',
        ],
      },
      {
        id: 'kosten-2todrive',
        heading: 'Wat kost 2toDrive?',
        paragraphs: [
          'De kosten van 2toDrive lopen via dezelfde pakketten als bij gewone rijlessen. Je betaalt een vast bedrag voor een pakket van 10, 20, 30 of 40 lessen, inclusief praktijkexamen en gratis proefles. Termijnbetaling is mogelijk, zodat ouders niet meteen voor een groot bedrag worden aangeslagen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mag ik met 17 jaar al autorijden na mijn examen?',
        answer:
          'Ja, maar tot je 18e alleen onder begeleiding van een geregistreerde begeleider. Dat kan een van je ouders zijn of een andere volwassene die bij het CBR als begeleider is opgegeven. Vanaf je 18e mag je zelfstandig rijden.',
      },
      {
        question: 'Hoeveel begeleiders mag ik opgeven bij 2toDrive?',
        answer:
          'Je mag meerdere begeleiders opgeven, maar er mag altijd maar één begeleider tegelijk in de auto zitten. Bij het aanmelden let ik erop dat alles correct wordt geregistreerd bij het CBR.',
      },
      {
        question: 'Heb ik theorie nodig voordat ik kan starten met 2toDrive?',
        answer:
          'Je mag zonder theorie starten met lessen, maar je hebt een geldig theoriecertificaat nodig voordat je het praktijkexamen mag doen. Ik raak aan om die tijdig te halen, zodat je examen niet hoeft te worden uitgesteld.',
      },
      {
        question: 'Kan mijn ouder een les bijwonen?',
        answer:
          'Ja, dat is zelfs aan te raden. Ouders die een keer meegaan, krijgen een duidelijk beeld van hoe ik lesgeef en kunnen die stijl vervolgens tijdens begeleid rijden voortzetten.',
      },
    ],
  },

  'tussentijdse-toets': {
    metaTitle: 'Tussentijdse Toets (TTT) Zaandam | Een Ieder Telt',
    metaDescription:
      'Doe een tussentijdse toets bij het CBR met Rijschool Een Ieder Telt in Zaandam. Echte examenervaring, uitgebreide nabespreking. Plan nu je TTT en verlaag je examenstress.',
    keywords:
      'tussentijdse toets Zaandam, TTT rijschool Zaanstreek, proefexamen rijbewijs Purmerend, CBR tussentijdse toets, examenervaring opdoen',
    subheading:
      'De tussentijdse toets is een echte examensituatie bij het CBR, met dezelfde examiner en dezelfde duur. Je krijgt waardevolle examenervaring en een officiële beoordeling van je rijvaardigheid.',
    benefits: [
      'Echte examensituatie met een officiële CBR-examiner',
      'Weten waar je staat voordat je het echte examen doet',
      'Een geslaagde TTT telt als officiële eerste poging',
      'Minder examenstress doordat je weet wat je kunt verwachten',
      'Uitgebreide nabespreking en gericht oefenplan',
    ],
    sections: [
      {
        id: 'wat-is-ttt',
        heading: 'Wat is de tussentijdse toets precies?',
        paragraphs: [
          'De tussentijdse toets (TTT) wordt afgenomen door een examiner van het CBR en verloopt in alle opzichten als een echt praktijkexamen. Het verschil zit erin dat een TTT geen officiële zwaarte heeft: je kunt er niet door zakken. Je krijgt na afloop een uitgebreide beoordeling van je rijvaardigheid.',
          'Belangrijk om te weten: een geslaagde tussentijdse toets telt officieel als je eerste examenpoging. Als je slaagt, hoef je daarna geen apart praktijkexamen meer te doen. Dat scheelt niet alleen examenkosten maar vooral ook onzekerheid.',
        ],
        bullets: [
          'Same voertuig- en examencondities als het echte praktijkexamen',
          'Eindbeoordeling in duidelijke taal, met Concrete verbeterpunten',
          'Kan officieel als eerste examenpoging tellen wanneer je slaagt',
        ],
      },
      {
        id: 'wanneer-ttt',
        heading: 'Wanneer is een TTT zinvol?',
        paragraphs: [
          'Ik raak een tussentijdse toets vooral aan wanneer je nog twijfelt over je niveau, veel examenstress ervaart of graag eerst wilt ervaren hoe zo’n examen precies verloopt. Ook kan een TTT helpen wanneer je minder lessen hebt gedaan en zeker wilt weten of je klaar bent.',
          'Voor leerlingen die vastzitten aan een deadline, bijvoorbeeld een nieuwe baan of studie, biedt een TTT houvast: je weet dan precies welke onderdelen nog verbeterd moeten worden voordat je het echte examen plant.',
        ],
        bullets: [
          'Idealiter ongeveer twee tot vier weken vóór je geplande examen',
          'Ook zinvol als eerste echte ervaring zonder zwaarte',
          'Nabespreking vormt de basis van je vervolgplan',
        ],
      },
      {
        id: 'kosten-ttt',
        heading: 'Wat kost de tussentijdse toets?',
        paragraphs: [
          'Een tussentijdse toets B kost bij het CBR 193,50 euro. Daarbovenop betaal je mijn lestijd en het gebruik van de lesauto. Ik help je met het plannen van de TTT en met een gerichte voorbereiding, zodat je er maximaal voordeel uit haalt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat is het verschil tussen een TTT en een proefexamen bij de rijschool?',
        answer:
          'Een proefexamen bij de rijschool wordt afgenomen door je eigen instructeur en is puur oefening. De tussentijdse toets wordt afgenomen door een officiële CBR-examiner, verloopt als een echt examen en telt bij een geslaagde poging als eerste examenpoging.',
      },
      {
        question: 'Kan ik zakken voor een tussentijdse toets?',
        answer:
          'Nee, je kunt niet zakken. Je krijgt altijd een beoordeling met duidelijke verbeterpunten. Daardoor is een TTT laagdrempelig: het is een oefening met hoge waarde en zonder risico.',
      },
      {
        question: 'Hoe plan ik een tussentijdse toets?',
        answer:
          'Je plant de TTT via het CBR, net als een gewoon examen. Ik help je met het kiezen van een geschikte datum en de examencircus in de regio Zaandam, en zet mijn lesauto op de examen datum klaar.',
      },
      {
        question: 'Telt een geslaagde TTT als officiële examenpoging?',
        answer:
          'Ja. Ben je geslaagd voor de tussentijdse toets, dan is dat officieel je eerste examenpoging en hoef je geen apart praktijkexamen meer te doen. Je rijbewijs wordt daarna gewoon naar je toegestuurd.',
      },
    ],
  },

  'cbr-praktijkexamen': {
    metaTitle: 'CBR Praktijkexamen Zaandam | Een Ieder Telt',
    metaDescription:
      'Je CBR praktijkexamen B doen met Rijschool Een Ieder Telt in Zaandam. Inclusief aanmelding, lesauto en voorbereiding. Ook herexamen. Vraag vandaag je optie aan.',
    keywords:
      'CBR praktijkexamen Zaandam, praktijkexamen B Zaanstreek, herexamen CBR Purmerend, rijexamen aanvragen Zaandam, examenauto rijschool',
    subheading:
      'Ik begeleid je volledig richting je CBR praktijkexamen B: van de aanmelding en de examenvoorbereiding tot de dag zelf, met mijn lesauto als examenauto. Ook herexamen behoort tot de mogelijkheden.',
    benefits: [
      'Volledig geregeld: aanmelding, examenvoorbereiding en lesauto',
      'Examenvoorbereiding op echte routes in de regio',
      'Rustige begeleiding op de dag van je examen',
      'Ook herexamen mogelijk na een gezakte poging',
      'Eerlijk advies over het juiste moment om te examineren',
    ],
    sections: [
      {
        id: 'hoe-gaat-het-examen',
        heading: 'Hoe verloopt het praktijkexamen?',
        paragraphs: [
          'Je examen begint bij het CBR-examencentrum, waar de examiner je verwelkomt en eerst een korte vragenronde en een controle van de veiligheid doet. Daarna rij je ongeveer 55 minuten een route waarin onder andere zelfstandig navigeren, bijzondere manoeuvres en snelweg rijden terugkomen.',
          'Op de dag van je examen haal ik je op, rijden we een rustige voorbereidende rit naar het examencentrum en ben ik er bij het moment dat je instapt. Daarna is het helemaal jouw moment: de examiner bepaalt de route en ik wacht je bij terugkomst op voor een rustige nabespreking.',
        ],
        bullets: [
          'Voorbereidende rit vóór het examen om in de ritme te komen',
          'Examenauto volledig klaargezet volgens de eisen van het CBR',
          'Nabespreking direct na afloop, ongeacht de uitslag',
        ],
      },
      {
        id: 'voorbereiding-examen',
        heading: 'Zo bereiden we je examen voor',
        paragraphs: [
          'In de weken vooraf trainen we op echte examenroutes in de regio Zaandam en besteden we extra aandacht aan de onderdelen waarop de meeste leerlingen punten verliezen: voorrangsregels, kijkgedrag bij het invoegen en onderhandelen bij kruispunten.',
          'Ook besteed ik aandacht aan de mentale kant van examen doen. Ademhalingsoefeningen, een realistische verwachting en het bespreekbaar maken van spanning helpen je om met een helder hoofd achter het stuur te zitten. Je weet aan de vooravond precies wat je kunt en dat geeft rust.',
        ],
        bullets: [
          'Oefenen op echte examenroutes en examenmomenten',
          'Extra aandacht voor faalangst bij leerlingen die spanning ervaren',
          'Duidelijke lesdoelen in de laatste lessen vóór het examen',
        ],
      },
      {
        id: 'herexamen',
        heading: 'Gezakt? Zo pakken we het op',
        paragraphs: [
          'Ben je gezakt, dan is dat vervelend maar zelden het einde van het verhaal. We bespreken samen het beoordelingsformulier van de examiner, zetten de verbeterpunten op een rij en bouwen een kort herstelprogramma, zodat je bij je herexamen wél slaagt.',
          'Vaak zijn het slechts enkele gerichte aandachtspunten. Met een paar gerichte lessen ben je meestal sneller klaar dan je denkt. Ook kan ik je in dat geval een tussentijdse toets aanraden als extra controle voordat je weer naar het echte examen gaat.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel tijd zit er tussen mijn aanmelding en mijn examen?',
        answer:
          'De wachttijd bij het CBR varieert, maar reken in de regio Zaandam gemiddeld op enkele weken tot een paar maanden. Ik help je met het kiezen van een verstandig moment, zodat je examen samenvalt met een periode waarin je goed voorbereid bent.',
      },
      {
        question: 'Welke auto gebruik ik tijdens mijn examen?',
        answer:
          'Je doet examen in mijn lesauto, een moderne auto die volledig voldoet aan de eisen van het CBR. Je kent de auto dus al goed, wat veel rust geeft op de dag zelf.',
      },
      {
        question: 'Wat gebeurt er als ik zak voor mijn examen?',
        answer:
          'We bespreken samen het beoordelingsformulier, richten ons op de verbeterpunten en plannen een herexamen in. Ik geef je een eerlijk advies over hoeveel lessen je daarvoor nodig hebt, vaak minder dan je denkt.',
      },
      {
        question: 'Mag mijn ouders of begeleider mee op de dag van het examen?',
        answer:
          'Tijdens het examen zelf niet, maar ze mogen je uiteraard brengen en ophalen. Veel leerlingen vinden het fijn om na afloop iemand te hebben om hun resultaat mee te delen.',
      },
    ],
  },

  'bnor-examen': {
    metaTitle: 'BNOR Examen (Staatsexamen) Zaandam | Een Ieder Telt',
    metaDescription:
      'Je BNOR-staatsexamen B doen met Rijschool Een Ieder Telt in Zaandam. Voor leerlingen die na het reguliere CBR-examen nog een keer mogen examineren. Vraag nu advies aan.',
    keywords:
      'BNOR examen Zaandam, staatsexamen rijbewijs B, BNOR rijschool Zaanstreek, derde examenpoging rijbewijs, staatsexamen CBR',
    subheading:
      'Het BNOR-examen (staatsexamen) is de derde en laatste mogelijkheid om je rijbewijs B te halen na twee gezakte pogingen. De beoordeling is anders dan bij het gewone examen, en dat kan juist in jouw voordeel werken.',
    benefits: [
      'Specialistische begeleiding richting het staatsexamen',
      'Andere beoordelingsfocus: nadruk op gevaarherkenning',
      'Uitgebreide voorbereiding op de examenroute',
      'Persoonlijk plan na twee gezakte pogingen',
      'Rustige aanpak om examenangst te doorbreken',
    ],
    sections: [
      {
        id: 'wat-is-bnor',
        heading: 'Wat is het BNOR-examen?',
        paragraphs: [
          'Na twee keer zakken voor het reguliere CBR praktijkexamen doe je geen derde regulier examen meer, maar een zogenaamd BNOR-examen, ook wel staatsexamen genoemd. Deze afname verschilt in inhoud van het gewone examen: de nadruk ligt op het herkennen en vermijden van gevaarlijke situaties, en minder op technische handelingen.',
          'Voor veel leerlingen is dat een opluchting. Je krijgt geen puntenaftrek voor kleine technische onvolkomenheden, zolang je maar aantoont dat je in het verkeer veilig en zelfstandig kunt handelen. Dat vraagt een andere voorbereiding, en precies daar helpt ik je mee.',
        ],
        bullets: [
          'Nadruk op gevaarherkenning en zelfstandig handelen',
          'Minder nadruk op kleine technische uitvoering',
          'Wegens deze opzet andere oefenvormen dan het reguliere examen',
        ],
      },
      {
        id: 'voorbereiding-bnor',
        heading: 'Hoe bereiden we je voor op het staatsexamen?',
        paragraphs: [
          'We beginnen met een eerlijke analyse van je vorige beoordelingsformulieren. Vaak zijn er terugkerende thema’s, bijvoorbeeld voorrangsbeslissingen, spiegelgebruik of te voorzichtig rijden dat het onzeker wordt. Die thema’s vormen de kern van je herstelprogramma.',
          'Daarna oefenen we gericht op situaties waarin je zelf moet beslissen: invoegen op drukke wegen, rechts afslaan bij voetgangers, rondrijden bij scholen en winkelcentra. Je leert om zelfverzekerd beslissingen te nemen zonder roekeloos te worden. Dat is precies wat de examiner op het staatsexamen ziet als bewijs van rijvaardigheid.',
        ],
        bullets: [
          'Analyse van vorige beoordelingsformulieren',
          'Gericht oefenen op risicovolle verkeerssituaties',
          'Ook aandacht voor examenangst na twee tegenslagen',
        ],
      },
      {
        id: 'kosten-bnor',
        heading: 'Wat kost het BNOR-examen?',
        paragraphs: [
          'Het BNOR B examen kost bij het CBR 214 euro, naast mijn lestijd en het gebruik van de lesauto. Omdat je het staatsexamen maar een beperkt aantal keren kunt doen, is een gerichte voorbereiding extra belangrijk. Ik geef vooraf een eerlijk advies over je kansen en over het aantal lessen dat nodig is om je kans van slagen te maximaliseren.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wanneer mag ik een BNOR-examen doen?',
        answer:
          'Als je twee keer bent gezakt voor het reguliere CBR praktijkexamen B, doet je derde poging als BNOR-examen oftewel staatsexamen. Je hoeft zelf niets apart aan te vragen; het CBR plant dit automatisch in bij je derde aanmelding.',
      },
      {
        question: 'Is het staatsexamen moeilijker dan het gewone examen?',
        answer:
          'Het is anders. De nadruk ligt op gevaarherkenning en zelfstandig handelen, en er is meer ruimte voor kleine technische onvolkomenheden. Voor leerlingen die vooral gevoelig zijn voor examenstress kan dit juist een prettiger examen zijn.',
      },
      {
        question: 'Kan ik vaker dan een keer het staatsexamen doen?',
        answer:
          'Het staatsexamen is bedoeld als derde poging. Zak je ook voor het staatsexamen, dan kun je daarna opnieuw starten met het reguliere examenproces. Ik help je dan met een volledig nieuw plan en een langere voorbereiding.',
      },
      {
        question: 'Heb ik bij het staatsexamen ook een theoriecertificaat nodig?',
        answer:
          'Ja, je geldige theoriecertificaat moet nog op de datum van je staatsexamen geldig zijn. Let op: een theoriecertificaat is drie jaar geldig, dus controleer tijdig of je het nog nodig hebt.',
      },
    ],
  },

  'rijlessen-faalangst-rijangst': {
    metaTitle: 'Rijlessen bij Faalangst en Rijangst | Een Ieder Telt',
    metaDescription:
      'Rijlessen op maat bij faalangst of rijangst, inclusief CBR-faalangstexamen. Rijschool Een Ieder Telt in Zaandam helpt je rustig en zonder druk je rijbewijs te halen.',
    keywords:
      'rijlessen faalangst Zaandam, rijangst overwinnen, faalangstexamen CBR, rijles angst Zaanstreek, gerust rijden leren, rijschool angstig rijden Purmerend',
    subheading:
      'Spanning achter het stuur is heel gewoon en niets om je voor te schamen. Met een rustige lesaanpak en, indien gewenst, het officiële CBR-faalangstexamen help ik jou stap voor stap je angst te overwinnen en je rijbewijs te halen.',
    benefits: [
      'Volledig op maat ingerichte lessen in rustig tempo',
      'Erkend CBR-faalangstexamen mogelijk',
      'Geen druk, geen vergelijking met anderen',
      'Aandacht voor ademhaling, ontspanning en vertrouwen',
      'Ervaren met leerlingen die hetzelfde voelen als jij',
    ],
    sections: [
      {
        id: 'rijangst-herkennen',
        heading: 'Rijangst herkennen en erkennen',
        paragraphs: [
          'Rijangst kan vele vormen aannemen: hartkloppingen bij het idee van drukke wegen, slapeloosheid voor een les, of het gevoel dat je niet genoeg bent als iets niet meteen lukt. Sommige leerlingen hebben eerder een onaangename ervaring in het verkeer gehad, anderen weten niet precies waar hun spanning vandaan komt. Beide zijn even geldig.',
          'In onze eerste gesprekken brengen we samen in kaart wat je precies voelt en wanneer. Dat is geen hocus-pocus, maar gewoon praktisch: door te weten waar je spanning vandaan komt, kunnen we de lessen zo inrichten dat je stap voor stap weer vertrouwen opbouwt.',
        ],
        bullets: [
          'Eerste kennismaking zonder auto, puur om elkaar te leren kennen',
          'Samen in kaart brengen welke situaties je spanning geven',
          'Lessen opbouwen vanuit situaties waarin jij je veilig voelt',
        ],
      },
      {
        id: 'faalangstexamen',
        heading: 'Het CBR-faalangstexamen',
        paragraphs: [
          'Het CBR biedt een speciaal faalangstexamen aan voor leerlingen die, ondanks voldoende vaardigheden, door examenangst steeds zakken of het examen zelfs niet aandurven. Dit examen verloopt in een rustiger opzet en de examiner neemt meer tijd voor de kennismaking en begeleiding.',
          'Ik begeleid je door de hele aanvraag heen, inclusief de benodigde verklaring van een erkend professional. Daarnaast oefenen we in de weken vooraf met examensituaties in veilige omstandigheden, zodat je op de dag zelf weet wat je kunt verwachten. Dat geeft rust, en rust is het beste medicijn tegen examenangst.',
        ],
        bullets: [
          'Aanvraag inclusief begeleiding naar erkende professional',
          'Rustige examensituatie met meer tijd voor de examiner',
          'Oefenen met examensituaties in een veilige lesomgeving',
        ],
      },
      {
        id: 'geduldige-aanpak',
        heading: 'Mijn geduldige aanpak',
        paragraphs: [
          'Ik spreek nooit een lesmijl af, ik spreek leerdoelen af. Dat betekent dat je het volgende onderdeel pas op je examenroute brengt als je aangeeft er klaar voor te voelen. Dat kan sneller zijn dan je denkt, maar het mag ook langer duren. Beide zijn prima.',
          'Veel leerlingen met rijangst hebben eerder een ervaring gehad waarin zij zich niet gehoord voelden. Mijn belofte is eenvoudig: ik luister, ik pas me aan en ik neem de tijd. Zo werk je aan je rijbewijs én aan je zelfvertrouwen, in je eigen tempo.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik een faalangstexamen aanvragen?',
        answer:
          'Dat kan, mits je aan de voorwaarden van het CBR voldoet, waaronder een verklaring van een erkend professional. Ik begeleid je door de aanvraag heen en laat je weten wat er van jou verwacht wordt.',
      },
      {
        question: 'Ik ben bang om aan het verkeer te denken, kan ik dan toch lessen volgen?',
        answer:
          'Ja. We beginnen met lessen in rustige omgevingen, bijvoorbeeld een parkeerterrein of een stille woonwijk. Je groeit in je eigen tempo, zonder dat je ooit gedwongen wordt naar een situatie die te spannend voelt.',
      },
      {
        question: 'Hoeveel lessen heb ik nodig als ik rijangst heb?',
        answer:
          'Dat verschilt sterk. Sommige leerlingen hebben meer tijd nodig om aan de auto te wennen, anderen zijn juist verrast hoe snel het gaat. Ik geef na een paar lessen een eerlijke inschatting en pas het plan aan als dat nodig blijkt.',
      },
      {
        question: 'Zal mijn angst verdwijnen als ik mijn rijbewijs heb?',
        answer:
          'Bij de meeste leerlingen neemt de angst sterk af naarmate ze meer ervaring opdoen. Je leert dat spanning mag er zijn en dat je er toch goed kunt rijden. Dat is een waardevolle leersituatie die je ook buiten de auto meeneemt.',
      },
    ],
  },

  'begeleiding-adhd-autisme': {
    metaTitle: 'Rijlessen bij ADHD of Autisme Zaandam | Een Ieder Telt',
    metaDescription:
      'Speciaal afgestemde rijlessen voor leerlingen met ADHD of autisme bij Rijschool Een Ieder Telt in Zaandam. Structuur, rust en duidelijkheid. Plan nu je proefles in.',
    keywords:
      'rijlessen autisme Zaandam, rijles ADHD, rijschool autisme Zaanstreek, autistische leerling autorijden, rijlessen structuur duidelijkheid, rijbewijs autisme Purmerend',
    subheading:
      'Leerlingen met autisme of ADHD verdienen een lesaanpak die past bij hoe zij de wereld ervaren. Door gerichte bijscholing geef ik lessen met structuur, rust en voorspelbaarheid, zodat je in je eigen tempo kunt groeien.',
    benefits: [
      'Instructeur met gerichte bijscholing op autisme en ADHD',
      'Vaste lesmomenten en voorspelbare lesopbouw',
      'Duidelijke stappenplannen in plaats van lange uitleg',
      'Geen onverwachte veranderingen tijdens de les',
      'Ruimte voor pauzes en eigen verwerkingstijd',
    ],
    sections: [
      {
        id: 'waarom-maatwerk',
        heading: 'Waarom maatwerk essentieel is',
        paragraphs: [
          'Veel rijscholen werken met een standaardlesprogramma dat voor de gemiddelde leerling is opgebouwd. Voor een leerling met autisme kan een onverwachte wisseling van route of een vage instructie juist verwarrend zijn. Voor een leerling met ADHD kan een lange theoretische uitleg aan het begin van de les afslijten voor er gefilmd wordt.',
          'Ik werk daarom met een heldere lesstructuur die vooraf bekend is. Je weet aan het begin van de les wat er gaat gebeuren, in welke volgorde en met welk doel. Veranderingen kondig ik ruim van tevoren aan. Dat geeft houvast en maakt dat je je energie kunt steken in het leren, niet in het omgaan met onverwachte situaties.',
        ],
        bullets: [
          'Elke les begint met een kort overzicht van wat er gaat gebeuren',
          'Instructies in korte, concrete stappen in plaats van lange uitleg',
          'Vaste lesauto, vaste lestijd en vaste opbouw',
        ],
      },
      {
        id: 'bijscholing',
        heading: 'Gerichte bijscholing',
        paragraphs: [
          'Ik heb mij verder verdiept in het begeleiden van leerlingen met autisme en ADHD, onder andere door specifieke bijscholing. Daar heb ik geleerd hoe je lesstof opbouwt vanuit visuele en concrete informatie, hoe je spanning herkent voordat het uit de hand loopt en hoe je een les afbreekt zonder dat het als mislukking voelt.',
          'Die kennis zet ik in bij elke les, maar altijd op basis van wie jij bent. Geen twee leerlingen met autisme zijn hetzelfde, net zo min als twee leerlingen met ADHD. We zoeken samen uit wat voor jou werkt, en ik pas mijn aanpak daarop aan.',
        ],
        bullets: [
          'Communicatie aangepast aan jouw voorkeur, verbaal of visueel',
          'Rustige routes zonder overprikkeling in de beginfase',
          'Samen evalueren wat goed ging en wat we aanpassen',
        ],
      },
      {
        id: 'examen-adhd-autisme',
        heading: 'Ook richting het examen',
        paragraphs: [
          'Ook richting je examen zorg ik voor voorspelbaarheid: we bezoeken het examencentrum van tevoren, we lopen de procedure van de examen dag stap voor stap door en je weet precies wat de examiner zal vragen en doen. Dat neemt een groot deel van de onzekerheid weg.',
          'Indien nodig kan ik je begeleiden bij het aanvragen van een aangepast examen bij het CBR, bijvoorbeeld met extra tijd voor de kennismaking. Zo zorg ik dat je examen gebeurt in de meest rustige en veilige omstandigheden die mogelijk zijn.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Heb je ervaring met leerlingen met autisme of ADHD?',
        answer:
          'Ja, en ik heb mij daar ook actief in verder laten bijscholen. Door mijn gerichte opleiding begrijp ik dat iedereen anders leert en pas ik mijn lessen volledig aan op jouw tempo en leerstijl.',
      },
      {
        question: 'Mag mijn begeleider of ouder een keer meekomen naar de les?',
        answer:
          'Ja, dat is zelfs aan te raden. Zo kan iemand uit jouw vertrouwde omgeving zien hoe de lessen verlopen en kan die aanpak ook buiten de les worden voortgezet.',
      },
      {
        question: 'Kunnen de lessen worden aangepast aan overprikkeling?',
        answer:
          'Zeker. We kiezen in de beginfase bewust voor rustige routes en stille tijdstippen. Als een situatie te veel wordt, stoppen we, keren we terug naar een veilige plek en bespreken we samen hoe we verder gaan.',
      },
      {
        question: 'Kan ik met een aangepast examen doen?',
        answer:
          'Het CBR biedt in bepaalde gevallen aangepaste examens aan, bijvoorbeeld met meer tijd voor de kennismaking of met een vertrouwde instructeur als extra steunpunt. Ik begeleid je bij de aanvraag en het indienen van de juiste documenten.',
      },
    ],
  },

  'opfriscursus-rijbewijsbezitters': {
    metaTitle: 'Opfriscursus Rijbewijsbezitters Zaandam | Een Ieder Telt',
    metaDescription:
      'Je rijbewijs al jaren, maar toch twijfel je? Volg een opfriscursus bij Rijschool Een Ieder Telt in Zaandam. Snelweg, parkeren, verkeersregels. Boek nu je opfrisles.',
    keywords:
      'opfriscursus rijden Zaandam, opfrisles rijbewijs, rijvaardigheid opfrissen Purmerend, opfriscursus snelweg parkeren, rijles ervaren bestuurder',
    subheading:
      'Al een rijbewijs, maar toch het gevoel dat je vertrouwen een opfrisbeurt kan gebruiken? Een opfriscursus brengt je vaardigheden en zelfvertrouwen weer op niveau, zonder examen en zonder oordeel.',
    benefits: [
      'Losse opfrislessen van 60 of 90 minuten, geen pakket nodig',
      'Programma volledig afgestemd op jouw wensen',
      'Ook laagdrempelig voor mensen die al jaren niet meer reden',
      'Oefenen op de situaties waar jij je onzeker bij voelt',
      'Eerlijk advies over je huidige rijvaardigheid',
    ],
    sections: [
      {
        id: 'waarom-opfrissen',
        heading: 'Waarom een opfriscursus?',
        paragraphs: [
          'Rijden is een vaardigheid die je verliest als je hem niet gebruikt. Wie jarenlang in de stad heeft gereden, kan zich onzeker voelen op de snelweg of bij het parkeren in een drukke parkeergarage. Wie lang niet heeft gereden, merkt dat het verkeer intussen anders is geworden: meer verkeersaders, andere regels, meer elektrische voertuigen.',
          'Een opfriscursus is geen opleiding maar een training. We doen precies wat jij nodig hebt: snelweg rijden, achteruitrijden, parkeren, rondritten in onbekende steden of gewoon weer even wennen aan het verkeer. Geen examen, geen druk, alleen praktische begeleiding.',
        ],
        bullets: [
          'Snelweg, parkeren, in- en uitvoegen, nachtrijden of stadsverkeer',
          'Ook handig na een lange periode zonder auto',
          'Ook voor wie een nieuwe auto of schakelauto is gaan rijden',
        ],
      },
      {
        id: 'hoe-ziet-het-eruit',
        heading: 'Hoe ziet een opfrisles eruit?',
        paragraphs: [
          'We beginnen met een kort gesprek: wat kun je al, waar voel je je onzeker en wat wil je bereiken? Daarna stellen we een lesplan op. In de les rij je in mijn lesauto of in je eigen auto, als die aan de veiligheidseisen voldoet. Beide zijn mogelijk.',
          'Na afloop bespreken we wat goed ging en waar je nog op kunt letten. Je krijgt concrete tips die je direct in de praktijk kunt brengen. Wil je daarna nog een les volgen, dan kun je die los boeken. Wil je het bij één les houden, dan is dat ook prima.',
        ],
        bullets: [
          'Kies je eigen lesduur: 60 of 90 minuten',
          'Les in mijn lesauto of in je eigen auto',
          'Geen examen, geen cijfer, alleen praktisch advies',
        ],
      },
      {
        id: 'voor-wie-opfris',
        heading: 'Voor wie is de opfriscursus bedoeld?',
        paragraphs: [
          'Voor iedereen met een geldig rijbewijs B die zich op enig punt onzeker voelt achter het stuur. Denk aan mensen die na een ongeval weer willen gaan rijden, mensen die jaren in het buitenland hebben gewoond of ouders die een keer willen meehelpen met hun jonge kind. Ook senioren die hun vaardigheid willen bijhouden, zijn van harte welkom.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost een opfrisles?',
        answer:
          'Een opfrisles van 60 minuten kost 65 euro en een opfrisles van 90 minuten kost 97,50 euro. Je betaalt per les en zit nergens aan vast.',
      },
      {
        question: 'Kan ik in mijn eigen auto oefenen?',
        answer:
          'Ja, dat is mogelijk zolang je auto aan de wettelijke veiligheidseisen voldoet en je verzekerd bent. Rijden in je eigen auto is juist praktisch, want dat is de auto waarmee je straks zelfstandig de weg op gaat.',
      },
      {
        question: 'Kan ik een opfrisles ook in de avond of het weekend volgen?',
        answer:
          'Ja, ik werk met flexibele lesmomenten, ook in de avonduren en op zaterdag. Samen zoeken we een moment dat bij jouw agenda past.',
      },
      {
        question: 'Is een opfriscursus geschikt als ik nog nooit autorij?',
        answer:
          'Nee, voor wie nog geen rijbewijs heeft, zijn de reguliere rijlessen de juiste keuze. De opfriscursus is bedoeld voor mensen die een geldig rijbewijs B bezitten maar hun vaardigheden weer op peil willen brengen.',
      },
    ],
  },

  'rijvaardigheid-senioren': {
    metaTitle: 'Rijvaardigheid Senioren Zaandam | Een Ieder Telt',
    metaDescription:
      'Rijvaardigheidsadvies en opfrislessen voor senioren bij Rijschool Een Ieder Telt in Zaandam. Rustig, respectvol en zonder oordeel. Plan vandaag je kennismakingsles.',
    keywords:
      'rijles senioren Zaandam, rijvaardigheid ouderen, opfrisles 65 plus, verkeersinzicht senioren, rijschool ouderen Zaanstreek, rijbewijs opfrisles senioren',
    subheading:
      'Als je al decennia rijdt, ken je de weg. Toch kan het verkeer veranderen, je auto moderner worden of je zelfvertrouwen iets afnemen. Met respectvolle opfrislessen voor senioren blijf je veilig en zelfstandig mobiel.',
    benefits: [
      'Rustige en respectvolle aanpak zonder oordeel',
      'Aandacht voor nieuwe verkeersregels en moderne auto’s',
      'Zelfvertrouwen terugwinnen in je eigen tempo',
      'Praktische tips voor nachtrijden en drukke momenten',
      'Geen examen, geen CBR-betrokkenheid, puur voor jezelf',
    ],
    sections: [
      {
        id: 'waarom-senioren',
        heading: 'Waarom een rijles op latere leeftijd?',
        paragraphs: [
          'Het verkeer is niet meer hetzelfde als toen je je rijbewijs haalde. Er zijn nieuwe verkeerssituaties bij gekomen, zoals drukke rotondes, elektrische voertuigen die je niet hoort aankomen en steeds meer fietsers. Wie daarop wil blijven vertrouwen, doet er goed aan om zijn vaardigheden periodiek te checken.',
          'Ook persoonlijke omstandigheden spelen mee. Een nieuwe bril, een medicijn of een kleine onzekerheid bij het achteruitrijden kunnen reden zijn om samen even te kijken of alles nog zo soepel loopt als voorheen. Dat is geen zwaktebod, het is verstandig handelen.',
        ],
        bullets: [
          'Verkeersinzicht up-to-date houden in een veranderende omgeving',
          'Oefenen met moderne auto’s, assistentiesystemen en navigatie',
          'Eerlijk advies over welke momenten je het beste kunt vermijden',
        ],
      },
      {
        id: 'les-aanpak-senioren',
        heading: 'Mijn lesaanpak voor senioren',
        paragraphs: [
          'Ik behandel je met respect als de ervaren bestuurder die je bent. Er is geen examen, geen beoordeling en geen cijfer. We bespreken samen waar je je prettig bij voelt en waar je jezelf op wilt testen, en daarna gaan we gewoon rijden.',
          'Veel senioren kiezen voor een aantal lessen rond specifieke thema’s: achteruitrijden en parkeren, rijden in de avond of nacht, drukke rotontes of het rijden met een nieuwe auto met automatische versnellingsbak. Ik pas het programma volledig aan op jouw vragen.',
        ],
        bullets: [
          'Losse lessen van 60 of 90 minuten, volledig op maat',
          'Ook rijden in je eigen auto is mogelijk',
          'Geen verplicht aantal lessen, je bepaalt zelf wat je nodig hebt',
        ],
      },
      {
        id: 'advies-rijgeschiktheid',
        heading: 'Rijgeschiktheid en eerlijk advies',
        paragraphs: [
          'Soms is een gesprek over rijgeschiktheid gevoelig, zeker als kinderen zich zorgen maken. Ik ben daar in de eerste plaats een sparringpartner voor jou: ik kijk objectief naar je rijvaardigheid en geef een eerlijk advies, zonder iets aan te blaten of weg te nemen.',
          'Vaak is de conclusie positief: met een paar gerichte tips en een beetje oefening rij je nog jaren comfortabel en veilig. Mocht er twijfel zijn, dan bespreken we samen welke stappen je kunt nemen en welke keuzes je zelf in de hand hebt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik als senior nog een rijles volgen?',
        answer:
          'Zeker. Er is geen maximum leeftijd voor een rijles. Zolang je een geldig rijbewijs hebt en de auto kunt bedienen, kun je gewoon een opfrisles of rijvaardigheidsles volgen.',
      },
      {
        question: 'Ga je mijn rijgeschiktheid beoordelen en doorgeven?',
        answer:
          'Nee, mijn lessen zijn puur voor jou. Er is geen beoordeling en er wordt niets gerapporteerd aan instanties. Ik geef alleen aan jou een eerlijk advies, zonder oordeel.',
      },
      {
        question: 'Kan ik oefenen in mijn eigen auto?',
        answer:
          'Ja, dat is mogelijk en vaak juist handig, want je leert dan in de auto waarmee je dagelijks rijdt. Je auto moet wel aan de wettelijke veiligheidseisen voldoen en verzekerd zijn.',
      },
      {
        question: 'Hoeveel lessen heb ik gemiddeld nodig?',
        answer:
          'De meeste senioren hebben aan één of twee lessen voldoende om hun vaardigheden weer op peil te brengen. Als je wilt, plannen we daarna een vervolgmoment om te kijken of alles nog lekker loopt.',
      },
    ],
  },
};
