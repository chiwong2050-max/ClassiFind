// @ts-nocheck
"use client";

import {
  Globe,
  ArrowRight,
  Sparkles,
  Check,
  MapPin,
  Users,
  Zap,
} from "lucide-react";

export default function GlobalHomePage() {
  const countries = [
    // Phase 1 - English Markets - Now including USA
    {
      name: "Australia",
      flag: "🇦🇺",
      path: "/australia",
      businessCount: "",
      description: "Service providers & product sellers across Australia",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "United States",
      flag: "🇺🇸",
      path: "/usa",
      businessCount: "",
      description: "Local businesses across all 50 states",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      path: "/uk",
      businessCount: "",
      description: "Plumbers, electricians, solicitors across the UK",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      path: "/canada",
      businessCount: "",
      description: "Coast to coast Canadian business directory",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "New Zealand",
      flag: "🇳🇿",
      path: "/new-zealand",
      businessCount: "",
      description: "Kiwi businesses from Auckland to Christchurch",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Singapore",
      flag: "🇸🇬",
      path: "/singapore",
      businessCount: "",
      description: "Multicultural business hub of Southeast Asia",
      status: "live",
      launchWeek: "Live",
    },

    // Phase 2 - European Markets - NOW LIVE WITH FULL FUNCTIONALITY
    {
      name: "Germany",
      flag: "🇩🇪",
      path: "/germany",
      businessCount: "",
      description: "Deutsche Qualität - German business excellence",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "France",
      flag: "🇫🇷",
      path: "/france",
      businessCount: "",
      description: "Élégance française - French business directory",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Netherlands",
      flag: "🇳🇱",
      path: "/netherlands",
      businessCount: "",
      description: "Nederlandse kwaliteit - Dutch business directory",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Spain",
      flag: "🇪🇸",
      path: "/spain",
      businessCount: "",
      description: "Empresas españolas de calidad",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Italy",
      flag: "🇮🇹",
      path: "/italy",
      businessCount: "",
      description: "Eccellenza italiana - Italian craftsmanship",
      status: "live",
      launchWeek: "Live",
    },

    // Phase 3 - Asian Markets - all live
    {
      name: "Hong Kong",
      flag: "🇭🇰",
      path: "/hong-kong",
      businessCount: "",
      description: "International business gateway to Asia",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Japan",
      flag: "🇯🇵",
      path: "/japan",
      businessCount: "",
      description: "日本の優れたサービス - Japanese excellence",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "South Korea",
      flag: "🇰🇷",
      path: "/south-korea",
      businessCount: "",
      description: "한국의 혁신적인 비즈니스",
      status: "live",
      launchWeek: "Live",
    },

    // Phase 4 - Additional Major Markets - all live
    {
      name: "Brazil",
      flag: "🇧🇷",
      path: "/brazil",
      businessCount: "",
      description: "Negócios brasileiros de qualidade",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "Mexico",
      flag: "🇲🇽",
      path: "/mexico",
      businessCount: "",
      description: "Empresas mexicanas de confianza",
      status: "live",
      launchWeek: "Live",
    },
    {
      name: "India",
      flag: "🇮🇳",
      path: "/india",
      businessCount: "",
      description: "भारतीय व्यापार निर्देशिका",
      status: "live",
      launchWeek: "Live",
    },
  ];

  // Group countries by status for better display
  const liveCountries = countries.filter((c) => c.status === "live");
  const readyCountries = countries.filter((c) => c.status === "ready");
  const preparingCountries = countries.filter((c) => c.status === "preparing");
  const planningCountries = countries.filter((c) => c.status === "planning");

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xs shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                width={96}
                height={96}
                className="h-12 w-12 mr-3"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-sm text-gray-600">
                  Global Business Directory
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/usa"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                🇺🇸 USA
              </a>
              <a
                href="/uk"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                🇬🇧 UK
              </a>
              <a
                href="/germany"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                🇩🇪 DE
              </a>
              <a
                href="/australia"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                🇦🇺 AU
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            <Sparkles size={16} className="mr-2" />
            Free Business Homepages Worldwide
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find Local Businesses
            <br />
            <span className="text-blue-600">Around the World 🌍</span>
          </h2>

          <p className="text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            Connect with local service providers, product sellers, and
            businesses in your country.
            <br />
            <span className="font-semibold text-gray-800">
              100% free directory. No hidden fees. Ever.
            </span>
          </p>
        </div>

        {/* Lifetime Deal Banner */}
        <div className="mb-20">
          <div className="bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-8 text-white text-center relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
              FOUNDING MEMBERS
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-400 text-black rounded-full text-sm font-bold mb-4">
                <Sparkles size={16} className="mr-2" />
                HONEST LIFETIME DEAL
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                Get <span className="text-yellow-300">LIFETIME</span>{" "}
                Professional Access
              </h3>

              <p className="text-xl text-blue-100 mb-6">
                17 Major Markets Live • Professional tools • Marketing features •
                No monthly fees ever
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
                <div className="text-center">
                  <div className="text-lg text-blue-200 line-through">
                    Regular: $19/month forever
                  </div>
                  <div className="text-xs text-blue-300 mb-2">
                    (Would cost $1,140 over 5 years)
                  </div>
                  <div className="text-4xl font-bold text-yellow-300">
                    Only $199
                  </div>
                  <div className="text-sm text-blue-200">
                    Pay once, use forever
                  </div>
                </div>

                <div className="text-2xl text-yellow-300">→</div>

                <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 text-center">
                  <div className="text-green-300 font-semibold mb-2">
                    You Save:
                  </div>
                  <div className="text-3xl font-bold text-green-300">$941</div>
                  <div className="text-sm text-green-200">(After 5 years)</div>
                  <div className="text-xs text-green-300 mt-1">
                    + Never pay monthly again!
                  </div>
                </div>
              </div>

              <a
                href="/lifetime-deal"
                className="inline-block bg-linear-to-r from-yellow-400 to-orange-500 text-black font-bold px-8 py-4 rounded-full hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 text-lg shadow-xl mb-4"
              >
                🚀 Get Lifetime Professional - $199
              </a>

              <div className="flex justify-center items-center space-x-6 text-sm">
                <div className="flex items-center">
                  <Check size={16} className="mr-1 text-green-400" />
                  Custom URL
                </div>
                <div className="flex items-center">
                  <Check size={16} className="mr-1 text-green-400" />
                  20 Photos
                </div>
                <div className="flex items-center">
                  <Check size={16} className="mr-1 text-green-400" />
                  Analytics Dashboard
                </div>
                <div className="flex items-center">
                  <Check size={16} className="mr-1 text-green-400" />
                  Marketing Tools
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Country Selection */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Choose Your Country
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Select your location to browse local businesses and services
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countries.map((country) => (
              <div
                key={country.name}
                className={`relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 ${
                  country.status === "live"
                    ? "hover:shadow-2xl hover:scale-105 cursor-pointer"
                    : "opacity-75"
                }`}
              >
                {/* Status Badges */}
                {country.status === "live" && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    LIVE
                  </div>
                )}

                {country.status === "ready" && (
                  <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    Coming soon
                  </div>
                )}

                {country.status === "preparing" && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {country.launchWeek}
                  </div>
                )}

                {country.status === "planning" && (
                  <div className="absolute top-4 right-4 bg-gray-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {country.launchWeek}
                  </div>
                )}

                {/* Country Content */}
                {country.status === "live" ? (
                  <a
                    href={country.path}
                    className="block p-8 text-center group"
                  >
                    <div className="text-6xl mb-4">{country.flag}</div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {country.name}
                    </h4>
                    <p className="text-gray-600 mb-4">{country.description}</p>
                    <div className="flex items-center justify-center text-blue-600 font-bold text-lg">
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                    <div className="flex items-center justify-center mt-4 text-blue-600 group-hover:text-blue-700">
                      <span className="mr-2">Browse Businesses</span>
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </a>
                ) : (
                  <div className="p-8 text-center">
                    <div className="text-6xl mb-4">{country.flag}</div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">
                      {country.name}
                    </h4>
                    <p className="text-gray-600 mb-4">{country.description}</p>
                    <div
                      className={`text-sm px-3 py-1 rounded-full inline-block ${
                        country.status === "preparing"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {country.status === "preparing"
                        ? "In Development"
                        : "Coming soon"}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Growth Summary */}
          <div className="mt-12 bg-blue-50 rounded-xl p-8">
            <h4 className="text-xl font-bold text-blue-900 mb-4 text-center">
              🌍 Global Business Directory
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">17</div>
                <div className="text-sm text-gray-600">Countries Live</div>
                <div className="text-xs text-gray-500 mt-1">
                  🔥 Fully Operational
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-600">100%</div>
                <div className="text-sm text-gray-600">Free Forever</div>
                <div className="text-xs text-gray-500 mt-1">
                  💎 No Hidden Fees
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">0</div>
                <div className="text-sm text-gray-600">More Coming Soon</div>
                <div className="text-xs text-gray-500 mt-1">
                  🚀 Global Expansion
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-sm text-gray-600">Free Forever</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">7,200+</div>
            <div className="text-sm text-gray-600">Businesses Ready</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">17</div>
            <div className="text-sm text-gray-600">Countries Live</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
            <div className="text-sm text-gray-600">Target Countries</div>
          </div>
        </div>

        {/* For Business Owners */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center mb-20">
          <h3 className="text-4xl font-bold mb-4">
            Build Your Professional Business Website FREE! 🌐
          </h3>
          <p className="text-blue-100 text-xl mb-8">
            Create your professional business website in 5 minutes. Get your own
            URL, attract customers, and grow your business. Premium plans
            include a 7-day free trial!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center justify-center">
              <Check size={20} className="mr-2" />
              <span>Professional Business Website</span>
            </div>
            <div className="flex items-center justify-center">
              <Check size={20} className="mr-2" />
              <span>Your Own Marketing URL</span>
            </div>
            <div className="flex items-center justify-center">
              <Check size={20} className="mr-2" />
              <span>Mobile-Optimized Design</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="/australia/build-website"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-bold text-lg shadow-xl"
            >
              🚀 Build My Website Free →
            </a>
            {process.env.NODE_ENV === "development" && (
              <a
                href="/test-stripe"
                className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-full hover:bg-yellow-400 transition-colors font-bold text-sm shadow-lg"
              >
                🧪 Test Stripe
              </a>
            )}
          </div>
          <p className="text-blue-200 text-sm mt-4">
            More countries launching soon! Premium plans start with 7-day free
            trial.
          </p>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h3 className="text-4xl font-bold text-gray-900 text-center mb-12">
            How ClassiFind Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                <MapPin size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Choose Country
              </h4>
              <p className="text-gray-600">
                Select your location to find local businesses and services in
                your area.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                <Users size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Browse & Connect
              </h4>
              <p className="text-gray-600">
                Discover verified local providers, check reviews, and contact
                them directly.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                <Zap size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Get Listed Free
              </h4>
              <p className="text-gray-600">
                Business owner? Create your free homepage and start getting
                customers.
              </p>
            </div>
          </div>
        </div>

        {/* Guidance for buyers, sellers and business owners */}
        <section aria-labelledby="classifind-guidance" className="mb-20">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-12">
            <h3
              id="classifind-guidance"
              className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4"
            >
              How ClassiFind Works for Buyers, Sellers and Local Businesses
            </h3>
            <p className="text-center text-gray-600 text-lg mb-10 max-w-3xl mx-auto">
              A quick guide to browsing, listing and staying safe, whether you
              are shopping locally or running your own business.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-600 leading-relaxed">
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Browse by country and category
                </h4>
                <p>
                  ClassiFind is a free directory organised by country, then by
                  category. Pick a market such as{" "}
                  <a
                    href="/australia"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Australia
                  </a>
                  ,{" "}
                  <a
                    href="/usa"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    the United States
                  </a>
                  ,{" "}
                  <a
                    href="/uk"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    the United Kingdom
                  </a>{" "}
                  or{" "}
                  <a
                    href="/canada"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Canada
                  </a>
                  , then browse the categories to find local service
                  providers, shops and private sellers. Country pages keep
                  everything in one place, so you can look nearby or compare
                  what is available in another market.{" "}
                  <a
                    href="/australia/browse"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Browse Australian listings
                  </a>{" "}
                  to see how it works.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Get listed or post an ad
                </h4>
                <p>
                  Business owners can add a business or{" "}
                  <a
                    href="/australia/post-ad"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    post a classified ad
                  </a>{" "}
                  for free. The listings that get results have a clear title, an
                  honest description of what you offer, your suburb or city, a
                  phone number or email you actually answer, and a few good
                  photos. Buyers use those details to decide whether to contact
                  you, so accuracy matters more than a long sales pitch.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Claim an existing listing
                </h4>
                <p>
                  If your business is already in the directory,{" "}
                  <a
                    href="/australia/claim"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    claim the listing
                  </a>{" "}
                  so you can keep the address, opening hours and contact
                  details correct, and reply to enquiries yourself.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Buy and sell safely
                </h4>
                <p>
                  When buying or selling locally, meet in a public place, check
                  the item before you pay, and never pay upfront to a stranger.
                  If an offer feels rushed or too good to be true, walk away.
                  Read the{" "}
                  <a
                    href="/australia/safety"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Safety Guide
                  </a>{" "}
                  for more tips, and check{" "}
                  <a
                    href="/listing-policy/"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    What we can&apos;t list
                  </a>{" "}
                  before you post.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
