// @ts-nocheck
// ClassiFind Australia - Help Center page (server-rendered).
// SEO is generated centrally in app/layout.tsx, so no canonical tag is added here.
const HELP_BREADCRUMB_JSON_LD = {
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
      name: "Help",
      item: "https://classifind.online/help",
    },
  ],
};

const FAQS = [
  {
    q: "How do I post an ad?",
    a: "Click Post an Ad, choose a category, then add a title, description, price, location and any photos. Publish it and your ad will appear in the relevant category and city pages.",
  },
  {
    q: "How do I edit or delete an ad?",
    a: "Sign in to your account and open your dashboard. From there you can edit the details of an ad or delete it. Deleted ads are removed from search and category pages.",
  },
  {
    q: "Safety tips",
    a: "Meet in a public place such as a police station car park or busy shopping centre. Never send money to someone you have not met. Be wary of deals that seem too good, pressure to act quickly, or unusual payment methods. Read the full Safety Guide for more.",
  },
  {
    q: "How do I report a listing?",
    a: "Open the listing and use the Report this listing option, or email us with the link. We review reports of scams, prohibited items and other abuse.",
  },
  {
    q: "How do I contact you?",
    a: "Use the Contact Us page, or email support@classifind.online.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HELP_BREADCRUMB_JSON_LD) }}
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
            <li aria-current="page" className="text-gray-700">Help</li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Help Center</h1>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <section key={item.q} className="bg-white rounded-xl border border-gray-100 shadow-xs p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-2">{item.q}</h2>
              <p className="text-gray-700 leading-relaxed">{item.a}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-xs p-6 text-gray-700 leading-relaxed">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Useful pages</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <a href="/listing-policy/" className="text-blue-600 underline">What we can&apos;t list</a> – the items and
              ads that are not allowed on ClassiFind.
            </li>
            <li>
              <a href="/australia/safety" className="text-blue-600 underline">Safety Guide</a> – how to stay safe when
              buying and selling.
            </li>
            <li>
              <a href="/contact" className="text-blue-600 underline">Contact Us</a> – get in touch with our team.
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
