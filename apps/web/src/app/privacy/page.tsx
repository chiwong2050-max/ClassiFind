// @ts-nocheck
// ClassiFind Australia - Privacy Policy page (server-rendered).
// SEO (title/description/canonical/noindex) is generated centrally in app/layout.tsx
// from lib/seo-pages.ts, so this page intentionally adds no <link rel="canonical">.
const PRIVACY_BREADCRUMB_JSON_LD = {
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
      name: "Privacy",
      item: "https://classifind.online/privacy",
    },
  ],
};

export default function PrivacyPage() {
  const updated = "December 2026";
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRIVACY_BREADCRUMB_JSON_LD) }}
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
            <li aria-current="page" className="text-gray-700">Privacy</li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {updated}</p>

        <div className="space-y-8 bg-white rounded-xl border border-gray-100 shadow-xs p-6 sm:p-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">What we collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Account email</strong> – if you create an account, we store the email address you sign up with so you can sign in and manage your ads.</li>
              <li><strong>Ads you post</strong> – the title, description, price, category, location and any photos or contact details you choose to add to a listing.</li>
              <li><strong>Messages</strong> – messages you send to other users through the site, so they can be delivered and to help us deal with reports of abuse.</li>
              <li><strong>Basic visit statistics</strong> – anonymous information such as pages viewed, referring links, browser type and approximate region. This is used only to understand how the site is used and to keep it working.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies</h2>
            <p>
              We use a small number of cookies and similar technologies to keep you signed in, remember your
              preferences, and measure basic usage. You can block or delete cookies in your browser settings;
              some parts of the site, such as staying signed in, may stop working if you do.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">How we use your information</h2>
            <p>
              We use your information to operate the service: to show your ads to other users, to let buyers and
              sellers contact each other, to prevent spam and fraud, and to provide support. We do not sell your
              personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Sharing</h2>
            <p>
              When you post a public ad, the details you add (including any contact details you include) are visible
              to other users. We may use trusted service providers for hosting, email delivery and analytics, and we
              may disclose information if required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Keeping your data</h2>
            <p>
              We keep your information for as long as your account or ads are active, and for a reasonable period
              afterwards where we need it for legal, security or fraud-prevention reasons.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Asking us to remove your data</h2>
            <p>
              You can delete your ads at any time from your account. To ask us to remove your account and personal
              information, email{" "}
              <a href="mailto:support@classifind.online" className="text-blue-600 underline">support@classifind.online</a>{" "}
              from the address linked to your account and tell us what you would like removed. We will action
              reasonable requests.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>
              Questions about this policy? Email{" "}
              <a href="mailto:support@classifind.online" className="text-blue-600 underline">support@classifind.online</a>{" "}
              or use our <a href="/contact" className="text-blue-600 underline">contact page</a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
