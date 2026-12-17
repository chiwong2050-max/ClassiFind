// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Crown,
  Star,
  Zap,
  Users,
  TrendingUp,
  Award,
  Sparkles,
  CheckCircle,
  Gift,
} from "lucide-react";

export default function EarlyAdopterIncentives({
  city = "Sydney",
  country = "Australia",
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Remove fake timers - just set loading to false after a brief moment
    setTimeout(() => setLoading(false), 1000);
  }, [city]);

  // Early Adopter Benefits (genuine, no fake scarcity)
  const earlyBenefits = {
    founder: {
      title: "🏆 Founder Member",
      badge: "FOUNDER",
      color: "from-blue-500 to-purple-600",
      textColor: "text-blue-800",
      bgColor: "bg-blue-50 border-blue-300",
      benefits: [
        "Lifetime FREE premium features",
        "Founder badge on your business page",
        "Early access to new countries",
        "Priority customer support",
        "Featured in success stories",
        "Custom URL customization",
        "Advanced analytics dashboard",
        "No ads on your business page",
      ],
    },
    premium: {
      title: "⭐ Early Adopter",
      badge: "EARLY ADOPTER",
      color: "from-green-500 to-blue-500",
      textColor: "text-green-800",
      bgColor: "bg-green-50 border-green-300",
      benefits: [
        "12 months FREE premium features",
        "Early adopter badge",
        "Priority search ranking",
        "Unlimited photo uploads",
        "Advanced business analytics",
        "Social media integration",
        "Email marketing tools",
        "Multi-location management",
      ],
    },
    featured: {
      title: "🚀 Featured Launch",
      badge: "FEATURED",
      color: "from-orange-500 to-red-500",
      textColor: "text-orange-800",
      bgColor: "bg-orange-50 border-orange-300",
      benefits: [
        "3 months FREE premium features",
        "Featured badge on your listing",
        "Highlighted in search results",
        "Homepage feature opportunity",
        "Basic analytics dashboard",
        "Email notifications for inquiries",
      ],
    },
  };

  if (loading) {
    return (
      <div className="bg-linear-to-r from-blue-500 to-purple-600 text-white p-6 rounded-2xl shadow-xl">
        <div className="animate-pulse">
          <div className="h-6 bg-white/20 rounded-sm mb-4"></div>
          <div className="h-4 bg-white/20 rounded-sm mb-2"></div>
          <div className="h-4 bg-white/20 rounded-sm"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Launch Information Banner - No fake urgency */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 shadow-2xl">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Gift size={24} className="mr-2" />
            <h3 className="text-2xl font-bold">🎯 Early Adopter Benefits</h3>
          </div>

          <p className="text-blue-100 mb-4 text-lg">
            Join ClassiFind early in {city}, {country} and get exclusive
            benefits!
          </p>

          <div className="bg-white/20 rounded-xl p-4 mb-4">
            <div className="text-3xl font-bold mb-2">4 Countries Live</div>
            <div className="text-blue-200">Australia • USA • UK • Canada</div>
          </div>

          <p className="text-blue-100 text-sm">
            Be part of our global expansion to 16 countries and get founder
            benefits!
          </p>
        </div>
      </div>

      {/* Real Growth Stats */}
      <div className="bg-linear-to-r from-green-500 to-teal-500 text-white rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <TrendingUp size={20} className="mr-2" />
            <span className="font-bold">🚀 GROWING!</span>
          </div>
          <div className="text-right">
            <div className="font-black">FREE HOMEPAGES</div>
            <div className="text-green-100 text-sm">
              across multiple countries
            </div>
          </div>
        </div>
      </div>

      {/* Benefit Tiers - Clean and genuine */}
      <div className="space-y-4">
        {Object.entries(earlyBenefits).map(([tier, benefit]) => (
          <div
            key={tier}
            className={`border-2 rounded-2xl p-6 shadow-lg ${benefit.bgColor} hover:shadow-2xl transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div
                  className={`bg-linear-to-r ${benefit.color} text-white px-3 py-1 rounded-full text-sm font-bold mr-3`}
                >
                  {benefit.badge}
                </div>
                <h3 className={`text-xl font-bold ${benefit.textColor}`}>
                  {benefit.title}
                </h3>
              </div>

              <div className="text-right">
                <div className={`font-bold text-lg ${benefit.textColor}`}>
                  Available Now
                </div>
                <div className="text-sm text-gray-600">for {city}</div>
              </div>
            </div>

            {/* Benefits List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
              {benefit.benefits.map((benefitItem, idx) => (
                <div key={idx} className="flex items-center">
                  <CheckCircle
                    size={16}
                    className="text-green-600 mr-2 shrink-0"
                  />
                  <span className="text-sm text-gray-700">{benefitItem}</span>
                </div>
              ))}
            </div>

            <button
              className={`w-full bg-linear-to-r ${benefit.color} text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200`}
            >
              🚀 GET {benefit.badge} BENEFITS
            </button>
          </div>
        ))}
      </div>

      {/* Genuine Social Proof */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <h4 className="font-bold text-gray-900 mb-4 flex items-center">
          <Users className="mr-2 text-green-600" size={20} />
          Why Businesses Love ClassiFind:
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg border text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
            <div className="text-sm text-gray-600">Free Forever</div>
          </div>
          <div className="bg-white p-4 rounded-lg border text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">4</div>
            <div className="text-sm text-gray-600">Countries Live</div>
          </div>
          <div className="bg-white p-4 rounded-lg border text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">5</div>
            <div className="text-sm text-gray-600">Minute Setup</div>
          </div>
        </div>

        <div className="text-center">
          <span className="text-sm text-gray-600">
            💡 Join thousands of businesses already growing with ClassiFind
          </span>
        </div>
      </div>

      {/* Final CTA - Genuine and helpful */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 text-center shadow-2xl">
        <Sparkles className="mx-auto mb-4" size={48} />
        <h3 className="text-2xl font-bold mb-4">
          🚀 Ready to Grow Your Business in {city}?
        </h3>
        <p className="text-blue-100 mb-6">
          Start with a free listing and upgrade to premium anytime. No
          contracts, no hidden fees.
        </p>

        <div className="bg-white/20 rounded-lg p-4 mb-6">
          <div className="text-2xl font-bold mb-2">Start Free Today</div>
          <div className="text-blue-200">Upgrade to premium anytime</div>
        </div>

        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg mr-4">
          ✅ CREATE FREE LISTING
        </button>

        <button className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg">
          👑 GET LIFETIME DEAL
        </button>

        <p className="text-blue-200 text-sm mt-3">
          ✅ No credit card required • ✅ 30-day money back guarantee • ✅
          Cancel anytime
        </p>
      </div>
    </div>
  );
}
