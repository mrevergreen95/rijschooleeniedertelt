export const company = {
  name: 'Rijschool Een Ieder Telt',
  clientId: 'rijschooleeniedertelt',
  domain: 'https://rijschooleeniedertelt.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '06 48 33 63 52',
  phoneLink: 'tel:+31648336352',
  whatsapp: 'https://wa.me/31648336352',
  email: 'info@rijschooleeniedertelt.nl',
  leadEmail: 'info@rijschooleeniedertelt.nl',
  telegramChatId: '',
  reviewUrl: 'https://g.page/r/CVYgQQs28eOXEBM/review',
  portalUrl: 'https://rijschooleeniedertelt.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Zaandam',
  postalCode: '',
  city: 'Zaandam',
  region: 'Zaanstreek',
  geo: { lat: 52.442, lng: 4.8292 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: 'Op afspraak' },
    { day: 'Dinsdag', hours: 'Op afspraak' },
    { day: 'Woensdag', hours: 'Op afspraak' },
    { day: 'Donderdag', hours: 'Op afspraak' },
    { day: 'Vrijdag', hours: 'Op afspraak' },
    { day: 'Zaterdag', hours: 'Op afspraak' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
  defaultKeywords:
    'rijschool Zaandam, rijlessen Zaandam, autorijlessen Zaanstreek, rijbewijs B Zaandam, rijschool Purmerend, rijschool Amsterdam Noord',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'autorijlessen', name: 'Autorijlessen', icon: 'car' },
  { slug: 'begeleiding-opfrissen', name: 'Begeleiding & Opfriscursussen', icon: 'heart' },
];

export const services: Service[] = [
  // Autorijlessen
  { slug: 'autorijles-schakelauto', name: 'Autorijles schakelauto', icon: 'car', category: 'autorijlessen', shortDesc: 'Rijbewijs B met handschakeling' },
  { slug: 'proefles-intake', name: 'Proefles en persoonlijk intakegesprek', icon: 'user', category: 'autorijlessen', shortDesc: 'Kennismaken voor € 60' },
  { slug: 'spoedcursus-rijopleiding', name: 'Spoedcursus en versnelde rijopleiding', icon: 'bolt', category: 'autorijlessen', shortDesc: 'Snel naar je rijbewijs' },
  { slug: '2todrive-rijlessen', name: '2toDrive (rijlessen vanaf 16,5 jaar)', icon: 'cap', category: 'autorijlessen', shortDesc: 'Vanaf 16,5 jaar starten' },
  { slug: 'tussentijdse-toets', name: 'Tussentijdse toets (TTT)', icon: 'clipboard', category: 'autorijlessen', shortDesc: 'Echte examenervaring opdoen' },
  { slug: 'cbr-praktijkexamen', name: 'CBR praktijkexamen en herexamen', icon: 'flag', category: 'autorijlessen', shortDesc: 'Volledig geregeld' },
  { slug: 'bnor-examen', name: 'BNOR-examen (staatsexamen)', icon: 'road', category: 'autorijlessen', shortDesc: 'Groot rijbewijs B halen' },
  // Begeleiding & Opfriscursussen
  { slug: 'rijlessen-faalangst-rijangst', name: 'Rijlessen bij faalangst en rijangst', icon: 'heart', category: 'begeleiding-opfrissen', shortDesc: 'Incl. faalangstexamen' },
  { slug: 'begeleiding-adhd-autisme', name: 'Begeleiding voor leerlingen met ADHD of autisme', icon: 'user', category: 'begeleiding-opfrissen', shortDesc: 'Rust en structuur' },
  { slug: 'opfriscursus-rijbewijsbezitters', name: 'Opfriscursus voor rijbewijsbezitters', icon: 'refresh', category: 'begeleiding-opfrissen', shortDesc: 'Snelweg, parkeren, verkeer' },
  { slug: 'rijvaardigheid-senioren', name: 'Rijvaardigheidsadvies en opfrislessen voor senioren', icon: 'shield', category: 'begeleiding-opfrissen', shortDesc: 'Zelfverzekerd de weg op' },
];

export const specializations = [
  {
    slug: 'autorijles-schakelauto',
    name: 'Autorijles in de schakelauto',
    image: '/spec-schakelauto.webp',
    imageAlt: 'Schakelpook en pedalen van een moderne lesauto met koppelingspedaal',
    desc: 'Je rijbewijs B halen in een moderne schakelauto, zodat je na je examen in elke auto kunt rijden. Ik leer je de koppeling en het schakelen stap voor stap aan, in jouw tempo.',
  },
  {
    slug: '2todrive-rijlessen',
    name: '2toDrive: rijlessen vanaf 16,5 jaar',
    image: '/spec-2todrive.webp',
    imageAlt: 'Dashboard van een lesauto met toerenteller en lesauto-plak',
    desc: 'Start al met rijlessen als je 16,5 jaar bent en doe je praktijkexamen vanaf je 17e verjaardag. Tot je 18e rij je onder begeleiding van je ouders of een andere begeleider.',
  },
  {
    slug: 'rijlessen-faalangst-rijangst',
    name: 'Rijlessen bij faalangst en rijangst',
    image: '/spec-faalangst.webp',
    imageAlt: 'Rustig binnengebied met gele markering waar ontspannen geoefend kan worden',
    desc: 'Speciaal voor leerlingen die spanning of angst ervaren achter het stuur. Met een rustige aanpak en het CBR-faalangstexamen zorg ik dat je met vertrouwen je examen doet.',
  },
  {
    slug: 'begeleiding-adhd-autisme',
    name: 'Begeleiding bij ADHD of autisme',
    image: '/spec-adhd.webp',
    imageAlt: 'Opgeruimd lesoverzicht en notitieblok naast het dashboard van een lesauto',
    desc: 'Lesstijl, structuur en communicatie aangepast aan hoe jij leert. Door gerichte bijscholing geef ik lessen die rust en voorspelbaarheid bieden bij autisme of ADHD.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'purmerend', name: 'Purmerend', lat: 52.505, lng: 4.9639, neighborhoods: ['Centrum', 'Overwhere', 'Wherpolder', 'Weidevenne'] },
  { slug: 'amsterdam-noord', name: 'Amsterdam Noord', lat: 52.3939, lng: 4.908, neighborhoods: ['Nieuwendammerdijk', 'Van der Pek', 'Tuindorp Nieuwendam', 'Landelijk Noord'] },
  { slug: 'amsterdam-west', name: 'Amsterdam West', lat: 52.3874, lng: 4.8528, neighborhoods: ['De Baarsjes', 'Bos en Lommer', 'Osdorp', 'Slotervaart'] },
  { slug: 'wormerveer', name: 'Wormerveer', lat: 52.4925, lng: 4.675, neighborhoods: ['Centrum', 'Wormerveer-Noord', 'De Weel'] },
  { slug: 'zaandijk', name: 'Zaanstad - Zaandijk', lat: 52.4716, lng: 4.8153, neighborhoods: ['Gorterbuurt', 'Zilkerduin', 'Lagedijk'] },
  { slug: 'koog-aan-de-zaan', name: 'Koog aan de Zaan', lat: 52.4703, lng: 4.7944, neighborhoods: ['Centrum', 'Verwersbuurt'] },
  { slug: 'wormer', name: 'Wormer', lat: 52.4956, lng: 4.7136, neighborhoods: ['Dorpskern', 'Jisperveld'] },
  { slug: 'oostzaan', name: 'Oostzaan', lat: 52.4286, lng: 4.8664, neighborhoods: ['Kerkbuurt', 'Zuid-Dorpsstraat'] },
  { slug: 'assendelft', name: 'Assendelft', lat: 52.4564, lng: 4.7297, neighborhoods: ['Bovenlanden', 'Velserzijde', 'Nauernasche Vaart'] },
  { slug: 'krommenie', name: 'Krommenie', lat: 52.4989, lng: 4.6322, neighborhoods: ['Centrum', 'Krommenie-Noord', 'Driehuis'] },
  { slug: 'westzaan', name: 'Westzaan', lat: 52.4642, lng: 4.8039, neighborhoods: ['Dorpsstraat', 'Het Wostak'] },
  { slug: 'landsmeer', name: 'Landsmeer', lat: 52.4311, lng: 4.9147, neighborhoods: ['Centrum', 'De Zoest', 'Den Ilp'] },
];

export const galleryImages = [
  {
    src: '/gallery-1.webp',
    alt: 'Interieur van een moderne lesauto met stuur, spiegel en dashboard klaar voor de rijles',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-2.webp',
    alt: 'Schakelpook met handrem van een lesauto tijdens oefening met achteruit rijden',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-3.webp',
    alt: 'Verkeersbord van een oefenroute in een rustige woonwijk in de Zaanstreek',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-4.webp',
    alt: 'Lesoverzicht en notitieboek van de rijinstructeur op het dashboard van een lesauto',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-5.webp',
    alt: 'Woningstraat in Zaandam waar leerlingen praktisch oefenen met parkeren',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-6.webp',
    alt: 'Detail van een lesauto met dakplak geparkeerd langs een gracht in de Zaanstreek',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'user', title: 'Persoonlijke begeleiding', subtext: 'Lessen volledig afgestemd op jouw tempo en leerstijl.' },
  { icon: 'heart', title: 'Geduldige en rustige aanpak', subtext: 'Een veilige, motiverende leeromgeving zonder druk.' },
  { icon: 'brain', title: 'Specialist angst, ADHD & autisme', subtext: 'Gerichte bijscholing en maatwerk voor elke leerling.' },
  { icon: 'shield', title: 'Duidelijke pakketten en tarieven', subtext: 'Vooraf vast om welke prijs — termijnbetaling mogelijk.' },
];

export interface Package {
  slug: string;
  name: string;
  price: string;
  lessons: string;
  features: string[];
  featured?: boolean;
}

export const packages: Package[] = [
  {
    slug: 'basic',
    name: 'Basic',
    price: '1.004',
    lessons: '10 Lessen',
    features: ['10 rijlessen', 'Gratis proefles t.w.v. € 60', 'Inclusief praktijkexamen', 'Termijnbetaling mogelijk'],
  },
  {
    slug: 'premium',
    name: 'Premium',
    price: '1.814',
    lessons: '20 Lessen',
    features: ['20 rijlessen', 'Gratis proefles t.w.v. € 60', 'Inclusief praktijkexamen', 'Termijnbetaling mogelijk'],
    featured: true,
  },
  {
    slug: 'deluxe',
    name: 'Deluxe',
    price: '2.624',
    lessons: '30 Lessen',
    features: ['30 rijlessen', 'Gratis proefles t.w.v. € 60', 'Inclusief praktijkexamen', 'Termijnbetaling mogelijk'],
  },
  {
    slug: 'gold',
    name: 'Gold',
    price: '3.434',
    lessons: '40 Lessen',
    features: ['40 rijlessen', 'Gratis proefles t.w.v. € 60', 'Inclusief praktijkexamen', 'Termijnbetaling mogelijk'],
  },
];

export const extraTariffs = [
  { name: 'Proefles 60 minuten', price: '€ 60' },
  { name: 'Losse rijles (90 min.)', price: '€ 81,-' },
  { name: 'Opfrisles (60 min.)', price: '€ 65,-' },
  { name: 'Opfrisles (90 min.)', price: '€ 97,50' },
  { name: 'Praktijkexamen B', price: '€ 193,50' },
  { name: 'Tussentijdse toets B', price: '€ 193,50' },
  { name: 'Faalangst examen B', price: '€ 252,-' },
  { name: 'BNOR B examen', price: '€ 214,-' },
  { name: 'Theorie-examen', price: '€ 55,50' },
];
