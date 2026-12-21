// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Check,
  X,
  Crown,
  Zap,
  Star,
  Clock,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";
import PricingComparison from "@/components/PricingComparison";

export default function LifetimeDealPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handlePurchase = async () => {
    if (!email) {
      alert("Please enter your email address");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/lifetime-deal/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "lifetime-deal-page" }),
      });

      if (response.ok) {
        const { checkoutUrl } = await response.json();
        window.location.href = checkoutUrl;
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-10 w-10 mr-3"
              />
              <div>
                <h1 className="text-xl font-bold text-white">ClassiFind</h1>
                <p className="text-xs text-blue-200">
                  Global Business Directory
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/"
                className="text-blue-200 hover:text-white transition-colors"
              >
                Back to Home
              </a>
              <a
                href="/pricing"
                className="text-blue-200 hover:text-white transition-colors"
              >
                Compare Plans
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Limited Time Banner */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center px-6 py-3 bg-red-500 text-white rounded-full text-sm font-bold mb-4 animate-pulse">
            <Clock size={16} className="mr-2" />
            ENDING SOON - First 1,000 Founding Members Only
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-400 text-black rounded-full text-sm font-bold mb-6">
            <Crown size={16} className="mr-2" />
            LIFETIME DEAL - Pay Once, Use Forever
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Get ClassiFind
            <br />
            <span className="text-yellow-400">LIFETIME Access</span>
          </h1>

          <p className="text-2xl text-blue-100 max-w-4xl mx-auto mb-8">
            Premium business homepage features for life. One payment, no monthly
            fees, ever.
          </p>

          {/* Price */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
            <div className="bg-linear-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-center border-4 border-yellow-300">
              <div className="text-lg font-semibold text-black mb-2">
                Lifetime Deal
              </div>
              <div className="text-5xl font-bold text-black mb-2">$199</div>
              <div className="text-sm text-black/70">Pay once, use forever</div>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="inline-block bg-green-500/20 border border-green-400 rounded-2xl p-6">
              <div className="text-green-300 font-semibold mb-2">
                💎 Professional features. No monthly fees. Ever.
              </div>
            </div>
          </div>

          {/* Quick Purchase CTA */}
          <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10 mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">
              Get Lifetime Access Now
            </h3>
            <p className="text-blue-100 mb-6">
              Join the first 1,000 early adopters and lock in this pricing
              forever.
            </p>

            <div className="mb-6">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/60 text-center text-lg focus:outline-hidden focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <button
              onClick={handlePurchase}
              disabled={loading}
              className="w-full bg-linear-to-r from-yellow-400 to-orange-500 text-black font-bold py-6 px-8 rounded-full text-xl hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 disabled:opacity-50 mb-4"
            >
              {loading ? (
                "Processing..."
              ) : (
                <>
                  <Crown size={20} className="inline mr-2" />
                  Get Lifetime Access - $199
                </>
              )}
            </button>

            <div className="flex justify-center items-center space-x-4 text-sm text-blue-200">
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-400" />
                Secure Payment
              </div>
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-400" />
                30-Day Money Back
              </div>
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-400" />
                Instant Access
              </div>
            </div>
          </div>
        </div>

        {/* What You Get Section */}
        <div className="bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10 mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            🎯 What You Get with Lifetime Access
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Globe size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                4 Countries Live Now
              </h4>
              <p className="text-blue-200">
                Australia, USA, UK, Canada already operational with real
                businesses and customers.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Star size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                12 More Launching
              </h4>
              <p className="text-blue-200">
                Germany, France, Singapore, Japan and 8 other major markets
                ready to launch.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Crown size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Founder's Badge
              </h4>
              <p className="text-blue-200">
                Exclusive badge showing you're a founding member. Great for
                credibility.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Zap size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Priority Features
              </h4>
              <p className="text-blue-200">
                Custom URLs, unlimited photos, advanced analytics, priority
                ranking.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Users size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Growing Network
              </h4>
              <p className="text-blue-200">
                Join 6,500+ businesses already listed. Network effect grows your
                visibility.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="text-yellow-400 mb-3">
                <Clock size={32} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Future-Proof
              </h4>
              <p className="text-blue-200">
                All future features, countries, and upgrades included forever.
                No extra fees.
              </p>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-white mb-8">
            Why Early Adopters Love ClassiFind
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-400 mb-2">16</div>
              <div className="text-white font-semibold mb-2">
                Countries Ready
              </div>
              <div className="text-blue-200 text-sm">
                Get first-mover advantage in 16 global markets
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-green-400 mb-2">
                6,500+
              </div>
              <div className="text-white font-semibold mb-2">
                Businesses Listed
              </div>
              <div className="text-blue-200 text-sm">
                Join a growing directory with real businesses
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-white font-semibold mb-2">Free Platform</div>
              <div className="text-blue-200 text-sm">
                Premium features on a completely free platform
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Full Comparison Table */}
      <div className="bg-white">
        <PricingComparison showLifetimeDeal={true} compact={false} />
      </div>

      {/* Final CTA */}
      <div className="bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-linear-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-xs rounded-3xl p-8 border border-purple-400/30">
            <div className="text-purple-300 font-bold text-lg mb-2">
              🚀 EARLY ADOPTER PRICING
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Lock In Lifetime Access
            </h3>
            <p className="text-blue-100 mb-6">
              Lifetime professional features with one simple payment.
            </p>

            <button
              onClick={handlePurchase}
              disabled={loading}
              className="bg-linear-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-full text-xl hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105"
            >
              <Zap size={20} className="inline mr-2" />
              Secure Lifetime Access - $27
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-8 w-8 mr-3"
                loading="lazy"
                decoding="async"
              />
              <span className="text-lg font-semibold text-white">
                ClassiFind
              </span>
            </div>
            <p className="text-blue-200 text-sm">
              © 2025 ClassiFind.online - Lifetime Deal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
