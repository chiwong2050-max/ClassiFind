// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Play,
  Pause,
  Settings,
  BarChart3,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Database,
  Zap,
  Globe,
  TrendingUp,
} from "lucide-react";
import AdminAuthGuard from "@/components/AdminAuthGuard";

export default function AutomationDashboard() {
  const [automationSettings, setAutomationSettings] = useState({
    enabled: false,
    dailyLimit: 50,
    categories: [],
    cities: [],
    schedule: "daily",
    lastRun: null,
  });
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({
    totalBusinesses: 0,
    todayImports: 0,
    weekImports: 0,
    successRate: 0,
  });

  const availableCategories = [
    "Restaurants",
    "Cafes",
    "Hairdressers",
    "Beauty Salons",
    "Gyms",
    "Dentists",
    "Doctors",
    "Veterinarians",
    "Mechanics",
    "Plumbers",
    "Electricians",
    "Real Estate",
    "Photographers",
    "Personal Trainers",
  ];

  const availableCities = [
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Newcastle",
    "Canberra",
    "Sunshine Coast",
    "Wollongong",
  ];

  useEffect(() => {
    loadAutomationSettings();
    loadImportLogs();
    loadStats();
  }, []);

  const loadAutomationSettings = async () => {
    try {
      // Load settings from localStorage or API
      const savedSettings = localStorage.getItem("automation_settings");
      if (savedSettings) {
        setAutomationSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error("Failed to load automation settings:", error);
    }
  };

  const loadImportLogs = async () => {
    try {
      const response = await fetch("/api/admin/import-logs");
      const data = await response.json();
      setLogs(data.logs || []);
    } catch (error) {
      console.error("Failed to load import logs:", error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch("/api/admin/businesses?stats=true");
      const data = await response.json();
      setStats(data.stats || {});
    } catch (error) {
      console.error("Failed to load stats:", error);
    }
  };

  const saveAutomationSettings = async () => {
    try {
      localStorage.setItem(
        "automation_settings",
        JSON.stringify(automationSettings),
      );

      // Here you could also save to database via API
      // const response = await fetch('/api/admin/automation-settings', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(automationSettings)
      // });
    } catch (error) {
      console.error("Failed to save automation settings:", error);
    }
  };

  const toggleAutomation = async () => {
    setLoading(true);
    try {
      const newSettings = {
        ...automationSettings,
        enabled: !automationSettings.enabled,
      };
      setAutomationSettings(newSettings);
      await saveAutomationSettings();

      if (newSettings.enabled) {
        // Trigger first automated run
        await runAutomatedImport();
      }
    } catch (error) {
      console.error("Failed to toggle automation:", error);
    } finally {
      setLoading(false);
    }
  };

  const runAutomatedImport = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/import/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret_key: "your-secret-key", // You'd set this as env var
          target_count: automationSettings.dailyLimit,
          focus_category: automationSettings.categories[0],
          focus_city: automationSettings.cities[0],
        }),
      });

      const result = await response.json();

      if (response.ok) {
        await loadImportLogs();
        await loadStats();

        // Update last run time
        setAutomationSettings((prev) => ({
          ...prev,
          lastRun: new Date().toISOString(),
        }));
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("Automated import failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = (key, value) => {
    setAutomationSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleCategory = (category) => {
    const current = automationSettings.categories;
    const updated = current.includes(category)
      ? current.filter((c) => c !== category)
      : [...current, category];
    updateSetting("categories", updated);
  };

  const toggleCity = (city) => {
    const current = automationSettings.cities;
    const updated = current.includes(city)
      ? current.filter((c) => c !== city)
      : [...current, city];
    updateSetting("cities", updated);
  };

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Zap className="text-purple-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Import Automation Dashboard
                  </h1>
                  <p className="text-gray-600">
                    Automated business imports with smart controls
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div
                  className={`px-4 py-2 rounded-lg font-medium ${
                    automationSettings.enabled
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {automationSettings.enabled ? "ACTIVE" : "PAUSED"}
                </div>

                <button
                  onClick={toggleAutomation}
                  disabled={loading}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center ${
                    automationSettings.enabled
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {automationSettings.enabled ? (
                    <>
                      <Pause className="mr-2" size={18} />
                      Pause Automation
                    </>
                  ) : (
                    <>
                      <Play className="mr-2" size={18} />
                      Start Automation
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.totalBusinesses?.toLocaleString() || "0"}
                  </div>
                  <div className="text-sm text-gray-600">Total Businesses</div>
                </div>
                <Database className="text-blue-600" size={24} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {stats.todayImports || "0"}
                  </div>
                  <div className="text-sm text-gray-600">Today's Imports</div>
                </div>
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {stats.weekImports || "0"}
                  </div>
                  <div className="text-sm text-gray-600">This Week</div>
                </div>
                <Calendar className="text-purple-600" size={24} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-600">
                    {stats.successRate || "0"}%
                  </div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
                <BarChart3 className="text-orange-600" size={24} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Automation Settings */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Settings className="mr-3 text-blue-600" size={24} />
                Automation Settings
              </h2>

              <div className="space-y-6">
                {/* Schedule */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Import Schedule
                  </label>
                  <select
                    value={automationSettings.schedule}
                    onChange={(e) => updateSetting("schedule", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="hourly">Every Hour</option>
                    <option value="daily">Daily (Recommended)</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>

                {/* Daily Limit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Daily Import Limit
                  </label>
                  <input
                    type="number"
                    value={automationSettings.dailyLimit}
                    onChange={(e) =>
                      updateSetting("dailyLimit", parseInt(e.target.value))
                    }
                    min="10"
                    max="500"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Recommended: 50-100 businesses per day for sustainable
                    growth
                  </p>
                </div>

                {/* Categories */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Focus Categories ({automationSettings.categories.length}{" "}
                    selected)
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                    {availableCategories.map((category) => (
                      <label key={category} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={automationSettings.categories.includes(
                            category,
                          )}
                          onChange={() => toggleCategory(category)}
                          className="mr-2"
                        />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Cities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Focus Cities ({automationSettings.cities.length} selected)
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                    {availableCities.map((city) => (
                      <label key={city} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={automationSettings.cities.includes(city)}
                          onChange={() => toggleCity(city)}
                          className="mr-2"
                        />
                        <span className="text-sm">{city}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={saveAutomationSettings}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Save Settings
                  </button>

                  <button
                    onClick={runAutomatedImport}
                    disabled={loading}
                    className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                  >
                    {loading ? "Running..." : "Test Run Now"}
                  </button>
                </div>
              </div>
            </div>

            {/* Import Logs */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Clock className="mr-3 text-green-600" size={24} />
                Recent Import Activity
              </h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {logs.length > 0 ? (
                  logs.map((log, index) => (
                    <div
                      key={index}
                      className="flex items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <CheckCircle className="text-green-600 mr-3" size={16} />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">
                          {log.businesses_imported} businesses imported
                        </div>
                        <div className="text-xs text-gray-600">
                          {log.category_focus} in {log.city_focus} •{" "}
                          {log.import_date}
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {log.total_successful}/{log.total_attempted}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Globe size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No import activity yet</p>
                    <p className="text-sm">Start automation to see logs here</p>
                  </div>
                )}
              </div>

              {automationSettings.lastRun && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Last automated run:{" "}
                    {new Date(automationSettings.lastRun).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-4">
              🚀 Automation Setup Instructions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-bold text-blue-800 mb-2">
                  Option 1: External Cron Service
                </h4>
                <div className="bg-white rounded-sm p-3 font-mono text-xs border">
                  POST {process.env.APP_URL || "https://your-domain.com"}
                  /api/import/daily
                  <br />
                  Content-Type: application/json
                  <br />
                  <br />
                  {`{
  "secret_key": "your-secret-key",
  "target_count": ${automationSettings.dailyLimit}
}`}
                </div>
                <div className="flex space-x-2 mt-3">
                  <a
                    href="/admin/cron-setup"
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-sm text-center hover:bg-blue-700 transition-colors font-medium"
                  >
                    📋 Setup Guide
                  </a>
                  <p className="flex-1 text-blue-700 text-xs pt-2">
                    Use services like cron-job.org for automated scheduling
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-blue-800 mb-2">
                  Option 2: Deployment Platform
                </h4>
                <ul className="text-blue-700 space-y-1">
                  <li>
                    • <strong>Vercel:</strong> Add vercel.json with cron
                    configuration
                  </li>
                  <li>
                    • <strong>Netlify:</strong> Use scheduled functions
                  </li>
                  <li>
                    • <strong>Railway:</strong> Add cron service
                  </li>
                  <li>
                    • <strong>AWS:</strong> CloudWatch Events + Lambda
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle
                  className="text-yellow-600 mr-2 shrink-0 mt-0.5"
                  size={16}
                />
                <div className="text-yellow-800 text-sm">
                  <strong>Important:</strong> Set{" "}
                  <code>DAILY_IMPORT_SECRET</code> environment variable for
                  security. The automation prevents duplicates automatically and
                  respects Google API rate limits.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
