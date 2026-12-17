// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Copy,
  ExternalLink,
  ShoppingBag,
  DollarSign,
  Clock,
  Target,
  TrendingUp,
  Gift,
  Zap,
  Star,
} from "lucide-react";

export default function MarketplaceToolsPage() {
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(50);
  const [platform, setPlatform] = useState("ebay");
  const [packageType, setPackageType] = useState("basic");
  const [urgencyDays, setUrgencyDays] = useState(3);
  const [copied, setCopied] = useState(false);

  const generatePromoCode = () => {
    const prefix = platform.toUpperCase();
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newCode = `${prefix}${discount}OFF${randomCode}`;
    setPromoCode(newCode);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const packages = {
    basic: {
      title: "FREE Business Homepage Setup",
      originalPrice: 99,
      features: [
        "Professional Homepage",
        "SEO Optimized",
        "Mobile Friendly",
        "Social Media Ready",
      ],
    },
    premium: {
      title: "PREMIUM Business Package",
      originalPrice: 299,
      features: [
        "Everything in Basic",
        "Custom Branding",
        "Analytics Dashboard",
        "Priority Support",
        "Advanced SEO",
      ],
    },
    founder: {
      title: "FOUNDER Lifetime Package",
      originalPrice: 497,
      features: [
        "Everything in Premium",
        "Lifetime Access",
        "Founder Badge",
        "Early Access",
        "Personal Support",
      ],
    },
  };

  const currentPackage = packages[packageType];
  const salePrice = Math.round(
    currentPackage.originalPrice * (1 - discount / 100),
  );
  const savings = currentPackage.originalPrice - salePrice;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🛍️ Marketplace Sales Tools
          </h1>
          <p className="text-gray-600">
            Generate promo codes and listing templates for external sales
            platforms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Configuration */}
          <div className="space-y-6">
            {/* Promo Code Generator */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Gift className="mr-2 text-purple-600" size={24} />
                Promo Code Generator
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="ebay">eBay</option>
                    <option value="facebook">Facebook Marketplace</option>
                    <option value="gumtree">Gumtree</option>
                    <option value="fiverr">Fiverr</option>
                    <option value="etsy">Etsy</option>
                    <option value="reddit">Reddit</option>
                    <option value="discord">Discord</option>
                    <option value="telegram">Telegram</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Package Type
                  </label>
                  <select
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="basic">Basic Package</option>
                    <option value="premium">Premium Package</option>
                    <option value="founder">Founder Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Discount Percentage
                  </label>
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) =>
                      setDiscount(
                        Math.min(
                          90,
                          Math.max(0, parseInt(e.target.value) || 0),
                        ),
                      )
                    }
                    min="0"
                    max="90"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency (Days)
                  </label>
                  <input
                    type="number"
                    value={urgencyDays}
                    onChange={(e) =>
                      setUrgencyDays(
                        Math.min(
                          30,
                          Math.max(1, parseInt(e.target.value) || 1),
                        ),
                      )
                    }
                    min="1"
                    max="30"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <button
                  onClick={generatePromoCode}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
                >
                  Generate Promo Code
                </button>

                {promoCode && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-lg font-bold text-purple-800">
                        {promoCode}
                      </span>
                      <button
                        onClick={() => copyToClipboard(promoCode)}
                        className="px-3 py-1 bg-purple-600 text-white rounded-sm hover:bg-purple-700 transition-colors text-sm"
                      >
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Package Preview */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <ShoppingBag className="mr-2 text-green-600" size={24} />
                Package Details
              </h2>

              <div className="space-y-3">
                <h3 className="font-bold text-lg">{currentPackage.title}</h3>

                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-green-600">
                    ${salePrice}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    ${currentPackage.originalPrice}
                  </span>
                  <span className="bg-red-500 text-white px-2 py-1 rounded-sm text-sm font-bold">
                    {discount}% OFF
                  </span>
                </div>

                <p className="text-sm text-green-600 font-semibold">
                  💰 Save ${savings}!
                </p>

                <div className="space-y-2">
                  {currentPackage.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Generated Content */}
          <div className="space-y-6">
            {/* Listing Templates */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="mr-2 text-blue-600" size={24} />
                Platform Listing Templates
              </h2>

              <div className="space-y-6">
                {/* eBay Template */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-bold mb-2">🔥 eBay Listing</h3>
                  <div className="bg-gray-50 p-3 text-sm rounded-sm">
                    <div className="font-bold">
                      FLASH SALE: {currentPackage.title} - {discount}% OFF!
                      (Ends in {urgencyDays} days!)
                    </div>
                    <p className="mt-2">
                      ⚡ LIMITED TIME: Professional business homepage for just $
                      {salePrice} (was ${currentPackage.originalPrice})!
                    </p>
                    <p className="mt-1">
                      🎯 INCLUDES: {currentPackage.features.join(" • ")}
                    </p>
                    <p className="mt-1">
                      ⏰ HURRY: Only {urgencyDays} days left!
                    </p>
                    <p className="mt-1">💯 30-day money-back guarantee</p>
                    {promoCode && <p className="mt-1">🎁 Code: {promoCode}</p>}
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `FLASH SALE: ${currentPackage.title} - ${discount}% OFF! (Ends in ${urgencyDays} days!)\n\n⚡ LIMITED TIME: Professional business homepage for just $${salePrice} (was $${currentPackage.originalPrice})!\n🎯 INCLUDES: ${currentPackage.features.join(" • ")}\n⏰ HURRY: Only ${urgencyDays} days left!\n💯 30-day money-back guarantee${promoCode ? `\n🎁 Code: ${promoCode}` : ""}`,
                      )
                    }
                    className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded-sm hover:bg-blue-600"
                  >
                    Copy eBay Text
                  </button>
                </div>

                {/* Facebook Template */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-bold mb-2">📘 Facebook Marketplace</h3>
                  <div className="bg-gray-50 p-3 text-sm rounded-sm">
                    <div className="font-bold">
                      🚀 SPECIAL DEAL: Professional Business Homepage -{" "}
                      {discount}% OFF!
                    </div>
                    <p className="mt-2">
                      💡 Turn your business into a professional online presence!
                    </p>
                    <p className="mt-1">
                      📦 Includes: {currentPackage.features.join(", ")}
                    </p>
                    <p className="mt-1">
                      💰 Was ${currentPackage.originalPrice}, now only $
                      {salePrice}!
                    </p>
                    <p className="mt-1">
                      ⏳ Limited time - expires in {urgencyDays} days
                    </p>
                    {promoCode && <p className="mt-1">🎯 Code: {promoCode}</p>}
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `🚀 SPECIAL DEAL: Professional Business Homepage - ${discount}% OFF!\n\n💡 Turn your business into a professional online presence!\n📦 Includes: ${currentPackage.features.join(", ")}\n💰 Was $${currentPackage.originalPrice}, now only $${salePrice}!\n⏳ Limited time - expires in ${urgencyDays} days${promoCode ? `\n🎯 Code: ${promoCode}` : ""}`,
                      )
                    }
                    className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded-sm hover:bg-blue-600"
                  >
                    Copy Facebook Text
                  </button>
                </div>

                {/* Gumtree Template */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-bold mb-2">🌳 Gumtree Listing</h3>
                  <div className="bg-gray-50 p-3 text-sm rounded-sm">
                    <div className="font-bold">
                      Professional Business Website Setup - {discount}% OFF
                      Special!
                    </div>
                    <p className="mt-2">
                      Get your business online with a professional homepage!
                    </p>
                    <p className="mt-1">
                      Includes: {currentPackage.features.join(" • ")}
                    </p>
                    <p className="mt-1">
                      Special price: ${salePrice} (RRP $
                      {currentPackage.originalPrice})
                    </p>
                    <p className="mt-1">
                      Perfect for tradies, beauty salons, service businesses
                    </p>
                    <p className="mt-1">
                      Limited time offer - {urgencyDays} days only!
                    </p>
                    {promoCode && <p className="mt-1">Use code: {promoCode}</p>}
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `Professional Business Website Setup - ${discount}% OFF Special!\n\nGet your business online with a professional homepage!\nIncludes: ${currentPackage.features.join(" • ")}\nSpecial price: $${salePrice} (RRP $${currentPackage.originalPrice})\nPerfect for tradies, beauty salons, service businesses\nLimited time offer - ${urgencyDays} days only!${promoCode ? `\nUse code: ${promoCode}` : ""}`,
                      )
                    }
                    className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded-sm hover:bg-blue-600"
                  >
                    Copy Gumtree Text
                  </button>
                </div>
              </div>
            </div>

            {/* Special Landing Page */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <ExternalLink className="mr-2 text-green-600" size={24} />
                Special Landing Page
              </h2>

              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Direct customers to a special page with your promo applied:
                </p>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="text-xs font-mono break-all">
                    https://classifind.online/australia/claim?promo=
                    {promoCode || "YOURCODE"}&discount={discount}&platform=
                    {platform}
                  </div>
                </div>

                <button
                  onClick={() =>
                    copyToClipboard(
                      `https://classifind.online/australia/claim?promo=${promoCode || "YOURCODE"}&discount=${discount}&platform=${platform}`,
                    )
                  }
                  className="w-full bg-green-600 text-white py-2 rounded-sm hover:bg-green-700 transition-colors"
                >
                  Copy Landing Page URL
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Tips */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            📈 Platform-Specific Tips
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h3 className="font-bold text-purple-600 mb-2">eBay</h3>
              <ul className="text-sm space-y-1">
                <li>• Use Buy It Now format</li>
                <li>• Category: Business Services</li>
                <li>• 24-hour delivery promise</li>
                <li>• High-quality mockups</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-blue-600 mb-2">Facebook</h3>
              <ul className="text-sm space-y-1">
                <li>• Post in local business groups</li>
                <li>• Use before/after examples</li>
                <li>• Target small businesses</li>
                <li>• Include testimonials</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-green-600 mb-2">Gumtree</h3>
              <ul className="text-sm space-y-1">
                <li>• Business Services category</li>
                <li>• Local area keywords</li>
                <li>• Mention mobile-friendly</li>
                <li>• Refresh every few days</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-orange-600 mb-2">Fiverr</h3>
              <ul className="text-sm space-y-1">
                <li>• Package tiers</li>
                <li>• Video samples</li>
                <li>• Fast delivery time</li>
                <li>• Unlimited revisions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <DollarSign className="mx-auto mb-2 text-green-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">${salePrice}</div>
            <div className="text-sm text-gray-600">Sale Price</div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <Star className="mx-auto mb-2 text-yellow-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">${savings}</div>
            <div className="text-sm text-gray-600">Customer Savings</div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <Clock className="mx-auto mb-2 text-orange-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">
              {urgencyDays}
            </div>
            <div className="text-sm text-gray-600">Days Urgency</div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <Zap className="mx-auto mb-2 text-purple-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">{discount}%</div>
            <div className="text-sm text-gray-600">Discount</div>
          </div>
        </div>
      </div>
    </div>
  );
}
