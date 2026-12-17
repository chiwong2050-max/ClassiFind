// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

async function POST(request) {
  // SECURITY: Check if user is authenticated and is admin
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Authentication required" }, { status: 401 });
  }

  // Check if user is admin (you can customize this logic)
  const isAdmin =
    session.user.email?.endsWith("@classifind.com") ||
    session.user.id === "admin-user-id" ||
    process.env.ADMIN_EMAILS?.split(",").includes(session.user.email);

  if (!isAdmin) {
    return Response.json({ error: "Admin access required" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { source, location, category, limit = 50 } = body;

    let businesses = [];

    switch (source) {
      case "google_places":
        businesses = await importFromGooglePlaces(location, category, limit);
        break;
      case "australian_business_register":
        businesses = await importFromABR(location, category, limit);
        break;
      case "yelp":
        businesses = await importFromYelp(location, category, limit);
        break;
      default:
        return Response.json({ error: "Invalid source" }, { status: 400 });
    }

    // Insert businesses into database
    const insertedBusinesses = [];
    for (const business of businesses) {
      try {
        const result = await sql`
          INSERT INTO business_homepages (
            slug, business_name, full_name, city, country, service_type, 
            phone, email, bio, profile_pic, verified, imported_from,
            external_id, claim_status, created_at
          ) VALUES (
            ${business.slug}, ${business.business_name}, ${business.full_name || business.business_name},
            ${business.city}, ${business.country || "Australia"}, ${business.service_type},
            ${business.phone}, ${business.email}, ${business.bio}, ${business.profile_pic},
            ${false}, ${source}, ${business.external_id}, ${"unclaimed"}, ${new Date()}
          )
          ON CONFLICT (slug) DO NOTHING
          RETURNING *
        `;

        if (result.length > 0) {
          insertedBusinesses.push(result[0]);
        }
      } catch (error) {
        console.error(
          "Error inserting business:",
          business.business_name,
          error,
        );
      }
    }

    return Response.json({
      message: `Imported ${insertedBusinesses.length} businesses from ${source}`,
      imported: insertedBusinesses.length,
      total_fetched: businesses.length,
    });
  } catch (error) {
    console.error("Import error:", error);
    return Response.json(
      { error: "Failed to import businesses" },
      { status: 500 },
    );
  }
}

// Google Places API import
async function importFromGooglePlaces(location, category, limit) {
  const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!API_KEY) {
    console.error("Google Maps API key not found");
    return [];
  }

  try {
    // First, find places
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(category + " " + location)}&key=${API_KEY}`;
    const searchResponse = await exportFetch(searchUrl);
    const searchData = await searchResponse.json();

    const businesses = [];
    const places = searchData.results?.slice(0, limit) || [];

    for (const place of places) {
      // Get detailed info for each place
      const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=name,formatted_phone_number,website,rating,business_status,opening_hours,geometry,photos&key=${API_KEY}`;
      const detailsResponse = await exportFetch(detailsUrl);
      const details = await detailsResponse.json();

      if (details.result) {
        const business = {
          business_name: details.result.name,
          slug: generateSlug(details.result.name + "-" + location),
          city: location,
          service_type: category,
          phone: details.result.formatted_phone_number || "",
          email: "", // Google doesn't provide emails
          bio: `${details.result.name} is a ${category.toLowerCase()} business located in ${location}.`,
          profile_pic: details.result.photos?.[0]
            ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${details.result.photos[0].photo_reference}&key=${API_KEY}`
            : null,
          external_id: place.place_id,
          rating: details.result.rating || 0,
          website: details.result.website || "",
        };
        businesses.push(business);
      }
    }

    return businesses;
  } catch (error) {
    console.error("Google Places import error:", error);
    return [];
  }
}

// Australian Business Register import (mock - would need actual ABR API)
async function importFromABR(location, category, limit) {
  // ABR API integration would go here
  // For now, return sample data structure
  const sampleBusinesses = [
    {
      business_name: "Sydney Plumbing Solutions",
      slug: generateSlug("sydney-plumbing-solutions"),
      city: location,
      service_type: category,
      phone: "02 9876 5432",
      email: "info@sydneyplumbing.com.au",
      bio: `Professional plumbing services in ${location}. Licensed and insured.`,
      external_id: "ABR123456789",
    },
  ];

  return limit > 0 ? sampleBusinesses.slice(0, limit) : [];
}

// Yelp API import (mock - would need Yelp API key)
async function importFromYelp(location, category, limit) {
  // Yelp Fusion API integration would go here
  return [];
}

function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 90);
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };

import { exportFetch as exportFetch } from "../../../../lib/export-server-fetch";
