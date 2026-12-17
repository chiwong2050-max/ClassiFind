// @ts-nocheck
"use client";

import { useEffect } from "react";
import { Sparkles, ArrowRight, Globe, Star, Zap, Users } from "lucide-react";

export default function ClaimPageRedirect() {
  useEffect(() => {
    // Auto-redirect after 5 seconds
    const timer = setTimeout(() => {
      window.location.href = "/australia/build-website";
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xs shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-12 w-12 mr-3"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">
                  Business Website Builder
                </p>
              </div>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Upgrade Notice */}
          <div className="inline-flex items-center justify-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-8">
            <Sparkles size={16} className="mr-2" />
            Major Upgrade Available!
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            🚀 We've Upgraded Your Experience!
          </h1>

          <p className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Instead of just "claiming a listing," you can now <br />
            <span className="font-bold text-blue-600">
              Build Your Professional Business Website
            </span>
          </p>

          {/* What's New */}
          <div className="bg-white rounded-3xl shadow-xl p-12 mb-12 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              🌟 What's New & Better:
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="text-left">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Globe size={20} className="mr-2 text-blue-600" />
                  Professional Website Builder
                </h3>
                <p className="text-gray-600">
                  Not just a listing - you get your own professional business
                  website with live URL preview as you type your business name.
                </p>
              </div>

              <div className="text-left">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Star size={20} className="mr-2 text-blue-600" />
                  Custom Professional URLs
                </h3>
                <p className="text-gray-600">
                  Get yourname.classifind.com for professional marketing. Use it
                  on business cards, Instagram, and ads.
                </p>
              </div>

              <div className="text-left">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Zap size={20} className="mr-2 text-blue-600" />
                  Interactive Building Process
                </h3>
                <p className="text-gray-600">
                  See your website being built in real-time with our new 3-step
                  interactive process.
                </p>
              </div>

              <div className="text-left">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Users size={20} className="mr-2 text-blue-600" />
                  Professional Pricing Tiers
                </h3>
                <p className="text-gray-600">
                  Choose from Free, Professional ($24/mo), or VIP Business
                  ($49/mo) packages with clear value.
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-bold text-blue-900 mb-2">
                💎 Why This Is Better For You:
              </h4>
              <p className="text-blue-800 text-sm">
                Instead of thinking "I'm just getting listed," now you think
                "I'm building my professional business website!" This positions
                your business as professional and justifies premium pricing for
                advanced features.
              </p>
            </div>
          </div>

          {/* Auto-redirect message */}
          <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
            <h3 className="text-2xl font-bold mb-4">
              🏗️ Taking You To The New Website Builder...
            </h3>
            <p className="text-blue-100 mb-6">
              You'll be automatically redirected to our new professional website
              builder in a few seconds.
            </p>

            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              <span>Loading your new experience...</span>
            </div>
          </div>

          {/* Manual redirect button */}
          <a
            href="/australia/build-website"
            className="inline-flex items-center justify-center bg-linear-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl"
          >
            🚀 Build My Website Now
            <ArrowRight size={20} className="ml-2" />
          </a>

          <p className="text-gray-600 text-sm mt-6">
            Don't worry - all the same great features are included, plus many
            more!
          </p>
        </div>
      </main>
    </div>
  );
}
