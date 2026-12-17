// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Check, Crown, CreditCard, Shield, Clock } from "lucide-react";

export default function LifetimeDealCheckout() {
  const [loading, setLoading] = useState(false);
  const [dealDetails, setDealDetails] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");

  useEffect(() => {
    // Get URL parameters manually
    const urlParams = new URLSearchParams(window.location.search);
    const dealId = urlParams.get("deal_id");
    const email = urlParams.get("email");

    if (dealId && email) {
      // In a real implementation, you'd fetch deal details from the database
      setDealDetails({
        id: dealId,
        email: email,
        amount: 27,
        currency: "USD",
        features: [
          "Lifetime premium access",
          "Custom business URLs",
          "Unlimited photo uploads",
          "Priority search ranking",
          "Analytics dashboard",
          "Social media integration",
          "Founder's badge",
          "Priority customer support",
          "Early access to all 16 countries",
        ],
      });
    }
  }, []);

  const handlePayment = async () => {
    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // In a real implementation, you'd process the payment via Stripe
      const response = await fetch("/api/lifetime-deal/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dealId: dealDetails.id,
          email: dealDetails.email,
          paymentMethod,
        }),
      });

      if (response.ok) {
        window.location.href =
          "/lifetime-deal/success?email=" +
          encodeURIComponent(dealDetails.email);
      } else {
        alert("Payment failed. Please try again.");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    }

    setLoading(false);
  };

  if (!dealDetails) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading checkout...</div>
      </div>
    );
  }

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
                <p className="text-xs text-blue-200">Secure Checkout</p>
              </div>
            </div>
            <div className="flex items-center text-green-400">
              <Shield size={20} className="mr-2" />
              <span className="text-sm">Secure Payment</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Summary */}
          <div className="bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">
              Order Summary
            </h2>

            <div className="flex items-center justify-between bg-linear-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-yellow-400/30 mb-6">
              <div className="flex items-center">
                <Crown size={24} className="text-yellow-400 mr-3" />
                <div>
                  <div className="text-lg font-bold text-white">
                    Lifetime Deal
                  </div>
                  <div className="text-sm text-blue-200">
                    Pay once, use forever
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400">
                  ${dealDetails.amount}
                </div>
                <div className="text-sm text-blue-200">One-time payment</div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                What's included:
              </h3>
              <ul className="space-y-2">
                {dealDetails.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center text-green-400 text-sm"
                  >
                    <Check size={16} className="mr-3 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-6">
              <div className="flex justify-between items-center">
                <span className="text-white font-semibold">Total (USD)</span>
                <span className="text-2xl font-bold text-yellow-400">
                  ${dealDetails.amount}
                </span>
              </div>
              <p className="text-sm text-blue-200 mt-2">
                30-day money-back guarantee • No recurring charges
              </p>
            </div>

            {/* Urgency */}
            <div className="bg-red-500/20 border border-red-400/30 rounded-2xl p-4 mt-6">
              <div className="flex items-center text-red-400 font-semibold mb-2">
                <Clock size={16} className="mr-2" />
                Limited Time Offer
              </div>
              <p className="text-sm text-red-200">
                This deal expires in 48 hours. After that, pricing returns to
                $29/month.
              </p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">
              Payment Details
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={dealDetails.email}
                disabled
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white"
              />
            </div>

            {/* Payment Method Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-4">
                Payment Method
              </label>
              <div className="space-y-3">
                <div
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === "card"
                      ? "border-yellow-400 bg-yellow-500/10"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <div className="flex items-center">
                    <CreditCard size={20} className="mr-3 text-blue-400" />
                    <span className="text-white font-medium">
                      Credit/Debit Card
                    </span>
                  </div>
                  <div className="w-4 h-4 rounded-full border border-white/30">
                    {paymentMethod === "card" && (
                      <div className="w-full h-full bg-yellow-400 rounded-full"></div>
                    )}
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod("paypal")}
                  className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === "paypal"
                      ? "border-yellow-400 bg-yellow-500/10"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <div className="flex items-center">
                    <div className="w-5 h-5 bg-blue-500 rounded-sm mr-3"></div>
                    <span className="text-white font-medium">PayPal</span>
                  </div>
                  <div className="w-4 h-4 rounded-full border border-white/30">
                    {paymentMethod === "paypal" && (
                      <div className="w-full h-full bg-yellow-400 rounded-full"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Demo Payment Form */}
            {paymentMethod === "card" && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      CVC
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Complete Payment Button */}
            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-linear-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-xl text-lg hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
              {loading ? (
                "Processing Payment..."
              ) : (
                <>
                  <Shield size={20} className="inline mr-2" />
                  Complete Payment - ${dealDetails.amount}
                </>
              )}
            </button>

            {/* Trust Signals */}
            <div className="flex justify-center items-center mt-4 space-x-6 text-sm text-blue-200">
              <div className="flex items-center">
                <Shield size={16} className="mr-1 text-green-400" />
                256-bit SSL
              </div>
              <div className="flex items-center">
                <Check size={16} className="mr-1 text-green-400" />
                30-Day Guarantee
              </div>
              <div className="flex items-center">
                <Crown size={16} className="mr-1 text-yellow-400" />
                Instant Access
              </div>
            </div>

            <p className="text-xs text-blue-300 text-center mt-4">
              Your payment is secured with industry-standard encryption. By
              completing this purchase, you agree to our terms of service.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-xs mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-blue-200 text-sm">
              Questions? Contact support@classifind.online
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
