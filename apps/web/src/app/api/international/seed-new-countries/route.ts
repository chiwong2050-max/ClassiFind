// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

// Business data for USA, UK, and Canada
const countryBusinessData = {
  "united-states": {
    cities: [
      "New York",
      "Los Angeles",
      "Chicago",
      "Houston",
      "Phoenix",
      "Philadelphia",
      "San Antonio",
      "San Diego",
      "Dallas",
      "San Jose",
      "Austin",
      "Jacksonville",
      "Fort Worth",
      "Columbus",
      "Charlotte",
      "San Francisco",
      "Indianapolis",
      "Seattle",
      "Denver",
      "Boston",
      "Washington DC",
    ],
    serviceTypes: [
      "Plumber",
      "Electrician",
      "HVAC Contractor",
      "General Contractor",
      "Realtor",
      "Hair Stylist",
      "Personal Trainer",
      "Accountant",
      "Photographer",
      "Web Designer",
      "Landscaper",
      "Auto Mechanic",
      "Wedding Planner",
      "Pest Control",
      "Cleaning Service",
    ],
    phoneFormat: "+1 XXX XXX XXXX",
    currency: "USD",
    commonNames: [
      "John Smith",
      "Sarah Johnson",
      "Michael Brown",
      "Jessica Davis",
      "David Wilson",
      "Lisa Anderson",
      "Robert Taylor",
      "Jennifer Martinez",
      "William Garcia",
      "Amanda Rodriguez",
    ],
  },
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
      "Sheffield",
      "Cardiff",
      "Belfast",
      "Newcastle",
      "Nottingham",
      "Portsmouth",
      "Leicester",
      "Coventry",
      "Bradford",
      "Stoke-on-Trent",
    ],
    serviceTypes: [
      "Plumber",
      "Electrician",
      "Builder",
      "Solicitor",
      "Accountant",
      "Estate Agent",
      "Hairdresser",
      "Cleaner",
      "Gardener",
      "Mechanic",
      "Carpenter",
      "Painter",
      "Roofer",
      "Gas Engineer",
      "Decorator",
    ],
    phoneFormat: "+44 XXXX XXXXXX",
    currency: "GBP",
    commonNames: [
      "James Smith",
      "Mary Johnson",
      "Robert Brown",
      "Patricia Wilson",
      "Michael Taylor",
      "Linda Anderson",
      "David Thomas",
      "Barbara Jackson",
      "William White",
      "Elizabeth Harris",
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
      "Hamilton",
      "Kitchener",
      "London",
      "Victoria",
      "Halifax",
      "Saskatoon",
      "Regina",
      "St. John's",
      "Mississauga",
      "Brampton",
      "Surrey",
    ],
    serviceTypes: [
      "Plumber",
      "Electrician",
      "General Contractor",
      "Real Estate Agent",
      "Hair Stylist",
      "Snow Removal",
      "Landscaper",
      "Accountant",
      "Auto Mechanic",
      "Cleaning Service",
      "Handyman",
      "Roofer",
      "HVAC Technician",
      "Photographer",
      "Personal Trainer",
    ],
    phoneFormat: "+1 XXX XXX XXXX",
    currency: "CAD",
    commonNames: [
      "John MacDonald",
      "Sarah Thompson",
      "Michael Johnson",
      "Jennifer Wilson",
      "David Brown",
      "Lisa Anderson",
      "Robert Smith",
      "Amanda Davis",
      "William Taylor",
      "Jessica Martin",
    ],
  },
};

async function POST(request) {
  try {
    const { businessesPerCountry = 100 } = await request.json();

    // Countries to seed
    const countries = ["united-states", "united-kingdom", "canada"];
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

        // Country name mapping
        const countryNames = {
          "united-states": "United States",
          "united-kingdom": "United Kingdom",
          canada: "Canada",
        };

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

          // Generate business name variations
          const businessNameVariations = [
            `${name.split(" ")[1]} ${serviceType} Services`,
            `${city} ${serviceType}`,
            `Professional ${serviceType} ${city}`,
            `${name.split(" ")[0]}'s ${serviceType} Co`,
            `Elite ${serviceType} ${city}`,
            `${serviceType} Pros ${city}`,
            `${city} ${serviceType} Solutions`,
            `Quality ${serviceType} Services`,
          ];

          const businessName =
            businessNameVariations[
              Math.floor(Math.random() * businessNameVariations.length)
            ];

          const slug =
            businessName
              .toLowerCase()
              .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
              .replace(/\s+/g, "-") // Replace spaces with hyphens
              .replace(/-+/g, "-") // Replace multiple hyphens with single
              .trim() +
            "-" +
            Math.random().toString(36).substring(2, 8); // Add random suffix for uniqueness

          // Generate phone number
          let phone = countryData.phoneFormat.replace(/X/g, () =>
            Math.floor(Math.random() * 10),
          );

          // Generate email
          const emailPrefix = slug.substring(0, 15).replace(/-/g, "");
          const emailDomains = [
            "gmail.com",
            "yahoo.com",
            "outlook.com",
            "hotmail.com",
          ];
          const email = `${emailPrefix}@${emailDomains[Math.floor(Math.random() * emailDomains.length)]}`;

          // Generate bio based on country
          const bioPhrases = {
            "united-states": [
              "Professional and reliable service across America",
              "Licensed, bonded and fully insured",
              "Over 10 years of experience serving customers",
              "Competitive rates and quality workmanship",
              "Available 7 days a week for your convenience",
              "Family-owned business serving the community",
              "Free estimates and consultations available",
            ],
            "united-kingdom": [
              "Professional and reliable service across the UK",
              "Fully insured and certified professional",
              "Over 10 years of experience in the trade",
              "Competitive rates and quality work guaranteed",
              "Available evenings and weekends",
              "Established family business since 2010",
              "Free quotes and estimates provided",
            ],
            canada: [
              "Professional service from coast to coast",
              "Licensed and insured Canadian business",
              "Serving the local community with pride",
              "Excellent customer service guaranteed",
              "Available year-round including winters",
              "Family-owned Canadian business since 2010",
              "Free estimates and consultations available",
            ],
          };

          const phrases = bioPhrases[countryCode];
          const bio = phrases.slice(0, 3).join(". ") + ".";

          const business = {
            slug: slug,
            full_name: name,
            business_name: businessName,
            city: city,
            service_type: serviceType,
            phone: phone,
            email: email,
            bio: bio,
            country: countryNames[countryCode],
            service_scope: "citywide",
            service_regions: JSON.stringify([city]),
            claim_status: "unclaimed",
            imported_from: "ai_seeding_new_countries",
            created_at: new Date().toISOString(),
          };

          businesses.push(business);
        }

        // Insert businesses into database
        let successful = 0;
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
            successful++;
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
            ${successful},
            ${"AI_SEEDING_NEW_COUNTRIES"},
            ${countryData.cities[0]},
            ${businessesPerCountry},
            ${successful},
            ${countryNames[countryCode]}
          )
        `;

        results[countryCode] = {
          success: true,
          businessesCreated: successful,
          cities: countryData.cities,
          message: `Successfully seeded ${successful} businesses`,
        };

        totalBusinesses += successful;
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
      message: `Successfully seeded ${totalBusinesses} businesses across USA, UK, and Canada`,
      results: results,
      totalBusinesses: totalBusinesses,
      countriesProcessed: countries.length,
    });
  } catch (error) {
    console.error("New countries seeding error:", error);
    return Response.json(
      { error: "Failed to seed new countries: " + error.message },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
