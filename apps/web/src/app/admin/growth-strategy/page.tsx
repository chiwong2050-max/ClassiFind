// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  TrendingUp,
  Target,
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Calendar,
  Users,
  Building,
} from "lucide-react";

export default function GrowthStrategyPage() {
  const [currentStats, setCurrentStats] = useState({
    totalBusinesses: 0,
    dailyLimit: 50,
    currentPhase: "Bootstrap",
    monthlyTarget: 1500,
  });

  const [importLogs, setImportLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Get current business count
      const businessRes = await fetch("/api/admin/businesses");
      const businessData = await businessRes.json();

      // Get recent import logs
      const logsRes = await fetch("/api/admin/import-logs");
      const logsData = await logsRes.json();

      setCurrentStats({
        totalBusinesses: businessData.total || 0,
        dailyLimit: calculateDailyLimit(businessData.total || 0),
        currentPhase: calculatePhase(businessData.total || 0),
        monthlyTarget: calculateMonthlyTarget(businessData.total || 0),
      });

      setImportLogs(logsData.logs || []);
    } catch (error) {
      console.error("Failed to load stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateDailyLimit = (total) => {
    if (total < 1000) return 50;
    if (total < 10000) return 150;
    if (total < 100000) return 300;
    return 500;
  };

  const calculatePhase = (total) => {
    if (total < 1000) return "Bootstrap";
    if (total < 10000) return "Growth";
    if (total < 100000) return "Scale";
    return "Mature";
  };

  const calculateMonthlyTarget = (total) => {
    const dailyLimit = calculateDailyLimit(total);
    return dailyLimit * 30;
  };

  const startDailyImport = async (category, city) => {
    try {
      const response = await fetch("/api/import/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret_key: process.env.DAILY_IMPORT_SECRET || "demo_secret",
          focus_category: category,
          focus_city: city,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Import completed: ${result.stats.successful} businesses added`);
        loadStats(); // Refresh stats
      } else {
        alert("Import failed");
      }
    } catch (error) {
      console.error("Import failed:", error);
      alert("Import failed");
    }
  };

  const growthPhases = [
    {
      name: "Bootstrap",
      range: "0 - 1,000",
      dailyTarget: 50,
      focus: "Quality over quantity",
      strategy: "Hand-pick high-value businesses in major cities",
      risk: "Low",
      color: "green",
    },
    {
      name: "Growth",
      range: "1,000 - 10,000",
      dailyTarget: 150,
      focus: "Category expansion",
      strategy: "Cover all major categories in top 10 cities",
      risk: "Low-Medium",
      color: "blue",
    },
    {
      name: "Scale",
      range: "10,000 - 100,000",
      dailyTarget: 300,
      focus: "Geographic coverage",
      strategy: "Expand to all Australian cities and towns",
      risk: "Medium",
      color: "yellow",
    },
    {
      name: "Mature",
      range: "100,000+",
      dailyTarget: 500,
      focus: "Market dominance",
      strategy: "Complete coverage + international expansion",
      risk: "Medium-High",
      color: "purple",
    },
  ];

  const priorityCategories = [
    {
      name: "restaurant",
      demand: "High",
      competition: "High",
      value: "Medium",
    },
    {
      name: "hairdresser",
      demand: "High",
      competition: "Medium",
      value: "High",
    },
    { name: "dentist", demand: "Medium", competition: "Low", value: "High" },
    { name: "mechanic", demand: "High", competition: "Medium", value: "High" },
    { name: "plumber", demand: "High", competition: "Low", value: "Very High" },
    {
      name: "electrician",
      demand: "High",
      competition: "Low",
      value: "Very High",
    },
    {
      name: "lawyer",
      demand: "Medium",
      competition: "Low",
      value: "Very High",
    },
    {
      name: "accountant",
      demand: "High",
      competition: "Medium",
      value: "High",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading growth strategy...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Growth Strategy Dashboard
          </h1>
          <p className="text-gray-600">
            Smart automation to scale to millions of businesses without looking
            spammy
          </p>
        </div>

        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Businesses</p>
                <p className="text-3xl font-bold text-gray-900">
                  {currentStats.totalBusinesses.toLocaleString()}
                </p>
              </div>
              <Building className="text-blue-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Daily Limit</p>
                <p className="text-3xl font-bold text-green-600">
                  {currentStats.dailyLimit}
                </p>
              </div>
              <Target className="text-green-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Current Phase</p>
                <p className="text-xl font-bold text-purple-600">
                  {currentStats.currentPhase}
                </p>
              </div>
              <TrendingUp className="text-purple-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Monthly Target</p>
                <p className="text-3xl font-bold text-orange-600">
                  {currentStats.monthlyTarget.toLocaleString()}
                </p>
              </div>
              <Calendar className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Growth Phases */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Growth Phases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {growthPhases.map((phase) => (
              <div
                key={phase.name}
                className={`bg-white rounded-xl shadow-lg p-6 border-2 ${
                  phase.name === currentStats.currentPhase
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200"
                }`}
              >
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {phase.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {phase.range} businesses
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Daily Target:</span>
                    <span className="font-medium">{phase.dailyTarget}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Focus:</span>
                    <span className="font-medium">{phase.focus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risk:</span>
                    <span
                      className={`font-medium ${
                        phase.risk === "Low"
                          ? "text-green-600"
                          : phase.risk.includes("Medium")
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    >
                      {phase.risk}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-4">{phase.strategy}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Anti-Spam Strategy */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Shield className="mr-3 text-green-600" />
            Anti-Spam Quality Controls
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Quality Filters</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Minimum business name length</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Valid contact information</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>No test/temporary businesses</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Duplicate detection</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Rate Limiting</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Clock className="text-blue-500 mr-2" size={16} />
                  <span>100ms delay between imports</span>
                </div>
                <div className="flex items-center">
                  <Clock className="text-blue-500 mr-2" size={16} />
                  <span>Adaptive daily limits</span>
                </div>
                <div className="flex items-center">
                  <Clock className="text-blue-500 mr-2" size={16} />
                  <span>Focus on one category/city per day</span>
                </div>
                <div className="flex items-center">
                  <Clock className="text-blue-500 mr-2" size={16} />
                  <span>Respect API quotas</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Business Value</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <TrendingUp className="text-purple-500 mr-2" size={16} />
                  <span>Prioritize high-demand categories</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="text-purple-500 mr-2" size={16} />
                  <span>Focus on major cities first</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="text-purple-500 mr-2" size={16} />
                  <span>Easy business claiming process</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="text-purple-500 mr-2" size={16} />
                  <span>Professional page templates</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Priority Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Category Priority Matrix
            </h2>
            <div className="space-y-4">
              {priorityCategories.map((category) => (
                <div
                  key={category.name}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <h3 className="font-medium capitalize">{category.name}</h3>
                    <div className="flex space-x-4 text-xs text-gray-600 mt-1">
                      <span>Demand: {category.demand}</span>
                      <span>Competition: {category.competition}</span>
                      <span>Value: {category.value}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => startDailyImport(category.name, "Sydney")}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                  >
                    Import 50
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Import Activity
            </h2>
            {importLogs.length > 0 ? (
              <div className="space-y-3">
                {importLogs.slice(0, 8).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">
                        {log.businesses_imported} businesses
                      </div>
                      <div className="text-xs text-gray-600">
                        {log.category_focus} in {log.city_focus}
                      </div>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      {new Date(log.import_date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
                <p>No import activity yet</p>
                <p className="text-sm">
                  Start your first import to see logs here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl shadow-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => startDailyImport("restaurant", "Sydney")}
              className="bg-white/20 backdrop-blur-xs rounded-lg p-4 hover:bg-white/30 transition-colors"
            >
              <div className="text-sm font-medium">Import Restaurants</div>
              <div className="text-xs opacity-80">Sydney focus</div>
            </button>
            <button
              onClick={() => startDailyImport("hairdresser", "Melbourne")}
              className="bg-white/20 backdrop-blur-xs rounded-lg p-4 hover:bg-white/30 transition-colors"
            >
              <div className="text-sm font-medium">Import Hairdressers</div>
              <div className="text-xs opacity-80">Melbourne focus</div>
            </button>
            <button
              onClick={() => startDailyImport("dentist", "Brisbane")}
              className="bg-white/20 backdrop-blur-xs rounded-lg p-4 hover:bg-white/30 transition-colors"
            >
              <div className="text-sm font-medium">Import Dentists</div>
              <div className="text-xs opacity-80">Brisbane focus</div>
            </button>
            <button
              onClick={() => window.open("/admin", "_blank")}
              className="bg-white/20 backdrop-blur-xs rounded-lg p-4 hover:bg-white/30 transition-colors"
            >
              <div className="text-sm font-medium">Admin Panel</div>
              <div className="text-xs opacity-80">Full controls</div>
            </button>
          </div>
        </div>

        {/* Strategy Notes */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <AlertTriangle
              className="text-yellow-600 mr-3 shrink-0 mt-1"
              size={20}
            />
            <div>
              <h3 className="font-semibold text-yellow-800 mb-2">
                Smart Growth Strategy
              </h3>
              <div className="text-sm text-yellow-700 space-y-2">
                <p>
                  <strong>Million businesses?</strong> Yes, but GRADUALLY. We
                  start at 50/day and scale intelligently.
                </p>
                <p>
                  <strong>Quality over quantity:</strong> Focus on valuable
                  businesses that customers actually search for.
                </p>
                <p>
                  <strong>Geographic expansion:</strong> Master major cities
                  before moving to smaller towns.
                </p>
                <p>
                  <strong>Category strategy:</strong> Essential services
                  (plumbers, dentists) before saturated ones (restaurants).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
