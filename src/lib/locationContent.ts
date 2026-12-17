export interface LocationSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const locationContent: Record<string, LocationSEOContent> = {
  purmerend: {
    metaTitle: 'Rijschool Purmerend - Autorijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Purmerend bij Rijschool Een Ieder Telt. Persoonlijke begeleiding, geduldige instructeur en lessen op jouw tempo. Boek vandaag je proefles voor 60 euro.',
    keywords:
      'rijschool Purmerend, rijlessen Purmerend, autorijbewijs B Purmerend, proefles Purmerend, rijinstructeur Purmerend, 2toDrive Purmerend',
    subheading:
      'In Purmerend geef ik rijlessen in de woonwijken en op de oefenroutes waar jij straks ook zelfstandig zult rijden. Van Overwhere tot Weidevenne: je leert rijden in een omgeving die je kent, met een instructeur die de tijd voor je neemt.',
    benefits: [
      'Lessen op vertrouwde routes in Overwhere en Weidevenne',
      'Persoonlijk opleidingsplan vanaf de eerste les',
      'Rustige begeleiding, ook als je spanning ervaart',
      'Flexibele lestijden, ook in de avond en op zaterdag',
      'Pakketten met gratis proefles en inclusief praktijkexamen',
    ],
    sections: [
      {
        id: 'rijden-in-purmerend',
        heading: 'Rijden in Purmerend',
        paragraphs: [
          'Purmerend is een uitstekende stad om te leren rijden. De brede woonwijken uit de jaren zestig en zeventig, zoals Overwhere en Wherpolder, bieden rustige 30-kilometerzones waar je de basis goed kunt oefenen. Het centrum en de Weidevenne dagen je daarna uit met druktere kruispunten en veel fietsers.',
          'Voor je examen richten we ons daarnaast op de verbindingswegen richting de A7 en de N244, zodat je ook aan het drukkere verkeer rond Purmerend gewend bent. Zo stap je op je examen in geen onbekende situatie.',
        ],
        bullets: [
          'Rustige oefenroutes in Overwhere, Wherpolder en Weidevenne',
          'Drukke punten: centrum, station en verbindingswegen naar de A7',
          'Examenroutes vanuit het CBR-examencentrum in de regio',
        ],
      },
      {
        id: 'lessen-op-maat',
        heading: 'Lessen die aansluiten bij jouw tempo',
        paragraphs: [
          'Ik plan mijn lessen in Purmerend met rustige tussenpauzes en met een vaste opbouw. Elke les begint met een korte voorbespreking en eindigt met een duidelijke terugkoppeling. Zo weet je altijd waar je staat en waar we de volgende les aan werken.',
          'Ben je een jonge leerling die via 2toDrive start, of juist een volwassene die na jaren alsnog het rijbewijs wil halen? Beide zijn welkom. Ik pas mijn lesstijl aan aan wie tegenover mij zit, niet andersom.',
        ],
        bullets: [
          '2toDrive mogelijk vanaf 16,5 jaar',
          'Ook opfriscursussen voor rijbewijsbezitters in Purmerend',
          'Speciale begeleiding bij faalangst, ADHD of autisme',
        ],
      },
      {
        id: 'vanaf-zaandam',
        heading: 'Snel ter plaatse vanuit Zaandam',
        paragraphs: [
          'Vanuit mijn thuisbasis Zaandam ben ik in ongeveer 15 tot 20 minuten in Purmerend. De route via de N244 of via de Zaanstreek loopt soepel, waardoor ik ook lessen in de vroege avond of aan het begin van de dag betrouwbaar kan inplannen.',
          'Omdat Purmerend groot genoeg is voor alle examenonderdelen en toch dichtbij ligt, combineren we Purmerend vaak met lessen in Zaandam en Amsterdam Noord. Zo leer je rijden in meerdere verkeerssituaties zonder lange ritten naar oefenlocaties.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kan ik in Purmerend starten met rijlessen?',
        answer:
          'Meestal kan binnen een tot twee weken een eerste les worden ingeplanned. Neem contact op voor je beschikbaarheid, dan geef ik direct een eerlijke optie voor een startdatum.',
      },
      {
        question: 'Waar starten we de les in Purmerend?',
        answer:
          'We spreken een vaste ophaalplek af die voor jou handig ligt, bijvoorbeeld bij je huis in Overwhere of bij station Purmerend. Zo is de les makkelijk te combineren met school of werk.',
      },
      {
        question: 'Is Purmerend geschikt om te leren schakelen?',
        answer:
          'Ja, juist wel. De rustige woonwijken bieden veel ruimte om koppelen en schakelen in een ontspannen tempo te oefenen, voordat we het verkeer in het centrum opzoeken.',
      },
      {
        question: 'Kan ik in Purmerend ook een proefles doen?',
        answer:
          'Zeker. De proefles van 60 minuten kost 60 euro en krijg je bij het afnemen van een pakket volledig in lestijd terugvergoed. We rijden dan een rustige route bij jou in de buurt.',
      },
    ],
  },

  'amsterdam-noord': {
    metaTitle: 'Rijschool Amsterdam Noord - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Amsterdam Noord bij Rijschool Een Ieder Telt. Van Nieuwendammerdijk tot Tuindorp: leren rijden in de stad, met geduld en structuur. Boek je proefles nu.',
    keywords:
      'rijschool Amsterdam Noord, rijlessen Amsterdam Noord, autorijbewijs Noord, proefles Amsterdam Noord, 2toDrive Amsterdam, rijles Nieuwendam',
    subheading:
      'Amsterdam Noord combineert rustige woonstraten met drukke stadsverkeer, en is daarmee ideaal om verkeersinzicht op te bouwen. Ik geef hier lessen van Nieuwendammerdijk tot Tuindorp Nieuwendam, in jouw tempo.',
    benefits: [
      'Leren rijden in de echte stad, van dijk tot nieuwbouwwijk',
      'Rustige opbouw van stil gebied naar druk stadsverkeer',
      'Ook begeleiding bij faalangst of overprikkeling',
      'Goede oefenroutes voor zelfstandig navigeren',
      'Inclusief voorbereiding op stadsgerelateerde examenonderdelen',
    ],
    sections: [
      {
        id: 'rijden-in-noord',
        heading: 'Rijden in Amsterdam Noord',
        paragraphs: [
          'Amsterdam Noord biedt een unieke mix: de landelijke stilte langs de Nieuwendammerdijk, de drukke Van der Pekbuurt en de moderne nieuwbouwwijken aan het IJ. Juist die variatie maakt het een sterke leesomgeving voor verkeersinzicht.',
          'We bouwen rustig op: eerst stil gebied, daarna druktere wijken en uiteindelijk ook de verbindingsstukken richting de A10. Zo groeit je zelfvertrouwen met het niveau van het verkeer mee, in plaats van dat je ooit overweldigd wordt.',
        ],
        bullets: [
          'Landelijk Noord als stil startgebied voor de eerste lessen',
          'Drukke punten: Van der Pek, Noorderpark en de IJ-tunnel',
          'Oefenen met trams, bussen en fietsers in de stad',
        ],
      },
      {
        id: 'stad-en-examen',
        heading: 'Van stad naar examen',
        paragraphs: [
          'Examen doen in een stad vraagt andere vaardigheden dan examen doen in een dorp. Je moet onderhandelen bij kruispunten, zelfstandig navigeren en kalm blijven bij drukte. In mijn lessen in Amsterdam Noord besteed ik daarom veel aandacht aan kijkgedrag en besluitvorming.',
          'Naast de stadsroutes rijden we ook buiten Noord, zodat je aan snelwegen en aan het verkeer in de Zaanstreek gewend raakt. Op je examen weet je dan precies wat je kunt verwachten, ongeacht welke route de examiner kiest.',
        ],
        bullets: [
          'Oefenen met zelfstandig navigeren door de stad',
          'Extra aandacht voor fietsers en trams',
          'Examenroutes van het CBR in de regio als eindvoorbereiding',
        ],
      },
      {
        id: 'praktisch-noord',
        heading: 'Praktisch geregeld',
        paragraphs: [
          'Vanuit Zaandam ben ik via de A10 of met de pont snel in Amsterdam Noord. We spreken altijd een vaste ophaalplek af die bij jou past, bijvoorbeeld bij je flat in Bos en Lommer of aan de Nieuwendammerdijk. Lesmomenten zijn mogelijk in de dag, avond en op zaterdag.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Amsterdam Noord niet te druk om te leren rijden?',
        answer:
          'Nee, want we bouwen het op. We starten in stilte van Landelijk Noord of aan de dijk en breiden de route pas uit zodra jij aangeeft er klaar voor te voelen. Zo ervaar je het drukke stadsverkeer als een stap, niet als een sprong.',
      },
      {
        question: 'Kan ik in Amsterdam Noord ook een faalangstexamen doen?',
        answer:
          'Ja. Het CBR biedt het faalangstexamen aan via een speciaal aanmeldingstraject. Ik begeleid je bij de aanvraag en bij de voorbereiding, ongeacht in welke regio je examen doet.',
      },
      {
        question: 'Waar haal je me op in Amsterdam Noord?',
        answer:
          'We spreken een ophaalplek af die bij jou past: thuis, bij je werk of bij een metro- of busstation. Vaste afspraken geven rust, dus zodra we een plek hebben gekozen houden we die meestal aan.',
      },
      {
        question: 'Rijden we ook buiten de stad om te oefenen?',
        answer:
          'Ja, zeker richting het einde van je opleiding. Snelweg, dorpskernen en examenroutes in de Zaanstreek komen allemaal aan bod, zodat je op je examen in geen enkele situatie verrast wordt.',
      },
    ],
  },

  'amsterdam-west': {
    metaTitle: 'Rijschool Amsterdam West - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Amsterdam West bij Rijschool Een Ieder Telt. Rustige begeleiding in De Baarsjes, Osdorp en Slotervaart. Boek vandaag je proefles en ervaar het verschil.',
    keywords:
      'rijschool Amsterdam West, rijlessen Osdorp, autorijles Slotervaart, rijschool De Baarsjes, rijbewijs B Amsterdam West, opfrisles Amsterdam',
    subheading:
      'In Amsterdam West leer je rijden tussen echte stad: de Baarsjes, Bos en Lommer, Osdorp en Slotervaart. Met een rustige aanpak bouwen we stap voor stap je verkeersinzicht op, tot je zelfverzekerd door de drukste delen van de stad rijdt.',
    benefits: [
      'Echte stadslessen tussen trams, fietsers en drukte',
      'Rustige start in de stilere gedeeltes van West',
      'Aandacht voor veilig handelen bij kwetsbare verkeersdeelnemers',
      'Ook opfriscursussen voor wie al jaren in de stad rijdt',
      'Flexibele lestijden, ook in de avond',
    ],
    sections: [
      {
        id: 'rijden-in-west',
        heading: 'Rijden in Amsterdam West',
        paragraphs: [
          'West is levendig en complex tegelijk. In Osdorp en Slotervaart vind je brede wijken met veel groen waar je rustig kunt oefenen; in De Baarsjes en Bos en Lommer wordt het verkeer drukker en moet je snel beslissen. Die combinatie maakt West tot een sterke leeromgeving.',
          'Extra aandacht besteed ik aan kwetsbare verkeersdeelnemers: fietsers die langsrijd, voetgangers bij de tramhaltes en scooters die door de file navigeren. Alleen wie leert om die vroegtijdig te zien, rijdt straks veilig en zelfverzekerd door de stad.',
        ],
        bullets: [
          'Stil startgebied rond het Slotermeer en de Geuzenvelden',
          'Drukke punten: Jan van Galenstraat, Baarsjesweg en Osdorp Centrum',
          'Oefenen met trams, bushaltes en fietsstroken',
        ],
      },
      {
        id: 'examen-voorbereiding-west',
        heading: 'Van stadsles naar examen',
        paragraphs: [
          'In de laatste lessen voor je examen richten we ons op examenvaardigheden: zelfstandig navigeren, correct onderhandelen bij kruispunten en het herkennen van gevaar voordat het zich voordoet. Ook rijden we buiten West, zodat je aan snelweg en dorpsroutes gewend bent.',
          'Voel je je gespannen bij het idee van examen in de stad? Dat begrijp ik volledig. We kunnen een tussentijdse toets inplannen of samen kijken of een faalangstexamen passend is. Jouw rust gaat voor alles.',
        ],
        bullets: [
          'Tussentijdse toets mogelijk als proefexamen',
          'Oefenen op echte examenroutes in de regio',
          'Faalangstexamen mogelijk bij examenangst',
        ],
      },
      {
        id: 'opfris-west',
        heading: 'Ook voor rijbewijsbezitters',
        paragraphs: [
          'Woon je al jaren in West en rij je zelden? Ook dan is een opfrisles waardevol. We rijden samen een route door jouw eigen buurt, kijken waar je nog goed bent en waar je twijfelt, en geven je concrete tips die je direct kunt toepassen. Geen examen, alleen praktische begeleiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar starten we mijn les in Amsterdam West?',
        answer:
          'We kiezen samen een vaste ophaalplek, bijvoorbeeld bij je woning in Osdorp of bij een metrostation in Bos en Lommer. Dat blijft meestal de hele opleiding hetzelfde, zodat het vertrouwd voelt.',
      },
      {
        question: 'Is een les in de stad niet veel te spannend voor een beginner?',
        answer:
          'Niet als we het rustig opbouwen. We beginnen in de stilere delen van West en gaan pas het drukke stadsverkeer in als jij dat aankan. Jij bepaalt het tempo, ik geef de structuur.',
      },
      {
        question: 'Kan ik met een spoedcursus snel mijn examen doen in de regio?',
        answer:
          'Ja, een spoedcursus is ook in Amsterdam West mogelijk. We plannen meerdere lessen per week en bereiden je gericht voor op de examenroutes van het CBR in de regio.',
      },
      {
        question: 'Kunnen mijn kinderen of partner een keer meekomen naar de les?',
        answer:
          'Dat bespreken we per situatie. Bij de eerste proefles is het meestal geen probleem om iemand mee te nemen, zodat je vertrouwd kunt starten. Tijdens gewone lessen is een rustige auto vaak beter voor je concentratie.',
      },
    ],
  },

  wormerveer: {
    metaTitle: 'Rijschool Wormerveer - Autorijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Wormerveer bij Rijschool Een Ieder Telt. Persoonlijke aandacht, rustige oefenroutes en een helder lesplan. Boek nu je proefles voor 60 euro.',
    keywords:
      'rijschool Wormerveer, rijlessen Wormerveer, autorijbewijs Wormerveer, proefles Wormerveer, 2toDrive Zaanstreek, rijinstructeur Wormerveer',
    subheading:
      'In Wormerveer leer je rijden tussen de oude Zaanse kernen en het groen van het Jisperveld. Rustige straten, heldere rondingen en een fijne afstand tot Zaandam maken het een fijn dorp om je rijvaardigheid op te bouwen.',
    benefits: [
      'Rustige dorpssituatie om de basis stevig op te bouwen',
      'Korte verbindingsroute naar drukkere examenroutes',
      'Vaste instructeur en vaste lesauto',
      'Ook 2toDrive voor leerlingen vanaf 16,5 jaar',
      'Persoonlijk plan met duidelijke lesdoelen',
    ],
    sections: [
      {
        id: 'rijden-in-wormerveer',
        heading: 'Rijden in Wormerveer',
        paragraphs: [
          'Wormerveer biedt een fijne mix van dorpsrust en verkeersdynamiek. De oude kernen rond de Dorpsstraat en het gebied richting het Jisperveld zijn prima om koppelen, sturen en kruispunten te oefenen. Daarna breiden we uit richting de drukkere verbindingswegen naar Wormer, Zaandam en de A7.',
          'De nabijheid van Zaandam betekent dat we in één les meerdere verkeerstypes kunnen meenemen: dorp, stad en snelweg. Zo wordt elke les efficiënt en ben je sneller klaar voor je examen.',
        ],
        bullets: [
          'Rustige straten rond de Dorpskern voor de eerste lessen',
          'Oefenen met rondingen, kades en smalle Zaanse straatjes',
          'Drukkere verbindingswegen richting Zaandam en de A7',
        ],
      },
      {
        id: 'lessen-wormerveer',
        heading: 'Lesopbouw in Wormerveer',
        paragraphs: [
          'We starten met de basis: bediening, kijkgedrag en rustig rijden in stilte. Daarna breiden we uit naar kruispunten, voorrangsregels en het onderhandelen met andere verkeersdeelnemers. In de laatste fase richten we ons op examenonderdelen: parkeren, bottleneck en zelfstandig navigeren.',
          'Na elke les bespreken we kort wat goed ging en wat het volgende doel is. Zo houd je zelf de regie over je voortgang en weet je precies wanneer je examenklaar bent.',
        ],
        bullets: [
          'Les 1 tot en met 5: basisbeheersing in de dorpskern',
          'Les 6 tot en met 10: verkeersinzicht en kruispunten',
          'Vanaf les 10: examenonderdelen en oefenroutes',
        ],
      },
      {
        id: 'bereikbaar-wormerveer',
        heading: 'Vanuit Zaandam zo bij jou voor de deur',
        paragraphs: [
          'Wormerveer ligt op ongeveer 15 minuten rijden van Zaandam, waardoor ik het dorp makkelijk in mijn lesrooster kan meenemen. We spreken een vaste ophaalplek af, bijvoorbeeld bij je huis of bij het station.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel lessen heb ik gemiddeld nodig in Wormerveer?',
        answer:
          'Dat verschilt per persoon, maar de meeste leerlingen doen tussen de 20 en 30 lessen voordat ze examenklaar zijn. Na de proefles geef ik een persoonlijke inschatting.',
      },
      {
        question: 'Kan ik in Wormerveer starten met 2toDrive?',
        answer:
          'Ja, 2toDrive is volledig mogelijk. Je mag starten met lessen als je 16,5 jaar bent en je examen doen op je 17e verjaardag, onder begeleiding van een geregistreerde begeleider.',
      },
      {
        question: 'Rijden we ook naar Zaandam of Amsterdam om te oefenen?',
        answer:
          'Ja, zeker richting het einde van je opleiding. We oefenen dan in verschillende verkeerssituaties, zodat je op je examen voorbereid bent op elke route die de examiner kiest.',
      },
      {
        question: 'Kan ik de proefles ook in Wormerveer doen?',
        answer:
          'Zeker. We rijden een rustige route bij jou in de buurt, zodat je in een vertrouwde omgeving kunt kennismaken met de lesauto en met mijn lesstijl.',
      },
    ],
  },

  zaandijk: {
    metaTitle: 'Rijschool Zaandijk - Rijlessen Zaanstad | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Zaandijk bij Rijschool Een Ieder Telt. Persoonlijke instructie vanaf de eerste les, inclusief gratis proefles bij een pakket. Plan je les nu online.',
    keywords:
      'rijschool Zaandijk, rijlessen Zaandijk, autorijles Zaanstad, rijbewijs Zaandijk, proefles Zaandijk, 2toDrive Zaandijk',
    subheading:
      'Zaandijk, met de Gorterbuurt en de Lagedijk, biedt een fijne combinatie van rustige woonstraten en de drukte rond de Zaan. Hier bouw je rustig je basis op en groei je toe naar het drukkere verkeer van Zaanstad.',
    benefits: [
      'Rustige woonstraten voor een stevige basis',
      'Oefenen op de Zaanse kades en smalle straatjes',
      'Korte verbinding met Zaandam en de examenroutes',
      'Persoonlijk opleidingsplan vanaf de eerste les',
      'Pakketten met gratis proefles en termijnbetaling',
    ],
    sections: [
      {
        id: 'rijden-in-zaandijk',
        heading: 'Rijden in Zaandijk',
        paragraphs: [
          'Zaandijk is een dorp met karakter. De Gorterbuurt en het gebied rond de Lagedijk bieden brede woonstraten waar je rustig kunt oefenen met bediening en kijkgedrag. In de kernen en langs de Zaan word je uitgedaagd door smalle straatjes, geparkeerde auto’s en wandelaars.',
          'Na een paar lessen breiden we uit richting het drukkere verkeer van Zaanstad en de verbindingswegen naar Wormerveer en Assendelft. Zo groeit je vaardigheid mee met het niveau van het verkeer, zonder dat je ooit een sprong hoeft te maken.',
        ],
        bullets: [
          'Stil startgebied rond de Gorterbuurt en Zilkerduin',
          'Drukke punten: Lagedijk en verbindingswegen naar Zaandam',
          'Oefenen met smalle straten en kades langs de Zaan',
        ],
      },
      {
        id: 'lessen-zaandijk',
        heading: 'Hoe zien de lessen eruit?',
        paragraphs: [
          'Elke les heeft een helder lesdoel. We bespreken vooraf wat we gaan oefenen en na afloop wat goed ging. Zo bouw je stap voor stap je vaardigheden op, zonder dat je het gevoel hebt dat je in het diepe wordt gegooid.',
          'Wil je starten met 2toDrive, heb je spanning bij het rijden of ben je juist op zoek naar een spoedcursus? Alles is bespreekbaar. Ik pas mijn lesstijl aan aan jouw situatie, niet andersom.',
        ],
        bullets: [
          'Reguliere lessen in een tempo dat bij jou past',
          '2toDrive mogelijk vanaf 16,5 jaar',
          'Spoedcursus mogelijk met meerdere lessen per week',
        ],
      },
      {
        id: 'bereikbaar-zaandijk',
        heading: 'Vanuit Zaandam snel bij jou',
        paragraphs: [
          'Zaandijk ligt op enkele minuten rijden van mijn thuisbasis in Zaandam. We spreken een vaste ophaalplek af, meestal bij je huis. Zo kost een les je zo weinig mogelijk tijd en kun je de les makkelijk combineren met school of werk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar haal je me op in Zaandijk?',
        answer:
          'We spreken een vaste ophaalplek af die bij jou past, meestal gewoon bij je huis. Zo kost de les je weinig tijd en hoef je niet eerst te reizen.',
      },
      {
        question: 'Is Zaandijk een goede plek om te leren schakelen?',
        answer:
          'Ja, de rustige woonstraten zijn ideaal om koppelen en schakelen in een ontspannen tempo te oefenen voordat we het drukkere verkeer opzoeken.',
      },
      {
        question: 'Hoeveel lessen heb ik nodig om te slagen voor mijn examen?',
        answer:
          'Dat is per persoon verschillend. Gemiddeld doen leerlingen 20 tot 30 lessen voordat ze examenklaar zijn. Na een paar lessen geef ik je een persoonlijke en eerlijke inschatting.',
      },
      {
        question: 'Kan mijn ouders als begeleider meedoen bij 2toDrive?',
        answer:
          'Ja, dat is juist de bedoeling van 2toDrive. Je ouder of een andere volwassene registreert zich als begeleider en mag daarna met jou oefenen tot je 18e verjaardag.',
      },
    ],
  },

  'koog-aan-de-zaan': {
    metaTitle: 'Rijschool Koog aan de Zaan - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Koog aan de Zaan bij Rijschool Een Ieder Telt. Rustige dorpsroutes en stadsverkeer dichtbij. Boek nu je proefles en ervaar mijn geduldige aanpak.',
    keywords:
      'rijschool Koog aan de Zaan, rijlessen Koog aan de Zaan, autorijles Zaanstreek, rijbewijs Koog, proefles Koog aan de Zaan, 2toDrive Koog',
    subheading:
      'In Koog aan de Zaan leer je rijden tussen de historische kernen en de moderne verbindingswegen. Het dorp biedt rust voor de basis, en de nabijheid van Zaandam en de A8 zorgt voor voldoende uitdaging naarmate je groeit.',
    benefits: [
      'Rustige dorpskern voor de eerste lessen',
      'Snel verbonden met examenroutes in de regio',
      'Persoonlijke begeleiding, altijd dezelfde instructeur',
      'Ook lessen in de avond en op zaterdag',
      'Gratis proefles bij het afnemen van een pakket',
    ],
    sections: [
      {
        id: 'rijden-in-koog',
        heading: 'Rijden in Koog aan de Zaan',
        paragraphs: [
          'Koog aan de Zaan is compact en overzichtelijk, wat het een fijne plek maakt om te beginnen. Rond de Verwersbuurt en het centrum oefen je kruispunten, voorrangsregels en het omgaan met fietsers en wandelaars.',
          'Naarmate je vaardigheden groeien, breiden we uit richting Zaandam en de verbindingswegen naar de A8. Ook de snelweg komt aan bod, net als het parkeren in drukkere gebieden. Zo ben je aan alle examenonderdelen gewend voordat je je examen doet.',
        ],
        bullets: [
          'Stil startgebied rond de Verwersbuurt en het dorpscentrum',
          'Oefenen met smalle kernen en geparkeerde auto’s',
          'Uitbreiding richting Zaandam, A8 en snelweg',
        ],
      },
      {
        id: 'lessen-koog',
        heading: 'Persoonlijke begeleiding in Koog',
        paragraphs: [
          'Ik geef elke les zelf, dus je hebt altijd dezelfde instructeur en dezelfde lesauto. Dat geeft rust en zorgt dat je niet steeds opnieuw hoeft aan te wennen. Ook pas ik mijn lesstijl aan aan jouw manier van leren: de ene leerling heeft structuur nodig, de andere juist veel herhaling.',
          'Speciale begeleiding bij faalangst, rijangst, ADHD of autisme is ook in Koog aan de Zaan volledig beschikbaar. We bouwen de lessen rustig op, met duidelijke afspraken en zonder druk.',
        ],
        bullets: [
          'Ook speciale begeleiding bij faalangst of ADHD/autisme',
          'Opfriscursus voor rijbewijsbezitters mogelijk',
          'Tussentijdse toets als onderdeel van je voorbereiding',
        ],
      },
      {
        id: 'bereikbaar-koog',
        heading: 'Snel ter plaatse',
        paragraphs: [
          'Koog aan de Zaan ligt op enkele minuten rijden van Zaandam. We spreken een vaste ophaalplek af die bij jou past, meestal bij je huis of bij het station. Zo kost een les je zo weinig mogelijk tijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik in Koog aan de Zaan een proefles doen?',
        answer:
          'Ja, de proefles van 60 minuten kost 60 euro en wordt bij een pakket volledig in lestijd terugvergoed. We rijden een rustige route bij jou in het dorp.',
      },
      {
        question: 'Hoe snel kan ik starten met lessen?',
        answer:
          'Meestal kan binnen een tot twee weken een eerste les worden ingeplanned. Neem contact op met jouw beschikbaarheid, dan geef ik direct een eerlijke startdatum.',
      },
      {
        question: 'Rijden we ook examenroutes in de regio?',
        answer:
          'Ja, in de laatste fase van je opleiding richten we ons op echte examenroutes, zodat je op de dag zelf geen onbekende situatie meer tegenkomt.',
      },
      {
        question: 'Kan ik als volwassene met 2toDrive starten?',
        answer:
          'Nee, 2toDrive is bedoeld voor jongeren vanaf 16,5 jaar. Als volwassene volg je gewoon de reguliere rijlessen, eventueel als spoedcursus als je snel wilt examineren.',
      },
    ],
  },

  wormer: {
    metaTitle: 'Rijschool Wormer - Rijlessen Zaanstreek | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Wormer bij Rijschool Een Ieder Telt. Geduldige instructie, rustige dorpsroutes en een persoonlijk lesplan. Boek je proefles vandaag nog online.',
    keywords:
      'rijschool Wormer, rijlessen Wormer, autorijles Zaanstreek, rijbewijs Wormer, proefles Wormer, Jisperveld rijles',
    subheading:
      'Wormer is een dorp waar je rustig kunt leren rijden: overzichtelijke straten, een duidelijke structuur en de ruimte om fouten te mogen maken. Vanuit de dorpskern groeien we naar het drukkere verkeer van de Zaanstreek.',
    benefits: [
      'Rustige dorpsstructuur voor de basis van je opleiding',
      'Persoonlijke begeleiding door één vaste instructeur',
      'Oefenen op de echte routes waar je straks zelfstandig rijdt',
      'Flexibele lestijden, ook in de avond en weekend',
      'Gratis proefles bij het afnemen van een pakket',
    ],
    sections: [
      {
        id: 'rijden-in-wormer',
        heading: 'Rijden in Wormer',
        paragraphs: [
          'De dorpskern van Wormer biedt een prettige, overzichtelijke omgeving om te leren rijden. Je oefent er met kruispunten, voorrangsregels en het omgaan met fietsers, zonder meteen in de drukte van een stad te hoeven handelen.',
          'Tijdens latere lessen breiden we uit richting het Jisperveld en de verbindingswegen naar Wormerveer, Zaandam en de A7. Zo leer je zowel het smalle, rustige dorp als de bredere wegen kennen waar je straks dagelijks zult rijden.',
        ],
        bullets: [
          'Stil startgebied in de Dorpskern',
          'Oefenen met smalle wegen en landelijke route richting het Jisperveld',
          'Uitbreiding naar de verbindingswegen naar Zaandam en de A7',
        ],
      },
      {
        id: 'lessen-wormer',
        heading: 'Hoe ziet de opleiding eruit?',
        paragraphs: [
          'We beginnen met de basis: bediening van de auto, kijkgedrag en rustig rijden. Daarna breiden we uit naar verkeersinzicht, kruispunten en het onderhandelen met andere verkeersdeelnemers. In de laatste fase richten we ons op de examenonderdelen.',
          'Na elke les bespreken we kort hoe het ging en wat het volgende doel is. Zo houd je grip op je voortgang en weet je precies wanneer je klaar bent voor je examen.',
        ],
        bullets: [
          'Duidelijke lesdoelen per les',
          'Persoonlijk lesdossier met jouw voortgang',
          'Examenonderdelen komen ruim aan bod vóór je examen',
        ],
      },
      {
        id: 'bereikbaar-wormer',
        heading: 'Vanuit Zaandam snel bij jou',
        paragraphs: [
          'Wormer ligt op ongeveer 15 minuten rijden van Zaandam, waardoor het dorp makkelijk in mijn lesrooster past. We spreken een vaste ophaalplek af, meestal bij je huis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar start mijn les in Wormer?',
        answer:
          'We spreken een vaste ophaalplek af die bij jou past, meestal gewoon bij je huis. Dat maakt de les eenvoudig te plannen en kost je weinig tijd.',
      },
      {
        question: 'Kan ik in Wormer ook een opfrisles volgen?',
        answer:
          'Ja, opfrislessen van 60 of 90 minuten zijn ook in Wormer mogelijk, zowel in mijn lesauto als in je eigen auto.',
      },
      {
        question: 'Hoeveel lessen heb ik nodig als beginnende bestuurder?',
        answer:
          'De meeste leerlingen doen tussen de 20 en 30 lessen voordat ze examenklaar zijn. Na een paar lessen geef ik je een persoonlijke en eerlijke inschatting.',
      },
      {
        question: 'Is de proefles ook voor oudere leerlingen nuttig?',
        answer:
          'Zeker, de proefles is voor elke leeftijd nuttig. We bespreken dan samen je wensen en maken een plan dat past bij jouw situatie, ongeacht of je 17 of 57 jaar bent.',
      },
    ],
  },

  oostzaan: {
    metaTitle: 'Rijschool Oostzaan - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Oostzaan bij Rijschool Een Ieder Telt. Persoonlijke begeleiding, rustige oefenroutes en een helder plan. Boek nu je proefles voor 60 euro.',
    keywords:
      'rijschool Oostzaan, rijlessen Oostzaan, autorijles Oostzaan, rijbewijs Oostzaan, proefles Oostzaan, rijinstructeur Zaanstreek',
    subheading:
      'Oostzaan combineert het groen langs de Zaan met een handige ligging richting Zaandam en Amsterdam. Hier oefen je in rust, met een lesplan dat volledig is afgestemd op jouw tempo en leerstijl.',
    benefits: [
      'Prettige, rustige omgeving om de basis op te bouwen',
      'Korte verbinding met drukkere examenroutes',
      'Eén vaste instructeur gedurende je hele opleiding',
      'Ook speciale begeleiding bij faalangst, ADHD of autisme',
      '2toDrive mogelijk voor leerlingen vanaf 16,5 jaar',
    ],
    sections: [
      {
        id: 'rijden-in-oostzaan',
        heading: 'Rijden in Oostzaan',
        paragraphs: [
          'In de Kerkbuurt en rond de Zuid-Dorpsstraat leer je de basis van het rijden: bediening, kijkgedrag en rustig handelen bij kruispunten. Het dorp is overzichtelijk, waardoor je je concentratie kunt gebruiken voor wat echt telt.',
          'Vanuit Oostzaan ben je binnen enkele minuten in Zaandam en Amsterdam Noord, wat het dorp ideaal maakt om later in je opleiding stadsverkeer en snelweg toe te voegen aan je lesprogramma. Zo ben je breed voorbereid op je examen.',
        ],
        bullets: [
          'Stil startgebied in de Kerkbuurt en Dorpsstraat',
          'Oefenen met landelijke wegen en fietsers',
          'Uitbreiding naar Zaandam, Amsterdam Noord en de snelweg',
        ],
      },
      {
        id: 'lessen-oostzaan',
        heading: 'Persoonlijk lesplan in Oostzaan',
        paragraphs: [
          'Na de proefles stel ik een persoonlijk lesplan op. Dat plan beschrijft hoeveel lessen je waarschijnlijk nodig hebt, welke onderdelen we wanneer gaan oefenen en wanneer het verstandig is om je examen in te plannen.',
          'Tijdens de opleiding evalueren we regelmatig en stellen we het plan bij als dat nodig is. Zo blijft je opleiding realistisch, zonder dat je onnodig lang doorleert of te vroeg examen doet.',
        ],
        bullets: [
          'Persoonlijk lesplan na de proefles',
          'Regelmatige evaluatie en bijstelling van je doelen',
          'Eerlijk advies over het juiste examenmoment',
        ],
      },
      {
        id: 'bereikbaar-oostzaan',
        heading: 'Gemakkelijk bereikbaar',
        paragraphs: [
          'Oostzaan ligt op zo’n tien minuten rijden van Zaandam, waardoor het dorp makkelijk in mijn lesrooster past. We spreken een vaste ophaalplek af die bij jou past.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik in Oostzaan lessen volgen als ik spanning ervaar?',
        answer:
          'Zeker. Ik geef met veel geduld les aan leerlingen met faalangst of rijangst, en kan samen met jou het CBR-faalangstexamen aanvragen als dat passend is.',
      },
      {
        question: 'Hoeveel lessen heb ik gemiddeld nodig?',
        answer:
          'Gemiddeld doen leerlingen 20 tot 30 lessen voordat ze examenklaar zijn, maar dit verschilt sterk per persoon. Na de proefles krijg je een persoonlijke inschatting.',
      },
      {
        question: 'Rijden we ook in Zaandam of Amsterdam?',
        answer:
          'Ja, in latere lessen breiden we uit naar stadsverkeer en snelweg, zodat je breed voorbereid bent op elke route die je examen vraagt.',
      },
      {
        question: 'Kan ik in mijn eigen auto oefenen in Oostzaan?',
        answer:
          'Dat kan bij opfrislessen, zolang je auto aan de veiligheidseisen voldoet en verzekerd is. Voor reguliere rijlessen gebruik je mijn lesauto.',
      },
    ],
  },

  assendelft: {
    metaTitle: 'Rijschool Assendelft - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Assendelft bij Rijschool Een Ieder Telt. Geduldige begeleiding, rustige woonwijken en oefenroutes richting je examen. Plan nu je proefles in.',
    keywords:
      'rijschool Assendelft, rijlessen Assendelft, autorijles Assendelft, rijbewijs Assendelft, proefles Assendelft, 2toDrive Assendelft',
    subheading:
      'Assendelft is een groene, rustige kern waar je de basis van het autorijden stevig opbouwt. Vanuit de woonwijken groeien we stap voor stap naar de drukkere wegen richting Zaandam en de A8.',
    benefits: [
      'Rustige woonwijken voor een ontspannen start',
      'Oefenen op de routes waar je straks dagelijks rijdt',
      'Vaste instructeur en vaste lesauto',
      'Persoonlijk lesplan met duidelijke doelen',
      'Pakketten inclusief gratis proefles en praktijkexamen',
    ],
    sections: [
      {
        id: 'rijden-in-assendelft',
        heading: 'Rijden in Assendelft',
        paragraphs: [
          'De wijken rond Bovenlanden en de Nauernasche Vaart zijn breed opgezet en rustig, wat ze uitstekend geschikt maakt voor je eerste lessen. Je leert daar bediening, kijkgedrag en voorrangsregels in een omgeving die je niet overbelast.',
          'Naarmate je verder bent, breiden we uit naar de langere verbindingswegen richting Zaandam, Velserzijde en de A8. Ook de snelweg komt aan bod, net als het parkeren in drukkere gebieden. Zo ben je op alles voorbereid wat je examen kan vragen.',
        ],
        bullets: [
          'Stil startgebied rond Bovenlanden en de Nauernasche Vaart',
          'Oefenen met langere wegen en hogere snelheden',
          'Uitbreiding richting Zaandam en de A8, inclusief snelweg',
        ],
      },
      {
        id: 'lessen-assendelft',
        heading: 'Mijn lesaanpak in Assendelft',
        paragraphs: [
          'Elke les bouwt voort op de vorige. We herhalen kort wat je al kunt, breiden uit met één nieuw onderdeel en sluiten af met een terugblik. Zo blijft de lesstof overzichtelijk en voel je je voortgang van les tot les.',
          'Ook in Assendelft zijn alle specialisaties beschikbaar: 2toDrive voor jongeren, spoedcursus voor wie snel wil examineren en speciale begeleiding bij faalangst, ADHD of autisme.',
        ],
        bullets: [
          'Alle specialisaties ook in Assendelft beschikbaar',
          '2toDrive vanaf 16,5 jaar',
          'Spoedcursus met meerdere lessen per week mogelijk',
        ],
      },
      {
        id: 'bereikbaar-assendelft',
        heading: 'Snel ter plaatse vanuit Zaandam',
        paragraphs: [
          'Assendelft ligt op ongeveer tien minuten rijden van Zaandam. We spreken een vaste ophaalplek af, meestal bij je huis, zodat je les zo efficiënt mogelijk is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kan ik in Assendelft starten?',
        answer:
          'Meestal kan binnen een tot twee weken een eerste les plaatsvinden. Neem contact op met jouw beschikbaarheid, dan krijg je direct een eerlijke optie.',
      },
      {
        question: 'Zijn de lessen in Assendelft geschikt voor jonge leerlingen?',
        answer:
          'Ja, via 2toDrive kun je starten als je 16,5 jaar bent. We oefenen dan eerst in de rustige wijken voordat we het drukkere verkeer opzoeken.',
      },
      {
        question: 'Kan ik mijn examen ook doen als ik in Assendelft woon?',
        answer:
          'Ja, je doet examen bij het CBR in de regio. Ik bereid je daarop voor met oefenroutes zodat je op de dag zelf niets onbekends meer tegenkomt.',
      },
      {
        question: 'Kan ik met een pakket ook in de avond lessen volgen?',
        answer:
          'Ja, lessen zijn mogelijk in de dag, avond en op zaterdag. Samen plannen we een vast lestijdstip dat bij jouw week past.',
      },
    ],
  },

  krommenie: {
    metaTitle: 'Rijschool Krommenie - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Krommenie bij Rijschool Een Ieder Telt. Persoonlijke instructie, rustige dorpsroutes en alle examenonderdelen. Boek je proefles voor 60 euro.',
    keywords:
      'rijschool Krommenie, rijlessen Krommenie, autorijles Krommenie, rijbewijs Krommenie, proefles Krommenie, 2toDrive Krommenie',
    subheading:
      'In Krommenie leer je rijden tussen de oude kernen en de langgerekte wegen richting de Zaanstreek. Rust voor de basis, uitdaging in de latere fases: precies de opbouw waar je als leerling het meest aan hebt.',
    benefits: [
      'Rustige dorpskern voor de eerste lessen',
      'Langere wegen voor het oefenen met hogere snelheden',
      'Eén vaste instructeur, geen wisselende begeleiding',
      'Ook speciale begeleiding bij faalangst, ADHD of autisme',
      'Gratis proefles bij het afnemen van een pakket',
    ],
    sections: [
      {
        id: 'rijden-in-krommenie',
        heading: 'Rijden in Krommenie',
        paragraphs: [
          'De kernen rond het centrum en Krommenie-Noord bieden overzichtelijke straten waar je de basis van het rijden opbouwt. Tegelijk ligt het dorp aan de langgerekte verbindingswegen richting Wormerveer en Assendelft, waar je later met hogere snelheden oefent.',
          'In de latere fases van je opleiding breiden we uit naar Zaandam en de snelweg. Zo leer je alle verkeerstypes kennen die je examen en je latere rijpraktijk van je vragen.',
        ],
        bullets: [
          'Stil startgebied rond het centrum en Krommenie-Noord',
          'Oefenen met langere wegen en hogere snelheden',
          'Uitbreiding richting Zaandam, A8 en snelweg',
        ],
      },
      {
        id: 'lessen-krommenie',
        heading: 'Hoe werken we samen?',
        paragraphs: [
          'Na de proefles stel ik een persoonlijk lesplan op met een realistische inschatting van het aantal lessen. Tijdens je opleiding evalueren we regelmatig en stel ik het plan bij waar nodig. Zo houd je altijd grip op je voortgang.',
          'Heb je spanning bij het rijden, veel afleiding in je hoofd of juist behoefte aan extra structuur? Ik pas mijn lesstijl aan aan wie tegenover mij zit. Zo werkt elke les voor jou, en niet alleen op papier.',
        ],
        bullets: [
          'Persoonlijk lesplan na de proefles',
          'Regelmatige evaluatie van je voortgang',
          'Aanpak afgestemd op jouw leerstijl en tempo',
        ],
      },
      {
        id: 'bereikbaar-krommenie',
        heading: 'Vanuit Zaandam snel bij jou',
        paragraphs: [
          'Krommenie ligt op ongeveer 15 minuten rijden van Zaandam. We spreken een vaste ophaalplek af die bij jou past, zodat je les zo weinig mogelijk tijd kost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik in Krommenie 2toDrive volgen?',
        answer:
          'Ja, 2toDrive is ook in Krommenie mogelijk. Je start met lessen als je 16,5 jaar bent en doet je examen op je 17e verjaardag, met begeleid rijden tot je 18e.',
      },
      {
        question: 'Hoeveel lessen heb ik gemiddeld nodig?',
        answer:
          'De meeste leerlingen doen tussen de 20 en 30 lessen. Na de proefles krijg je van mij een persoonlijke en eerlijke inschatting van jouw situatie.',
      },
      {
        question: 'Rijden we ook examenroutes?',
        answer:
          'Ja, in de laatste lessen richten we ons op echte examenroutes in de regio, zodat je op de dag zelf in geen enkele situatie verrast wordt.',
      },
      {
        question: 'Kan ik een opfrisles volgen in mijn eigen auto?',
        answer:
          'Ja, dat kan zolang je auto aan de veiligheidseisen voldoet en verzekerd is. Rijden in je eigen auto is bij opfrislessen vaak juist praktisch.',
      },
    ],
  },

  westzaan: {
    metaTitle: 'Rijschool Westzaan - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Westzaan bij Rijschool Een Ieder Telt. Rustige dorpssituatie, persoonlijke begeleiding en een helder lesplan. Boek vandaag je proefles online.',
    keywords:
      'rijschool Westzaan, rijlessen Westzaan, autorijles Westzaan, rijbewijs Westzaan, proefles Westzaan, rijinstructeur Zaanstreek',
    subheading:
      'Westzaan is een groen dorp met rustige straten waar je in alle rust kunt leren rijden. Door de ligging vlak bij Zaandam combineren we dorp, stad en snelweg in één efficiënt lesprogramma.',
    benefits: [
      'Prettige dorpsomgeving voor een stevige basis',
      'Korte afstand tot stadsverkeer en snelweg',
      'Persoonlijk lesplan met duidelijke lesdoelen',
      'Vaste instructeur en vaste lesauto',
      'Ook opfriscursussen voor rijbewijsbezitters',
    ],
    sections: [
      {
        id: 'rijden-in-westzaan',
        heading: 'Rijden in Westzaan',
        paragraphs: [
          'Rond de Dorpsstraat en Het Wostak leer je de basis van het rijden: bediening, kijkgedrag en het omgaan met kruispunten en fietsers. Het dorp is compact, waardoor je snel veel verschillende situaties in één les meemaakt.',
          'Later in je opleiding breiden we uit richting Zaandam en de snelweg, zodat je alle verkeerstypes kent voordat je je examen doet. Zo stap je vol vertrouwen in de auto op je examendag.',
        ],
        bullets: [
          'Stil startgebied rond de Dorpsstraat en Het Wostak',
          'Oefenen met kruispunten, fietsers en smalle kernen',
          'Uitbreiding naar Zaandam en de snelweg',
        ],
      },
      {
        id: 'lessen-westzaan',
        heading: 'Hoe ziet je opleiding eruit?',
        paragraphs: [
          'Na de proefles stel ik een persoonlijk plan op: hoeveel lessen je waarschijnlijk nodig hebt, welke onderdelen we wanneer oefenen en wanneer het verstandig is om je examen in te plannen. Tijdens je opleiding evalueren we dit regelmatig.',
          'Ook alle specialisaties zijn in Westzaan beschikbaar: 2toDrive, spoedcursus en begeleiding bij faalangst, ADHD of autisme. Alles onder begeleiding van dezelfde instructeur, met dezelfde lesauto.',
        ],
        bullets: [
          '2toDrive mogelijk vanaf 16,5 jaar',
          'Spoedcursus met meerdere lessen per week mogelijk',
          'Speciale begeleiding bij faalangst of ADHD/autisme',
        ],
      },
      {
        id: 'bereikbaar-westzaan',
        heading: 'Gemakkelijk bereikbaar vanuit Zaandam',
        paragraphs: [
          'Westzaan ligt op enkele minuten rijden van Zaandam, waardoor het dorp makkelijk in mijn lesrooster past. We spreken een vaste ophaalplek af, meestal bij je huis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan ik in Westzaan een proefles doen?',
        answer:
          'Ja, de proefles kost 60 euro en krijg je bij het afnemen van een pakket volledig terugvergoed in je lestijd. We rijden een rustige route bij jou in het dorp.',
      },
      {
        question: 'Hoeveel lessen heb ik nodig als ik al wat ervaring heb?',
        answer:
          'Heb je al ervaring, bijvoorbeeld in het buitenland, dan zijn vaak minder lessen nodig om examenklaar te zijn. Na de proefles krijg je een eerlijke inschatting.',
      },
      {
        question: 'Rijden we ook in de stad om te oefenen?',
        answer:
          'Ja, in latere lessen breiden we uit richting Zaandam en soms Amsterdam, zodat je aan stadsverkeer gewend raakt voordat je je examen doet.',
      },
      {
        question: 'Kunnen ouders een keer mee naar de les?',
        answer:
          'Ja, vooral bij jonge leerlingen vind ik dat waardevol. Ouders zien dan hoe ik lesgeef en kunnen die aanpak tijdens begeleid rijden voortzetten.',
      },
    ],
  },

  landsmeer: {
    metaTitle: 'Rijschool Landsmeer - Rijlessen | Een Ieder Telt',
    metaDescription:
      'Rijlessen in Landsmeer bij Rijschool Een Ieder Telt. Persoonlijke begeleiding, rustige oefenroutes en voorbereiding op je examen. Plan je proefles nu in.',
    keywords:
      'rijschool Landsmeer, rijlessen Landsmeer, autorijles Landsmeer, rijbewijs Landsmeer, proefles Landsmeer, 2toDrive Landsmeer',
    subheading:
      'Landsmeer ligt tussen het groen en de stad: rustige wijken om te leren rijden en binnen enkele minuten het drukkere verkeer richting Amsterdam Noord. Ideaal om breed te leren rijden in korte tijd.',
    benefits: [
      'Rustige wijken voor een ontspannen start',
      'Stad, dorp en snelweg binnen handbereik',
      'Persoonlijk lesplan en duidelijke lesdoelen',
      'Ook speciale begeleiding bij faalangst, ADHD of autisme',
      'Pakketten inclusief gratis proefles en praktijkexamen',
    ],
    sections: [
      {
        id: 'rijden-in-landsmeer',
        heading: 'Rijden in Landsmeer',
        paragraphs: [
          'In de wijken rond het centrum en De Zoest leer je de basis van het rijden in een overzichtelijke omgeving. Het dorp heeft brede wegen en duidelijke kruispunten, ideaal om kijkgedrag en voorrangsregels te oefenen.',
          'Door de ligging aan de route richting Amsterdam Noord breiden we in latere lessen uit naar stadsverkeer en de snelweg. Ook de landelijke wegen richting Den Ilp komen aan bod, zodat je in verschillende omgevingen leert handelen.',
        ],
        bullets: [
          'Stil startgebied rond het centrum en De Zoest',
          'Oefenen met landelijke wegen en fietsers',
          'Uitbreiding naar Amsterdam Noord en de snelweg',
        ],
      },
      {
        id: 'lessen-landsmeer',
        heading: 'Jouw opleiding in Landsmeer',
        paragraphs: [
          'Elke leerling krijgt bij mij een persoonlijk lesplan met een realistische inschatting van het aantal lessen. Tijdens je opleiding evalueren we je voortgang regelmatig en stel ik het plan bij waar nodig. Zo blijf je gemotiveerd en weet je altijd waar je staat.',
          'Ook de specialisaties zijn in Landsmeer beschikbaar: 2toDrive voor jongeren, spoedcursus voor wie snel wil examineren en begeleiding bij faalangst, ADHD of autisme voor wie extra rust en structuur nodig heeft.',
        ],
        bullets: [
          'Persoonlijk lesplan na de proefles',
          'Regelmatige evaluatie en bijstelling van je doelen',
          'Alle specialisaties ook in Landsmeer beschikbaar',
        ],
      },
      {
        id: 'bereikbaar-landsmeer',
        heading: 'Vanuit Zaandam snel bij jou',
        paragraphs: [
          'Landsmeer ligt op zo’n tien minuten rijden van Zaandam. We spreken een vaste ophaalplek af die bij jou past, zodat je les zo efficiënt mogelijk is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kan ik in Landsmeer starten met lessen?',
        answer:
          'Meestal kan binnen een tot twee weken een eerste les worden ingeplanned. Geef jouw beschikbaarheid door, dan krijg je direct een eerlijke startdatum.',
      },
      {
        question: 'Is Landsmeer geschikt voor beginners?',
        answer:
          'Ja, juist wel. De rustige wijken bieden een prettige startomgeving en de nabijheid van de stad zorgt ervoor dat je later in je opleiding breed kunt oefenen.',
      },
      {
        question: 'Kan ik in Landsmeer een faalangstexamen aanvragen?',
        answer:
          'Ja, het faalangstexamen van het CBR is onafhankelijk van je woonplaats aan te vragen. Ik begeleid je bij de aanvraag en bij de voorbereiding op dit examen.',
      },
      {
        question: 'Kan mijn partner of ouder als begeleider optreden?',
        answer:
          'Ja, bij 2toDrive registreert een volwassene zich als begeleider. Die mag daarna met jou oefenen tot je 18e verjaardag, naast je officiële rijlessen bij mij.',
      },
    ],
  },
};
