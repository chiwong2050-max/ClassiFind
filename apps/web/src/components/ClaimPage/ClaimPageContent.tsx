import { BadgeCheck, Pencil, Search, ShieldCheck } from "lucide-react";
import ClaimListingSearch from "./ClaimListingSearch";

type ClaimPageContentProps = {
  countryName: string;
  builderHref?: string;
};

const STEPS = [
  {
    icon: Search,
    title: "1. Find your business",
    text: "Search the directory by business name, owner name or city.",
  },
  {
    icon: ShieldCheck,
    title: "2. Verify ownership",
    text: "Sign in and confirm you own the business by email domain, phone or a business document.",
  },
  {
    icon: Pencil,
    title: "3. Manage your listing",
    text: "Once approved, update your details, add photos and keep your contact information current.",
  },
];

export default function ClaimPageContent({
  countryName,
  builderHref,
}: ClaimPageContentProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center">
          <a href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">ClassiFind</span>
            <span className="text-xs text-gray-600 ml-2">
              classifind.online
            </span>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center mb-3 text-blue-600">
          <BadgeCheck size={28} className="mr-2" />
          <span className="text-sm font-semibold uppercase tracking-wide">
            Free business listing
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Claim your listing
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Own a business listed on ClassiFind in {countryName}? Find it below
          and request ownership. Claiming is free: you can update your details,
          add photos and manage enquiries from your dashboard.
        </p>

        <ClaimListingSearch countryName={countryName} />

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            How claiming works
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-white rounded-xl border border-gray-100 shadow-xs p-5"
                >
                  <Icon className="text-blue-600 mb-3" size={22} />
                  <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-xs p-6 text-gray-700 leading-relaxed">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Can&apos;t find your listing?
          </h2>
          <p>
            Try searching for just your business name or city. If it is still
            missing,{" "}
            <a href="/contact" className="text-blue-600 underline">
              contact us
            </a>{" "}
            with your business name, website and address and we will check for
            you. You can also add a new free listing in the website builder.
          </p>
        </div>

        {builderHref ? (
          <p className="mt-8 text-sm text-gray-500">
            Want a full business website as well?{" "}
            <a href={builderHref} className="text-blue-600 underline">
              Visit the website builder
            </a>
            .
          </p>
        ) : null}
      </main>
    </div>
  );
}
