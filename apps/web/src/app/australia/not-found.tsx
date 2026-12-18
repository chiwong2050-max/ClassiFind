// @ts-nocheck
// Friendly 404 for /australia/* rendered by notFound() with a real HTTP 404 status,
// e.g. when a listing id does not exist. Kept out of search engines.
import Link from "next/link";

const browseLinks = [
  { href: "/australia", label: "Browse ads in Australia" },
  { href: "/australia/cars-and-vehicles", label: "Cars & Vehicles" },
  { href: "/australia/jobs", label: "Jobs" },
  { href: "/australia/real-estate", label: "Real Estate" },
];

export default function AustraliaNotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <meta name="robots" content="noindex" />
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">classifind.online</span>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Listing not found
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          This listing is no longer available, or the link may be incorrect. It may
          have been sold, removed or expired.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {browseLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
          >
            Go to the home page
          </Link>
        </div>
      </main>
    </div>
  );
}
