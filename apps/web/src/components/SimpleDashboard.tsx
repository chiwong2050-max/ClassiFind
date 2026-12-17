// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  MapPin,
  Search,
  Share2,
  Users,
  Eye,
  MessageCircle,
  Star,
} from "lucide-react";

export default function SimpleDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Get basic stats from existing APIs
      const [categoriesResponse] = await Promise.all([
        fetch("/api/categories/stats"),
      ]);

      const categoriesData = await categoriesResponse.json();

      // Mock additional analytics data (in real app, you'd have dedicated analytics endpoints)
      const mockData = {
        total_listings:
          categoriesData.categories?.reduce(
            (sum, cat) => sum + cat.listing_count,
            0,
          ) || 0,
        total_views: Math.floor(Math.random() * 50000) + 25000,
        total_searches: Math.floor(Math.random() * 10000) + 5000,
        total_shares: Math.floor(Math.random() * 2000) + 1000,
        total_referrals: Math.floor(Math.random() * 500) + 200,

        // Listings by city (mock data)
        cities_data: [
          { city: "Sydney", listings: Math.floor(Math.random() * 200) + 150 },
          {
            city: "Melbourne",
            listings: Math.floor(Math.random() * 180) + 120,
          },
          { city: "Brisbane", listings: Math.floor(Math.random() * 120) + 80 },
          { city: "Perth", listings: Math.floor(Math.random() * 100) + 60 },
          { city: "Adelaide", listings: Math.floor(Math.random() * 80) + 40 },
          { city: "Gold Coast", listings: Math.floor(Math.random() * 60) + 30 },
        ],

        // Categories data from API
        categories_data:
          categoriesData.categories?.map((cat) => ({
            category: cat.name,
            listings: cat.listing_count,
            color: getColorForCategory(cat.name),
          })) || [],

        // Recent activity (mock)
        recent_activity: [
          {
            type: "listing_posted",
            message: "New iPhone listed in Sydney",
            time: "2 min ago",
          },
          {
            type: "ai_search",
            message: "AI search: 'cheap bikes brisbane'",
            time: "5 min ago",
          },
          {
            type: "share",
            message: "Listing shared on Facebook",
            time: "8 min ago",
          },
          {
            type: "referral",
            message: "New user joined via referral",
            time: "12 min ago",
          },
          {
            type: "blog_view",
            message: "Blog post viewed: Car buying tips",
            time: "15 min ago",
          },
        ],
      };

      setStats(mockData);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getColorForCategory = (category) => {
    const colors = {
      Jobs: "#3B82F6",
      "Cars & Vehicles": "#10B981",
      "Real Estate": "#8B5CF6",
      Electronics: "#F59E0B",
      "Home & Garden": "#EF4444",
      Fashion: "#EC4899",
      Services: "#06B6D4",
      "Sports & Leisure": "#84CC16",
      Pets: "#F97316",
    };
    return colors[category] || "#6B7280";
  };

  const pieColors = [
    "#3B82F6",
    "#10B981",
    "#8B5CF6",
    "#F59E0B",
    "#EF4444",
    "#EC4899",
    "#06B6D4",
    "#84CC16",
  ];

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-gray-200 h-32 rounded-lg"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="bg-gray-200 h-64 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          ClassiFind Analytics
        </h1>
        <p className="text-gray-600">
          Overview of platform growth and user engagement
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Listings</p>
              <p className="text-2xl font-bold text-blue-600">
                {stats?.total_listings || 0}
              </p>
            </div>
            <TrendingUp className="text-blue-500" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Page Views</p>
              <p className="text-2xl font-bold text-green-600">
                {stats?.total_views?.toLocaleString() || 0}
              </p>
            </div>
            <Eye className="text-green-500" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">AI Searches</p>
              <p className="text-2xl font-bold text-purple-600">
                {stats?.total_searches?.toLocaleString() || 0}
              </p>
            </div>
            <Search className="text-purple-500" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Social Shares</p>
              <p className="text-2xl font-bold text-orange-600">
                {stats?.total_shares?.toLocaleString() || 0}
              </p>
            </div>
            <Share2 className="text-orange-500" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Referrals</p>
              <p className="text-2xl font-bold text-pink-600">
                {stats?.total_referrals || 0}
              </p>
            </div>
            <Users className="text-pink-500" size={32} />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Listings by City */}
        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <MapPin className="mr-2 text-blue-600" size={20} />
            Listings by City
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats?.cities_data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="listings" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Categories Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <TrendingUp className="mr-2 text-purple-600" size={20} />
            Categories Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats?.categories_data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                dataKey="listings"
                nameKey="category"
              >
                {stats?.categories_data?.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color || pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
            {stats?.categories_data?.map((cat, index) => (
              <div key={index} className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{
                    backgroundColor:
                      cat.color || pieColors[index % pieColors.length],
                  }}
                ></div>
                <span className="truncate">
                  {cat.category} ({cat.listings})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <MessageCircle className="mr-2 text-green-600" size={20} />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {stats?.recent_activity?.map((activity, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === "listing_posted"
                    ? "bg-blue-100 text-blue-600"
                    : activity.type === "ai_search"
                      ? "bg-purple-100 text-purple-600"
                      : activity.type === "share"
                        ? "bg-orange-100 text-orange-600"
                        : activity.type === "referral"
                          ? "bg-pink-100 text-pink-600"
                          : "bg-green-100 text-green-600"
                }`}
              >
                {activity.type === "listing_posted" ? (
                  <TrendingUp size={16} />
                ) : activity.type === "ai_search" ? (
                  <Search size={16} />
                ) : activity.type === "share" ? (
                  <Share2 size={16} />
                ) : activity.type === "referral" ? (
                  <Users size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Growth Features Summary */}
      <div className="mt-8 bg-linear-to-r from-blue-600 to-purple-600 p-8 rounded-xl text-white">
        <h3 className="text-2xl font-bold mb-4">🚀 Growth Features Active</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">
              {stats?.total_searches?.toLocaleString()}
            </div>
            <div className="text-sm opacity-90">AI-Powered Searches</div>
            <div className="text-xs opacity-75">
              Natural language understanding
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">
              {stats?.total_shares?.toLocaleString()}
            </div>
            <div className="text-sm opacity-90">Social Shares</div>
            <div className="text-xs opacity-75">
              Auto-tweets to @ClassiFindAU
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">
              {stats?.total_referrals}
            </div>
            <div className="text-sm opacity-90">Referral Completions</div>
            <div className="text-xs opacity-75">Featured badge rewards</div>
          </div>
        </div>
      </div>
    </div>
  );
}
