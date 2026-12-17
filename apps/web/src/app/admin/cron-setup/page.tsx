// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Shield,
  CheckCircle,
  Copy,
  ExternalLink,
  AlertTriangle,
  Zap,
  Globe,
  Settings,
} from "lucide-react";

export default function CronSetupGuide() {
  const [copied, setCopied] = useState(false);
  const [secretKey, setSecretKey] = useState("your-secret-key-here");
  const [appUrl, setAppUrl] = useState("");

  useEffect(() => {
    setAppUrl(window.location.origin);
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cronServices = [
    {
      name: "cron-job.org",
      url: "https://cron-job.org",
      description: "Free, reliable, no registration required for basic use",
      difficulty: "Easiest",
      features: [
        "Free plan available",
        "Web interface",
        "Email notifications",
        "Multiple time zones",
      ],
      recommended: true,
    },
    {
      name: "EasyCron",
      url: "https://www.easycron.com",
      description: "Professional cron service with detailed logs",
      difficulty: "Easy",
      features: [
        "Free tier",
        "Detailed execution logs",
        "Failure notifications",
        "Multiple schedules",
      ],
    },
    {
      name: "Cronless",
      url: "https://cronless.com",
      description: "Simple scheduled HTTP requests",
      difficulty: "Easy",
      features: [
        "Modern interface",
        "Webhook support",
        "Time zone support",
        "Retry logic",
      ],
    },
    {
      name: "GitHub Actions",
      url: "https://github.com/features/actions",
      description: "Free if your code is on GitHub",
      difficulty: "Medium",
      features: [
        "Free for public repos",
        "Version controlled",
        "Advanced scheduling",
        "Workflow automation",
      ],
    },
  ];

  const testEndpoint = async () => {
    try {
      const response = await fetch("/api/import/daily", {
        method: "GET",
      });
      const result = await response.json();
      alert(
        `Endpoint Status: ${result.status}\nSecret Configured: ${result.secret_configured}`,
      );
    } catch (error) {
      alert("Error testing endpoint: " + error.message);
    }
  };

  const cronJobConfig = `{
  "url": "${appUrl}/api/import/daily",
  "method": "POST",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "secret_key": "${secretKey}",
    "target_count": 50
  }
}`;

  const githubAction = `name: Daily Business Import
on:
  schedule:
    - cron: '0 9 * * *'  # 9 AM UTC daily
  workflow_dispatch:  # Manual trigger

jobs:
  import:
    runs-on: ubuntu-latest
    steps:
      - name: Import Businesses
        run: |
          curl -X POST "${appUrl}/api/import/daily" \\
            -H "Content-Type: application/json" \\
            -d '{
              "secret_key": "$\{\{ secrets.DAILY_IMPORT_SECRET \}\}",
              "target_count": 50
            }'`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <Clock className="text-purple-600 mr-3" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Cron Service Setup Guide
              </h1>
              <p className="text-gray-600">
                Automate your business imports with external scheduling services
              </p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="text-green-600 mr-2" size={20} />
              <span className="text-green-800 font-medium">
                Option 1: External Cron Service
              </span>
            </div>
            <p className="text-green-700 text-sm mt-1">
              Set up automatic daily imports using external scheduling services.
              No server setup required!
            </p>
          </div>
        </div>

        {/* Quick Setup */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Zap className="mr-3 text-yellow-500" size={24} />
            Quick Setup (5 minutes)
          </h2>

          <div className="space-y-4">
            {/* Step 1 */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  1
                </div>
                <h3 className="font-semibold text-gray-900">
                  Set Environment Variable
                </h3>
              </div>
              <p className="text-gray-600 mb-3">
                Add this to your deployment platform's environment variables:
              </p>
              <div className="bg-gray-900 text-green-400 p-3 rounded-sm font-mono text-sm">
                DAILY_IMPORT_SECRET={secretKey}
              </div>
              <input
                type="text"
                placeholder="Enter your secret key"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* Step 2 */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  2
                </div>
                <h3 className="font-semibold text-gray-900">
                  Test Your Endpoint
                </h3>
              </div>
              <p className="text-gray-600 mb-3">
                Verify your automation endpoint is working:
              </p>
              <button
                onClick={testEndpoint}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Test Endpoint
              </button>
            </div>

            {/* Step 3 */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  3
                </div>
                <h3 className="font-semibold text-gray-900">
                  Choose Cron Service
                </h3>
              </div>
              <p className="text-gray-600 mb-3">
                Pick one of the services below and follow their setup
                instructions.
              </p>
            </div>
          </div>
        </div>

        {/* Cron Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {cronServices.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg p-6 border ${
                service.recommended
                  ? "border-green-300 bg-green-50"
                  : "border-gray-200"
              }`}
            >
              {service.recommended && (
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                  RECOMMENDED
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {service.name}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    service.difficulty === "Easiest"
                      ? "bg-green-100 text-green-800"
                      : service.difficulty === "Easy"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {service.difficulty}
                </span>
              </div>

              <p className="text-gray-600 mb-4">{service.description}</p>

              <ul className="space-y-1 mb-6">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-sm text-gray-600"
                  >
                    <CheckCircle size={14} className="text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Visit {service.name}
                <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          ))}
        </div>

        {/* Configuration Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Basic HTTP Request */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="mr-3 text-blue-600" size={20} />
              HTTP Request Configuration
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL
                </label>
                <div className="bg-gray-50 p-2 rounded-sm border font-mono text-sm">
                  {appUrl}/api/import/daily
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Method
                </label>
                <div className="bg-gray-50 p-2 rounded-sm border font-mono text-sm">
                  POST
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Headers
                </label>
                <div className="bg-gray-50 p-2 rounded-sm border font-mono text-sm">
                  Content-Type: application/json
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Body
                </label>
                <div className="bg-gray-900 text-green-400 p-3 rounded-sm font-mono text-xs">
                  <pre>
                    {JSON.stringify(
                      {
                        secret_key: secretKey,
                        target_count: 50,
                      },
                      null,
                      2,
                    )}
                  </pre>
                </div>
              </div>
            </div>

            <button
              onClick={() => copyToClipboard(cronJobConfig)}
              className="w-full mt-4 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
            >
              <Copy size={16} className="mr-2" />
              {copied ? "Copied!" : "Copy Configuration"}
            </button>
          </div>

          {/* GitHub Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Settings className="mr-3 text-purple-600" size={20} />
              GitHub Actions Workflow
            </h3>

            <div className="bg-gray-900 text-green-400 p-3 rounded-sm font-mono text-xs mb-4">
              <pre>{githubAction}</pre>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <p>
                • Save as <code>.github/workflows/daily-import.yml</code>
              </p>
              <p>
                • Add <code>DAILY_IMPORT_SECRET</code> to repository secrets
              </p>
              <p>• Runs daily at 9 AM UTC</p>
              <p>• Can be triggered manually</p>
            </div>

            <button
              onClick={() => copyToClipboard(githubAction)}
              className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center"
            >
              <Copy size={16} className="mr-2" />
              Copy Workflow
            </button>
          </div>
        </div>

        {/* Schedule Recommendations */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            📅 Recommended Schedules
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-600 mb-2">Conservative</h4>
              <div className="text-2xl font-bold text-gray-900 mb-1">Daily</div>
              <div className="text-sm text-gray-600 mb-3">
                50 businesses/day
              </div>
              <div className="text-xs text-gray-500">
                Good for: New sites, testing, quality focus
              </div>
            </div>

            <div className="border border-green-300 rounded-lg p-4 bg-green-50">
              <h4 className="font-semibold text-green-600 mb-2">
                Recommended ⭐
              </h4>
              <div className="text-2xl font-bold text-gray-900 mb-1">Daily</div>
              <div className="text-sm text-gray-600 mb-3">
                100 businesses/day
              </div>
              <div className="text-xs text-gray-500">
                Good for: Steady growth, balanced approach
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-600 mb-2">Aggressive</h4>
              <div className="text-2xl font-bold text-gray-900 mb-1">Daily</div>
              <div className="text-sm text-gray-600 mb-3">
                200+ businesses/day
              </div>
              <div className="text-xs text-gray-500">
                Good for: Rapid scaling, large databases
              </div>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <AlertTriangle
              className="text-yellow-600 mr-3 shrink-0 mt-1"
              size={20}
            />
            <div>
              <h3 className="font-bold text-yellow-800 mb-2">
                Important Notes
              </h3>
              <ul className="space-y-1 text-yellow-700 text-sm">
                <li>
                  • Keep your secret key secure and never commit it to version
                  control
                </li>
                <li>• The system automatically prevents duplicate imports</li>
                <li>• Daily limits are enforced to protect API quotas</li>
                <li>• Monitor your automation dashboard for activity</li>
                <li>
                  • Most cron services offer email notifications for failures
                </li>
                <li>• You can pause automation anytime from the dashboard</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 text-center">
          <div className="flex justify-center space-x-4">
            <a
              href="/admin/automation"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Automation Dashboard
            </a>
            <a
              href="/admin/populate"
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Test Manual Import
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
