"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle,
  ChevronRight,
  MapPin,
  Search,
} from "lucide-react";

type Business = {
  id: number | string;
  slug?: string;
  business_name?: string;
  full_name?: string;
  city?: string;
  country?: string;
  service_type?: string;
  claim_status?: string;
};

type ClaimListingSearchProps = {
  countryName: string;
};

export default function ClaimListingSearch({
  countryName,
}: ClaimListingSearchProps) {
  const [query, setQuery] = useState("");
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();

    if (term.length < 2) {
      setError("Enter at least 2 characters, such as your business name.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/homepage/list?search=${encodeURIComponent(term)}&limit=50`,
      );
      if (!response.ok) {
        throw new Error(
          `When fetching /api/homepage/list, the response was [${response.status}] ${response.statusText}`,
        );
      }
      const data = await response.json();
      setBusinesses(Array.isArray(data.businesses) ? data.businesses : []);
      setSearched(true);
    } catch (err) {
      console.error(err);
      setError("Could not search the business directory. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-xl border border-gray-100 shadow-xs p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Find your business
      </h2>
      <p className="text-gray-600 mb-4">
        Search the directory by business name, owner name or a word from your
        listing.
      </p>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. Bondi Plumbing"
            aria-label="Business name"
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error ? (
        <p className="mt-4 flex items-start text-sm text-red-600">
          <AlertCircle size={16} className="mr-2 mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}

      {searched && businesses.length === 0 && !error ? (
        <div className="mt-6 rounded-lg bg-gray-50 border border-gray-200 p-5 text-gray-700">
          <p className="font-medium mb-1">No matching business found</p>
          <p className="text-sm">
            Try a shorter name or just the city. If your business is not listed
            yet, you can add it for free in the website builder, or{" "}
            <a href="/contact" className="text-blue-600 underline">
              contact us
            </a>{" "}
            and we will help.
          </p>
        </div>
      ) : null}

      {businesses.length > 0 ? (
        <ul className="mt-6 divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
          {businesses.map((business) => {
            const claimed = business.claim_status === "claimed";
            const location = [business.city, business.country || countryName]
              .filter(Boolean)
              .join(", ");
            return (
              <li
                key={business.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white"
              >
                <div>
                  <h3 className="font-bold text-gray-900">
                    {business.business_name ||
                      business.full_name ||
                      "Business listing"}
                  </h3>
                  {business.full_name && business.business_name ? (
                    <p className="text-sm text-gray-600">{business.full_name}</p>
                  ) : null}
                  <p className="text-sm text-gray-500 flex items-center mt-1">
                    <MapPin size={14} className="mr-1" />
                    {location || countryName}
                    {business.service_type ? (
                      <span className="ml-2 inline-block px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                        {business.service_type}
                      </span>
                    ) : null}
                  </p>
                  {business.country ? (
                    <p className="text-xs text-gray-400 mt-1">{business.country}</p>
                  ) : null}
                </div>

                {claimed ? (
                  <span className="inline-flex items-center text-sm font-medium text-green-700 bg-green-50 px-3 py-2 rounded-lg shrink-0">
                    <CheckCircle size={16} className="mr-2" />
                    Already claimed
                  </span>
                ) : (
                  <a
                    href={`/australia/claim-business/${business.id}`}
                    className="inline-flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm shrink-0"
                  >
                    This is my business
                    <ChevronRight size={16} className="ml-1" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}

      <p className="mt-4 text-xs text-gray-500">
        You will be asked to sign in before submitting a claim. Claims are
        reviewed by our team or approved instantly when your email domain
        matches the business email.
      </p>
    </section>
  );
}
