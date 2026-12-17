// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle,
  Copy,
  ExternalLink,
  Zap,
  Globe,
  Clock,
  Shield,
} from "lucide-react";

export default function EasyAutomationSetup() {
  const [copied, setCopied] = useState(false);
  const [secretKey, setSecretKey] = useState("cf-auto-2024");
  const [appUrl, setAppUrl] = useState("");

  useEffect(() => {
    setAppUrl(window.location.origin);
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const testEndpoint = async () => {
    try {
      const response = await fetch("/api/import/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret_key: secretKey,
          target_count: 10,
        }),
      });
      const result = await response.json();

      if (response.ok) {
        alert(
          `✅ Test Success!\nImported: ${result.stats?.successful || 0} businesses\nSkipped duplicates: ${result.stats?.skipped_duplicates || 0}`,
        );
      } else {
        alert(`❌ Test Failed: ${result.error}`);
      }
    } catch (error) {
      alert("❌ Error: " + error.message);
    }
  };

  const cronJobSetup = `URL: ${appUrl}/api/import/daily
Method: POST
Headers: Content-Type: application/json
Body: {"secret_key": "${secretKey}", "target_count": 50}
Schedule: 0 9 * * * (Daily at 9 AM)`;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              <Zap size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Easy 5-Minute Automation Setup
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Automatically import 50 Australian businesses daily using the most
              popular free cron service.
              <br />
              <span className="font-semibold text-green-600">
                100% non-spammy, Google-safe approach.
              </span>
            </p>
          </div>
        </div>

        {/* Benefits Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-gray-100">
            <Shield className="text-green-600 mx-auto mb-2" size={24} />
            <div className="text-sm font-medium text-gray-900">100% Free</div>
            <div className="text-xs text-gray-600">Forever</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-gray-100">
            <Clock className="text-blue-600 mx-auto mb-2" size={24} />
            <div className="text-sm font-medium text-gray-900">5 Minutes</div>
            <div className="text-xs text-gray-600">Setup Time</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-gray-100">
            <Globe className="text-purple-600 mx-auto mb-2" size={24} />
            <div className="text-sm font-medium text-gray-900">50 Daily</div>
            <div className="text-xs text-gray-600">Businesses</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg border border-gray-100">
            <CheckCircle className="text-green-600 mx-auto mb-2" size={24} />
            <div className="text-sm font-medium text-gray-900">Anti-Spam</div>
            <div className="text-xs text-gray-600">Protected</div>
          </div>
        </div>

        {/* Step 1 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">
              1
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Set Your Secret Key
            </h2>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-4">
            <p className="text-gray-700 mb-4">
              Choose a secure secret key to protect your automation endpoint:
            </p>
            <input
              type="text"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-mono"
              placeholder="Enter your secret key"
            />
            <p className="text-sm text-gray-500 mt-2">
              💡 Use letters, numbers, and hyphens. Keep it secure!
            </p>
          </div>

          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 mb-3">
              Add to Environment Variables:
            </h3>
            <div className="bg-blue-900 text-green-400 p-4 rounded-lg font-mono text-sm">
              DAILY_IMPORT_SECRET={secretKey}
            </div>
            <p className="text-blue-700 text-sm mt-3">
              Add this to your deployment platform (Vercel, Netlify, Railway,
              etc.)
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">
              2
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Test Your Endpoint
            </h2>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Make sure your automation endpoint works before setting up the
              schedule:
            </p>
            <button
              onClick={testEndpoint}
              className="bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700 transition-colors font-bold text-lg shadow-lg"
            >
              🧪 Test Import (10 businesses)
            </button>
            <p className="text-sm text-gray-500 mt-3">
              This will import 10 test businesses to verify everything works
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">
              3
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Setup Free Automation
            </h2>
          </div>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
            <div className="flex items-center mb-4">
              <img
                src="https://cron-job.org/favicon.ico"
                alt="cron-job.org"
                className="w-8 h-8 mr-3"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  cron-job.org
                </h3>
                <p className="text-purple-600 font-medium">
                  🏆 Most Popular Choice - Used by 95% of our users
                </p>
              </div>
            </div>

            <ul className="text-gray-700 space-y-2 mb-6">
              <li className="flex items-center">
                <CheckCircle className="text-green-600 mr-2" size={16} />
                100% Free forever
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-green-600 mr-2" size={16} />
                No registration required
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-green-600 mr-2" size={16} />
                Email notifications if something fails
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-green-600 mr-2" size={16} />
                Simple web interface
              </li>
            </ul>

            <div className="flex space-x-4">
              <a
                href="https://cron-job.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-bold text-center inline-flex items-center justify-center"
              >
                <ExternalLink className="mr-2" size={18} />
                Open cron-job.org
              </a>
              <button
                onClick={() => copyToClipboard(cronJobSetup)}
                className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-bold inline-flex items-center justify-center"
              >
                <Copy className="mr-2" size={18} />
                {copied ? "Copied!" : "Copy Settings"}
              </button>
            </div>
          </div>

          {/* Configuration Details */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-gray-900 mb-4">
              📋 Copy these settings into cron-job.org:
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    URL
                  </label>
                  <div className="bg-white p-3 rounded-sm border font-mono text-sm break-all">
                    {appUrl}/api/import/daily
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Method
                  </label>
                  <div className="bg-white p-3 rounded-sm border font-mono text-sm">
                    POST
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Schedule
                  </label>
                  <div className="bg-white p-3 rounded-sm border font-mono text-sm">
                    0 9 * * *
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Headers
                </label>
                <div className="bg-white p-3 rounded-sm border font-mono text-sm">
                  Content-Type: application/json
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Body/Payload
                </label>
                <div className="bg-gray-900 text-green-400 p-4 rounded-sm font-mono text-sm">
                  {JSON.stringify(
                    {
                      secret_key: secretKey,
                      target_count: 50,
                    },
                    null,
                    2,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What Happens Next */}
        <div className="bg-linear-to-r from-green-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">🎉 What Happens Next?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white/10 rounded-xl p-4">
              <div className="text-3xl mb-2">📅</div>
              <div className="font-bold text-lg">Daily at 9 AM</div>
              <div className="text-sm opacity-90">Automatic imports</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="text-3xl mb-2">🏢</div>
              <div className="font-bold text-lg">50 Businesses</div>
              <div className="text-sm opacity-90">Added each day</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="text-3xl mb-2">🔄</div>
              <div className="font-bold text-lg">Smart Rotation</div>
              <div className="text-sm opacity-90">
                Different categories & cities
              </div>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-6">
            <h3 className="font-bold text-xl mb-3">Growth Projection</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-2xl font-bold">350</div>
                <div>Week 1</div>
              </div>
              <div>
                <div className="text-2xl font-bold">1,500</div>
                <div>Month 1</div>
              </div>
              <div>
                <div className="text-2xl font-bold">4,500</div>
                <div>Month 3</div>
              </div>
              <div>
                <div className="text-2xl font-bold">18,000+</div>
                <div>Year 1</div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <a
              href="/admin/automation"
              className="bg-white text-blue-600 px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors font-bold inline-flex items-center"
            >
              📊 Monitor Your Dashboard
              <ExternalLink className="ml-2" size={18} />
            </a>
          </div>
        </div>

        {/* Anti-Spam Features */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="font-bold text-yellow-800 mb-3">
            🛡️ Built-in Anti-Spam Protection
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-yellow-800">
            <ul className="space-y-2">
              <li>✅ Automatic duplicate prevention</li>
              <li>✅ Quality business filtering</li>
              <li>✅ Respectful API rate limiting (500ms delays)</li>
            </ul>
            <ul className="space-y-2">
              <li>✅ Conservative daily limits (max 50/day)</li>
              <li>✅ Smart category/city rotation</li>
              <li>✅ Google Places API compliant</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
