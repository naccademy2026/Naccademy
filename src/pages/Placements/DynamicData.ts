// ============================================
// COUNTRIES DATA
// ============================================

export const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "China",
  "Singapore",
  "UAE",
  "Brazil",
  "South Africa",
] as const;

export type Country = typeof countries[number];

// ============================================
// STATES / REGIONS BY COUNTRY
// ============================================

export const statesByCountry: Record<Country, string[]> = {
  India: [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu & Kashmir", "Ladakh"
  ],
  "United States": [
    "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
    "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky",
    "Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi",
    "Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico",
    "New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania",
    "Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
    "Virginia","Washington","West Virginia","Wisconsin","Wyoming"
  ],
  "United Kingdom": ["England", "Scotland", "Wales", "Northern Ireland"],
  Canada: [
    "Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador",
    "Nova Scotia","Ontario","Prince Edward Island","Quebec","Saskatchewan","Yukon",
    "Northwest Territories","Nunavut"
  ],
  Australia: [
    "New South Wales","Victoria","Queensland","South Australia",
    "Western Australia","Tasmania","Australian Capital Territory","Northern Territory"
  ],
  Germany: [
    "Baden-Württemberg","Bavaria","Berlin","Brandenburg","Bremen","Hamburg","Hesse",
    "Lower Saxony","Mecklenburg-Vorpommern","North Rhine-Westphalia",
    "Rhineland-Palatinate","Saarland","Saxony","Saxony-Anhalt",
    "Schleswig-Holstein","Thuringia"
  ],
  France: [
    "Auvergne-Rhône-Alpes","Bourgogne-Franche-Comté","Brittany","Centre-Val de Loire",
    "Corsica","Grand Est","Hauts-de-France","Île-de-France","New Aquitaine",
    "Normandy","Occitanie","Pays de la Loire","Provence-Alpes-Côte d'Azur"
  ],
  Japan: [
    "Hokkaido","Aomori","Iwate","Miyagi","Akita","Yamagata","Fukushima","Ibaraki",
    "Tochigi","Gunma","Saitama","Chiba","Tokyo","Kanagawa","Niigata","Toyama",
    "Ishikawa","Fukui","Yamanashi","Nagano","Gifu","Shizuoka","Aichi","Mie",
    "Shiga","Kyoto","Osaka","Hyogo","Nara","Wakayama","Tottori","Shimane",
    "Okayama","Hiroshima","Yamaguchi","Tokushima","Kagawa","Ehime","Kochi",
    "Fukuoka","Saga","Nagasaki","Kumamoto","Oita","Miyazaki","Kagoshima","Okinawa"
  ],
  China: [
    "Anhui","Aomen","Beijing","Chongqing","Fujian","Gansu","Guangdong","Guangxi",
    "Guizhou","Hainan","Hebei","Heilongjiang","Henan","Hong Kong","Hubei","Hunan",
    "Jiangsu","Jiangxi","Jilin","Liaoning","Ningxia","Qinghai","Shaanxi","Shandong",
    "Shanghai","Shanxi","Sichuan","Taiwan","Tianjin","Tibet","Xinjiang","Yunnan","Zhejiang"
  ],
  Singapore: ["Singapore"],
  UAE: ["Abu Dhabi","Dubai","Sharjah","Ajman","Umm Al Quwain","Ras Al Khaimah","Fujairah"],
  Brazil: [
    "Acre","Alagoas","Amazonas","Amapá","Bahia","Ceará","Distrito Federal","Espírito Santo",
    "Goiás","Maranhão","Mato Grosso","Mato Grosso do Sul","Minas Gerais","Pará","Paraíba",
    "Paraná","Pernambuco","Piauí","Rio de Janeiro","Rio Grande do Norte","Rio Grande do Sul",
    "Rondônia","Roraima","Santa Catarina","São Paulo","Sergipe","Tocantins"
  ],
  "South Africa": [
    "Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo",
    "Mpumalanga","Northern Cape","North West","Western Cape"
  ]
};

// ============================================
// LANGUAGES
// ============================================

export const languages = ["Kannada", "English", "Hindi"] as const;

// ============================================
// CITIES BY COUNTRY & STATE
// ============================================

export const citiesByCountryAndState: Record<
  Country,
  Record<string, string[]>
> = {
  India: {
    Karnataka: ["Bengaluru","Mysuru","Mangalore","Hubballi","Belgaum"],
    Maharashtra: ["Mumbai","Pune","Nagpur","Nashik"],
    TamilNadu: ["Chennai","Coimbatore","Madurai"],
    Telangana: ["Hyderabad","Warangal"],
    Kerala: ["Kochi","Thiruvananthapuram"],
    Delhi: ["New Delhi","South Delhi"]
  },
  "United States": {
    California: ["Los Angeles","San Francisco","San Diego"],
    Texas: ["Houston","Dallas","Austin"],
    Florida: ["Miami","Orlando"],
    "New York": ["New York City","Buffalo"]
  },
  "United Kingdom": {
    England: ["London","Manchester","Birmingham"],
    Scotland: ["Edinburgh","Glasgow"]
  },
  Canada: {
    Ontario: ["Toronto","Ottawa"],
    Quebec: ["Montreal","Quebec City"]
  },
  Australia: {
    "New South Wales": ["Sydney","Newcastle"],
    Victoria: ["Melbourne","Geelong"]
  },
  Germany: {
    Bavaria: ["Munich","Nuremberg"],
    Berlin: ["Berlin"]
  },
  France: {
    "Île-de-France": ["Paris","Versailles"]
  },
  Japan: {
    Tokyo: ["Tokyo","Shibuya"],
    Osaka: ["Osaka","Kyoto"]
  },
  China: {
    Beijing: ["Beijing"],
    Shanghai: ["Shanghai"]
  },
  Singapore: {
    Singapore: ["Singapore Central","Singapore East"]
  },
  UAE: {
    Dubai: ["Dubai","Deira"],
    "Abu Dhabi": ["Abu Dhabi","Al Ain"]
  },
  Brazil: {
    "São Paulo": ["São Paulo","Campinas"],
    "Rio de Janeiro": ["Rio de Janeiro"]
  },
  "South Africa": {
    Gauteng: ["Johannesburg","Pretoria"],
    "Western Cape": ["Cape Town"]
  }
};

// ============================================
// HELPER FUNCTIONS (TYPE SAFE)
// ============================================

export const getStatesByCountry = (country: Country): string[] => {
  return statesByCountry[country] || [];
};

export const getCitiesByCountryAndState = (
  country: Country,
  state: string
): string[] => {
  return citiesByCountryAndState[country]?.[state] || [];
};

// Legacy support (India only)
export const getCitiesByState = (state: string): string[] => {
  return citiesByCountryAndState.India?.[state] || [];
};
