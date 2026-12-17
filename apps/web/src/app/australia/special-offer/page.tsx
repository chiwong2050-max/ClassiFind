// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  CheckCircle,
  Star,
  Zap,
  Shield,
  Crown,
  TrendingUp,
  Users,
  AlertTriangle,
} from "lucide-react";

export default function SpecialOfferPage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });
  const [promoCode, setPromoCode] = useState("SPECIAL50");
  const [discount, setDiscount] = useState(50);
  const [platform, setPlatform] = useState("external");
  const [packageType, setPackageType] = useState("premium");

  useEffect(() => {
    // Get URL parameters
    const params = new URLSearchParams(window.location.search);
    setPromoCode(params.get("promo") || "SPECIAL50");
    setDiscount(parseInt(params.get("discount")) || 50);
    setPlatform(params.get("platform") || "external");
    setPackageType(params.get("package") || "premium");
  }, []);

  const packages = {
    basic: { originalPrice: 99, title: "Business Homepage Setup" },
    premium: { originalPrice: 299, title: "Premium Business Package" },
    founder: { originalPrice: 497, title: "Founder Lifetime Package" },
  };

  const currentPackage = packages[packageType];
  const salePrice = Math.round(
    currentPackage.originalPrice * (1 - discount / 100),
  );
  const savings = currentPackage.originalPrice - salePrice;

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
    window.location.href = `/australia/claim?promo=${promoCode}&discount=${discount}&platform=${platform}&package=${packageType}`;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-600 via-purple-600 to-blue-600">
      {/* Urgency Header */}
      <div className="bg-red-600 text-white py-3 text-center">
        <div className="flex items-center justify-center space-x-4">
          <AlertTriangle size={20} className="animate-pulse" />
          <span className="font-bold">FLASH SALE ENDS SOON!</span>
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
            🔥 EXCLUSIVE {discount}% OFF SALE
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 leading-tight">
            Get Your Business Online
            <br />
            <span className="text-yellow-300">In 24 Hours!</span>
          </h1>

          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Professional business homepage that gets you more customers. Free to
            create, live in 5 minutes.
          </p>

          {/* Price Display */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 mx-auto max-w-lg">
            <div className="text-center">
              <div className="text-gray-500 text-lg mb-2">
                Regular Price:{" "}
                <span className="line-through">
                  ${currentPackage.originalPrice}
                </span>
              </div>

              <div className="text-5xl font-black text-green-600 mb-2">
                ${salePrice}
              </div>

              <div className="bg-red-500 text-white inline-block px-4 py-2 rounded-full font-bold text-lg mb-4">
                SAVE ${savings}!
              </div>

              <div className="text-sm text-gray-600">
                Promo Code:{" "}
                <span className="font-mono bg-gray-100 px-2 py-1 rounded-sm">
                  {promoCode}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* What You Get */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            🎁 What You Get (Worth ${currentPackage.originalPrice}!)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: <Zap className="text-yellow-500" size={24} />,
                title: "Professional Homepage",
                description: "Mobile-friendly, SEO-optimized business page",
              },
              {
                icon: <TrendingUp className="text-green-500" size={24} />,
                title: "Google Rankings",
                description: "Get found on Google for your services & location",
              },
              {
                icon: <Users className="text-blue-500" size={24} />,
                title: "Customer Magnet",
                description:
                  "Professional presence that builds trust & credibility",
              },
              {
                icon: <Crown className="text-purple-500" size={24} />,
                title: "Social Media Ready",
                description:
                  "Perfect for Instagram bio, Facebook & business cards",
              },
              {
                icon: <Shield className="text-indigo-500" size={24} />,
                title: "24-Hour Setup",
                description: "Your page goes live within 24 hours guaranteed",
              },
              {
                icon: <Star className="text-pink-500" size={24} />,
                title: "Free Updates",
                description: "Update your info anytime, completely free",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-start p-4 border border-gray-200 rounded-lg"
              >
                <div className="shrink-0 mr-4">{feature.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            ⭐ What Australian Businesses Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop"
                  alt="Sarah"
                  className="w-15 h-15 rounded-full mx-auto mb-2"
                />
                <div className="font-bold">Sarah's Hair Studio</div>
                <div className="text-sm text-gray-600">Sydney</div>
              </div>
              <p className="text-sm italic text-gray-700">
                "Got my first customer within 2 hours of sharing my page!
                ClassiFind works!"
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop"
                  alt="Tom"
                  className="w-15 h-15 rounded-full mx-auto mb-2"
                />
                <div className="font-bold">Tom's Plumbing</div>
                <div className="text-sm text-gray-600">Melbourne</div>
              </div>
              <p className="text-sm italic text-gray-700">
                "I get 5-10 enquiries per week now. Best investment I've made
                for my business."
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop"
                  alt="Lisa"
                  className="w-15 h-15 rounded-full mx-auto mb-2"
                />
                <div className="font-bold">Lisa's Cleaning Co</div>
                <div className="text-sm text-gray-600">Brisbane</div>
              </div>
              <p className="text-sm italic text-gray-700">
                "My sales went up 40% after getting my ClassiFind page. So
                professional!"
              </p>
            </div>
          </div>
        </div>

        {/* Urgent CTA */}
        <div className="text-center mb-8">
          <div className="bg-linear-to-r from-red-500 to-pink-500 rounded-2xl shadow-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              ⚠️ This {discount}% OFF Deal Expires in:
            </h2>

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
              className="bg-yellow-400 hover:bg-yellow-300 text-yellow-900 px-12 py-6 rounded-full font-black text-2xl shadow-2xl transform hover:scale-105 transition-all duration-200 mb-4"
            >
              🚀 CLAIM MY ${discount}% OFF DEAL NOW!
            </button>

            <p className="text-pink-100 text-sm">
              💳 Secure payment • ⚡ 24-hour setup • 💯 30-day guarantee
            </p>
          </div>
        </div>

        {/* Platform Badge */}
        {platform && platform !== "external" && (
          <div className="text-center mb-8">
            <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 inline-block">
              <p className="text-blue-800 font-medium">
                🎯 Exclusive offer from{" "}
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </p>
            </div>
          </div>
        )}

        {/* FAQ */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            ❓ Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                How quickly will my page be ready?
              </h3>
              <p className="text-gray-600">
                Within 24 hours guaranteed! Most pages go live within 2-4 hours.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                Can I update my information later?
              </h3>
              <p className="text-gray-600">
                Yes! You can update your business details anytime, completely
                free.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-900 mb-2">
                Will my page show up on Google?
              </h3>
              <p className="text-gray-600">
                Yes! Your page is SEO-optimized and will appear in Google
                searches within 1-2 weeks.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                What if I'm not satisfied?
              </h3>
              <p className="text-gray-600">
                30-day money-back guarantee. If you're not happy, we'll refund
                every penny.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
