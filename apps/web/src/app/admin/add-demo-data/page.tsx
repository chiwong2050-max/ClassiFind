// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Sparkles, CheckCircle, AlertCircle, Loader } from "lucide-react";
import AdminAuthGuard from "@/components/AdminAuthGuard";

export default function AddDemoDataPage() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(null);
  const [results, setResults] = useState({});

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      const response = await fetch("/api/admin/businesses");
      if (response.ok) {
        const data = await response.json();
        setBusinesses(data.businesses || []);
      }
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const addDemoData = async (slug) => {
    setProcessing(slug);
    setResults({ ...results, [slug]: null });

    try {
      const response = await fetch("/api/admin/add-comprehensive-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      const data = await response.json();

      if (response.ok) {
        setResults({
          ...results,
          [slug]: { success: true, message: data.message },
        });
      } else {
        setResults({
          ...results,
          [slug]: { success: false, message: data.error },
        });
      }
    } catch (error) {
      setResults({
        ...results,
        [slug]: { success: false, message: error.message },
      });
    } finally {
      setProcessing(null);
    }
  };

  if (loading) {
    return (
      <AdminAuthGuard>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <Loader
              className="animate-spin mx-auto mb-4 text-blue-600"
              size={48}
            />
            <p className="text-gray-600">Loading businesses...</p>
          </div>
        </div>
      </AdminAuthGuard>
    );
  }

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-r from-blue-600 to-purple-600 rounded-full mb-4">
              <Sparkles className="text-white" size={40} />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-3">
              Add Demo Data to Businesses
            </h1>
            <p className="text-lg text-gray-600">
              Click "Add Demo Data" to populate any business with comprehensive
              content
            </p>
            <div className="mt-4 bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-sm text-yellow-800 font-medium">
                ⚠️ This will add story, mission, testimonials, portfolio, FAQs,
                team members, awards, and more!
              </p>
            </div>
          </div>

          {/* Business List */}
          {businesses.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <p className="text-gray-600 text-lg mb-4">
                No businesses found in your database
              </p>
              <a
                href="/australia/claim"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Create Your First Business
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businesses.map((business) => (
                <div
                  key={business.id}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all"
                >
                  {/* Business Info */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {business.business_name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-1">
                      {business.service_type} in {business.city}
                    </p>
                    <p className="text-xs text-blue-600 font-mono bg-blue-50 px-2 py-1 rounded-sm inline-block">
                      /{business.slug}
                    </p>
                  </div>

                  {/* Status */}
                  {results[business.slug] && (
                    <div
                      className={`mb-4 p-3 rounded-lg flex items-center ${
                        results[business.slug].success
                          ? "bg-green-50 border border-green-200"
                          : "bg-red-50 border border-red-200"
                      }`}
                    >
                      {results[business.slug].success ? (
                        <CheckCircle
                          className="text-green-600 mr-2 shrink-0"
                          size={20}
                        />
                      ) : (
                        <AlertCircle
                          className="text-red-600 mr-2 shrink-0"
                          size={20}
                        />
                      )}
                      <p
                        className={`text-sm ${
                          results[business.slug].success
                            ? "text-green-800"
                            : "text-red-800"
                        }`}
                      >
                        {results[business.slug].message}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-2">
                    <button
                      onClick={() => addDemoData(business.slug)}
                      disabled={processing === business.slug}
                      className={`w-full px-4 py-3 rounded-lg font-bold transition-all ${
                        processing === business.slug
                          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                          : "bg-linear-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:scale-105"
                      }`}
                    >
                      {processing === business.slug ? (
                        <span className="flex items-center justify-center">
                          <Loader className="animate-spin mr-2" size={18} />
                          Adding Data...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center">
                          <Sparkles className="mr-2" size={18} />
                          Add Demo Data
                        </span>
                      )}
                    </button>

                    <a
                      href={`/australia/${business.slug}`}
                      target="_blank"
                      className="block w-full text-center px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors"
                    >
                      View Page →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Back Link */}
          <div className="text-center mt-12">
            <a
              href="/admin"
              className="inline-block text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Admin Dashboard
            </a>
          </div>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
