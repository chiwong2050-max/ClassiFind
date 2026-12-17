// @ts-nocheck
"use client";

import { useState } from "react";
import { X, Crown, Star, Check, Clock, Users } from "lucide-react";

export default function LifetimeUpsellModal({
  isOpen,
  onClose,
  userEmail = "",
  triggerSource = "dashboard", // dashboard, post-signup, profile-edit
}) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState(userEmail);

  const handleUpgrade = async () => {
    if (!email) {
      alert("Please enter your email address");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/lifetime-deal/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: `upsell-${triggerSource}`,
        }),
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

  if (!isOpen) return null;

  const urgencyMessages = {
    dashboard: "Before you build your business profile...",
    "post-signup": "Welcome! Before you continue...",
    "profile-edit": "Unlock all premium features...",
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-linear-to-r from-purple-600 via-blue-600 to-indigo-600 text-white p-8 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <X size={24} />
          </button>

          <div className="text-center">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-400 text-black rounded-full text-sm font-bold mb-4">
              <Crown size={16} className="mr-2" />
              LIMITED TIME - FOUNDING MEMBERS ONLY
            </div>

            <h2 className="text-4xl font-bold mb-4">
              {urgencyMessages[triggerSource]}
            </h2>

            <p className="text-xl text-blue-100 mb-6">
              Lock in{" "}
              <span className="font-bold text-yellow-300">LIFETIME</span>{" "}
              premium access for just{" "}
              <span className="font-bold text-yellow-300">$27</span>
            </p>

            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center">
                <Clock size={16} className="mr-1 text-yellow-400" />
                <span>First 1,000 Only</span>
              </div>
              <div className="flex items-center">
                <Users size={16} className="mr-1 text-yellow-400" />
                <span>Join 4 Live Countries</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Free Plan */}
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Free Account (Current)
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Check
                    size={16}
                    className="mr-3 text-green-500 shrink-0"
                  />
                  <span className="text-sm text-gray-700">Basic listing</span>
                </div>
                <div className="flex items-center">
                  <Check
                    size={16}
                    className="mr-3 text-green-500 shrink-0"
                  />
                  <span className="text-sm text-gray-700">1 photo upload</span>
                </div>
                <div className="flex items-center">
                  <X size={16} className="mr-3 text-red-500 shrink-0" />
                  <span className="text-sm text-gray-400">Custom URL</span>
                </div>
                <div className="flex items-center">
                  <X size={16} className="mr-3 text-red-500 shrink-0" />
                  <span className="text-sm text-gray-400">
                    Priority ranking
                  </span>
                </div>
                <div className="flex items-center">
                  <X size={16} className="mr-3 text-red-500 shrink-0" />
                  <span className="text-sm text-gray-400">
                    Advanced analytics
                  </span>
                </div>
                <div className="flex items-center">
                  <X size={16} className="mr-3 text-red-500 shrink-0" />
                  <span className="text-sm text-gray-400">Founder's badge</span>
                </div>
              </div>
            </div>

            {/* Lifetime Deal */}
            <div className="bg-linear-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-400 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-xs font-bold">
                BEST VALUE
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Lifetime Premium
              </h3>

              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-red-500 line-through">
                  $1,740
                </div>
                <div className="text-4xl font-bold text-yellow-600">$27</div>
                <div className="text-sm text-green-600 font-bold">
                  Save $1,713 (98% OFF)
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Everything in Free +
                  </span>
                </div>
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Custom business URL
                  </span>
                </div>
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Unlimited photos
                  </span>
                </div>
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Priority search ranking
                  </span>
                </div>
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    Advanced analytics
                  </span>
                </div>
                <div className="flex items-center">
                  <Crown
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-bold text-yellow-700">
                    Exclusive Founder's badge
                  </span>
                </div>
                <div className="flex items-center">
                  <Crown
                    size={16}
                    className="mr-3 text-yellow-500 shrink-0"
                  />
                  <span className="text-sm font-bold text-yellow-700">
                    Early access to 16 countries
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Urgency */}
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center mb-4">
              <Clock size={24} className="mr-2 text-red-500" />
              <span className="text-lg font-bold text-red-700">
                This Offer Expires Soon!
              </span>
            </div>
            <p className="text-center text-red-600">
              Only available to the{" "}
              <strong>first 1,000 founding members</strong>. After that, premium
              features cost <strong>$29/month</strong> forever.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center">
            {!userEmail && (
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full max-w-md px-6 py-3 rounded-xl border border-gray-300 text-center text-lg mb-4 focus:outline-hidden focus:ring-2 focus:ring-yellow-400"
              />
            )}

            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full max-w-md bg-linear-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-xl text-xl hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 disabled:opacity-50 mb-4"
            >
              {loading ? (
                "Processing..."
              ) : (
                <>
                  <Crown size={20} className="inline mr-2" />
                  Get Lifetime Access - $27
                </>
              )}
            </button>

            <div className="flex justify-center items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-500" />
                Secure Payment
              </div>
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-500" />
                30-Day Money Back
              </div>
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-500" />
                Instant Access
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              No thanks, I'll stick with the free account for now.{" "}
              <button
                onClick={onClose}
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Continue with free
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
