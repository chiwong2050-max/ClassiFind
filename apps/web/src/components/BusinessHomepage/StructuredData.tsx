// @ts-nocheck
"use client";
export function StructuredData({
  business,
  displayServiceType,
  services,
  serviceRegions,
  slug,
}) {
  if (!business) return null;

  const country = business.country || "Australia";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.business_name,
    description:
      business.bio ||
      `${business.business_name} provides ${displayServiceType} services in ${business.city}, ${country}`,
    image: business.profile_pic || "https://classifind.online/logo.png",
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressCountry: country,
    },
    geo: {
      "@type": "GeoCoordinates",
      addressLocality: business.city,
    },
    url:
      typeof window !== "undefined"
        ? window.location.href
        : `https://classifind.online/australia/${slug}`,
    priceRange:
      services.length > 0 && services[0].price ? services[0].price : "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "1",
    },
    openingHours: business.availability || "Mo-Fr 09:00-17:00",
    areaServed: serviceRegions.length > 0 ? serviceRegions : [business.city],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
