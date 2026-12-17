// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Database,
  Download,
  MapPin,
  Loader,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Clock,
  Upload,
  FileText,
} from "lucide-react";
import AdminAuthGuard from "@/components/AdminAuthGuard";

export default function PopulateBusinesses() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [manualInput, setManualInput] = useState("");
  const [importSettings, setImportSettings] = useState({
    source: "google_places",
    location: "Sydney",
    category: "Hairdressers",
    limit: 20,
  });

  const cities = [
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Canberra",
    "Newcastle",
    "Wollongong",
    "Darwin",
  ];

  const categories = [
    "Hairdressers",
    "Barbers",
    "Beauty Salons",
    "Nail Salons",
    "Massage Therapists",
    "Plumbers",
    "Electricians",
    "Carpenters",
    "Cleaners",
    "Painters",
    "Restaurants",
    "Cafes",
    "Food Trucks",
    "Caterers",
    "Bakeries",
    "Personal Trainers",
    "Gyms",
    "Yoga Studios",
    "Physiotherapists",
    "Mechanics",
    "Car Detailing",
    "Tyre Shops",
    "Photographers",
    "Graphic Designers",
    "Web Developers",
    "Tutors",
    "Music Teachers",
    "Dance Schools",
    "Pet Groomers",
    "Veterinarians",
    "Dog Training",
    "Real Estate Agents",
    "Property Managers",
    "Dentists",
    "Doctors",
    "Optometrists",
  ];

  const handleManualImport = async () => {
    setLoading(true);
    setResults([]);

    try {
      // Parse CSV or JSON input
      const lines = manualInput.trim().split("\n");
      let businesses = [];

      // Try to parse as CSV first
      if (lines[0]?.includes(",")) {
        // Assume CSV format: business_name,city,service_type,phone,email
        businesses = lines
          .slice(1)
          .map((line) => {
            const [business_name, city, service_type, phone, email] = line
              .split(",")
              .map((s) => s.trim());

            const slug = generateSlug(business_name + "-" + (city || "sydney"));

            return {
              fullName: business_name, // Changed from business_name to match API
              businessName: business_name, // Changed from business_name to match API
              customSlug: slug, // Added required field
              city: city || "Sydney",
              serviceType: service_type || "General Services", // Changed from service_type to match API
              phone: phone || "",
              email: email || "",
              bio: `${business_name} provides ${service_type || "services"} in ${city || "Sydney"}.`,
            };
          })
          .filter((b) => b.businessName);
      } else {
        // Try JSON format
        try {
          const parsedData = JSON.parse(manualInput);
          // Convert to API format if needed
          businesses = parsedData.map((b) => ({
            fullName:
              b.fullName || b.full_name || b.businessName || b.business_name,
            businessName: b.businessName || b.business_name,
            customSlug:
              b.customSlug ||
              b.slug ||
              generateSlug(
                (b.businessName || b.business_name) +
                  "-" +
                  (b.city || "sydney"),
              ),
            city: b.city || "Sydney",
            serviceType: b.serviceType || b.service_type || "General Services",
            phone: b.phone || "",
            email: b.email || "",
            bio:
              b.bio ||
              `${b.businessName || b.business_name} in ${b.city || "Sydney"}`,
          }));
        } catch {
          setResults([
            {
              type: "error",
              message:
                "Invalid format. Use CSV (name,city,service,phone,email) or JSON array.",
            },
          ]);
          setLoading(false);
          return;
        }
      }

      // Import each business
      let imported = 0;
      let failed = 0;
      for (const business of businesses) {
        try {
          const response = await fetch("/api/homepage/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(business),
          });

          const result = await response.json();

          if (response.ok) {
            imported++;
            setResults((prev) => [
              ...prev,
              {
                type: "success",
                message: `✓ Imported: ${business.businessName}`,
              },
            ]);
          } else {
            failed++;
            setResults((prev) => [
              ...prev,
              {
                type: "error",
                message: `✗ Failed: ${business.businessName} - ${result.error || "Unknown error"}`,
              },
            ]);
          }
        } catch (error) {
          failed++;
          setResults((prev) => [
            ...prev,
            {
              type: "error",
              message: `✗ Network error: ${business.businessName} - ${error.message}`,
            },
          ]);
        }
      }

      setResults((prev) => [
        ...prev,
        {
          type: "success",
          message: `🎉 Import complete! ${imported} successful, ${failed} failed out of ${businesses.length} total`,
          imported,
        },
      ]);
    } catch (error) {
      console.error("Manual import error:", error);
      setResults([
        {
          type: "error",
          message: "Import failed: " + error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTestDataImport = async () => {
    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("/api/admin/test-data", {
        method: "POST",
      });

      const data = await response.json();

      if (response.ok) {
        setResults([
          {
            type: "success",
            message: `🎉 ${data.message}`,
            imported: data.inserted,
          },
          ...data.businesses.map((b) => ({
            type: "success",
            message: `✓ ${b.business_name} - ${b.city}`,
          })),
        ]);
      } else {
        setResults([
          {
            type: "error",
            message: data.error || "Failed to import test data",
          },
        ]);
      }
    } catch (error) {
      console.error("Test import error:", error);
      setResults([
        {
          type: "error",
          message: "Network error: " + error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .substring(0, 90);
  };

  const handleImport = async () => {
    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("/api/import/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(importSettings),
      });

      const result = await response.json();

      if (response.ok) {
        setResults([
          {
            type: "success",
            message: result.message,
            imported: result.imported,
            total: result.total_fetched,
          },
        ]);
      } else {
        setResults([
          {
            type: "error",
            message: result.error || "Import failed",
          },
        ]);
      }
    } catch (error) {
      console.error("Import error:", error);
      setResults([
        {
          type: "error",
          message: "Network error during import",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkImport = async () => {
    setLoading(true);
    setResults([]);

    const imports = [
      // Major cities with popular services
      ...cities.slice(0, 5).flatMap((city) => [
        {
          source: "google_places",
          location: city,
          category: "Hairdressers",
          limit: 15,
        },
        {
          source: "google_places",
          location: city,
          category: "Plumbers",
          limit: 10,
        },
        {
          source: "google_places",
          location: city,
          category: "Restaurants",
          limit: 15,
        },
        {
          source: "google_places",
          location: city,
          category: "Cafes",
          limit: 10,
        },
        {
          source: "google_places",
          location: city,
          category: "Personal Trainers",
          limit: 8,
        },
      ]),
    ];

    for (let i = 0; i < imports.length; i++) {
      const importItem = imports[i];

      try {
        setResults((prev) => [
          ...prev,
          {
            type: "info",
            message: `Importing ${importItem.category} in ${importItem.location}...`,
          },
        ]);

        const response = await fetch("/api/import/businesses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(importItem),
        });

        const result = await response.json();

        if (response.ok) {
          setResults((prev) => [
            ...prev,
            {
              type: "success",
              message: `✓ ${importItem.location} ${importItem.category}: ${result.imported} imported`,
              imported: result.imported,
            },
          ]);
        } else {
          setResults((prev) => [
            ...prev,
            {
              type: "error",
              message: `✗ ${importItem.location} ${importItem.category}: ${result.error}`,
            },
          ]);
        }

        // Small delay between requests to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (error) {
        setResults((prev) => [
          ...prev,
          {
            type: "error",
            message: `✗ ${importItem.location} ${importItem.category}: Network error`,
          },
        ]);
      }
    }

    setLoading(false);
  };

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <Database className="text-blue-600 mr-3" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Business Database Populator
                </h1>
                <p className="text-gray-600">
                  Import businesses from external APIs to populate the directory
                </p>
              </div>
            </div>

            {/* Growth Strategy CTA */}
            <div className="bg-linear-to-r from-purple-600 to-blue-600 rounded-lg p-6 mb-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center">
                    <TrendingUp className="mr-2" size={24} />
                    Smart Growth Strategy Available
                  </h3>
                  <p className="text-purple-100 mb-3">
                    Get data-driven recommendations and automated scaling to
                    millions of businesses
                  </p>
                  <div className="flex space-x-4">
                    <a
                      href="/admin/growth-strategy"
                      className="inline-flex items-center bg-white text-purple-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                    >
                      <BarChart3 className="mr-2" size={18} />
                      Growth Strategy
                    </a>
                    <a
                      href="/admin/automation"
                      className="inline-flex items-center bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-400 transition-colors font-semibold"
                    >
                      <Clock className="mr-2" size={18} />
                      Automation Dashboard
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="text-orange-600 mr-2" size={20} />
                <span className="text-orange-800 font-medium">Admin Only:</span>
              </div>
              <p className="text-orange-700 text-sm mt-1">
                This tool imports business listings from public APIs. All
                imported businesses will be marked as "unclaimed" and business
                owners can claim them later.
              </p>
            </div>
          </div>

          {/* Manual CSV/JSON Import - NEW SECTION */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border-4 border-green-400">
            <div className="flex items-center mb-4">
              <Upload className="text-green-600 mr-3" size={28} />
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  ⚡ Quick Manual Import (CSV/JSON)
                </h2>
                <p className="text-gray-600">
                  Paste Australian business data directly - fastest way to
                  start!
                </p>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-green-800 font-medium mb-2">📋 CSV Format:</p>
              <code className="text-xs text-green-700 block bg-white p-2 rounded-sm">
                business_name,city,service_type,phone,email
                <br />
                Sarah's Hair Studio,Sydney,Hairdresser,0412345678,sarah@hair.com
                <br />
                Joe's Plumbing,Melbourne,Plumber,0423456789,joe@plumbing.com
              </code>
            </div>

            <textarea
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="Paste your CSV data here (or JSON array)&#10;&#10;Example CSV:&#10;business_name,city,service_type,phone,email&#10;Sarah's Hair Studio,Sydney,Hairdresser,0412345678,sarah@hair.com&#10;Joe's Plumbing,Melbourne,Plumber,0423456789,joe@plumbing.com"
              className="w-full h-48 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 font-mono text-sm"
            />

            <div className="flex gap-4 mt-4">
              <button
                onClick={handleManualImport}
                disabled={loading || !manualInput.trim()}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center font-bold"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={20} />
                ) : (
                  <Upload className="mr-2" size={20} />
                )}
                Import Now!
              </button>

              <button
                onClick={handleTestDataImport}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center font-bold"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={20} />
                ) : (
                  <FileText className="mr-2" size={20} />
                )}
                Quick Test
              </button>

              <button
                onClick={() =>
                  setManualInput(
                    "business_name,city,service_type,phone,email\nSarah's Hair Studio,Sydney,Hairdresser,0412345678,sarah@hair.com\nJoe's Plumbing,Melbourne,Plumber,0423456789,joe@plumbing.com\nFitness First PT,Brisbane,Personal Trainer,0434567890,fitness@first.com",
                  )
                }
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Load Sample Data
              </button>
            </div>
          </div>

          {/* API Import Settings - existing section */}
          {/* Import Settings */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Single Import Settings
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data Source
                </label>
                <select
                  value={importSettings.source}
                  onChange={(e) =>
                    setImportSettings({
                      ...importSettings,
                      source: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  <option value="google_places">Google Places API</option>
                  <option value="australian_business_register">
                    Australian Business Register
                  </option>
                  <option value="yelp">Yelp API</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City/Location
                </label>
                <select
                  value={importSettings.location}
                  onChange={(e) =>
                    setImportSettings({
                      ...importSettings,
                      location: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Category
                </label>
                <select
                  value={importSettings.category}
                  onChange={(e) =>
                    setImportSettings({
                      ...importSettings,
                      category: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Limit
                </label>
                <select
                  value={importSettings.limit}
                  onChange={(e) =>
                    setImportSettings({
                      ...importSettings,
                      limit: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  <option value={10}>10 businesses</option>
                  <option value={20}>20 businesses</option>
                  <option value={50}>50 businesses</option>
                  <option value={100}>100 businesses</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={handleImport}
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={20} />
                ) : (
                  <Download className="mr-2" size={20} />
                )}
                Import Single Category
              </button>

              <button
                onClick={handleBulkImport}
                disabled={loading}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={20} />
                ) : (
                  <Database className="mr-2" size={20} />
                )}
                Bulk Import (Popular Categories)
              </button>
            </div>
          </div>

          {/* Import Results */}
          {results.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Import Results
              </h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {results.map((result, index) => (
                  <div
                    key={index}
                    className={`flex items-center p-3 rounded-lg border ${
                      result.type === "success"
                        ? "bg-green-50 border-green-200 text-green-800"
                        : result.type === "error"
                          ? "bg-red-50 border-red-200 text-red-800"
                          : "bg-blue-50 border-blue-200 text-blue-800"
                    }`}
                  >
                    {result.type === "success" && (
                      <CheckCircle size={20} className="mr-3" />
                    )}
                    {result.type === "error" && (
                      <AlertTriangle size={20} className="mr-3" />
                    )}
                    {result.type === "info" && (
                      <Loader size={20} className="mr-3 animate-spin" />
                    )}

                    <span className="flex-1">{result.message}</span>

                    {result.imported !== undefined && (
                      <span className="font-bold ml-4">
                        {result.imported} imported
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {!loading && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong>Next steps:</strong> Imported businesses are marked
                    as "unclaimed". Business owners can now visit their pages
                    and claim them by verifying ownership.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Instructions */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3">
              How This Works
            </h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p>
                • <strong>Google Places API:</strong> Fetches real business data
                with photos, ratings, and contact info
              </p>
              <p>
                • <strong>Australian Business Register:</strong> Gets official
                business names and ABN numbers
              </p>
              <p>
                • <strong>Auto-generated content:</strong> Creates professional
                descriptions for each business
              </p>
              <p>
                • <strong>Claim system:</strong> Business owners can claim their
                listings to edit and add premium features
              </p>
              <p>
                • <strong>No duplicates:</strong> System prevents importing the
                same business twice
              </p>
            </div>
          </div>

          {/* Stats Preview */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">5</div>
              <div className="text-sm text-gray-600">Major Cities</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">15+</div>
              <div className="text-sm text-gray-600">Categories</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-green-600">1000+</div>
              <div className="text-sm text-gray-600">Est. Businesses</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">100%</div>
              <div className="text-sm text-gray-600">Free to Claim</div>
            </div>
          </div>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
