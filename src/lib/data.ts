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
    desc: 'Je rijbewijs B halen in een moderne schakelauto, in jouw tempo.',
  },
  {
    slug: '2todrive-rijlessen',
    name: '2toDrive: rijlessen vanaf 16,5 jaar',
    image: '/spec-2todrive.webp',
    imageAlt: 'Dashboard van een lesauto met toerenteller en lesauto-plak',
    desc: 'Al rijlessen vanaf je 16,5 jaar en examen vanaf je 17e, met begeleider.'
  },
  {
    slug: 'rijlessen-faalangst-rijangst',
    name: 'Rijlessen bij faalangst en rijangst',
    image: '/spec-faalangst.webp',
    imageAlt: 'Rustig binnengebied met gele markering waar ontspannen geoefend kan worden',
    desc: 'Rustige lessen en het CBR-faalangstexamen voor extra vertrouwen.'
  },
  {
    slug: 'begeleiding-adhd-autisme',
    name: 'Begeleiding bij ADHD of autisme',
    image: '/spec-adhd.webp',
    imageAlt: 'Opgeruimd lesoverzicht en notitieblok naast het dashboard van een lesauto',
    desc: 'Lessen met rust en structuur, aangepast aan hoe jij leert.'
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
    src: '/WhatsApp_Image_2026-12-17_at_17.01.45.jpeg',
    alt: 'Geslaagde leerling met het geslaagd-bord naast de lesauto in Zaandam',
    width: 3840,
    height: 5120,
  },
  {
    src: '/WhatsApp-Image-2025-07-08-at-21.29.13_1aa22e74.jpg',
    alt: 'Geslaagde leerling met het geslaagd-bord naast de lesauto in Zaandam',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-07-14-at-20.51.56_22dd06c8.jpg',
    alt: 'Geslaagde leerling met het rijschoolbord voor de lesauto in een woonwijk',
    width: 900,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-07-14-at-20.51.57_760458c6.jpg',
    alt: 'Geslaagde leerling houdt het Een ieder telt-bord voor de lesauto',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-07-14-at-20.55.01_ddc2ec1d.jpg',
    alt: 'Geslaagde leerling met rijschoolbord naast de zilveren lesauto in de straat',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-10-25-at-22.37.26_bc894eaf.jpg',
    alt: 'Geslaagde leerling met bord naast de lesauto op een parkeerterrein',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-10-25-at-22.37.26_b5b5d5b4.jpg',
    alt: 'Geslaagde leerling poseert naast de lesauto met het rijschoolbord',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2025-10-28-at-06.55.48_a37bd63c.jpg',
    alt: 'Geslaagde leerling viert het rijbewijs voor de lesauto in Zaandam',
    width: 1200,
    height: 1600,
  },
  {
    src: '/foto1111.jpg',
    alt: 'Geslaagde leerling met het Een ieder telt-bord bij de lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2025-12-22-at-15.54.58.jpeg',
    alt: 'Geslaagde leerling met rijschoolbord bij de zilveren Volkswagen lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-01-13-at-14.16.34.jpeg',
    alt: 'Geslaagde leerling houdt het bord omhoog naast de lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-03-18-at-16.58.33.jpeg',
    alt: 'Geslaagde leerling met het rijschoolbord voor de lesauto in een woonwijk',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-06-09-at-07.04.22.jpeg',
    alt: 'Geslaagde leerling viert het behalen van het rijbewijs naast de lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-06-11-at-12.51.32.jpeg',
    alt: 'Geslaagde leerling met het geslaagd-bord bij de lesauto op straat',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-10-01-at-11.38.30-3.jpeg',
    alt: 'Geslaagde leerling met rijschoolbord naast de lesauto op een zonnige dag',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-10-01-at-11.38.30-2.jpeg',
    alt: 'Geslaagde leerling poseert trots naast de Volkswagen lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-10-01-at-11.38.30-1.jpeg',
    alt: 'Geslaagde leerling met bord voor de lesauto in de Zaanstreek',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-10-01-at-11.38.30.jpeg',
    alt: 'Geslaagde leerling viert het rijbewijs bij de lesauto',
    width: 1536,
    height: 2048,
  },
  {
    src: '/WhatsApp-Image-2026-11-05-at-15.04.26.jpeg',
    alt: 'Geslaagde leerling met het Een ieder telt-bord naast de lesauto',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2026-11-18-at-07.44.12 copy.jpeg',
    alt: 'Geslaagde leerling met rijschoolbord voor de lesauto in Zaandam',
    width: 1200,
    height: 1600,
  },
  {
    src: '/WhatsApp-Image-2026-12-15-at-12.20.21.jpeg',
    alt: 'Geslaagde leerling poseert met het rijschoolbord naast de lesauto',
    width: 768,
    height: 1024,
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
