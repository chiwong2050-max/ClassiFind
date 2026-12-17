// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  CheckCircle,
  Star,
  Zap,
  Bot,
  Crown,
  TrendingUp,
  Users,
  AlertTriangle,
  Download,
  CreditCard,
  Sparkles,
} from "lucide-react";

export default function AISpecialPage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });
  const [claimed, setClaimed] = useState(false);

  // Extract promo details from URL or use defaults
  const promoCode =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("promo") || "AI50OFF"
      : "AI50OFF";
  const discount =
    typeof window !== "undefined"
      ? parseInt(new URLSearchParams(window.location.search).get("discount")) ||
        50
      : 50;
  const platform =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("platform") ||
        "external"
      : "external";
  const productType =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("product") ||
        "business-content"
      : "business-content";

  const aiProducts = {
    "business-content": {
      originalValue: 297,
      title: "AI Business Content Pack",
      deliveryTime: "Instant Download",
      features: [
        "AI-written business description",
        "10 social media posts",
        "5 Google My Business posts",
        "Email signature template",
        "Business slogan generator",
      ],
    },
    "marketing-bundle": {
      originalValue: 497,
      title: "AI Marketing Bundle",
      deliveryTime: "Instant Download",
      features: [
        "30 days of social content",
        "Email marketing templates",
        "Customer review templates",
        "SEO keyword list",
        "Marketing calendar",
      ],
    },
    "site-credits": {
      originalValue: 199,
      title: "ClassiFind Premium Credits",
      deliveryTime: "Instant Activation",
      features: [
        "6 months premium features",
        "Featured listing placement",
        "Priority support access",
        "Advanced analytics",
        "Custom business URL",
      ],
    },
  };

  const currentProduct = aiProducts[productType];
  const salePrice = Math.round(
    currentProduct.originalValue * (1 - discount / 100),
  );
  const savings = currentProduct.originalValue - salePrice;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
          return prev;
        }

        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }

        if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        }

        if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }

        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClaim = () => {
    // Redirect to main claim page or payment processing
    window.location.href = `/australia/claim?promo=${promoCode}&discount=${discount}&platform=${platform}&product=${productType}`;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-cyan-600">
      {/* Urgency Header */}
      <div className="bg-red-600 text-white py-3 text-center">
        <div className="flex items-center justify-center space-x-4">
          <AlertTriangle size={20} className="animate-pulse" />
          <span className="font-bold">🤖 AI FLASH SALE ENDS SOON!</span>
          <div className="flex space-x-2">
            <span className="bg-red-800 px-2 py-1 rounded-sm text-sm">
              {timeLeft.hours}h
            </span>
            <span className="bg-red-800 px-2 py-1 rounded-sm text-sm">
              {timeLeft.minutes}m
            </span>
            <span className="bg-red-800 px-2 py-1 rounded-sm text-sm">
              {timeLeft.seconds}s
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Main Offer */}
        <div className="text-center mb-12">
          <div className="bg-yellow-400 text-yellow-900 inline-block px-6 py-2 rounded-full font-black text-lg mb-6 transform rotate-2">
            🤖 AI-POWERED {discount}% OFF
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 leading-tight">
            Get AI-Generated
            <br />
            <span className="text-cyan-300">Business Content!</span>
          </h1>

          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Professional {currentProduct.title.toLowerCase()} created by AI in
            seconds. No waiting, no human delays - instant delivery!
          </p>

          {/* Price Display */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 mx-auto max-w-lg">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Bot className="text-purple-600 mr-2" size={32} />
                <span className="text-2xl font-bold text-purple-800">
                  AI POWERED
                </span>
              </div>

              <div className="text-gray-500 text-lg mb-2">
                Regular Price:{" "}
                <span className="line-through">
                  ${currentProduct.originalValue}
                </span>
              </div>

              <div className="text-5xl font-black text-green-600 mb-2">
                ${salePrice}
              </div>

              <div className="bg-red-500 text-white inline-block px-4 py-2 rounded-full font-bold text-lg mb-4">
                SAVE ${savings}!
              </div>

              <div className="text-sm text-gray-600 mb-4">
                Promo Code:{" "}
                <span className="font-mono bg-gray-100 px-2 py-1 rounded-sm">
                  {promoCode}
                </span>
              </div>

              <div className="flex items-center justify-center bg-green-50 p-3 rounded-lg">
                <Download className="text-green-600 mr-2" size={20} />
                <span className="text-green-800 font-bold">
                  {currentProduct.deliveryTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* What You Get - AI Focus */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            🤖 What AI Creates For You (Worth ${currentProduct.originalValue}!)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentProduct.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start p-4 border border-purple-200 rounded-lg bg-purple-50"
              >
                <div className="shrink-0 mr-4">
                  <Bot className="text-purple-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{feature}</h3>
                  <p className="text-gray-600 text-sm">
                    Generated by AI in seconds, ready to use immediately
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-linear-to-r from-purple-100 to-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-800 mb-4 text-center">
              ⚡ Why AI-Generated Content Is Better
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <Clock className="mx-auto mb-2 text-blue-600" size={32} />
                <h4 className="font-bold text-gray-900">Instant Delivery</h4>
                <p className="text-sm text-gray-600">
                  No waiting weeks for humans
                </p>
              </div>

              <div className="text-center">
                <Star className="mx-auto mb-2 text-yellow-600" size={32} />
                <h4 className="font-bold text-gray-900">
                  Professional Quality
                </h4>
                <p className="text-sm text-gray-600">
                  Trained on millions of examples
                </p>
              </div>

              <div className="text-center">
                <Zap className="mx-auto mb-2 text-green-600" size={32} />
                <h4 className="font-bold text-gray-900">Always Available</h4>
                <p className="text-sm text-gray-600">
                  24/7 generation, no delays
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Badge & Delivery Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Platform Badge */}
          {platform && platform !== "external" && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">
                🎯 Exclusive Offer
              </h3>
              <div className="bg-blue-100 border border-blue-300 rounded-lg p-4">
                <p className="text-blue-800 font-medium">
                  Special pricing from{" "}
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </p>
              </div>
            </div>
          )}

          {/* Instant Delivery */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-gray-900 mb-4">
              ⚡ Instant Delivery Process
            </h3>
            <ol className="list-decimal ml-5 space-y-2 text-sm">
              <li>Complete your purchase</li>
              <li>AI generates your content (30 seconds)</li>
              <li>Download links sent to email</li>
              <li>Start using immediately!</li>
            </ol>
          </div>
        </div>

        {/* Social Proof - AI Focus */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🌟 What Customers Say About AI Content
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center border border-purple-200 rounded-lg p-4">
              <div className="mb-4">
                <div className="font-bold">Emma's Boutique</div>
                <div className="text-sm text-gray-600">Sydney</div>
                <div className="flex justify-center mt-2">
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                </div>
              </div>
              <p className="text-sm italic text-gray-700">
                "The AI content was better than what I could write myself! Saved
                me hours."
              </p>
            </div>

            <div className="text-center border border-purple-200 rounded-lg p-4">
              <div className="mb-4">
                <div className="font-bold">Tech Repair Pro</div>
                <div className="text-sm text-gray-600">Melbourne</div>
                <div className="flex justify-center mt-2">
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                </div>
              </div>
              <p className="text-sm italic text-gray-700">
                "Got my content in 2 minutes instead of waiting 2 weeks for a
                copywriter!"
              </p>
            </div>

            <div className="text-center border border-purple-200 rounded-lg p-4">
              <div className="mb-4">
                <div className="font-bold">Fitness Coach Jo</div>
                <div className="text-sm text-gray-600">Brisbane</div>
                <div className="flex justify-center mt-2">
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                  <Star className="text-yellow-400" size={16} />
                </div>
              </div>
              <p className="text-sm italic text-gray-700">
                "AI created 30 social posts in seconds. My engagement is up
                200%!"
              </p>
            </div>
          </div>
        </div>

        {/* Urgent CTA */}
        <div className="text-center mb-8">
          <div className="bg-linear-to-r from-red-500 to-pink-500 rounded-2xl shadow-2xl p-8 text-white">
            <div className="flex items-center justify-center mb-4">
              <Bot className="mr-3" size={48} />
              <h2 className="text-3xl font-bold">AI Sale Expires in:</h2>
            </div>

            <div className="flex justify-center space-x-4 mb-6">
              <div className="bg-red-800 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold">{timeLeft.hours}</div>
                <div className="text-xs">HOURS</div>
              </div>
              <div className="bg-red-800 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                <div className="text-xs">MINUTES</div>
              </div>
              <div className="bg-red-800 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                <div className="text-xs">SECONDS</div>
              </div>
            </div>

            <button
              onClick={handleClaim}
              className="bg-yellow-400 hover:bg-yellow-300 text-yellow-900 px-12 py-6 rounded-full font-black text-2xl shadow-2xl transform hover:scale-105 transition-all duration-200 mb-4 flex items-center justify-center mx-auto"
            >
              <Download className="mr-3" size={24} />
              GET MY AI CONTENT FOR ${salePrice}!
            </button>

            <p className="text-pink-100 text-sm">
              ⚡ Instant download • 🤖 AI generated • 💯 Money-back guarantee
            </p>
          </div>
        </div>

        {/* FAQ - AI Focused */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🤖 AI Content FAQ
          </h2>

          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                How quickly will I receive my AI content?
              </h3>
              <p className="text-gray-600">
                Instantly! The AI generates your content in 30 seconds and
                emails you the download links.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                Is AI content as good as human-written content?
              </h3>
              <p className="text-gray-600">
                Our AI is trained on millions of high-performing business
                examples. Many customers say it's better than expensive
                copywriters!
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                Can I edit the AI-generated content?
              </h3>
              <p className="text-gray-600">
                Yes! All content comes in editable formats so you can customize
                it for your business.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                What if I'm not satisfied with the AI content?
              </h3>
              <p className="text-gray-600">
                30-day money-back guarantee. If the AI content doesn't meet your
                expectations, full refund!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
