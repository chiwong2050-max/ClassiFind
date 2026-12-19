// @ts-nocheck
"use client";
// Real city page for /australia/<city> (e.g. /australia/sydney).
// Shown instead of the business-homepage route when the slug is a known city,
// so a city URL never shows "Business Not Found".
import { useEffect, useState } from "react";
import { CITIES, CATS } from "@/lib/seo-pages";

function firstImage(images) {
  try {
    const arr = typeof images === "string" ? JSON.parse(images) : images;
    if (Array.isArray(arr) && arr.length > 0) return arr[0];
    if (typeof arr === "string" && arr) return arr;
  } catch (e) {}
  return null;
}

function priceOf(listing) {
  if (listing.price === null || listing.price === undefined || listing.price === "") return "Free";
  const raw = String(listing.price);
  if (/[a-zA-Z]/.test(raw) || raw.startsWith("$")) return raw;
  return "$" + raw;
}

function locationOf(listing) {
  return [listing.city, listing.state].filter(Boolean).join(", ") || "Australia";
}

export default function CityLanding({ slug, initialListings }) {
  const city = CITIES[slug] || slug;
  // The server page passes the first page of ads so they are in the HTML
  // before hydration. Without it the component keeps its old client fetch.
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
    fetch(`/api/listings?location=${encodeURIComponent(city)}&limit=24`)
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
  }, [city, hasInitialListings, initialListings]);

  const categories = Object.entries(CATS);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">classifind.online</span>
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
          <a href="/" className="hover:text-blue-600">Home</a>
          <span>/</span>
          <a href="/australia" className="hover:text-blue-600">Australia</a>
          <span>/</span>
          <span className="text-gray-700">{city}</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Free classifieds in {city}
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Browse free ads in {city}, or post your own ad for free on ClassiFind.
        </p>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Browse categories in {city}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {categories.map(([catSlug, catName]) => (
              <a
                key={catSlug}
                href={`/australia/${slug}/${catSlug}`}
                className="bg-white border border-gray-100 rounded-lg px-4 py-3 text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-colors text-sm font-medium"
              >
                {catName}
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Latest ads in {city}</h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-3">Loading ads...</p>
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-700 font-medium mb-1">No ads in {city} yet</p>
              <p className="text-gray-500 text-sm mb-4">Be the first to post an ad in {city}.</p>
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
                const catSlug = listing.category_slug || "general";
                return (
                  <a
                    key={listing.id}
                    href={`/australia/${catSlug}/${listing.id}`}
                    className="bg-white rounded-xl border border-gray-100 shadow-xs hover:shadow-lg transition-all overflow-hidden"
                  >
                    <div className="h-48 bg-gray-100">
                      {img ? (
                        <img src={img} alt={listing.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                          No photo
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="text-xl font-bold text-blue-600 mb-1">{priceOf(listing)}</div>
                      <div className="font-semibold text-gray-800 mb-2 line-clamp-2">{listing.title}</div>
                      <div className="text-sm text-gray-500">{locationOf(listing)}</div>
                      {listing.category_name ? (
                        <div className="text-xs text-gray-400 mt-2">{listing.category_name}</div>
                      ) : null}
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
