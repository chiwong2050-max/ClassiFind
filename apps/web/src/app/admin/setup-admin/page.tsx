// @ts-nocheck
"use client";

import { useState } from "react";
import { Shield, Key, Users, CheckCircle, AlertTriangle } from "lucide-react";

export default function AdminSetupPage() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Shield className="mr-3 text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Access Setup
          </h1>
        </div>
        <p className="text-gray-600 text-lg">
          Configure admin authentication for secure access to import tools and
          admin features.
        </p>
      </div>

      {/* Security Alert */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
        <div className="flex items-center mb-2">
          <AlertTriangle className="mr-2 text-yellow-600" size={20} />
          <h3 className="font-bold text-yellow-800">Security Update Applied</h3>
        </div>
        <p className="text-yellow-700 text-sm">
          Admin authentication is now required for data import and admin
          functions. Only authenticated admins can access these features.
        </p>
      </div>

      {/* Setup Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Method 1: Email-based */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <Key className="mr-2 text-blue-600" size={24} />
            <h2 className="text-xl font-bold text-gray-900">
              Method 1: Admin Emails
            </h2>
          </div>

          <p className="text-gray-600 mb-4">
            Set specific email addresses as admins using environment variables.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700 mb-2">
              Add to your environment variables:
            </p>
            <div className="bg-gray-800 text-green-400 p-3 rounded-sm font-mono text-sm">
              ADMIN_EMAILS=your-email@domain.com,admin@classifind.com
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm text-gray-700">Easy to configure</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm text-gray-700">
              Multiple admin support
            </span>
          </div>
        </div>

        {/* Method 2: Domain-based */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <Users className="mr-2 text-purple-600" size={24} />
            <h2 className="text-xl font-bold text-gray-900">
              Method 2: Domain Access
            </h2>
          </div>

          <p className="text-gray-600 mb-4">
            Anyone with a @classifind.com email gets admin access automatically.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700 mb-2">Currently enabled for:</p>
            <div className="text-blue-600 font-mono">@classifind.com</div>
          </div>

          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm text-gray-700">Automatic for team</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm text-gray-700">No config needed</span>
          </div>
        </div>
      </div>

      {/* Quick Setup */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold text-blue-900 mb-4">
          Quick Setup for Your Email
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Admin Email:
            </label>
            <input
              type="email"
              placeholder="your-email@domain.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={() =>
              copyToClipboard("ADMIN_EMAILS=your-email@domain.com")
            }
            className={`w-full py-3 px-4 rounded-lg font-bold transition-all ${
              copied
                ? "bg-green-600 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {copied ? "✅ Copied!" : "📋 Copy Environment Variable"}
          </button>
        </div>

        <div className="mt-4 p-4 bg-blue-100 rounded-lg">
          <p className="text-blue-800 text-sm">
            <strong>Next:</strong> Add this to your .env file or hosting
            platform environment variables, then restart your application.
          </p>
        </div>
      </div>

      {/* Protected Routes */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          🔒 Protected Admin Features
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Data Import APIs</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Business Management</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Analytics & Reports</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Feature Toggles</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Email Campaigns</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Test Data Generation</span>
          </div>
        </div>
      </div>

      {/* Test Admin Access */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Test Your Admin Access
        </h3>

        <p className="text-gray-600 mb-4">
          Once configured, sign in and try accessing any admin page to verify
          your setup.
        </p>

        <div className="space-y-3">
          <a
            href="/admin/businesses"
            className="block w-full text-center py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Test: Business Management
          </a>
          <a
            href="/admin/populate"
            className="block w-full text-center py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Test: Data Import
          </a>
        </div>

        <div className="mt-4 p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Not working?</strong> Make sure you've signed in with an
            admin email and restarted your application after adding the
            environment variable.
          </p>
        </div>
      </div>
    </div>
  );
}
