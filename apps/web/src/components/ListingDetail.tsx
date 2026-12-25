// @ts-nocheck
"use client";
// Real listing detail page. Loads the listing from /api/listings/<id>.
// If the listing does not exist (deleted/never existed), renders the real
// not-found page. No hard-coded sample ads.
import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { MapPin, Calendar, Mail, Phone, ArrowLeft } from "lucide-react";
import { citySlugForName } from "@/lib/seo-pages";

// Owner-edit keywords (user says they own/update the business)
const ownerEditPatterns = [
  // English
  "my restaurant", "my business", "my shop", "my listing",
  "i own", "i am the owner", "i'm the owner",
  "we own", "our hours", "our opening",
  "our business", "we are open", "update my", "change our",
  // German
  "mein restaurant", "mein geschäft", "unsere Öffnungszeiten",
  // Spanish
  "mi negocio", "nuestro horario", "nos horarios",
  // French
  "mon restaurant", "mes affaires", "nos horaires",
];

// New-listing keywords (user wants to add a new place)
const newListingPatterns = [
  // English
  "add my business", "add our business", "add my listing", "list my business",
  "not listed", "new listing", "submit my business", "please add", "could you add",
  // German
  "füge mein business", "neues Inserat",
  // Spanish
  "añade mi negocio", "por favor añade",
  // French
  "ajoutez mon business", "nouvelle annonce",
];

// Check textarea text against owner-edit and new-listing keywords
function checkTypingAndRenderBanner() {
  const text = textareaValue.trim().toLowerCase();

  // Check new-listing wording FIRST (takes priority)
  for (const pattern of newListingPatterns) {
    if (text.includes(pattern.toLowerCase())) {
      // Determine the country from the listing context
      // Default to australia, or use the listing's country if available
      const countryPath = "/australia"; // The listing detail page defaults to Australia
      return (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-t-lg mb-4 text-sm">
          <p className="text-amber-800">
            Want to add a new place?{" "}
            <a
              href={`${countryPath}/post-ad`}
              className="font-medium text-amber-600 hover:text-amber-800"
            >
              Submit a free listing here
            </a>
          </p>
        </div>
      );
    }
  }

  // Check owner-edit wording
  for (const pattern of ownerEditPatterns) {
    if (text.includes(pattern.toLowerCase())) {
      const countryPath = "/australia"; // The listing detail page defaults to Australia
      return (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-t-lg mb-4 text-sm">
          <p className="text-amber-800">
            Updating your own business?{" "}
            <a
              href={`${countryPath}/claim`}
              className="font-medium text-amber-600 hover:text-amber-800"
            >
              Claim this listing
            </a>
          </p>
        </div>
      );
    }
  }

  // No matching wording - return nothing (null)
  return null;
}


function parseJson(value, fallback) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
}

function priceOf(listing) {
  if (listing.price === null || listing.price === undefined || listing.price === "") {
    return listing.price_type === "contact" ? "Contact for price" : "Free";
  }
  const raw = String(listing.price);
  if (/[a-zA-Z]/.test(raw) || raw.startsWith("$")) return raw;
  return "$" + raw;
}

function locationOf(listing) {
  return [listing.city, listing.state].filter(Boolean).join(", ") || "Australia";
}

export default function ListingDetail({
  id,
  categorySlug,
  initialListing,
  initialRelated,
}) {
  // The server page passes the ad it already looked up, so the title, H1 and
  // breadcrumb are in the HTML before the interactive parts hydrate.
  const hasInitialListing = Boolean(initialListing);
  const [listing, setListing] = useState(initialListing || null);
  const [related, setRelated] = useState(
    Array.isArray(initialRelated) ? initialRelated : [],
  );
  const [status, setStatus] = useState(hasInitialListing ? "ok" : "loading"); // loading | ok | missing
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");

  useEffect(() => {
    if (initialListing) return;
    let alive = true;
    setStatus("loading");
    fetch(`/api/listings/${id}`)
      .then(async (r) => {
        if (r.status === 404) {
          if (alive) setStatus("missing");
          return;
        }
        const d = await r.json();
        if (!d || !d.listing) {
          if (alive) setStatus("missing");
          return;
        }
        if (alive) {
          setListing(d.listing);
          setRelated(Array.isArray(d.relatedListings) ? d.relatedListings : []);
          setStatus("ok");
        }
      })
      .catch(() => {
        if (alive) setStatus("missing");
      });
    return () => {
      alive = false;
    };
  }, [id, initialListing]);

  if (status === "missing") {
    notFound();
  }

  if (status === "loading" || !listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 mt-3">Loading listing...</p>
        </div>
      </div>
    );
  }

  const images = parseJson(listing.images, []);
  const imageList = Array.isArray(images) && images.length ? images : [];
  const specs = parseJson(listing.specifications, {});
  const specKeys = specs && typeof specs === "object" ? Object.keys(specs) : [];
  const catSlug = listing.category_slug || categorySlug;
  const backHref = catSlug ? `/australia/${catSlug}` : "/australia";
  const citySlug = citySlugForName(listing.city);
  const cityCategoryHref =
    citySlug && catSlug ? `/australia/${citySlug}/${catSlug}` : null;
  const categoryLabel = listing.category_name || catSlug || "ads";

  const nextImage = () =>
    setCurrentImageIndex((p) => (imageList.length ? (p + 1) % imageList.length : 0));
  const prevImage = () =>
    setCurrentImageIndex((p) =>
      imageList.length ? (p - 1 + imageList.length) % imageList.length : 0,
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">classifind.online</span>
          </a>
          <a
            href={backHref}
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back to {listing.category_name || "ads"}
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-sm text-gray-500 mb-3 flex-wrap"
        >
          <a href="/" className="hover:text-blue-600">Home</a>
          <span>/</span>
          <a href="/australia" className="hover:text-blue-600">Australia</a>
          {catSlug ? (
            <>
              <span>/</span>
              <a href={backHref} className="hover:text-blue-600">
                {categoryLabel}
              </a>
            </>
          ) : null}
          <span>/</span>
          <span className="text-gray-700" aria-current="page">
            {listing.title}
          </span>
        </nav>

        {catSlug || cityCategoryHref ? (
          <div className="flex flex-wrap gap-2 text-sm mb-6">
            {catSlug ? (
              <a
                href={backHref}
                className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3 py-1 text-blue-600 hover:border-blue-300 hover:bg-blue-50"
              >
                All {categoryLabel} ads
              </a>
            ) : null}
            {cityCategoryHref ? (
              <a
                href={cityCategoryHref}
                className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3 py-1 text-blue-600 hover:border-blue-300 hover:bg-blue-50"
              >
                {categoryLabel} in {listing.city}
              </a>
            ) : null}
          </div>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden mb-6">
              {imageList.length > 0 ? (
                <>
                  <div className="relative">
                    <img
                      src={imageList[currentImageIndex]}
                      alt={`${listing.title} - image ${currentImageIndex + 1}`}
                      className="w-full h-96 object-cover"
                    />
                    {imageList.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
                        >
                          ‹
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
                        >
                          ›
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                          {currentImageIndex + 1} / {imageList.length}
                        </div>
                      </>
                    )}
                  </div>
                  {imageList.length > 1 && (
                    <div className="flex space-x-2 p-4 overflow-x-auto">
                      {imageList.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                            currentImageIndex === index
                              ? "border-blue-500"
                              : "border-gray-200"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  No photo
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-3">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {listing.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
                    <span className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {locationOf(listing)}
                    </span>
                    {listing.created_at ? (
                      <span className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        Posted{" "}
                        {new Date(listing.created_at).toLocaleDateString("en-AU", {
                          timeZone: "Australia/Sydney",
                        })}
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-3xl font-bold text-blue-600">
                    {priceOf(listing)}
                  </div>
                </div>
              </div>

              {listing.description ? (
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-3">
                    Description
                  </h2>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {listing.description}
                  </div>
                </div>
              ) : null}

              {specKeys.length > 0 ? (
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Specifications
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {specKeys.map((key) => (
                      <div
                        key={key}
                        className="flex justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="font-medium text-gray-700">{key}:</span>
                        <span className="text-gray-900">{String(specs[key])}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
              <h3 className="text-blue-900 font-bold text-lg mb-2">
                Stay safe when you trade
              </h3>
              <p className="text-blue-800 text-sm mb-3">
                Meet in public places, never send money before seeing the item,
                and be wary of deals that look too good to be true.
              </p>
              <a
                href="/australia/safety"
                className="inline-block text-blue-700 hover:text-blue-900 font-medium underline"
              >
                Read the safety guide
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Contact seller
              </h3>
              {listing.contact_name ? (
                <div className="font-semibold text-gray-800 mb-4">
                  {listing.contact_name}
                </div>
              ) : null}

              {!showContact ? (
                <button
                  onClick={() => setShowContact(true)}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                >
                  <Mail size={16} className="mr-2" />
                  Show contact details
                </button>
              ) : (
                <div className="space-y-3">
                  {listing.contact_email ? (
                    <a
                      href={`mailto:${listing.contact_email}?subject=${encodeURIComponent(
                        "Enquiry about " + listing.title,
                      )}`}
                      className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
                    >
                      <Mail size={16} className="text-gray-500 mr-3" />
                      <span className="text-gray-800 break-all">
                        {listing.contact_email}
                      </span>
                    </a>
                  ) : null}
                  {listing.contact_phone ? (
                    <a
                      href={`tel:${listing.contact_phone}`}
                      className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
                    >
                      <Phone size={16} className="text-gray-500 mr-3" />
                      <span className="text-gray-800">
                        {listing.contact_phone}
                      </span>
                    </a>
                  ) : null}
                  {!listing.contact_email && !listing.contact_phone ? (
                    <p className="text-sm text-gray-500">
                      This seller has not added contact details. Use the safety
                      guide for tips on trading safely.
                    </p>
                  ) : null}
                </div>
              )}
            </div>

            {/* Report this listing form */}
            {showReport ? (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 sm:max-w-lg p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">
                      Report this listing
                    </h3>
                    <button
                      onClick={() => setShowReport(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Note: Own this place? */}
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg">
                    <p className="text-sm text-green-800">
                      Own this place? <a href="/australia/claim" className="font-medium text-green-600 hover:text-green-800">Claim this listing</a> to update hours, photos & details anytime.
                    </p>
                  </div>

                  <form className="space-y-4" onSubmit={(e) => {
                    e.preventDefault();
                    // Handle report submission
                    setShowReport(false);
                  }}>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason
                      </label>
                      <select
                        name="reason"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Select a reason</option>
                        <option>spam</option>
                        <option>inappropriate</option>
                        <option>scam</option>
                        <option>duplicate</option>
                        <option>wrong_category</option>
                        <option>misleading</option>
                        <option>illegal</option>
                        <option>other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
        name="description"
        rows={3}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        placeholder="Provide details about why you're reporting this listing..."
        required
        minLength={10}
        maxLength={1000}
        onInput={(e) => setTextareaValue(e.target.value)}
      />
                    </div>

                    {/* Typing detection banner */}
                  {checkTypingAndRenderBanner()}

                    <div className="flex items-center justify-between">
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        disabled
                      >
                        Submit Report
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReport(false)}
                        className="ml-3 bg-white text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ) : null}

            {related.length > 0 ? (
              <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  {listing.category_name
                    ? `More ads in ${listing.category_name}`
                    : "Similar listings"}
                </h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <a
                      key={r.id}
                      href={`/australia/${r.category_slug || catSlug}/${r.id}`}
                      className="block text-sm text-gray-800 hover:text-blue-600"
                    >
                      <div className="font-medium line-clamp-2">{r.title}</div>
                      <div className="text-blue-600 font-semibold">
                        {priceOf(r)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {[r.city, r.state].filter(Boolean).join(", ")}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
