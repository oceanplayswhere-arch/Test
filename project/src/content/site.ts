export const COMPANY = {
  brand: 'Taklink',
  name: 'Lillestrøm Tak og Membran AS',
  contactPerson: 'Morten Andersen',
  contactRole: 'Daglig leder',
  phone: '+47 932 25 865',
  phoneHref: 'tel:+4793225865',
  email: 'morten@taklink.no',
  emailHref: 'mailto:morten@taklink.no',
  address: 'Lønsvollveien 80, 1480 Slattum',
  openingHours: [
    { days: 'Mandag – fredag', hours: '07:00 – 16:00' },
    { days: 'Lørdag – søndag', hours: 'Stengt' },
  ],
  year: new Date().getFullYear(),
};

export const NAV_LINKS = [
  { label: 'Hjem', to: '/' },
  { label: 'Tjenester', to: '/tjenester' },
  { label: 'Portefølje', to: '/portefolje' },
  { label: 'Om oss', to: '/om-oss' },
  { label: 'Kontakt', to: '/kontakt' },
];

export const FOOTER_SERVICES = [
  { label: 'Flate tak', to: '/tjenester#flate-tak' },
  { label: 'Takmembran', to: '/tjenester#takmembran' },
  { label: 'Rehabilitering', to: '/tjenester#rehabilitering' },
  { label: 'Vedlikeholdsavtaler', to: '/tjenester#vedlikeholdsavtaler' },
];

export const HOME_IMAGES = {
  hero: {
    src: '/images/home/hero.webp',
    alt: 'Takarbeidere legger membran på flatt tak',
    airoSlot: '/airo-assets/images/pages/home/hero',
    searchTerm: 'flat roof construction workers membrane installation',
  },
  serviceFlatRoof: {
    src: '/images/home/service-flat-roof.webp',
    alt: 'Flate tak – membranlegging',
    airoSlot: '/airo-assets/images/pages/home/service-flat-roof',
    searchTerm: 'flat roof waterproofing membrane installation commercial',
  },
  serviceMembrane: {
    src: '/images/home/service-membrane.webp',
    alt: 'Takmembran – bitumentorching',
    airoSlot: '/airo-assets/images/pages/home/service-membrane',
    searchTerm: 'roofing membrane bitumen torch application waterproofing',
  },
  serviceRehabilitation: {
    src: '/images/home/service-rehabilitation.webp',
    alt: 'Rehabilitering av eksisterende tak',
    airoSlot: '/airo-assets/images/pages/home/service-rehabilitation',
    searchTerm: 'roof rehabilitation renovation repair old building',
  },
  serviceMaintenance: {
    src: '/images/home/service-maintenance.webp',
    alt: 'Vedlikeholdsavtaler – takinspeksjon',
    airoSlot: '/airo-assets/images/pages/home/service-maintenance',
    searchTerm: 'roof inspection maintenance worker safety equipment',
  },
} as const;
