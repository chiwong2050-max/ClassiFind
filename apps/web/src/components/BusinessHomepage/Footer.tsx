// @ts-nocheck
export function Footer({ business }) {
  const country = business.country || "Australia";
  return (
    <footer className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-12 mt-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Main Branding CTA */}
        <div className="mb-8">
          <h3 className="text-3xl font-bold mb-3">✨ Powered by ClassiFind</h3>
          <p className="text-xl text-blue-100 mb-6">
            Want a free professional homepage like this? Create yours in 5
            minutes!
          </p>
          <a
            href="/australia/claim"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all font-bold text-lg shadow-2xl transform hover:scale-105"
          >
            Get Your Free Homepage →
          </a>
        </div>

        {/* View Count Display */}
        {business.view_count > 0 && (
          <div className="mb-6 pb-6 border-b border-blue-400">
            <p className="text-blue-100 text-sm">
              🔥 This page has been viewed{" "}
              <strong className="text-white">
                {business.view_count} times
              </strong>{" "}
              - Get your own homepage and start getting noticed!
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b border-blue-400">
          <div>
            <div className="text-3xl font-bold mb-1">100% Free</div>
            <div className="text-blue-100 text-sm">
              Forever. No Hidden Costs
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">5 Min</div>
            <div className="text-blue-100 text-sm">Setup Time</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">SEO</div>
            <div className="text-blue-100 text-sm">Optimized Pages</div>
          </div>
        </div>

        {/* Google Attribution - REQUIRED for compliance */}
        {business.imported_from === "google_places" && (
          <p className="text-xs text-blue-200 mb-4">
            Business data powered by Google Places API
          </p>
        )}

        <p className="text-sm text-blue-100 mb-4">
          ClassiFind – Free SEO-Optimized Business Homepages for {country}
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-100">
          <a href="/terms" className="hover:text-white underline">
            Terms of Service
          </a>
          <span className="text-blue-300">|</span>
          <a href="/privacy" className="hover:text-white underline">
            Privacy Policy
          </a>
          <span className="text-blue-300">|</span>
          <a
            href="/australia/claim"
            className="hover:text-white underline font-bold"
          >
            📢 Claim Your Free Listing
          </a>
        </div>

        <p className="text-xs text-blue-200 mt-6">
          © 2025 ClassiFind • Supporting small businesses in {country}
        </p>
      </div>
    </footer>
  );
}
