// @ts-nocheck
// ClassiFind Australia - Contact page (server-rendered).
// SEO is generated centrally in app/layout.tsx, so no canonical tag is added here.
const CONTACT_BREADCRUMB_JSON_LD = {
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
      name: "Contact",
      item: "https://classifind.online/contact",
    },
  ],
};

export default function ContactPage() {
  const email = "support@classifind.online";
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_BREADCRUMB_JSON_LD) }}
      />
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">classifind.online</span>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
          <ol className="flex items-center gap-2">
            <li>
              <a href="/" className="hover:text-blue-600">Home</a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-700">Contact</li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>

        <div className="space-y-6 bg-white rounded-xl border border-gray-100 shadow-xs p-6 sm:p-8 text-gray-700 leading-relaxed">
          <p>
            Need help with your account, an ad, a safety concern or a report? Send us a message and we&apos;ll get
            back to you. You can also email us directly at{" "}
            <a href={`mailto:${email}`} className="text-blue-600 underline">{email}</a>.
          </p>

          <form action={`mailto:${email}`} method="post" encType="text/plain" className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select
                id="subject"
                name="subject"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              >
                <option>General enquiry</option>
                <option>Help with an ad</option>
                <option>Report a listing</option>
                <option>Safety concern</option>
                <option>Privacy or data request</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Send message
            </button>
          </form>

          <div className="border-t border-gray-100 pt-6 space-y-2">
            <h2 className="text-lg font-bold text-gray-900">Other ways to get help</h2>
            <p>
              Visit our <a href="/help" className="text-blue-600 underline">Help Center</a> for answers to common
              questions, read the <a href="/australia/safety" className="text-blue-600 underline">Safety Guide</a>, or
              see <a href="/listing-policy/" className="text-blue-600 underline">What we can&apos;t list</a>.
            </p>
            <p className="text-sm text-gray-500">
              For data or privacy requests, please email{" "}
              <a href={`mailto:${email}`} className="text-blue-600 underline">{email}</a> from the address linked to
              your account.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
