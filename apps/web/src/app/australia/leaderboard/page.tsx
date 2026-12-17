// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Globe,
  Trophy,
  TrendingUp,
  Eye,
  Crown,
  Medal,
  Award,
} from "lucide-react";

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState("all-time");
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, [timeframe]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/leaderboard?timeframe=${timeframe}&limit=20`,
      );
      const data = await response.json();
      setBusinesses(data.businesses || []);
    } catch (error) {
      console.error("Failed to load leaderboard:", error);
    }
    setLoading(false);
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown className="text-yellow-500" size={28} />;
    if (rank === 2) return <Medal className="text-gray-400" size={24} />;
    if (rank === 3) return <Award className="text-orange-600" size={24} />;
    return <span className="text-2xl font-bold text-gray-400">#{rank}</span>;
  };

  const getRankBadge = (rank) => {
    if (rank === 1)
      return "bg-gradient-to-r from-yellow-400 to-orange-500 text-white";
    if (rank === 2)
      return "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800";
    if (rank === 3)
      return "bg-gradient-to-r from-orange-400 to-red-500 text-white";
    return "bg-white";
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <a href="/australia" className="flex items-center">
              <Globe className="text-blue-600 mr-3" size={28} />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">Business Leaderboard</p>
              </div>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full mb-6 shadow-2xl">
            <Trophy className="text-white" size={40} />
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            🏆 Top Businesses Leaderboard
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            These are the most viewed businesses on ClassiFind. Could you be
            next?
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full shadow-lg p-2 flex gap-2">
            <button
              onClick={() => setTimeframe("all-time")}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                timeframe === "all-time"
                  ? "bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All Time
            </button>
            <button
              onClick={() => setTimeframe("month")}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                timeframe === "month"
                  ? "bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              This Month
            </button>
            <button
              onClick={() => setTimeframe("week")}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                timeframe === "week"
                  ? "bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              This Week
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading leaderboard...</p>
          </div>
        )}

        {/* Leaderboard */}
        {!loading && businesses.length > 0 && (
          <div className="space-y-4">
            {businesses.map((business, index) => (
              <a
                key={business.id}
                href={`/australia/${business.slug}`}
                className={`block ${getRankBadge(business.rank)} rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all transform hover:scale-[1.02] ${
                  business.rank <= 3 ? "border-4" : "border-2"
                } ${
                  business.rank === 1
                    ? "border-yellow-400"
                    : business.rank === 2
                      ? "border-gray-400"
                      : business.rank === 3
                        ? "border-orange-400"
                        : "border-gray-200"
                }`}
              >
                <div className="flex items-center gap-6">
                  {/* Rank Badge */}
                  <div className="shrink-0 w-16 text-center">
                    {getRankIcon(business.rank)}
                  </div>

                  {/* Business Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3
                        className={`text-xl font-bold truncate ${
                          business.rank <= 3 ? "" : "text-gray-900"
                        }`}
                      >
                        {business.business_name}
                      </h3>
                      {business.verified && (
                        <span className="text-blue-500 text-xl">✓</span>
                      )}
                    </div>
                    <div
                      className={`text-sm ${business.rank <= 3 ? "opacity-90" : "text-gray-600"}`}
                    >
                      <span>{business.service_type}</span>
                      <span className="mx-2">•</span>
                      <span>
                        {business.city}, {business.country}
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="shrink-0 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <Eye
                        className={business.rank <= 3 ? "" : "text-purple-600"}
                        size={20}
                      />
                      <span
                        className={`text-2xl font-bold ${business.rank <= 3 ? "" : "text-purple-600"}`}
                      >
                        {business.total_views?.toLocaleString()}
                      </span>
                    </div>
                    <div
                      className={`text-sm ${business.rank <= 3 ? "opacity-90" : "text-gray-600"}`}
                    >
                      total views
                    </div>
                  </div>
                </div>

                {/* Top 3 Extra Info */}
                {business.rank <= 3 && (
                  <div className="mt-4 pt-4 border-t border-white/30 flex items-center justify-between">
                    <span className="text-sm opacity-90">
                      🎉 Featured in Top 3!
                    </span>
                    <span className="text-sm font-medium opacity-90">
                      Click to view profile →
                    </span>
                  </div>
                )}
              </a>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && businesses.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <Trophy className="text-gray-300 mx-auto mb-4" size={64} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No businesses yet!
            </h3>
            <p className="text-gray-600 mb-6">
              Be the first to claim your business and top the leaderboard
            </p>
            <a
              href="/australia/claim"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-bold"
            >
              Claim Your Business
            </a>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Want to See Your Business Here?
          </h3>
          <p className="text-xl mb-6 text-purple-100">
            Claim your free business homepage and start climbing the
            leaderboard!
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/australia/claim"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-bold text-lg"
            >
              Claim Your Business
            </a>
            <a
              href="/australia"
              className="bg-purple-700 text-white px-8 py-4 rounded-lg hover:bg-purple-800 transition-colors font-bold text-lg"
            >
              Browse Businesses
            </a>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="mr-3 text-green-600" size={28} />
            How to Climb the Leaderboard
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-2">
                📱 Share Everywhere
              </h4>
              <p className="text-gray-600 text-sm">
                Post your page on Instagram, Facebook, WhatsApp, and TikTok
                weekly
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">
                ✉️ Email Signature
              </h4>
              <p className="text-gray-600 text-sm">
                Add your URL to your email signature for passive traffic
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">🔗 Instagram Bio</h4>
              <p className="text-gray-600 text-sm">
                Put your ClassiFind URL in your Instagram bio link
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">
                📢 Tell Customers
              </h4>
              <p className="text-gray-600 text-sm">
                Mention your page to customers and print it on receipts
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
