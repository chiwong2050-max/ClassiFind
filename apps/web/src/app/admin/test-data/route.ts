// @ts-nocheck
// Quick test endpoint to populate sample Australian businesses
import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const testBusinesses = [
      // Sydney Businesses
      {
        business_name: "Sarah's Mobile Hair Studio",
        city: "Sydney",
        service_type: "Hairdresser",
        phone: "0412 345 678",
        email: "sarah@mobilehair.com.au",
        bio: "Professional mobile hairdressing service in Sydney. Specializing in cuts, colors, and styling. I come to you!",
        country: "Australia",
      },
      {
        business_name: "QuickFix Plumbing Sydney",
        city: "Sydney",
        service_type: "Plumber",
        phone: "0423 456 789",
        email: "info@quickfixplumbing.com.au",
        bio: "24/7 emergency plumbing services in Sydney. Licensed, insured, and reliable. No job too big or small!",
        country: "Australia",
      },
      {
        business_name: "FitLife Personal Training",
        city: "Sydney",
        service_type: "Personal Trainer",
        phone: "0434 567 890",
        email: "coach@fitlife.com.au",
        bio: "Transform your fitness journey! Personalized training programs, nutrition guidance, and motivation.",
        country: "Australia",
      },
      {
        business_name: "The Glow Beauty Lounge",
        city: "Sydney",
        service_type: "Beauty Salon",
        phone: "0445 678 901",
        email: "hello@glowbeauty.com.au",
        bio: "Luxury beauty treatments in Sydney CBD. Facials, nails, lashes, and more. Book your glow-up today!",
        country: "Australia",
      },
      {
        business_name: "Paws & Claws Grooming",
        city: "Sydney",
        service_type: "Pet Groomer",
        phone: "0456 789 012",
        email: "grooming@pawsandclaws.com.au",
        bio: "Premium pet grooming services. We treat your fur babies like family! Dogs, cats, and small animals welcome.",
        country: "Australia",
      },

      // Melbourne Businesses
      {
        business_name: "Melbourne Barber Co",
        city: "Melbourne",
        service_type: "Barber",
        phone: "0467 890 123",
        email: "bookings@melbournebarber.com.au",
        bio: "Traditional barbering with modern style. Hot towel shaves, precision cuts, and beard grooming.",
        country: "Australia",
      },
      {
        business_name: "Sparkle Clean Services",
        city: "Melbourne",
        service_type: "Cleaner",
        phone: "0478 901 234",
        email: "info@sparkleclean.com.au",
        bio: "Professional home and office cleaning in Melbourne. Eco-friendly products, thorough service, fair prices.",
        country: "Australia",
      },
      {
        business_name: "Chef's Table Catering",
        city: "Melbourne",
        service_type: "Caterer",
        phone: "0489 012 345",
        email: "events@chefstable.com.au",
        bio: "Exceptional catering for all occasions. From corporate events to intimate dinners, we make it memorable.",
        country: "Australia",
      },
      {
        business_name: "FlexFit Yoga Studio",
        city: "Melbourne",
        service_type: "Yoga Studio",
        phone: "0490 123 456",
        email: "namaste@flexfit.com.au",
        bio: "All-levels yoga classes in South Melbourne. Vinyasa, Hatha, and restorative sessions. First class free!",
        country: "Australia",
      },

      // Brisbane Businesses
      {
        business_name: "Brisbane Auto Detailing",
        city: "Brisbane",
        service_type: "Car Detailing",
        phone: "0401 234 567",
        email: "shine@brisbaneauto.com.au",
        bio: "Premium car detailing and ceramic coating. We make your car look showroom new. Mobile service available!",
        country: "Australia",
      },
      {
        business_name: "SnapShot Photography",
        city: "Brisbane",
        service_type: "Photographer",
        phone: "0412 345 670",
        email: "bookings@snapshotbne.com.au",
        bio: "Capturing your special moments. Weddings, portraits, events, and commercial photography.",
        country: "Australia",
      },
      {
        business_name: "Green Thumb Landscaping",
        city: "Brisbane",
        service_type: "Landscaper",
        phone: "0423 456 781",
        email: "info@greenthumb.com.au",
        bio: "Transform your outdoor space! Garden design, maintenance, and lawn care services across Brisbane.",
        country: "Australia",
      },

      // Perth Businesses
      {
        business_name: "Perth Electrical Solutions",
        city: "Perth",
        service_type: "Electrician",
        phone: "0434 567 892",
        email: "sparky@perthelectrical.com.au",
        bio: "Licensed electrician serving Perth metro. Residential and commercial. Safety inspections, repairs, and installations.",
        country: "Australia",
      },
      {
        business_name: "Massage Haven Perth",
        city: "Perth",
        service_type: "Massage Therapist",
        phone: "0445 678 903",
        email: "relax@massagehaven.com.au",
        bio: "Therapeutic and relaxation massage in Perth. Remedial, deep tissue, and sports massage. Relief you deserve!",
        country: "Australia",
      },

      // Adelaide Businesses
      {
        business_name: "Adelaide Handyman Services",
        city: "Adelaide",
        service_type: "Handyman",
        phone: "0456 789 014",
        email: "fix@adelaidehandyman.com.au",
        bio: "Your local handyman for all odd jobs. From hanging pictures to furniture assembly. Reliable and affordable!",
        country: "Australia",
      },
      {
        business_name: "Brilliant Tutoring Adelaide",
        city: "Adelaide",
        service_type: "Tutor",
        phone: "0467 890 125",
        email: "learn@brillianttutoring.com.au",
        bio: "High school tutoring in maths, science, and English. Experienced teachers, proven results, flexible scheduling.",
        country: "Australia",
      },

      // Gold Coast Businesses
      {
        business_name: "Gold Coast Surf School",
        city: "Gold Coast",
        service_type: "Surf Instructor",
        phone: "0478 901 236",
        email: "surf@gcsurfschool.com.au",
        bio: "Learn to surf on the Gold Coast! Professional instruction, all equipment provided. Beginners welcome!",
        country: "Australia",
      },
      {
        business_name: "Coastal Painting Pros",
        city: "Gold Coast",
        service_type: "Painter",
        phone: "0489 012 347",
        email: "paint@coastalpainting.com.au",
        bio: "Interior and exterior painting services. Quality workmanship, clean finish, competitive rates. Free quotes!",
        country: "Australia",
      },

      // Product Sellers
      {
        business_name: "K-Pop Heaven Imports",
        city: "Sydney",
        service_type: "K-Pop Merchandise",
        phone: "0490 123 458",
        email: "hello@kpopheaven.com.au",
        bio: "Your go-to for official K-Pop albums, photocards, and merch! Latest releases, rare collectibles, fast shipping.",
        country: "Australia",
        is_product_seller: true,
        product_category: "K-Pop Merchandise",
      },
      {
        business_name: "Tech Trade Australia",
        city: "Melbourne",
        service_type: "Electronics Seller",
        phone: "0401 234 569",
        email: "sales@techtrade.com.au",
        bio: "New and refurbished electronics. PS5 consoles, gaming laptops, phones, and accessories. Warranty included!",
        country: "Australia",
        is_product_seller: true,
        product_category: "Electronics",
      },
    ];

    const inserted = [];
    const errors = [];

    for (const business of testBusinesses) {
      try {
        const slug = generateSlug(business.business_name + "-" + business.city);

        const result = await sql`
          INSERT INTO business_homepages (
            slug, business_name, full_name, city, country, service_type, 
            phone, email, bio, claim_status, imported_from, verified,
            is_product_seller, product_category, created_at
          ) VALUES (
            ${slug}, ${business.business_name}, ${business.business_name},
            ${business.city}, ${business.country}, ${business.service_type},
            ${business.phone}, ${business.email}, ${business.bio}, 
            ${"unclaimed"}, ${"test_data"}, ${false},
            ${business.is_product_seller || false}, ${business.product_category || null},
            ${new Date()}
          )
          ON CONFLICT (slug) DO NOTHING
          RETURNING *
        `;

        if (result.length > 0) {
          inserted.push(result[0]);
        }
      } catch (error) {
        console.error(
          "Error inserting:",
          business.business_name,
          error.message,
        );
        errors.push({
          business: business.business_name,
          error: error.message,
        });
      }
    }

    return Response.json({
      success: true,
      message: `Test data imported successfully!`,
      inserted: inserted.length,
      total_attempted: testBusinesses.length,
      businesses: inserted,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Test data import error:", error);
    return Response.json(
      { error: "Failed to import test data: " + error.message },
      { status: 500 },
    );
  }
}

function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 90);
}
