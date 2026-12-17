// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

// Country-specific business data for AI seeding
const countryBusinessData = {
  "united-kingdom": {
    cities: [
      "London",
      "Manchester",
      "Birmingham",
      "Leeds",
      "Glasgow",
      "Liverpool",
      "Edinburgh",
      "Bristol",
    ],
    serviceTypes: [
      "Plumber",
      "Electrician",
      "Solicitor",
      "Accountant",
      "Cleaner",
      "Painter",
      "Gardener",
    ],
    phoneFormat: "+44 20 XXXX XXXX",
    currency: "GBP",
    commonNames: [
      "James Smith",
      "Mary Johnson",
      "Robert Brown",
      "Patricia Davis",
      "Michael Wilson",
    ],
  },
  canada: {
    cities: [
      "Toronto",
      "Vancouver",
      "Montreal",
      "Calgary",
      "Ottawa",
      "Edmonton",
      "Winnipeg",
      "Quebec City",
    ],
    serviceTypes: [
      "Plumber",
      "Electrician",
      "Real Estate Agent",
      "Accountant",
      "Cleaner",
      "Snow Removal",
    ],
    phoneFormat: "+1 XXX XXX XXXX",
    currency: "CAD",
    commonNames: [
      "John Smith",
      "Sarah Johnson",
      "David Brown",
      "Emily Davis",
      "Michael Wilson",
    ],
  },
  germany: {
    cities: [
      "Berlin",
      "Munich",
      "Hamburg",
      "Cologne",
      "Frankfurt",
      "Stuttgart",
      "Düsseldorf",
      "Dortmund",
    ],
    serviceTypes: [
      "Handwerker",
      "Elektriker",
      "Steuerberater",
      "Reinigungskraft",
      "Maler",
      "Gärtner",
    ],
    phoneFormat: "+49 XXX XXXXXXX",
    currency: "EUR",
    commonNames: [
      "Hans Mueller",
      "Anna Schmidt",
      "Klaus Weber",
      "Maria Fischer",
      "Thomas Wagner",
    ],
  },
  france: {
    cities: [
      "Paris",
      "Lyon",
      "Marseille",
      "Toulouse",
      "Nice",
      "Nantes",
      "Strasbourg",
      "Montpellier",
    ],
    serviceTypes: [
      "Plombier",
      "Électricien",
      "Comptable",
      "Femme de ménage",
      "Peintre",
      "Jardinier",
    ],
    phoneFormat: "+33 X XX XX XX XX",
    currency: "EUR",
    commonNames: [
      "Pierre Martin",
      "Marie Dubois",
      "Jean Durand",
      "Sophie Moreau",
      "Michel Bernard",
    ],
  },
  singapore: {
    cities: [
      "Singapore CBD",
      "Orchard",
      "Marina Bay",
      "Sentosa",
      "Jurong",
      "Tampines",
      "Woodlands",
    ],
    serviceTypes: [
      "Renovation Contractor",
      "Aircon Servicing",
      "Cleaning Service",
      "Tuition Teacher",
      "Interior Designer",
    ],
    phoneFormat: "+65 XXXX XXXX",
    currency: "SGD",
    commonNames: [
      "Li Wei",
      "Priya Sharma",
      "Ahmad Rahman",
      "Chen Ming",
      "Raj Kumar",
    ],
  },
  japan: {
    cities: [
      "Tokyo",
      "Osaka",
      "Kyoto",
      "Yokohama",
      "Nagoya",
      "Sapporo",
      "Fukuoka",
      "Sendai",
    ],
    serviceTypes: ["配管工", "電気技師", "会計士", "清掃員", "塗装工", "庭師"],
    phoneFormat: "+81 XX XXXX XXXX",
    currency: "JPY",
    commonNames: ["田中太郎", "佐藤花子", "鈴木一郎", "高橋美咲", "渡辺健太"],
  },
};

async function POST(request) {
  try {
    const {
      countries,
      businessesPerCountry = 50,
      localizationLevel = "high",
    } = await request.json();

    if (!countries || !Array.isArray(countries) || countries.length === 0) {
      return Response.json(
        { error: "Countries array is required" },
        { status: 400 },
      );
    }

    const results = {};
    let totalBusinesses = 0;

    for (const countryCode of countries) {
      try {
        const countryData = countryBusinessData[countryCode];
        if (!countryData) {
          results[countryCode] = {
            success: false,
            error: "Country data not available",
          };
          continue;
        }

        const businesses = [];

        for (let i = 0; i < businessesPerCountry; i++) {
          const city =
            countryData.cities[
              Math.floor(Math.random() * countryData.cities.length)
            ];
          const serviceType =
            countryData.serviceTypes[
              Math.floor(Math.random() * countryData.serviceTypes.length)
            ];
          const name =
            countryData.commonNames[
              Math.floor(Math.random() * countryData.commonNames.length)
            ];

          // Generate business name
          const businessNameVariations = [
            `${name.split(" ")[1]} ${serviceType} Services`,
            `${city} ${serviceType}`,
            `Professional ${serviceType} ${city}`,
            `${name.split(" ")[0]}'s ${serviceType} Co`,
            `Elite ${serviceType} ${city}`,
          ];

          const businessName =
            businessNameVariations[
              Math.floor(Math.random() * businessNameVariations.length)
            ];
          const slug = businessName
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
            .replace(/\s+/g, "-") // Replace spaces with hyphens
            .replace(/-+/g, "-") // Replace multiple hyphens with single
            .trim();

          // Generate localized phone number
          let phone = countryData.phoneFormat.replace(/X/g, () =>
            Math.floor(Math.random() * 10),
          );

          // Generate email
          const emailPrefix = slug.substring(0, 20);
          const email = `${emailPrefix}@${countryCode}.com`;

          // Generate bio
          const bioPhrases = {
            "united-kingdom": [
              "Professional and reliable service across the UK",
              "Fully insured and certified",
              "Over 10 years of experience",
              "Competitive rates and quality work",
              "Available 7 days a week",
            ],
            canada: [
              "Serving the local community with pride",
              "Licensed and bonded professional",
              "Excellent customer service guaranteed",
              "Free estimates available",
              "Family-owned business since 2010",
            ],
            germany: [
              "Qualitätsarbeit zu fairen Preisen",
              "Zuverlässiger Service in ganz Deutschland",
              "Handwerksmeister mit langjähriger Erfahrung",
              "Kostenlose Beratung und Kostenvoranschlag",
              "Termintreue und Sauberkeit garantiert",
            ],
            france: [
              "Service professionnel dans toute la France",
              "Artisan qualifié et expérimenté",
              "Devis gratuit et sans engagement",
              "Travail soigné et dans les délais",
              "Entreprise certifiée et assurée",
            ],
            singapore: [
              "Professional service across Singapore",
              "Licensed and experienced contractor",
              "Competitive pricing and quality work",
              "Fast response time and reliable service",
              "Customer satisfaction guaranteed",
            ],
            japan: [
              "信頼できるプロフェッショナルサービス",
              "経験豊富で資格を持つ技術者",
              "迅速で丁寧な作業を心がけています",
              "お客様のご満足を第一に考えます",
              "無料見積もりとご相談を承ります",
            ],
          };

          const phrases =
            bioPhrases[countryCode] || bioPhrases["united-kingdom"];
          const bio = phrases.slice(0, 3).join(". ") + ".";

          const business = {
            slug: `${slug}-${Math.random().toString(36).substring(2, 6)}`, // Ensure uniqueness
            full_name: name,
            business_name: businessName,
            city: city,
            service_type: serviceType,
            phone: phone,
            email: email,
            bio: bio,
            country:
              countryCode.charAt(0).toUpperCase() +
              countryCode.slice(1).replace("-", " "),
            service_scope: "citywide",
            service_regions: JSON.stringify([city]),
            claim_status: "unclaimed",
            imported_from: "ai_seeding",
            created_at: new Date().toISOString(),
          };

          businesses.push(business);
        }

        // Insert businesses into database
        for (const business of businesses) {
          try {
            await sql`
              INSERT INTO business_homepages (
                slug, full_name, business_name, city, service_type,
                phone, email, bio, country, service_scope, service_regions,
                claim_status, imported_from, created_at
              ) VALUES (
                ${business.slug},
                ${business.full_name},
                ${business.business_name},
                ${business.city},
                ${business.service_type},
                ${business.phone},
                ${business.email},
                ${business.bio},
                ${business.country},
                ${business.service_scope},
                ${business.service_regions},
                ${business.claim_status},
                ${business.imported_from},
                ${business.created_at}
              )
            `;
          } catch (dbError) {
            console.error(
              `Failed to insert business ${business.slug}:`,
              dbError,
            );
          }
        }

        // Log the import
        await sql`
          INSERT INTO import_logs (
            import_date,
            businesses_imported,
            category_focus,
            city_focus,
            total_attempted,
            total_successful,
            country_focus
          ) VALUES (
            ${new Date().toISOString().split("T")[0]},
            ${businesses.length},
            ${"AI_SEEDING"},
            ${countryData.cities[0]},
            ${businessesPerCountry},
            ${businesses.length},
            ${countryCode.charAt(0).toUpperCase() + countryCode.slice(1).replace("-", " ")}
          )
        `;

        results[countryCode] = {
          success: true,
          businessesCreated: businesses.length,
          cities: countryData.cities,
          message: `Successfully seeded ${businesses.length} businesses`,
        };

        totalBusinesses += businesses.length;
      } catch (countryError) {
        console.error(`Error seeding country ${countryCode}:`, countryError);
        results[countryCode] = {
          success: false,
          error: countryError.message,
        };
      }
    }

    return Response.json({
      success: true,
      message: `Successfully seeded ${totalBusinesses} businesses across ${countries.length} countries`,
      results: results,
      totalBusinesses: totalBusinesses,
      countriesProcessed: countries.length,
    });
  } catch (error) {
    console.error("International seeding error:", error);
    return Response.json(
      { error: "Failed to seed countries: " + error.message },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
