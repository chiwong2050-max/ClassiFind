// @ts-nocheck
// SEO Helper Component for ClassiFind Australia
// Use this to generate consistent meta tags across all pages

export function generateSEOMetadata({
  title,
  description,
  keywords = [],
  url = "",
  image = "/og-image.jpg",
  type = "website",
  category = "",
  location = "",
  price = "",
  listing = null,
  noIndex = false,
}) {
  const baseTitle = "ClassiFind Australia - Free Classifieds";
  const baseDescription =
    "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia.";

  // Create full title
  const fullTitle = title ? `${title} | ${baseTitle}` : baseTitle;

  // Create full description
  const fullDescription = description || baseDescription;

  // Create keywords array
  const defaultKeywords = [
    "classifieds Australia",
    "free ads Australia",
    "buy sell Australia",
    "classified advertising Australia",
  ];

  if (category) {
    defaultKeywords.push(`${category} Australia`);
  }

  if (location) {
    defaultKeywords.push(`classifieds ${location}`);
    defaultKeywords.push(`${category} ${location}`.trim());
  }

  const allKeywords = [...defaultKeywords, ...keywords].join(", ");

  // Generate structured data for listings
  const structuredData = listing
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: listing.title,
        description: listing.description,
        category: listing.category,
        offers: {
          "@type": "Offer",
          price: listing.price.replace(/[^\d.]/g, ""),
          priceCurrency: "AUD",
          availability: "https://schema.org/InStock",
          url: `https://classifind.online${url}`,
        },
        seller: {
          "@type": "Organization",
          name: "ClassiFind Australia",
          url: "https://classifind.online",
        },
      }
    : null;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: allKeywords,
    robots: noIndex ? "noindex,nofollow" : "index,follow",
    canonical: `https://classifind.online${url}`,
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: `https://classifind.online${url}`,
      siteName: "ClassiFind Australia",
      locale: "en_AU",
      type,
      images: [
        {
          url: `https://classifind.online${image}`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      creator: "@ClassiFindAU",
      images: [`https://classifind.online${image}`],
    },
    structuredData,
  };
}

// Pre-built SEO configurations for common pages - UPDATED WITH NEW CATEGORIES
export const SEO_CONFIGS = {
  homepage: {
    title: "Australia's 100% FREE Classifieds - Now with 13 Categories!",
    description:
      "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia. Find jobs, cars, property, electronics, pets, furniture and more in 13 categories.",
    keywords: [
      "free classifieds",
      "Australia marketplace",
      "online ads Australia",
      "13 categories",
      "pets Australia",
      "furniture Australia",
    ],
  },

  jobs: {
    title: "Jobs in Australia - Free Job Listings",
    description:
      "Find your next job in Australia. Browse thousands of free job listings across all industries and locations. Post your resume for free.",
    keywords: [
      "jobs Australia",
      "employment Australia",
      "careers Australia",
      "job search",
    ],
    category: "Jobs",
  },

  cars: {
    title: "Cars & Vehicles for Sale in Australia",
    description:
      "Buy and sell cars, motorcycles, boats and vehicles across Australia. Browse thousands of free vehicle listings from dealers and private sellers.",
    keywords: [
      "cars for sale Australia",
      "vehicles Australia",
      "used cars Australia",
    ],
    category: "Cars & Vehicles",
  },

  realEstate: {
    title: "Real Estate - Properties for Sale & Rent in Australia",
    description:
      "Find properties for sale and rent across Australia. Browse houses, apartments, land and commercial properties from real estate agents and owners.",
    keywords: [
      "real estate Australia",
      "property for sale Australia",
      "houses for rent Australia",
    ],
    category: "Real Estate",
  },

  electronics: {
    title: "Electronics for Sale in Australia - Phones, Computers & More",
    description:
      "Buy and sell electronics in Australia. Find great deals on phones, computers, TVs, gaming and tech gadgets from trusted sellers.",
    keywords: [
      "electronics Australia",
      "phones for sale Australia",
      "computers Australia",
    ],
    category: "Electronics",
  },

  fashion: {
    title: "Fashion & Clothing in Australia - Buy & Sell",
    description:
      "Shop fashion and clothing in Australia. Find designer clothes, shoes, accessories and more from boutiques and individuals.",
    keywords: [
      "fashion Australia",
      "clothing for sale Australia",
      "designer clothes Australia",
    ],
    category: "Fashion",
  },

  homeGarden: {
    title: "Home & Garden in Australia - Furniture, Appliances & More",
    description:
      "Find home and garden items in Australia. Browse furniture, appliances, decor, tools and outdoor equipment from local sellers.",
    keywords: [
      "furniture Australia",
      "home decor Australia",
      "garden equipment Australia",
    ],
    category: "Home & Garden",
  },

  services: {
    title: "Services in Australia - Professional & Personal Services",
    description:
      "Find professional and personal services in Australia. Connect with tradesmen, tutors, cleaners, and service providers near you.",
    keywords: [
      "services Australia",
      "tradesmen Australia",
      "professional services Australia",
    ],
    category: "Services",
  },

  sports: {
    title: "Sports & Leisure in Australia - Equipment, Tickets & More",
    description:
      "Buy and sell sports and leisure items in Australia. Find sports equipment, event tickets, hobbies and recreation gear.",
    keywords: [
      "sports equipment Australia",
      "leisure activities Australia",
      "sporting goods Australia",
    ],
    category: "Sports & Leisure",
  },

  // NEW CATEGORIES
  pets: {
    title: "Pets in Australia - Pet Supplies, Services & Adoption",
    description:
      "Find everything for your pets in Australia. Browse pet supplies, services, adoption opportunities and pet-related products from trusted sellers.",
    keywords: [
      "pets Australia",
      "pet supplies Australia",
      "pet adoption Australia",
      "dog supplies Australia",
    ],
    category: "Pets",
  },

  babyKids: {
    title: "Baby & Kids in Australia - Toys, Clothing & Furniture",
    description:
      "Find baby and kids items in Australia. Browse toys, clothing, furniture, strollers and children's products from families and retailers.",
    keywords: [
      "baby items Australia",
      "kids toys Australia",
      "children clothing Australia",
      "baby furniture Australia",
    ],
    category: "Baby & Kids",
  },

  furniture: {
    title: "Furniture for Sale in Australia - Home & Office Furniture",
    description:
      "Buy and sell furniture in Australia. Find sofas, tables, beds, office furniture and home decor from individuals and furniture stores.",
    keywords: [
      "furniture for sale Australia",
      "home furniture Australia",
      "office furniture Australia",
      "second hand furniture Australia",
    ],
    category: "Furniture",
  },

  booksMusic: {
    title: "Books, Music & Games in Australia - Buy & Sell",
    description:
      "Find books, music, movies and games in Australia. Browse novels, textbooks, CDs, DVDs, video games and musical instruments from collectors and stores.",
    keywords: [
      "books for sale Australia",
      "music Australia",
      "video games Australia",
      "musical instruments Australia",
    ],
    category: "Books, Music & Games",
  },

  ticketsEvents: {
    title: "Tickets & Events in Australia - Concert, Sports & Entertainment",
    description:
      "Find event tickets in Australia. Browse concert tickets, sports events, theatre shows and entertainment from verified sellers.",
    keywords: [
      "event tickets Australia",
      "concert tickets Australia",
      "sports tickets Australia",
      "entertainment Australia",
    ],
    category: "Tickets & Events",
  },
};

// Helper function to get city-specific SEO
export function getCityPageSEO(city, state, category = "") {
  const locationName = `${city}, ${state}`;
  const categoryText = category ? `${category} in ` : "";

  return {
    title: `${categoryText}${locationName} - Free Classifieds`,
    description: `Find ${category.toLowerCase() || "classified ads"} in ${locationName}. Browse free listings from local sellers and businesses in ${city}.`,
    keywords: [
      `classifieds ${city}`,
      `${category} ${city}`,
      `buy sell ${city}`,
      `marketplace ${city}`,
    ].filter(Boolean),
    location: locationName,
    category,
  };
}

// Helper to generate breadcrumb structured data
export function generateBreadcrumbData(breadcrumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `https://classifind.online${crumb.url}`,
    })),
  };
}

// Organization and Website structured data
export function generateOrganizationData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://classifind.online/#organization",
        name: "ClassiFind Australia",
        alternateName: "ClassiFind",
        url: "https://classifind.online",
        logo: {
          "@type": "ImageObject",
          url: "https://classifind.online/logo.png",
          width: 512,
          height: 512,
        },
        sameAs: [
          "https://facebook.com/classifind",
          "https://twitter.com/classifind",
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "AU",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://classifind.online/#website",
        url: "https://classifind.online",
        name: "ClassiFind Australia",
        description:
          "Australia's leading free classifieds platform with 13 categories",
        publisher: {
          "@id": "https://classifind.online/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target:
            "https://classifind.online/australia/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

// Google Analytics 4 tracking functions
export function initializeGA4() {
  if (typeof window !== "undefined" && window.gtag) {
    // Track page views
    window.trackPageView = function (path, title) {
      window.gtag("config", "G-XXXXXXXXXX", {
        page_path: path,
        page_title: title,
      });
    };

    // Track ad posted
    window.trackAdPosted = function (category, location, price) {
      window.gtag("event", "ad_posted", {
        event_category: "engagement",
        event_label: category,
        custom_parameter_1: category,
        custom_parameter_2: location,
        value: price ? parseFloat(price.replace(/[^0-9.]/g, "")) : 0,
      });
    };

    // Track ad viewed
    window.trackAdViewed = function (listingId, category, location) {
      window.gtag("event", "ad_viewed", {
        event_category: "engagement",
        event_label: category,
        custom_parameter_1: category,
        custom_parameter_2: location,
        listing_id: listingId,
      });
    };

    // Track search performed
    window.trackSearch = function (query, category, location, results) {
      window.gtag("event", "search", {
        search_term: query,
        event_category: "search",
        custom_parameter_1: category,
        custom_parameter_2: location,
        results_count: results,
      });
    };

    // Track share clicked
    window.trackShare = function (platform, listingId, category) {
      window.gtag("event", "share", {
        method: platform,
        content_type: "listing",
        item_id: listingId,
        event_category: "engagement",
        custom_parameter_1: category,
      });
    };
  }
}
