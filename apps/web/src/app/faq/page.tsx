// ClassiFind - Frequently asked questions (server-rendered).
// SEO is generated centrally in app/layout.tsx, so no canonical tag is added here.
type FaqItem = {
  q: string;
  a: string;
  href?: string;
  linkLabel?: string;
};

const FAQS: FaqItem[] = [
  {
    q: "How do I post a free ad?",
    a: "Open Post an Ad, choose a category, then add a title, description, price, location and photos. Publishing is free, and your ad appears in the matching category and city pages.",
  },
  {
    q: "How do I edit or delete an ad?",
    a: "Sign in and open your dashboard. From there you can edit an ad's details or delete it. Deleted ads are removed from search, category and city pages.",
  },
  {
    q: "How do I claim my business listing?",
    a: "Find your business on the Claim page, open its listing and choose Claim This Business. You will be asked to sign in and verify ownership by email domain, phone or a business document.",
  },
  {
    q: "Is claiming a listing free?",
    a: "Yes. Claiming a business listing on ClassiFind is free. Verifying ownership and managing a basic claimed listing costs nothing.",
  },
  {
    q: "How do I stay safe when buying or selling?",
    a: "Meet in a public place, bring someone with you, and never send money before you have seen the item. Be wary of deals that seem too good or pressure to pay by unusual methods. See the Safety Guide for more tips.",
  },
  {
    q: "What can't I list on ClassiFind?",
    a: "Illegal items, stolen goods, weapons, drugs, counterfeit products, live animals, adult content and anything that breaks our rules are not allowed. Read the full policy before posting.",
    href: "/listing-policy/",
    linkLabel: "Read the listing policy",
  },
  {
    q: "How do I contact support?",
    a: "Use the Contact page or email support@classifind.online. Include a link to the ad or listing so we can help faster.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.href
        ? `${item.a} ${item.linkLabel}: https://classifind.online${item.href}`
        : item.a,
    },
  })),
};

const FAQ_BREADCRUMB_JSON_LD = {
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
      name: "FAQ",
      item: "https://classifind.online/faq",
    },
  ],
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_BREADCRUMB_JSON_LD) }}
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
            <li aria-current="page" className="text-gray-700">FAQ</li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Frequently asked questions
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Quick answers about posting ads, claiming a business listing, safety
          and support on ClassiFind.
        </p>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <section
              key={item.q}
              className="bg-white rounded-xl border border-gray-100 shadow-xs p-6"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                {item.q}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {item.a}{" "}
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-blue-600 underline whitespace-nowrap"
                  >
                    {item.linkLabel}
                  </a>
                ) : null}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-xs p-6 text-gray-700 leading-relaxed">
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            Still need help?
          </h2>
          <p>
            Visit the <a href="/help" className="text-blue-600 underline">Help Centre</a>,
            read the <a href="/australia/safety" className="text-blue-600 underline">Safety Guide</a>,
            or <a href="/contact" className="text-blue-600 underline">contact us</a>.
          </p>
        </div>
      </main>
    </div>
  );
}
