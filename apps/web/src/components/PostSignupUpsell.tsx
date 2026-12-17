// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  X,
  Crown,
  Zap,
  Star,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Shield,
  Sparkles,
  ArrowRight,
  DollarSign,
} from "lucide-react";

export default function PostSignupUpsell({
  onClose,
  businessName = "your business",
}) {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // 15-minute countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.minutes === 0 && prev.seconds === 0) {
          clearInterval(timer);
          return { minutes: 0, seconds: 0 };
        }

        if (prev.seconds === 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }

        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };

  const regularPrice = 299;
  const yearlyPrice = regularPrice * 12; // $3,588
  const founderPrice = 497; // One-time founder upgrade
  const savings = yearlyPrice - founderPrice;

  return (
    <div
      className={`fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isClosing ? "opacity-0" : "opacity-100"}`}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-300 ${isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        {/* Header */}
        <div className="bg-linear-to-r from-purple-600 via-pink-600 to-red-600 text-white p-6 rounded-t-2xl relative overflow-hidden">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors z-10"
          >
            <X size={24} />
          </button>

          {/* Animated Background */}
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-10 transform -skew-x-12 animate-shine"></div>

          <div className="text-center relative z-10">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 rounded-full p-4">
                <Crown className="text-yellow-300" size={48} />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black mb-2">
              🎉 CONGRATULATIONS!
            </h1>

            <p className="text-xl text-purple-100 mb-4">
              Welcome to ClassiFind! Your free homepage is ready for{" "}
              {businessName}
            </p>

            {/* Exclusive Offer Badge */}
            <div className="inline-flex items-center bg-yellow-400 text-purple-800 px-6 py-2 rounded-full font-black text-lg shadow-lg">
              <Sparkles className="mr-2" size={20} />
              EXCLUSIVE FOUNDER UPGRADE
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Urgency Timer */}
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8 text-center">
            <div className="flex items-center justify-center mb-3">
              <Clock className="text-red-600 mr-2" size={24} />
              <h3 className="text-xl font-bold text-red-800">
                ⚠️ LIMITED TIME FOUNDER UPGRADE
              </h3>
            </div>

            <div className="flex justify-center gap-4 mb-3">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg">
                <div className="text-2xl font-black">{timeLeft.minutes}</div>
                <div className="text-xs">MINUTES</div>
              </div>
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg">
                <div className="text-2xl font-black">{timeLeft.seconds}</div>
                <div className="text-xs">SECONDS</div>
              </div>
            </div>

            <p className="text-red-700 font-bold">
              This offer expires when you close this window!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Offer Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🚀 Upgrade to ClassiFind FOUNDER Premium
              </h2>

              {/* Price Comparison */}
              <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-6 border border-blue-200">
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-gray-500 line-through text-xl mr-3">
                      ${yearlyPrice.toLocaleString()}/year
                    </span>
                    <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      SAVE ${savings.toLocaleString()}
                    </div>
                  </div>

                  <div className="text-4xl font-black text-purple-600 mb-2">
                    ${founderPrice}
                  </div>

                  <div className="text-lg text-gray-600 mb-3">
                    <strong>One-time payment</strong> • Lifetime access
                  </div>

                  <div className="bg-green-100 border border-green-300 rounded-lg p-3">
                    <div className="text-green-800 font-bold text-lg">
                      💰 You Save {Math.round((savings / yearlyPrice) * 100)}%
                      Forever!
                    </div>
                    <div className="text-green-700 text-sm">
                      Regular customers pay ${regularPrice}/month
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Proof */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Users className="mr-2 text-green-600" size={20} />
                  What Other Founders Are Saying:
                </h4>

                <div className="space-y-3 text-sm">
                  <div className="bg-white p-3 rounded-lg border">
                    <div className="font-medium text-gray-900">
                      Michael's Plumbing - Sydney
                    </div>
                    <p className="text-gray-600">
                      "The premium analytics helped me get 40% more customers.
                      Best investment ever!"
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-lg border">
                    <div className="font-medium text-gray-900">
                      Sarah's Hair Studio - Melbourne
                    </div>
                    <p className="text-gray-600">
                      "Custom branding made my page look so professional. Worth
                      every penny!"
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Security */}
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 mb-6">
                <div className="flex items-center">
                  <Shield className="mr-1" size={16} />
                  Secure Payment
                </div>
                <div className="flex items-center">
                  <CheckCircle className="mr-1" size={16} />
                  30-Day Guarantee
                </div>
                <div className="flex items-center">
                  <Crown className="mr-1" size={16} />
                  Lifetime Access
                </div>
              </div>
            </div>

            {/* Right Side - Premium Features */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                🎁 Everything You Get as a FOUNDER:
              </h3>

              <div className="space-y-4">
                {[
                  {
                    icon: <Star className="text-yellow-500" size={24} />,
                    title: "Premium Analytics Dashboard",
                    description:
                      "Advanced visitor tracking, conversion metrics, and performance insights",
                    value: "$89/month",
                  },
                  {
                    icon: <Zap className="text-purple-500" size={24} />,
                    title: "Custom Branding & Design",
                    description:
                      "Your own colors, fonts, logo placement, and professional themes",
                    value: "$49/month",
                  },
                  {
                    icon: <TrendingUp className="text-green-500" size={24} />,
                    title: "SEO & Marketing Tools",
                    description:
                      "Advanced SEO optimization, social media integration, and marketing automation",
                    value: "$79/month",
                  },
                  {
                    icon: <Users className="text-blue-500" size={24} />,
                    title: "Priority Customer Support",
                    description:
                      "24/7 priority support, dedicated account manager, and phone support",
                    value: "$39/month",
                  },
                  {
                    icon: <Shield className="text-indigo-500" size={24} />,
                    title: "Advanced Security Features",
                    description:
                      "SSL certificates, spam protection, and business verification",
                    value: "$29/month",
                  },
                  {
                    icon: <Sparkles className="text-pink-500" size={24} />,
                    title: "Founder Exclusive Features",
                    description:
                      "Early access to new features, founder badge, and special recognition",
                    value: "$14/month",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start">
                      <div className="shrink-0 mr-4">{feature.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-gray-900">
                            {feature.title}
                          </h4>
                          <span className="text-sm text-green-600 font-bold bg-green-100 px-2 py-1 rounded-sm">
                            {feature.value}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Value */}
              <div className="bg-linear-to-r from-green-500 to-blue-500 text-white rounded-xl p-6 mt-6 text-center">
                <div className="text-2xl font-black mb-2">
                  Total Value: ${regularPrice}/month
                </div>
                <div className="text-green-100 text-lg">
                  = ${yearlyPrice.toLocaleString()} per year
                </div>
                <div className="text-yellow-300 font-bold text-xl mt-2">
                  Your Founder Price: Just ${founderPrice} ONCE!
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 text-center">
            <button className="w-full sm:w-auto bg-linear-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-2xl font-black text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 mb-4">
              🚀 UPGRADE TO FOUNDER PREMIUM - ${founderPrice}
              <div className="text-purple-200 text-sm font-normal mt-1">
                One-time payment • Lifetime access • 30-day guarantee
              </div>
            </button>

            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600 mb-4">
              <span>💳 All major cards accepted</span>
              <span>🔒 256-bit SSL encrypted</span>
              <span>↩️ 30-day money back</span>
            </div>

            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 text-sm underline"
            >
              No thanks, I'll stick with the free version for now
            </button>
          </div>

          {/* Risk Reversal */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <h4 className="font-bold text-blue-900 mb-2">
              🛡️ 100% Risk-Free Guarantee
            </h4>
            <p className="text-blue-800 text-sm">
              Try Founder Premium risk-free for 30 days. If you're not
              completely satisfied, we'll refund every penny. No questions
              asked.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
