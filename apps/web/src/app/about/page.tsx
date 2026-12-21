// @ts-nocheck
// ClassiFind Australia - About page (server-rendered).
// SEO is generated centrally in app/layout.tsx, so no canonical tag is added here.
const ABOUT_BREADCRUMB_JSON_LD = {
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
      name: "About",
      item: "https://classifind.online/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_BREADCRUMB_JSON_LD) }}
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
            <li aria-current="page" className="text-gray-700">About</li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">About ClassiFind</h1>

        <div className="space-y-6 bg-white rounded-xl border border-gray-100 shadow-xs p-6 sm:p-8 text-gray-700 leading-relaxed">
          <p className="text-lg">
            ClassiFind is a free classifieds marketplace and local business directory for Australia. It is a simple,
            free place to buy and sell locally and to find nearby service providers and product sellers.
          </p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Free classifieds</h2>
            <p>
              Anyone can post and browse classified ads at no cost. Common categories include jobs, cars and
              vehicles, real estate, electronics, furniture, home and garden, fashion, services, pets, baby and kids,
              sports and leisure, books, music and games, and tickets and events. You can browse by city and category
              across Australia.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Local business directory</h2>
            <p>
              As well as private ads, ClassiFind lists local businesses so people can find service providers and
              sellers in their area. Businesses can create a free homepage with their services, photos and contact
              details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Staying safe</h2>
            <p>
              Buying and selling online is convenient but requires care. Please read our{" "}
              <a href="/australia/safety" className="text-blue-600 underline">Safety Guide</a> before you meet a buyer
              or seller, and check our{" "}
              <a href="/listing-policy/" className="text-blue-600 underline">What we can&apos;t list</a> policy to see
              what is not allowed on the site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Get in touch</h2>
            <p>
              For help, visit our <a href="/help" className="text-blue-600 underline">Help Center</a> or{" "}
              <a href="/contact" className="text-blue-600 underline">contact us</a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
