// @ts-nocheck
import { headers } from "next/headers";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  Phone,
  MapPin,
  CreditCard,
  Users,
  Home,
  Car,
  MessageCircle,
} from "lucide-react";

// The same page is rendered for /australia/safety and the other country
// sections (see app/[country]/safety), so the breadcrumb follows the URL.
const COUNTRY_NAMES: Record<string, string> = {
  australia: "Australia",
  uk: "UK",
  usa: "USA",
  canada: "Canada",
  "new-zealand": "New Zealand",
  france: "France",
  germany: "Germany",
  netherlands: "Netherlands",
  singapore: "Singapore",
};

async function safetyBreadcrumb() {
  let slug = "australia";
  try {
    const pathname =
      (await headers()).get("x-cf-pathname") || "/australia/safety";
    const first = pathname.split("/").filter(Boolean)[0];
    if (first && COUNTRY_NAMES[first]) slug = first;
  } catch (e) {
    // No request context (e.g. static rendering): default to Australia.
  }
  const countryName = COUNTRY_NAMES[slug];
  return {
    slug,
    countryName,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://classifind.online/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: countryName,
          item: `https://classifind.online/${slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Safety Guide",
          item: `https://classifind.online/${slug}/safety`,
        },
      ],
    },
  };
}

export default async function SafetyPage() {
  const breadcrumb = await safetyBreadcrumb();
  const safetyTips = [
    {
      icon: <MapPin className="text-blue-600" size={24} />,
      title: "Meet in Safe Public Places",
      description:
        "Always meet at busy, well-lit public locations like shopping centers, police stations, or banks with CCTV.",
      critical: true,
    },
    {
      icon: <Users className="text-green-600" size={24} />,
      title: "Bring Someone With You",
      description:
        "Never meet alone. Bring a friend or family member, especially for expensive items like cars or electronics.",
      critical: true,
    },
    {
      icon: <Eye className="text-purple-600" size={24} />,
      title: "Trust Your Instincts",
      description:
        "If something feels wrong, walk away. Listen to your gut feeling about people and situations.",
      critical: true,
    },
    {
      icon: <Phone className="text-orange-600" size={24} />,
      title: "Tell Someone Your Plans",
      description:
        "Always inform a friend or family member where you're going, who you're meeting, and when you'll be back.",
      critical: false,
    },
    {
      icon: <CreditCard className="text-red-600" size={24} />,
      title: "Cash Only, Count Carefully",
      description:
        "Use cash for transactions. Count money carefully and check for counterfeit notes. Avoid bank transfers to strangers.",
      critical: false,
    },
    {
      icon: <Home className="text-yellow-600" size={24} />,
      title: "Never Share Personal Details",
      description:
        "Don't give out your home address, work details, or personal schedule until you've met and verified the person.",
      critical: false,
    },
  ];

  const redFlags = [
    "Asks you to come to their home or wants to come to yours immediately",
    "Offers to pay more than asking price or seems too eager",
    "Wants to pay via unusual methods (gift cards, cryptocurrency, wire transfers)",
    "Refuses to meet in public or during daylight hours",
    "Pressures you to make quick decisions",
    "Won't provide phone number or speaks evasively on calls",
    "Profile has no history or very new account",
    "Stories don't add up or keep changing details",
  ];

  const vehicleSafety = [
    "Meet at a bank or police station parking lot, never at your home",
    "Bring the vehicle registration and have all paperwork ready",
    "Let the buyer inspect the car in daylight at the meeting location",
    "Don't hand over keys until payment is verified and counted",
    "Have a friend with you and park where you can quickly leave if needed",
    "For test drives, check their license and go with them or stay at a safe location",
    "Complete ownership transfer paperwork immediately after payment",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb.jsonLd) }}
      />
      <div className="min-h-screen bg-gray-50">
        <nav
          aria-label="Breadcrumb"
          className="max-w-4xl mx-auto px-4 pt-6 text-sm text-gray-500"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href="/" className="hover:text-blue-600">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a
                href={`/${breadcrumb.slug}`}
                className="hover:text-blue-600"
              >
                {breadcrumb.countryName}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-700">
              Safety Guide
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="bg-linear-to-r from-red-600 to-orange-600 text-white">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center">
              <Shield size={64} className="mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">
                Your Safety Comes First
              </h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Protect yourself and your family when buying or selling online.
                Follow these essential safety guidelines to avoid scams, fraud,
                and dangerous situations.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Critical Warning Banner */}
          <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-lg">
            <div className="flex items-start">
              <AlertTriangle
                className="text-red-500 mr-3 shrink-0"
                size={24}
              />
              <div>
                <h3 className="text-red-800 font-bold text-lg mb-2">
                  ⚠️ Recent Safety Concerns in Australia
                </h3>
                <p className="text-red-700 mb-2">
                  <strong>Robberies and scams are increasing:</strong> Criminals
                  are targeting online marketplace users, especially for
                  vehicles, electronics, and high-value items.
                </p>
                <p className="text-red-700 font-medium">
                  🚨 <strong>Never</strong> invite strangers to your home or go
                  to theirs for transactions. Several recent incidents have
                  occurred when people let buyers into their homes or driveways.
                </p>
              </div>
            </div>
          </div>

          {/* Essential Safety Tips */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <Shield className="mr-3 text-blue-600" />
              Essential Safety Rules
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {safetyTips.map((tip, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-xl border-2 ${tip.critical ? "bg-red-50 border-red-200" : "bg-white border-gray-200"}`}
                >
                  <div className="flex items-start mb-3">
                    {tip.icon}
                    <div className="ml-3">
                      <h3
                        className={`font-bold text-lg ${tip.critical ? "text-red-800" : "text-gray-800"}`}
                      >
                        {tip.critical && "🚨 "}
                        {tip.title}
                      </h3>
                    </div>
                  </div>
                  <p
                    className={tip.critical ? "text-red-700" : "text-gray-600"}
                  >
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Red Flags Section */}
          <div className="mb-12 bg-orange-50 p-8 rounded-xl border border-orange-200">
            <h2 className="text-2xl font-bold text-orange-800 mb-6 flex items-center">
              <AlertTriangle className="mr-3" />🚩 Warning Signs - Walk Away If:
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {redFlags.map((flag, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 shrink-0"></div>
                  <p className="text-orange-800">{flag}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicle-Specific Safety */}
          <div className="mb-12 bg-blue-50 p-8 rounded-xl border border-blue-200">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center">
              <Car className="mr-3" />🚗 Vehicle Sales - Extra Precautions
            </h2>
            <p className="text-blue-700 mb-4 font-medium">
              Car sales are particularly targeted by criminals. High-value items
              attract more dangerous scams.
            </p>

            <div className="space-y-3">
              {vehicleSafety.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle
                    className="text-blue-600 mr-3 shrink-0"
                    size={20}
                  />
                  <p className="text-blue-800">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Safe Meeting Locations */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              📍 Recommended Safe Meeting Places
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h3 className="font-bold text-green-800 mb-3">
                  ✅ Best Options
                </h3>
                <ul className="text-green-700 space-y-2 text-sm">
                  <li>• Police station car parks</li>
                  <li>• Bank branches (with CCTV)</li>
                  <li>• Busy shopping centers</li>
                  <li>• Westfield or major malls</li>
                  <li>• Service stations (busy ones)</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                <h3 className="font-bold text-yellow-800 mb-3">
                  ⚠️ Use Caution
                </h3>
                <ul className="text-yellow-700 space-y-2 text-sm">
                  <li>• Car parks (well-lit only)</li>
                  <li>• Public parks (busy, daylight)</li>
                  <li>• Train stations (crowded times)</li>
                  <li>• Fast food restaurants</li>
                  <li>• Library car parks</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h3 className="font-bold text-red-800 mb-3">
                  ❌ Never Meet Here
                </h3>
                <ul className="text-red-700 space-y-2 text-sm">
                  <li>• Your home or theirs</li>
                  <li>• Isolated locations</li>
                  <li>• Industrial areas</li>
                  <li>• Dark or empty car parks</li>
                  <li>• Late night anywhere</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Payment Safety */}
          <div className="mb-12 bg-gray-100 p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <CreditCard className="mr-3" />💰 Payment Safety
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-green-700 mb-3">
                  ✅ Safe Payment Methods
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    • <strong>Cash</strong> - Count carefully, check for fakes
                  </li>
                  <li>
                    • <strong>Bank transfer</strong> - Only after meeting in
                    person
                  </li>
                  <li>
                    • <strong>PayID</strong> - Verify identity matches
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-red-700 mb-3">
                  ❌ Avoid These Payment Scams
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Gift cards or iTunes cards</li>
                  <li>• Cryptocurrency payments</li>
                  <li>• Western Union or MoneyGram</li>
                  <li>• Overpayment with "refund" requests</li>
                  <li>• Checks or money orders</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Report Suspicious Activity */}
          <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              🚨 Report Suspicious Activity
            </h2>
            <p className="mb-4">
              Help keep ClassiFind safe for everyone. Report suspicious
              listings, users, or attempted scams.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/australia/report"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100"
              >
                Report to ClassiFind
              </a>
              <a
                href="https://www.scamwatch.gov.au/report-a-scam"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-400"
              >
                Report to Scamwatch
              </a>
              <a
                href="tel:000"
                className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-400"
              >
                Emergency: 000
              </a>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="mt-12 text-center">
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/australia"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Back to ClassiFind Australia
              </a>
              <a
                href="/australia/post-ad"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Post Safe Ad →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
