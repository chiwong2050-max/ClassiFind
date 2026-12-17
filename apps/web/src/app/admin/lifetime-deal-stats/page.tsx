// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Crown,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  Check,
} from "lucide-react";

export default function LifetimeDealStatsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    // Refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/lifetime-deal/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">
          Loading lifetime deal stats...
        </div>
      </div>
    );
  }

  const projectedRevenue = stats?.stats.activeDeals * 27;
  const conversionRate =
    stats?.stats.totalDeals > 0
      ? ((stats.stats.activeDeals / stats.stats.totalDeals) * 100).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Crown size={32} className="text-yellow-500 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">
              Lifetime Deal Dashboard
            </h1>
          </div>
          <p className="text-gray-600">
            Real-time tracking of $27 lifetime deal performance
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Active Deals
                </p>
                <p className="text-3xl font-bold text-green-600">
                  {stats?.stats.activeDeals || 0}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Check size={24} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Revenue
                </p>
                <p className="text-3xl font-bold text-blue-600">
                  ${stats?.stats.totalRevenue?.toFixed(2) || "0.00"}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <DollarSign size={24} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Conversion Rate
                </p>
                <p className="text-3xl font-bold text-purple-600">
                  {conversionRate}%
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <TrendingUp size={24} className="text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-orange-600">
                  {stats?.stats.pendingDeals || 0}
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock size={24} className="text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Projection */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Revenue Projection
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Current Revenue:</span>
                <span className="font-semibold text-green-600">
                  ${stats?.stats.totalRevenue?.toFixed(2) || "0.00"}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">If 100 sales:</span>
                <span className="font-semibold text-blue-600">$2,700</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">If 500 sales:</span>
                <span className="font-semibold text-purple-600">$13,500</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">If 1,000 sales:</span>
                <span className="font-semibold text-red-600">$27,000</span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Progress to 1,000:</span>
                  <span className="font-bold text-gray-900">
                    {(((stats?.stats.activeDeals || 0) / 1000) * 100).toFixed(
                      1,
                    )}
                    %
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                  <div
                    className="bg-linear-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all"
                    style={{
                      width: `${Math.min(((stats?.stats.activeDeals || 0) / 1000) * 100, 100)}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Deal Performance */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Deal Performance
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Active Deals</span>
                  <span className="text-sm font-semibold text-green-600">
                    {stats?.stats.activeDeals || 0}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{
                      width: `${stats?.stats.totalDeals > 0 ? (stats.stats.activeDeals / stats.stats.totalDeals) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Pending</span>
                  <span className="text-sm font-semibold text-orange-600">
                    {stats?.stats.pendingDeals || 0}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-orange-500 h-2 rounded-full"
                    style={{
                      width: `${stats?.stats.totalDeals > 0 ? (stats.stats.pendingDeals / stats.stats.totalDeals) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">
                  Average Deal Value:
                </p>
                <p className="text-2xl font-bold text-blue-600">$27.00</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Conversion Rate:</p>
                <p className="text-2xl font-bold text-purple-600">
                  {conversionRate}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Purchases */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">
              Recent Purchases
            </h3>
            <p className="text-gray-600">Latest lifetime deal purchases</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stats?.recentPurchases?.length > 0 ? (
                  stats.recentPurchases.map((purchase, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {purchase.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${purchase.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            purchase.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-orange-100 text-orange-800"
                          }`}
                        >
                          {purchase.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(purchase.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      No purchases yet. Share the lifetime deal to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 text-center">
          <div className="bg-blue-50 rounded-xl p-6 inline-block">
            <h4 className="text-lg font-bold text-blue-900 mb-2">
              🚀 Promote Your Lifetime Deal
            </h4>
            <p className="text-blue-700 mb-4">
              Share these links to drive more sales
            </p>
            <div className="space-x-4">
              <a
                href="/lifetime-deal"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Deal Page
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}/lifetime-deal`,
                  );
                  alert("Link copied to clipboard!");
                }}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Copy Deal Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
