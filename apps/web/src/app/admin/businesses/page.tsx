// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Star,
  TrendingUp,
  Users,
  DollarSign,
  AlertTriangle,
  ExternalLink,
  Loader2,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminBusinessesPage() {
  const { data: user, loading: userLoading } = useUser();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [stats, setStats] = useState({
    total: 0,
    claimed: 0,
    verified: 0,
    featured: 0,
    premium: 0,
  });

  useEffect(() => {
    if (!userLoading && user) {
      fetchBusinesses();
    }
  }, [user, userLoading]);

  const fetchBusinesses = async () => {
    try {
      const response = await fetch("/api/admin/businesses");
      const data = await response.json();

      if (data.businesses) {
        setBusinesses(data.businesses);
        calculateStats(data.businesses);
      }
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (businessList) => {
    setStats({
      total: businessList.length,
      claimed: businessList.filter((b) => b.claim_status === "claimed").length,
      verified: businessList.filter((b) => b.verified).length,
      featured: businessList.filter((b) => b.featured).length,
      premium: businessList.filter((b) => b.premium_until).length,
    });
  };

  const handleFeatureToggle = async (businessId, currentStatus) => {
    try {
      const response = await fetch(`/api/admin/businesses/${businessId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !currentStatus }),
      });

      if (response.ok) {
        fetchBusinesses();
      }
    } catch (error) {
      console.error("Error toggling feature:", error);
    }
  };

  const handleVerifyToggle = async (businessId, currentStatus) => {
    try {
      const response = await fetch(`/api/admin/businesses/${businessId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified: !currentStatus }),
      });

      if (response.ok) {
        fetchBusinesses();
      }
    } catch (error) {
      console.error("Error toggling verification:", error);
    }
  };

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.business_name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      business.slug?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "claimed" && business.claim_status === "claimed") ||
      (filterStatus === "unclaimed" && business.claim_status === "unclaimed") ||
      (filterStatus === "verified" && business.verified) ||
      (filterStatus === "featured" && business.featured) ||
      (filterStatus === "premium" && business.premium_until);

    return matchesSearch && matchesFilter;
  });

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  // Basic admin check (you should implement proper admin role checking)
  if (!user || user.email !== "admin@classifind.online") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="mx-auto text-red-600 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Access Denied
          </h2>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Business Management
              </h1>
              <p className="text-sm text-gray-600">
                Manage all business listings and providers
              </p>
            </div>
            <a
              href="/admin"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Admin Dashboard
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Businesses</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.total}
                </p>
              </div>
              <Users className="text-blue-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Claimed</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.claimed}
                </p>
              </div>
              <CheckCircle className="text-green-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Verified</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats.verified}
                </p>
              </div>
              <CheckCircle className="text-blue-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Featured</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats.featured}
                </p>
              </div>
              <Star className="text-yellow-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Premium</p>
                <p className="text-3xl font-bold text-purple-600">
                  {stats.premium}
                </p>
              </div>
              <TrendingUp className="text-purple-600" size={32} />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by business name, slug, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="text-gray-400" size={20} />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="claimed">Claimed</option>
                <option value="unclaimed">Unclaimed</option>
                <option value="verified">Verified</option>
                <option value="featured">Featured</option>
                <option value="premium">Premium</option>
              </select>
            </div>
          </div>
        </div>

        {/* Business List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Business
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBusinesses.map((business) => (
                <tr key={business.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={
                          business.profile_pic ||
                          "https://via.placeholder.com/40"
                        }
                        alt={business.business_name}
                        className="w-10 h-10 rounded-full object-cover mr-3"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {business.business_name}
                        </div>
                        <div className="text-sm text-gray-500">
                          /{business.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {business.city}, {business.country}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      {business.claim_status === "claimed" && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle size={12} className="mr-1" />
                          Claimed
                        </span>
                      )}
                      {business.verified && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <CheckCircle size={12} className="mr-1" />
                          Verified
                        </span>
                      )}
                      {business.featured && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          <Star size={12} className="mr-1" />
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Eye size={16} className="mr-1 text-gray-400" />
                      {business.view_count || 0}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <a
                        href={`/australia/${business.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800"
                        title="View Profile"
                      >
                        <ExternalLink size={18} />
                      </a>

                      <button
                        onClick={() =>
                          handleVerifyToggle(business.id, business.verified)
                        }
                        className={`p-1 rounded-sm ${
                          business.verified
                            ? "text-blue-600 hover:bg-blue-50"
                            : "text-gray-400 hover:bg-gray-100"
                        }`}
                        title={
                          business.verified ? "Remove Verification" : "Verify"
                        }
                      >
                        <CheckCircle size={18} />
                      </button>

                      <button
                        onClick={() =>
                          handleFeatureToggle(business.id, business.featured)
                        }
                        className={`p-1 rounded-sm ${
                          business.featured
                            ? "text-yellow-600 hover:bg-yellow-50"
                            : "text-gray-400 hover:bg-gray-100"
                        }`}
                        title={business.featured ? "Unfeature" : "Feature"}
                      >
                        <Star size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredBusinesses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No businesses found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
