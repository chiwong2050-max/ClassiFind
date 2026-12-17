// @ts-nocheck
// Country configuration for ClassiFind
// Used by Header, Footer, and country pages to render country-specific content

export const COUNTRIES = {
  australia: {
    name: "Australia",
    slug: "australia",
    code: "au",
    flag: "https://flagcdn.com/w40/au.png",
    language: "en-AU",
    tagline: "Australia's Free Business Directory",
    path: "/australia",
    cities: [
      { name: "Sydney", slug: "sydney" },
      { name: "Melbourne", slug: "melbourne" },
      { name: "Brisbane", slug: "brisbane" },
      { name: "Perth", slug: "perth" },
      { name: "Adelaide", slug: "adelaide" },
      { name: "Gold Coast", slug: "gold-coast" },
    ],
    categories: [
      { emoji: "💼", name: "Jobs", slug: "jobs" },
      { emoji: "🚗", name: "Cars & Vehicles", slug: "cars-and-vehicles" },
      { emoji: "🏠", name: "Real Estate", slug: "real-estate" },
      { emoji: "📱", name: "Electronics", slug: "electronics" },
      { emoji: "🐶", name: "Pets", slug: "pets", isNew: true },
      { emoji: "🏡", name: "Home & Garden", slug: "home-and-garden" },
    ],
    showAussieloo: true,
    currency: "AUD",
    locationExample: "e.g. Carlton 3053",
  },
  usa: {
    name: "United States",
    slug: "usa",
    code: "us",
    flag: "https://flagcdn.com/w40/us.png",
    language: "en-US",
    tagline: "America's Free Business Directory",
    path: "/usa",
    cities: [
      { name: "New York", slug: "new-york" },
      { name: "Los Angeles", slug: "los-angeles" },
      { name: "Chicago", slug: "chicago" },
      { name: "Houston", slug: "houston" },
      { name: "Phoenix", slug: "phoenix" },
      { name: "Austin", slug: "austin" },
    ],
    categories: [
      { emoji: "💼", name: "Jobs", slug: "jobs" },
      { emoji: "🚗", name: "Cars & Vehicles", slug: "cars-and-vehicles" },
      { emoji: "🏠", name: "Real Estate", slug: "real-estate" },
      { emoji: "📱", name: "Electronics", slug: "electronics" },
      { emoji: "🍕", name: "Food & Restaurants", slug: "food" },
      { emoji: "🏡", name: "Home Services", slug: "home-and-garden" },
    ],
    showAussieloo: false,
    currency: "USD",
    locationExample: "e.g. Austin",
  },
  uk: {
    name: "United Kingdom",
    slug: "uk",
    code: "gb",
    flag: "https://flagcdn.com/w40/gb.png",
    language: "en-GB",
    tagline: "The UK's Free Business Directory",
    path: "/uk",
    cities: [
      { name: "London", slug: "london" },
      { name: "Manchester", slug: "manchester" },
      { name: "Birmingham", slug: "birmingham" },
      { name: "Leeds", slug: "leeds" },
      { name: "Glasgow", slug: "glasgow" },
      { name: "Edinburgh", slug: "edinburgh" },
    ],
    categories: [
      { emoji: "💼", name: "Jobs", slug: "jobs" },
      { emoji: "🚗", name: "Cars & Vehicles", slug: "cars-and-vehicles" },
      { emoji: "🏠", name: "Property", slug: "real-estate" },
      { emoji: "📱", name: "Electronics", slug: "electronics" },
      { emoji: "🔧", name: "Trades & Services", slug: "services" },
      { emoji: "🏡", name: "Home & Garden", slug: "home-and-garden" },
    ],
    showAussieloo: false,
    currency: "GBP",
    locationExample: "e.g. Camden",
  },
  germany: {
    name: "Deutschland",
    slug: "germany",
    code: "de",
    flag: "https://flagcdn.com/w40/de.png",
    language: "de",
    tagline: "Deutschlands kostenloses Unternehmensverzeichnis",
    path: "/germany",
    cities: [
      { name: "Berlin", slug: "berlin" },
      { name: "München", slug: "munchen" },
      { name: "Hamburg", slug: "hamburg" },
      { name: "Frankfurt", slug: "frankfurt" },
      { name: "Köln", slug: "koln" },
      { name: "Stuttgart", slug: "stuttgart" },
    ],
    categories: [
      { emoji: "💼", name: "Jobs", slug: "jobs" },
      { emoji: "🚗", name: "Autos & Fahrzeuge", slug: "cars-and-vehicles" },
      { emoji: "🏠", name: "Immobilien", slug: "real-estate" },
      { emoji: "📱", name: "Elektronik", slug: "electronics" },
      { emoji: "🔧", name: "Dienstleistungen", slug: "services" },
      { emoji: "🏡", name: "Haus & Garten", slug: "home-and-garden" },
    ],
    showAussieloo: false,
    currency: "EUR",
    locationExample: "z.B. Berlin",
    // German UI strings
    ui: {
      postAd: "Anzeige aufgeben",
      signIn: "Anmelden",
      signUp: "Registrieren",
      signOut: "Abmelden",
      dashboard: "Dashboard",
      myFavorites: "Meine Favoriten",
      messages: "Nachrichten",
      browseCategories: "Kategorien durchsuchen",
      popularCities: "Beliebte Städte",
      blog: "Blog & Ratgeber",
      safety: "Sicherheitsleitfaden",
      help: "Hilfe-Center",
      freeHomepage: "Kostenlose Unternehmens-Homepage",
      getFreeHomepage: "Hol dir deine kostenlose Homepage →",
      browseBusinesses: "Unternehmen entdecken",
      privacy: "Datenschutz",
      terms: "AGB",
      support: "Support",
      countries: "Länder",
    },
  },
};

// Resolve a country config from a slug; defaults to Australia
export function getCountry(countrySlug) {
  return COUNTRIES[countrySlug] || COUNTRIES.australia;
}

// Detect country from a pathname like /uk/blog
export function getCountryFromPath(pathname) {
  if (!pathname) return COUNTRIES.australia;
  const match = pathname.match(
    /^\/(australia|usa|uk|germany|canada|singapore|new-zealand|france|netherlands)/,
  );
  if (match && COUNTRIES[match[1]]) return COUNTRIES[match[1]];
  return COUNTRIES.australia;
}
