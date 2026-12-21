// @ts-nocheck
"use client";

import { useState } from "react";
import { Crown, Star, Zap, ArrowRight } from "lucide-react";
import PricingComparison from "@/components/PricingComparison";
import LifetimeUpsellModal from "@/components/LifetimeUpsellModal";

export default function PricingPage() {
  const [showUpsellModal, setShowUpsellModal] = useState(false);

  const handleUpgradeClick = (plan) => {
    setShowUpsellModal(true);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xs shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-12 w-12 mr-3"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-sm text-gray-600">Pricing Plans</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Home
              </a>
              <a
                href="/lifetime-deal"
                className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm hover:bg-yellow-300"
              >
                <Crown size={16} className="inline mr-1" />
                Lifetime Deal
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-6">
              <Star size={16} className="mr-2" />
              Limited Time: Founding Members Special
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Simple Pricing,
              <br />
              <span className="text-blue-600">Powerful Results</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Start free and grow your business. Join thousands of businesses
              already connecting with customers worldwide.
            </p>
          </div>

          {/* Special Offer Banner */}
          <div className="mb-16">
            <div className="bg-linear-to-r from-red-500 to-pink-600 rounded-3xl p-8 text-white text-center relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold">
                ENDING SOON
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center px-4 py-2 bg-white/20 backdrop-blur-xs rounded-full text-sm font-bold mb-4">
                  <Zap size={16} className="mr-2" />
                  FOUNDING MEMBERS ONLY
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Save <span className="text-yellow-300">$1,713</span> with
                  Lifetime Access
                </h2>

                <p className="text-xl text-red-100 mb-6">
                  Join 4 live countries + 12 launching soon • First 1,000
                  customers only
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-lg text-red-200 line-through">
                      Regular: $29/month
                    </div>
                    <div className="text-4xl font-bold text-white">
                      Only $27
                    </div>
                    <div className="text-sm text-red-200">One-time payment</div>
                  </div>

                  <div className="text-2xl text-yellow-300">→</div>

                  <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 text-center">
                    <div className="text-yellow-200 font-semibold mb-2">
                      You Save:
                    </div>
                    <div className="text-3xl font-bold text-yellow-300">
                      $1,713
                    </div>
                    <div className="text-sm text-yellow-200">(in 5 years)</div>
                  </div>
                </div>

                <a
                  href="/lifetime-deal"
                  className="inline-block bg-white text-red-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 text-lg shadow-xl"
                >
                  <Crown size={20} className="inline mr-2" />
                  Claim Lifetime Deal
                  <ArrowRight size={20} className="inline ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Comparison */}
        <PricingComparison
          showLifetimeDeal={true}
          onUpgrade={handleUpgradeClick}
        />

        {/* Why Choose ClassiFind */}
        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose ClassiFind?
              </h2>
              <p className="text-xl text-gray-600">
                More than just a directory - we're your growth partner
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  🌍
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Global Reach
                </h3>
                <p className="text-gray-600">
                  Access customers in 4 live countries with 12 more launching.
                  Expand your business internationally with ease.
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  🚀
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Easy Setup
                </h3>
                <p className="text-gray-600">
                  Create your professional business homepage in under 5 minutes.
                  No technical skills required.
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  💎
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Forever Free
                </h3>
                <p className="text-gray-600">
                  Our core platform is 100% free forever. Premium features are
                  optional upgrades, not requirements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Growing Businesses Choose ClassiFind
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of successful businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
              <div className="text-sm text-gray-600">Minute Setup</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">4</div>
              <div className="text-sm text-gray-600">Countries Live</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                99.9%
              </div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                24/7
              </div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-10 w-10 mr-3"
                loading="lazy"
                decoding="async"
              />
              <span className="text-xl font-semibold">ClassiFind</span>
            </div>
            <p className="text-gray-400 mb-8">
              Transparent pricing for businesses of all sizes
            </p>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind.online - Pricing. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Upsell Modal */}
      <LifetimeUpsellModal
        isOpen={showUpsellModal}
        onClose={() => setShowUpsellModal(false)}
        triggerSource="pricing"
      />
    </div>
  );
}
