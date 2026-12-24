export const APP_NAME = "Blinkit Clone";
export const APP_TAGLINE = "Groceries in minutes";
export const CITY = "Maharashtra";

// Offline demo locations. Coordinates are approximate area centers and are not used for real delivery.
export const PRESET_LOCATIONS = [
  { label: "Pune · Shivajinagar", lat: 18.5308, lng: 73.8475 },
  { label: "Pune · Kothrud", lat: 18.5074, lng: 73.8077 },
  { label: "Pune · Baner", lat: 18.559, lng: 73.7868 },
  { label: "Pune · Hinjawadi", lat: 18.5913, lng: 73.7389 },
  { label: "Pune · Hadapsar", lat: 18.5089, lng: 73.926 },
  { label: "Pune · Viman Nagar", lat: 18.5679, lng: 73.9143 },
  { label: "Pune · Pimpri-Chinchwad", lat: 18.6298, lng: 73.7997 },
  { label: "Mumbai · Andheri West", lat: 19.1364, lng: 72.8296 },
  { label: "Mumbai · Bandra West", lat: 19.0596, lng: 72.8295 },
  { label: "Mumbai · Powai", lat: 19.1176, lng: 72.906 },
  { label: "Mumbai · Dadar", lat: 19.0178, lng: 72.8478 },
  { label: "Mumbai · Borivali", lat: 19.2307, lng: 72.8567 },
  { label: "Navi Mumbai · Vashi", lat: 19.0771, lng: 72.9986 },
  { label: "Navi Mumbai · Nerul", lat: 19.033, lng: 73.0197 },
  { label: "Thane · Thane West", lat: 19.2183, lng: 72.9781 },
  { label: "Nagpur · Sitabuldi", lat: 21.1458, lng: 79.0882 },
  { label: "Nagpur · Dharampeth", lat: 21.1381, lng: 79.0608 },
  { label: "Nashik · College Road", lat: 19.9975, lng: 73.7898 },
  { label: "Nashik · Indira Nagar", lat: 19.9676, lng: 73.7897 },
  { label: "Chhatrapati Sambhajinagar · CIDCO", lat: 19.8762, lng: 75.3433 },
  { label: "Kolhapur · Shahupuri", lat: 16.705, lng: 74.2433 },
  { label: "Solapur · Railway Lines", lat: 17.6599, lng: 75.9064 },
  { label: "Amravati · Rajapeth", lat: 20.9374, lng: 77.7796 },
  { label: "Sangli · Vishrambag", lat: 16.8524, lng: 74.5815 },
  { label: "Satara · Powai Naka", lat: 17.6805, lng: 74.0183 },
  { label: "Jalgaon · Navi Peth", lat: 21.0077, lng: 75.5626 },
  { label: "Akola · Jatharpeth", lat: 20.7002, lng: 77.0082 },
  { label: "Latur · Ausa Road", lat: 18.4088, lng: 76.5604 },
  { label: "Nanded · Vazirabad", lat: 19.1383, lng: 77.321 },
  { label: "Ratnagiri · Maruti Mandir", lat: 16.9902, lng: 73.312 },
] as const;

export const ORDER_SIM_SECONDS = Number(process.env.ORDER_SIM_SECONDS ?? 30);
export const LOCATION_COOKIE = "tz_loc";
