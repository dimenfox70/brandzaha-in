// Where each client brand is based, for the golden globe on the home page (components/globe).
// BRAND_CITY: project slug (lib/projects.js) → city key. A brand not listed shows in Jaipur.
// EXTRA_BRANDS: brands shown on the globe that have no case study yet.
// New city: add it to CITIES (lat/lng from Google Maps). `side` = where its logo bubble sits
// next to the pin (up, up-left, up-right, left, right), to keep nearby bubbles apart.

export const COUNTRIES = {
  in: { name: 'India', lat: 22.6, lng: 79.0, side: 'up-right' },
  ae: { name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, side: 'up' },
  es: { name: 'Spain', lat: 40.4168, lng: -3.7038, side: 'up-left' },
};

export const CITIES = {
  jaipur: { name: 'Jaipur', region: 'Rajasthan', country: 'in', lat: 26.9124, lng: 75.7873, side: 'up-right' },
  ahmedabad: { name: 'Gujarat', region: 'Ahmedabad', country: 'in', lat: 23.0225, lng: 72.5714, side: 'up-left' },
  mumbai: { name: 'Mumbai', region: 'Maharashtra', country: 'in', lat: 19.076, lng: 72.8777, side: 'left' },
  bengaluru: { name: 'Bengaluru', region: 'Karnataka', country: 'in', lat: 12.9716, lng: 77.5946, side: 'right' },
  dubai: { name: 'Dubai', region: 'UAE', country: 'ae', lat: 25.2048, lng: 55.2708, side: 'up' },
  spain: { name: 'Spain', region: 'Europe', country: 'es', lat: 40.4168, lng: -3.7038, side: 'up-left' },
};

export const BRAND_CITY = {
  vro: 'mumbai',
  mesooyum: 'mumbai',
  bulachey: 'mumbai',
  visionista: 'ahmedabad',
  'ekli-jaipur': 'jaipur',
  'travel-days-rajasthan': 'jaipur',
  'ritek-industries': 'jaipur',
  'the-cap-stack': 'jaipur',
  'zenith-home': 'jaipur',
  'property-baapu': 'jaipur',
  'house-of-serene': 'dubai',
  dras: 'bengaluru',
};

export const EXTRA_BRANDS = [
  { slug: 'kohinoor', title: 'Kohinoor', note: 'Pashmina shawls', city: 'spain', logo: null },
];

export const HOME_CITY = 'jaipur';
