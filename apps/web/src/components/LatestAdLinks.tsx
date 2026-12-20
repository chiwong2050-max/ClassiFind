// @ts-nocheck
// Compact, server-rendered list of real ads. Country pages render it with the
// first page of active listings so crawlers and no-JS visitors get links to the
// listing pages from the initial HTML. Renders a friendly empty state when
// there are no listings so the page never shows a loading placeholder.
function priceOf(listing) {
  if (listing.price === null || listing.price === undefined || listing.price === "") {
    return listing.price_type === "contact" ? "Contact" : "Free";
  }
  const raw = String(listing.price);
  if (/[a-zA-Z]/.test(raw) || raw.startsWith("$")) return raw;
  return "$" + raw;
}

function locationOf(listing, fallback) {
  return [listing.city, listing.state].filter(Boolean).join(", ") || fallback;
}

export default function LatestAdLinks({ listings = [], country = "Australia", browseHref = "/australia/browse" }) {
  if (!Array.isArray(listings)) return null;

  if (listings.length === 0) {
    return (
      <section className="mb-12">
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-2">No listings yet</h3>
          <p className="text-gray-600 mb-4">
            There are no active listings in {country} yet. Be the first to post one.
          </p>
          <a
            href={browseHref}
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Post an ad
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Latest ads</h2>
        <a
          href={browseHref}
          className="text-blue-600 hover:text-blue-700 font-semibold"
        >
          Browse all ads
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {listings.map((listing) => (
          <a
            key={listing.id}
            href={`/australia/${listing.category_slug || "listing"}/${listing.id}`}
            className="block bg-white rounded-xl border border-gray-100 shadow-xs hover:shadow-lg transition-all p-5"
          >
            <div className="text-lg font-bold text-blue-600 mb-1">
              {priceOf(listing)}
            </div>
            <div className="font-semibold text-gray-800 mb-2 line-clamp-2">
              {listing.title}
            </div>
            <div className="text-sm text-gray-500">
              {locationOf(listing, country)}
            </div>
            {listing.category_name ? (
              <div className="text-xs text-gray-400 mt-2">
                {listing.category_name}
              </div>
            ) : null}
          </a>
        ))}
      </div>
    </section>
  );
}
