// @ts-nocheck
"use client";
// Real category listing page (optionally scoped to a city).
// Shows live database ads via /api/listings, or a clear "No ads here yet" state.
// No hard-coded sample ads.
import { useEffect, useState } from "react";
import { CATS } from "@/lib/seo-pages";
import { CATEGORY_GUIDES, FALLBACK_GUIDE } from "@/lib/category-guides";

function firstImage(images) {
  try {
    const arr = typeof images === "string" ? JSON.parse(images) : images;
    if (Array.isArray(arr) && arr.length > 0) return arr[0];
    if (typeof arr === "string" && arr) return arr;
  } catch (e) {}
  return null;
}

function priceOf(listing) {
  if (listing.price === null || listing.price === undefined || listing.price === "") {
    return listing.price_type === "contact" ? "Contact" : "Free";
  }
  const raw = String(listing.price);
  if (/[a-zA-Z]/.test(raw) || raw.startsWith("$")) return raw;
  return "$" + raw;
}

function locationOf(listing) {
  return [listing.city, listing.state].filter(Boolean).join(", ") || "Australia";
}

function titleCase(s) {
  return String(s || "")
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export default function CategoryListings({
  categorySlug,
  categoryName,
  citySlug,
  cityName,
  initialListings,
}) {
  const name = categoryName || titleCase(categorySlug);
  // When the page renders on the server it passes the first page of ads, so
  // the cards are already in the HTML before hydration.
  const hasInitialListings = Array.isArray(initialListings);
  const [listings, setListings] = useState(hasInitialListings ? initialListings : []);
  const [loading, setLoading] = useState(!hasInitialListings);

  useEffect(() => {
    if (hasInitialListings) {
      setListings(initialListings);
      setLoading(false);
      return;
    }
    let alive = true;
    setLoading(true);
    const params = new URLSearchParams();
    if (categorySlug) params.set("category", categorySlug);
    if (cityName) params.set("location", cityName);
    params.set("limit", "48");
    fetch(`/api/listings?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : { listings: [] }))
      .then((d) => {
        if (alive) setListings(d.listings || []);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [categorySlug, cityName, hasInitialListings, initialListings]);

  const heading = cityName ? `${name} in ${cityName}` : `${name} in Australia`;
  const adHref = (l) => `/australia/${l.category_slug || categorySlug}/${l.id}`;

  const categoryPath = categorySlug ? `/${categorySlug}` : "";
  const pagePath = citySlug
    ? `/australia/${citySlug}${categoryPath}`
    : `/australia${categoryPath}`;
  const breadcrumbItems = [
    { name: "Home", url: "https://classifind.online/" },
    { name: "Australia", url: "https://classifind.online/australia" },
    ...(citySlug
      ? [
          {
            name: cityName || titleCase(citySlug),
            url: `https://classifind.online/australia/${citySlug}`,
          },
        ]
      : []),
    { name, url: `https://classifind.online${pagePath}` },
  ];
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
  const relatedCategories = citySlug
    ? Object.entries(CATS).filter(([slug]) => slug !== categorySlug)
    : [];
  const guide = CATEGORY_GUIDES[categorySlug] || FALLBACK_GUIDE;
  const place = cityName || "Australia";
  const meetText = cityName
    ? `When you meet in ${cityName}, choose a busy public place, bring someone with you, check the item before paying, and never send money to someone you haven't met.`
    : "When you meet a buyer or seller, choose a busy public place, bring someone with you, check the item before paying, and never send money to someone you haven't met.";
  const guideLinks = [
    { href: "/australia/post-ad", label: "Post a free ad" },
    { href: "/australia/safety", label: "Safety guide" },
    { href: "/australia/browse", label: "Browse businesses" },
    { href: "/australia/claim", label: "Claim your business" },
    { href: "/listing-policy/", label: "What can't be listed" },
    citySlug
      ? { href: `/australia/${citySlug}`, label: `All ads in ${cityName || titleCase(citySlug)}` }
      : { href: "/australia", label: "All Australian cities" },
    ...(citySlug ? [{ href: `/australia/${categorySlug}`, label: `${name} across Australia` }] : []),
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">classifind.online</span>
          </a>
          <a
            href="/australia/post-ad"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Post an ad
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-sm text-gray-500 mb-6 flex-wrap"
        >
          <a href="/" className="hover:text-blue-600">Home</a>
          <span>/</span>
          <a href="/australia" className="hover:text-blue-600">Australia</a>
          <span>/</span>
          {citySlug ? (
            <>
              <a href={`/australia/${citySlug}`} className="hover:text-blue-600">
                {cityName || titleCase(citySlug)}
              </a>
              <span>/</span>
            </>
          ) : null}
          <span className="text-gray-700" aria-current="page">{name}</span>
        </nav>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
        />

        <h1 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h1>
        <p className="text-gray-600 mb-8">
          {cityName
            ? `Browse free ${name.toLowerCase()} ads in ${cityName}, or post your own ad for free.`
            : `Browse free ${name.toLowerCase()} ads across Australia, or post your own ad for free.`}
        </p>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-3">Loading ads...</p>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
            <p className="text-gray-700 font-medium mb-1">No ads here yet</p>
            <p className="text-gray-500 text-sm mb-4">
              Be the first to post in {name}
              {cityName ? ` in ${cityName}` : ""}.
            </p>
            <a
              href="/australia/post-ad"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Post an ad
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => {
              const img = firstImage(listing.images);
              return (
                <a
                  key={listing.id}
                  href={adHref(listing)}
                  className="bg-white rounded-xl border border-gray-100 shadow-xs hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="h-48 bg-gray-100">
                    {img ? (
                      <img
                        src={img}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        No photo
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="text-xl font-bold text-blue-600 mb-1">
                      {priceOf(listing)}
                    </div>
                    <div className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {listing.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      {locationOf(listing)}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {relatedCategories.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Related categories in {cityName || titleCase(citySlug)}
            </h2>
            <div className="flex flex-wrap gap-2">
              {relatedCategories.map(([slug, categoryName]) => (
                <a
                  key={slug}
                  href={`/australia/${citySlug}/${slug}`}
                  className="bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                >
                  {categoryName}
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-12 bg-white rounded-xl border border-gray-100 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            Buying and selling {name} in {place}
          </h2>
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p>{guide.intro}</p>
            <p>{guide.tips}</p>
            <p>
              {guide.safety} {meetText}
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {guideLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
