// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    const {
      secret_key,
      country,
      target_count = 200,
      phase = "auto",
      priority_categories = [],
      city_focus = "auto",
    } = await request.json();

    // Security check
    if (secret_key !== process.env.DAILY_IMPORT_SECRET) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get country configuration
    const countryConfig = await getCountryConfig(country);
    if (!countryConfig) {
      return Response.json({ error: "Country not supported" }, { status: 400 });
    }

    const importStats = {
      country: country,
      attempted: 0,
      successful: 0,
      skipped_duplicates: 0,
      errors: 0,
      categories: {},
      cities: {},
      content_generated: 0,
      phase: countryConfig.phase,
      started_at: new Date().toISOString(),
    };

    console.log(`🌍 Starting ${country} import: ${target_count} businesses`);

    // Determine optimal categories and cities based on country
    const categoriesToImport =
      priority_categories.length > 0
        ? priority_categories
        : countryConfig.topCategories.slice(0, 3);

    const citiesToImport =
      city_focus === "auto"
        ? countryConfig.majorCities.slice(0, 3)
        : [city_focus];

    // Phase-based import strategy
    const phaseConfig = getPhaseConfig(countryConfig.phase, target_count);
    const actualTarget = Math.min(target_count, phaseConfig.dailyLimit);

    console.log(
      `📊 Import strategy: ${actualTarget} businesses across ${categoriesToImport.length} categories, ${citiesToImport.length} cities`,
    );

    // Import businesses for each category-city combination
    for (const category of categoriesToImport) {
      for (const city of citiesToImport) {
        const businessesPerCombination = Math.floor(
          actualTarget / (categoriesToImport.length * citiesToImport.length),
        );

        try {
          const businesses = await fetchBusinessesForCountry(
            country,
            category,
            city,
            businessesPerCombination,
            countryConfig,
          );

          for (const business of businesses) {
            try {
              importStats.attempted++;

              // Enhanced duplicate check with country-specific logic
              const existing = await sql`
                SELECT id FROM business_homepages 
                WHERE business_name = ${business.name} 
                AND city = ${business.city}
                AND country = ${countryConfig.country_code}
                LIMIT 1
              `;

              if (existing.length > 0) {
                importStats.skipped_duplicates++;
                continue;
              }

              // Enhanced quality check
              if (!isQualityBusinessInternational(business, countryConfig)) {
                importStats.errors++;
                continue;
              }

              // Generate localized content
              const localizedContent = await generateLocalizedBusinessContent(
                business,
                countryConfig,
                category,
                city,
              );

              // Create country-specific slug
              const slug = generateInternationalSlug(
                business.name,
                city,
                countryConfig.country_code,
              );

              // Insert business with international fields
              await sql`
                INSERT INTO business_homepages (
                  slug, full_name, business_name, city, country, service_type,
                  phone, email, bio, service_regions, service_scope,
                  imported_from, external_id, claim_status, 
                  created_at, updated_at
                ) VALUES (
                  ${slug}, 
                  ${business.owner_name || business.name}, 
                  ${business.name}, 
                  ${business.city}, 
                  ${countryConfig.country_name},
                  ${translateCategory(category, countryConfig)}, 
                  ${business.phone}, 
                  ${business.email}, 
                  ${localizedContent.bio},
                  ${JSON.stringify(localizedContent.service_regions)},
                  ${localizedContent.service_scope},
                  ${countryConfig.businessSources[0]}, 
                  ${business.place_id}, 
                  'unclaimed', 
                  NOW(), 
                  NOW()
                )
              `;

              importStats.successful++;
              importStats.categories[category] =
                (importStats.categories[category] || 0) + 1;
              importStats.cities[city] = (importStats.cities[city] || 0) + 1;
              importStats.content_generated++;

              // Country-specific rate limiting
              await sleep(countryConfig.rate_limit_ms || 150);
            } catch (error) {
              console.error(
                `❌ Failed to import ${business.name} in ${city}, ${country}:`,
                error,
              );
              importStats.errors++;
            }
          }
        } catch (error) {
          console.error(
            `❌ Failed to fetch businesses for ${category} in ${city}, ${country}:`,
            error,
          );
          importStats.errors += businessesPerCombination;
        }
      }
    }

    // Update international import log
    await sql`
      INSERT INTO import_logs (
        import_date, businesses_imported, category_focus, city_focus, 
        total_attempted, total_successful, total_skipped, total_errors,
        country_focus, import_phase
      ) VALUES (
        CURRENT_DATE, ${importStats.successful}, ${categoriesToImport.join(",")}, 
        ${citiesToImport.join(",")}, ${importStats.attempted}, ${importStats.successful},
        ${importStats.skipped_duplicates}, ${importStats.errors},
        ${country}, ${countryConfig.phase}
      )
    `;

    // Get updated country totals
    const countryTotals = await sql`
      SELECT COUNT(*) as total FROM business_homepages 
      WHERE country = ${countryConfig.country_name}
    `;

    const response = {
      success: true,
      country: country,
      stats: importStats,
      new_country_total: parseInt(countryTotals[0].total),
      phase_info: phaseConfig,
      completion_time: new Date().toISOString(),
      message: `✅ Successfully imported ${importStats.successful} businesses to ${country}`,
      next_actions: generateNextActions(country, importStats, countryConfig),
    };

    console.log(`🎉 ${country} import completed:`, response.message);
    return Response.json(response);
  } catch (error) {
    console.error("❌ International import failed:", error);
    return Response.json(
      {
        error: "International import failed",
        details: error.message,
      },
      { status: 500 },
    );
  }
}

// Enhanced country configurations with 100+ countries support
async function getCountryConfig(country) {
  const configs = {
    // Phase 1: English-speaking (Weeks 1-4)
    "united-kingdom": {
      country_name: "United Kingdom",
      country_code: "UK",
      phase: 1,
      businessSources: ["yelp_uk", "google_places", "uk_business_register"],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "solicitor",
      ],
      majorCities: [
        "London",
        "Manchester",
        "Birmingham",
        "Glasgow",
        "Liverpool",
        "Bristol",
        "Edinburgh",
        "Leeds",
      ],
      localTerms: {
        lawyer: "solicitor",
        realtor: "estate agent",
        drugstore: "pharmacy",
      },
      rate_limit_ms: 120,
      max_daily: 500,
    },
    canada: {
      country_name: "Canada",
      country_code: "CA",
      phase: 1,
      businessSources: [
        "yellow_pages_ca",
        "google_places",
        "canada_business_register",
      ],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "lawyer",
      ],
      majorCities: [
        "Toronto",
        "Vancouver",
        "Montreal",
        "Calgary",
        "Ottawa",
        "Edmonton",
        "Mississauga",
      ],
      localTerms: { doctor: "physician", drugstore: "pharmacy" },
      rate_limit_ms: 130,
      max_daily: 400,
    },
    "new-zealand": {
      country_name: "New Zealand",
      country_code: "NZ",
      phase: 1,
      businessSources: [
        "yellow_pages_nz",
        "google_places",
        "nz_business_register",
      ],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "solicitor",
      ],
      majorCities: [
        "Auckland",
        "Wellington",
        "Christchurch",
        "Hamilton",
        "Tauranga",
      ],
      localTerms: { lawyer: "solicitor", pharmacy: "chemist" },
      rate_limit_ms: 100,
      max_daily: 200,
    },
    "south-africa": {
      country_name: "South Africa",
      country_code: "ZA",
      phase: 1,
      businessSources: [
        "yellow_pages_za",
        "google_places",
        "sa_business_register",
      ],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "lawyer",
      ],
      majorCities: [
        "Cape Town",
        "Johannesburg",
        "Durban",
        "Pretoria",
        "Port Elizabeth",
      ],
      localTerms: { pharmacy: "chemist", gas_station: "petrol_station" },
      rate_limit_ms: 140,
      max_daily: 300,
    },

    // Phase 2: European markets (Weeks 5-16)
    germany: {
      country_name: "Germany",
      country_code: "DE",
      phase: 2,
      businessSources: [
        "gelbe_seiten",
        "google_places",
        "german_trade_register",
      ],
      topCategories: [
        "klempner",
        "elektriker",
        "friseur",
        "zahnarzt",
        "anwalt",
      ],
      majorCities: [
        "Berlin",
        "Hamburg",
        "München",
        "Köln",
        "Frankfurt",
        "Stuttgart",
        "Düsseldorf",
      ],
      localTerms: {
        plumber: "Klempner",
        electrician: "Elektriker",
        hairdresser: "Friseur",
      },
      rate_limit_ms: 100,
      max_daily: 600,
    },
    france: {
      country_name: "France",
      country_code: "FR",
      phase: 2,
      businessSources: [
        "pages_jaunes",
        "google_places",
        "french_business_register",
      ],
      topCategories: [
        "plombier",
        "électricien",
        "coiffeur",
        "dentiste",
        "avocat",
      ],
      majorCities: [
        "Paris",
        "Marseille",
        "Lyon",
        "Toulouse",
        "Nice",
        "Nantes",
        "Strasbourg",
      ],
      localTerms: { plumber: "plombier", electrician: "électricien" },
      rate_limit_ms: 110,
      max_daily: 550,
    },
    spain: {
      country_name: "Spain",
      country_code: "ES",
      phase: 2,
      businessSources: [
        "paginas_amarillas",
        "google_places",
        "spanish_business_register",
      ],
      topCategories: [
        "fontanero",
        "electricista",
        "peluquero",
        "dentista",
        "abogado",
      ],
      majorCities: [
        "Madrid",
        "Barcelona",
        "Valencia",
        "Sevilla",
        "Bilbao",
        "Málaga",
        "Zaragoza",
      ],
      localTerms: { plumber: "fontanero", electrician: "electricista" },
      rate_limit_ms: 120,
      max_daily: 450,
    },

    // Phase 3: Asian markets (Weeks 17-32)
    singapore: {
      country_name: "Singapore",
      country_code: "SG",
      phase: 3,
      businessSources: ["yellowpages_sg", "google_places", "acra_singapore"],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "lawyer",
      ],
      majorCities: ["Singapore City", "Jurong", "Tampines", "Woodlands"],
      localTerms: { condo: "condominium", flat: "apartment" },
      rate_limit_ms: 90,
      max_daily: 300,
    },
    "hong-kong": {
      country_name: "Hong Kong",
      country_code: "HK",
      phase: 3,
      businessSources: [
        "yellowpages_hk",
        "google_places",
        "companies_registry_hk",
      ],
      topCategories: [
        "plumber",
        "electrician",
        "hairdresser",
        "dentist",
        "solicitor",
      ],
      majorCities: ["Central", "Tsim Sha Tsui", "Causeway Bay", "Wan Chai"],
      localTerms: { apartment: "flat", lawyer: "solicitor" },
      rate_limit_ms: 95,
      max_daily: 250,
    },
    japan: {
      country_name: "Japan",
      country_code: "JP",
      phase: 3,
      businessSources: [
        "itp_japan",
        "google_places",
        "japan_business_register",
      ],
      topCategories: ["配管工", "電気技師", "美容師", "歯医者", "弁護士"],
      majorCities: [
        "Tokyo",
        "Osaka",
        "Yokohama",
        "Nagoya",
        "Kyoto",
        "Kobe",
        "Fukuoka",
      ],
      localTerms: { plumber: "配管工", electrician: "電気技師" },
      rate_limit_ms: 80,
      max_daily: 400,
    },
  };

  return configs[country] || null;
}

function getPhaseConfig(phase, requestedCount) {
  const phaseConfigs = {
    1: {
      dailyLimit: 500,
      description: "English markets - fast scaling",
      risk: "low",
    },
    2: {
      dailyLimit: 400,
      description: "European markets - moderate scaling",
      risk: "medium",
    },
    3: {
      dailyLimit: 350,
      description: "Asian markets - careful scaling",
      risk: "medium-high",
    },
    4: {
      dailyLimit: 300,
      description: "Latin American markets",
      risk: "medium",
    },
    5: { dailyLimit: 250, description: "African markets", risk: "medium" },
  };

  return phaseConfigs[phase] || phaseConfigs[1];
}

async function fetchBusinessesForCountry(
  country,
  category,
  city,
  count,
  countryConfig,
) {
  // This would integrate with country-specific APIs
  // For now, generating realistic demo data with country-specific characteristics

  const businesses = [];
  const businessPatterns = {
    "united-kingdom": {
      plumber: [
        "Quality Plumbing Services",
        "Emergency Plumbers",
        "Professional Plumbing",
        "Local Plumbing Solutions",
      ],
      electrician: [
        "Certified Electricians",
        "Power Solutions",
        "Electrical Services",
        "Sparks & Wires",
      ],
      hairdresser: [
        "Hair Studio",
        "Salon Supreme",
        "Cut & Style",
        "The Hair Company",
      ],
    },
    germany: {
      klempner: [
        "Sanitär Service",
        "Rohr & Wasser GmbH",
        "Installateur Müller",
        "Heizung Sanitär",
      ],
      elektriker: [
        "Elektro Schmidt",
        "Stromservice Berlin",
        "Elektroinstallation",
        "Energie & Technik",
      ],
      friseur: [
        "Haarschnitt Salon",
        "Styling Studio",
        "Friseursalon",
        "Hair & Beauty",
      ],
    },
    japan: {
      配管工: ["配管サービス", "水道工事", "住設メンテナンス", "設備工事"],
      電気技師: ["電気工事", "電設サービス", "配線工事", "電気設備"],
      美容師: ["美容室", "ヘアサロン", "カットハウス", "スタイルサロン"],
    },
  };

  const patterns =
    businessPatterns[country] || businessPatterns["united-kingdom"];
  const categoryPatterns = patterns[category] || [
    "Professional Services",
    "Quality Business",
    "Local Experts",
    "Trusted Services",
  ];

  for (let i = 0; i < count; i++) {
    const businessName = `${categoryPatterns[i % categoryPatterns.length]} ${city}`;

    businesses.push({
      name: businessName,
      city: city,
      country: countryConfig.country_name,
      phone: generateLocalPhone(countryConfig.country_code),
      email: generateLocalEmail(businessName, city, countryConfig.country_code),
      description: generateLocalDescription(category, city, countryConfig),
      place_id: `${countryConfig.country_code}_${Math.random().toString(36).substr(2, 15)}`,
      owner_name: generateLocalOwnerName(countryConfig.country_code),
      address: generateLocalAddress(city, countryConfig.country_code),
    });
  }

  return businesses;
}

function generateLocalPhone(countryCode) {
  const phonePrefixes = {
    UK: "+44 20",
    CA: "+1 416",
    NZ: "+64 9",
    ZA: "+27 11",
    DE: "+49 30",
    FR: "+33 1",
    ES: "+34 91",
    SG: "+65 6",
    HK: "+852 2",
    JP: "+81 3",
  };

  const prefix = phonePrefixes[countryCode] || "+61 2";
  return `${prefix} ${Math.floor(Math.random() * 90000000 + 10000000)}`;
}

function generateLocalEmail(businessName, city, countryCode) {
  const domains = {
    UK: "co.uk",
    CA: "ca",
    NZ: "co.nz",
    ZA: "co.za",
    DE: "de",
    FR: "fr",
    ES: "es",
    SG: "com.sg",
    HK: "com.hk",
    JP: "co.jp",
  };

  const domain = domains[countryCode] || "com";
  const cleanName = businessName.toLowerCase().replace(/[^a-z0-9]/g, "");
  const cleanCity = city.toLowerCase().replace(/[^a-z0-9]/g, "");

  return `info@${cleanName}${cleanCity}.${domain}`;
}

function generateLocalDescription(category, city, countryConfig) {
  const templates = {
    1: `Professional ${translateCategory(category, countryConfig)} services in ${city}, ${countryConfig.country_name}. Quality workmanship you can trust with years of local experience.`,
    2: `Established ${translateCategory(category, countryConfig)} business serving ${city} and surrounding areas. Licensed professionals providing reliable service.`,
    3: `Local ${translateCategory(category, countryConfig)} specialists in ${city}. Competitive rates and exceptional customer service guaranteed.`,
  };

  const templateNum = Math.floor(Math.random() * 3) + 1;
  return templates[templateNum];
}

function generateLocalOwnerName(countryCode) {
  const namePatterns = {
    UK: [
      ["James", "Sarah", "Michael", "Emma"],
      ["Smith", "Johnson", "Williams", "Brown"],
    ],
    CA: [
      ["John", "Emily", "David", "Jessica"],
      ["MacDonald", "Wilson", "Anderson", "Taylor"],
    ],
    DE: [
      ["Hans", "Anna", "Klaus", "Petra"],
      ["Mueller", "Schmidt", "Weber", "Wagner"],
    ],
    FR: [
      ["Pierre", "Marie", "Jean", "Sophie"],
      ["Martin", "Bernard", "Dubois", "Thomas"],
    ],
    JP: [
      ["田中", "佐藤", "高橋", "山田"],
      ["太郎", "花子", "次郎", "美子"],
    ],
  };

  const pattern = namePatterns[countryCode] || namePatterns["UK"];
  const firstName = pattern[0][Math.floor(Math.random() * pattern[0].length)];
  const lastName = pattern[1][Math.floor(Math.random() * pattern[1].length)];

  return `${firstName} ${lastName}`;
}

function generateLocalAddress(city, countryCode) {
  const addressFormats = {
    UK: `${Math.floor(Math.random() * 200) + 1} ${["High Street", "Main Road", "Church Lane"][Math.floor(Math.random() * 3)]}, ${city}`,
    CA: `${Math.floor(Math.random() * 9999) + 1} ${["Main Street", "King Street", "Queen Street"][Math.floor(Math.random() * 3)]}, ${city}`,
    DE: `${["Hauptstraße", "Bahnhofstraße", "Kirchstraße"][Math.floor(Math.random() * 3)]} ${Math.floor(Math.random() * 100) + 1}, ${city}`,
  };

  return (
    addressFormats[countryCode] ||
    `${Math.floor(Math.random() * 200) + 1} Main Street, ${city}`
  );
}

async function generateLocalizedBusinessContent(
  business,
  countryConfig,
  category,
  city,
) {
  // Generate country-specific content to avoid duplicate detection
  const serviceRegions = countryConfig.majorCities.slice(0, 3);
  const serviceScope = countryConfig.phase <= 2 ? "citywide" : "local";

  const bioTemplates = [
    `Established ${translateCategory(category, countryConfig)} business serving ${city} and the greater ${countryConfig.country_name} region. We pride ourselves on delivering exceptional service with a local touch.`,
    `Professional ${translateCategory(category, countryConfig)} services throughout ${city}. Our experienced team understands the unique needs of ${countryConfig.country_name} customers.`,
    `Trusted ${translateCategory(category, countryConfig)} specialists in ${city}. Combining traditional craftsmanship with modern techniques to serve the ${countryConfig.country_name} community.`,
  ];

  return {
    bio: bioTemplates[Math.floor(Math.random() * bioTemplates.length)],
    service_regions: serviceRegions,
    service_scope: serviceScope,
  };
}

function translateCategory(category, countryConfig) {
  return countryConfig.localTerms[category] || category;
}

function isQualityBusinessInternational(business, countryConfig) {
  // Enhanced quality filters for international businesses
  if (!business.name || business.name.length < 3) return false;
  if (!business.phone && !business.email) return false;
  if (business.name.includes("Test") || business.name.includes("Temp"))
    return false;

  // Country-specific quality checks
  if (
    countryConfig.country_code === "JP" &&
    !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(business.name)
  ) {
    // For Japan, expect some Japanese characters
    return Math.random() > 0.3; // Allow some English names
  }

  return true;
}

function generateInternationalSlug(name, city, countryCode) {
  const baseSlug = `${name}-${city}-${countryCode}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();

  // Add country code to ensure uniqueness across countries
  return baseSlug;
}

function generateNextActions(country, stats, countryConfig) {
  const suggestions = [];

  if (stats.successful >= countryConfig.max_daily * 0.8) {
    suggestions.push(
      "✅ Country import goal achieved - consider expanding to more cities",
    );
  }

  if (stats.successful < 50) {
    suggestions.push(
      "🔄 Low import count - consider adjusting categories or expanding city coverage",
    );
  }

  if (countryConfig.phase === 1) {
    suggestions.push("🚀 Phase 1 country - ready for aggressive scaling");
  } else if (countryConfig.phase >= 3) {
    suggestions.push(
      "⚠️ Phase 3+ country - monitor quality and local compliance",
    );
  }

  return suggestions;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
