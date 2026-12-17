// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Copy,
  Bot,
  Sparkles,
  DollarSign,
  Clock,
  Target,
  Gift,
  Zap,
  Star,
  CreditCard,
} from "lucide-react";

export default function AIMarketplaceToolsPage() {
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(50);
  const [platform, setPlatform] = useState("ebay");
  const [productType, setProductType] = useState("business-content");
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

  const aiProducts = {
    "business-content": {
      title: "AI Business Content Pack",
      originalValue: 297,
      deliveryTime: "Instant",
      features: [
        "AI-written business description",
        "10 social media posts",
        "5 Google My Business posts",
        "Email signature template",
        "Business slogan generator",
      ],
    },
    "marketing-bundle": {
      title: "AI Marketing Bundle",
      originalValue: 497,
      deliveryTime: "Instant",
      features: [
        "30 days of social content",
        "Email marketing templates",
        "Customer review templates",
        "SEO keyword list",
        "Marketing calendar",
      ],
    },
    "site-credits": {
      title: "ClassiFind Premium Credits",
      originalValue: 199,
      deliveryTime: "Instant",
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🤖 AI Marketplace Tools (Zero Human Work!)
          </h1>
          <p className="text-gray-600">
            Sell AI-generated digital products with instant delivery - no manual
            work required
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Configuration */}
          <div className="space-y-6">
            {/* Product Generator */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Bot className="mr-2 text-purple-600" size={24} />
                AI Product Generator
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
                    <option value="fiverr">🌍 Fiverr (Global - BEST)</option>
                    <option value="upwork">🌍 Upwork (Global)</option>
                    <option value="etsy">🌍 Etsy (Global)</option>
                    <option value="99designs">🌍 99designs (Global)</option>
                    <option value="guru">🌍 Guru (Global)</option>
                    <option value="freelancer">🌍 Freelancer.com</option>
                    <option value="peopleperhour">🇬🇧 PeoplePerHour</option>
                    <option value="ebay">🇦🇺 eBay Australia</option>
                    <option value="ebay-uk">🇬🇧 eBay UK</option>
                    <option value="ebay-ca">🇨🇦 eBay Canada</option>
                    <option value="ebay-de">🇩🇪 eBay Germany</option>
                    <option value="facebook">🌍 Facebook Marketplace</option>
                    <option value="gumtree-au">🇦🇺 Gumtree Australia</option>
                    <option value="gumtree-uk">🇬🇧 Gumtree UK</option>
                    <option value="gumtree-za">🇿🇦 Gumtree South Africa</option>
                    <option value="reddit">🌍 Reddit Marketplace</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    AI Product Type
                  </label>
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="business-content">
                      AI Business Content Pack
                    </option>
                    <option value="marketing-bundle">
                      AI Marketing Bundle
                    </option>
                    <option value="site-credits">
                      ClassiFind Premium Credits
                    </option>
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
                  Generate AI Product Campaign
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

            {/* Product Preview */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Sparkles className="mr-2 text-green-600" size={24} />
                AI Product Preview
              </h2>

              <div className="space-y-3">
                <h3 className="font-bold text-lg">{currentProduct.title}</h3>

                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-green-600">
                    ${salePrice}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    ${currentProduct.originalValue}
                  </span>
                  <span className="bg-red-500 text-white px-2 py-1 rounded-sm text-sm font-bold">
                    {discount}% OFF
                  </span>
                </div>

                <p className="text-sm text-green-600 font-semibold">
                  💰 Save ${savings}! ⚡ {currentProduct.deliveryTime} Delivery
                </p>

                <div className="space-y-2">
                  {currentProduct.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-sm p-3 mt-4">
                  <p className="text-sm text-blue-800">
                    <Bot size={16} className="inline mr-1" />
                    <strong>100% AI Generated</strong> - Zero human work
                    required! Delivered via automated email within 5 minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Generated Listings */}
          <div className="space-y-6">
            {/* Platform Listing */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="mr-2 text-blue-600" size={24} />
                {platform.charAt(0).toUpperCase() + platform.slice(1)} Listing
              </h2>

              <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-3">
                {platform === "ebay" && (
                  <div>
                    <div className="font-bold text-lg mb-2">
                      🤖 AI {currentProduct.title} - {discount}% OFF! (Instant
                      Download)
                    </div>
                    <div className="space-y-2">
                      <p>
                        <strong>✨ DIGITAL DOWNLOAD:</strong> Get your
                        AI-generated business content for just{" "}
                        <strong>${salePrice}</strong> instead of $
                        {currentProduct.originalValue}!
                      </p>
                      <p>
                        <strong>🚀 INSTANT DELIVERY:</strong> Delivered to your
                        email within 5 minutes of purchase!
                      </p>
                      <p>
                        <strong>🤖 AI-POWERED:</strong>{" "}
                        {currentProduct.features.join(" • ")}
                      </p>
                      <p>
                        <strong>⏰ LIMITED TIME:</strong> Only {urgencyDays}{" "}
                        days left at this price!
                      </p>
                      <p>
                        <strong>💯 PERFECT FOR:</strong> Small business owners
                        who need professional content fast
                      </p>
                      <p>
                        <strong>📧 DELIVERY:</strong> PDF + editable templates
                        sent via email
                      </p>
                      {promoCode && (
                        <p>
                          <strong>🎁 CODE:</strong> {promoCode}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {platform === "fiverr" && (
                  <div>
                    <div className="font-bold text-lg mb-2">
                      🌍 I will create {currentProduct.title.toLowerCase()} for
                      your business worldwide - ${salePrice} (Normally $
                      {currentProduct.originalValue})
                    </div>
                    <div className="space-y-3">
                      <div className="bg-linear-to-r from-green-400 to-blue-500 text-white p-3 rounded-lg">
                        <div className="font-bold text-center">
                          🤖 100% AI-Generated • 24HR Delivery • ALL COUNTRIES
                        </div>
                      </div>

                      <p>
                        <strong>🌍 WORKS FOR ANY COUNTRY:</strong> Australia,
                        UK, USA, Canada, Germany, France, Japan, Singapore,
                        Brazil + 150 more!
                      </p>

                      <p>
                        <strong>⚡ WHAT YOU GET:</strong>
                      </p>
                      <ul className="list-disc ml-5">
                        {currentProduct.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                        <li>Localized for your country & language</li>
                        <li>Ready-to-use editable templates</li>
                        <li>Bonus: Email marketing templates</li>
                        <li>100% satisfaction guarantee</li>
                      </ul>

                      <p>
                        <strong>🎯 PERFECT FOR:</strong> Small businesses,
                        entrepreneurs, freelancers, startups, consultants,
                        coaches
                      </p>

                      <p>
                        <strong>📧 DELIVERY:</strong> Usually within 2-6 hours!
                        Sent as downloadable PDF + editable Canva templates
                      </p>

                      <p>
                        <strong>
                          💰 WHY ${salePrice} INSTEAD OF $
                          {currentProduct.originalValue}?
                        </strong>{" "}
                        Limited time launch special for global expansion!
                      </p>

                      <div className="bg-red-100 border border-red-300 p-3 rounded-lg">
                        <p className="text-red-800 font-bold">
                          ⏰ LIMITED TIME: Only ${urgencyDays} days left at this
                          price!
                        </p>
                        <p className="text-red-700">
                          🔥 Over 500+ businesses already using our AI content
                          worldwide
                        </p>
                      </div>

                      <p>
                        <strong>🌟 BONUS INCLUDED:</strong>
                      </p>
                      <ul className="list-disc ml-5">
                        <li>Free listing on ClassiFind.online (worth $99)</li>
                        <li>SEO keywords for your industry</li>
                        <li>Google My Business post templates</li>
                        <li>Review request templates</li>
                      </ul>

                      <div className="bg-blue-100 border border-blue-300 p-3 rounded-lg">
                        <p className="text-blue-800">
                          <strong>🤖 AI TECHNOLOGY:</strong> Uses advanced GPT-4
                          and specialized business content models. Each delivery
                          is unique and customized for your business type and
                          location.
                        </p>
                      </div>

                      <p>
                        <strong>📞 QUESTIONS?</strong> Message me before
                        ordering - I respond within 1 hour!
                      </p>

                      <div className="bg-green-100 border border-green-300 p-3 rounded-lg font-bold text-center">
                        <p className="text-green-800">
                          🎁 ORDER NOW = Get everything for just ${salePrice}!
                        </p>
                        <p className="text-green-700">
                          ✨ Perfect for ANY business, ANY country, ANY
                          language!
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {platform === "etsy" && (
                  <div>
                    <div className="font-bold text-lg mb-2">
                      AI Business Content Templates | Instant Download | Social
                      Media Posts + Marketing Copy
                    </div>
                    <div className="space-y-2">
                      <p>
                        🤖 <strong>INSTANT DIGITAL DOWNLOAD</strong> - No
                        waiting!
                      </p>
                      <p>
                        📦 <strong>What's included:</strong>{" "}
                        {currentProduct.features.join(", ")}
                      </p>
                      <p>
                        💰 <strong>Special Price:</strong> ${salePrice}{" "}
                        (normally ${currentProduct.originalValue})
                      </p>
                      <p>
                        ✨ <strong>Perfect for:</strong> Entrepreneurs, small
                        business owners, content creators
                      </p>
                      <p>
                        📧 <strong>Delivery:</strong> Download link sent
                        immediately after purchase
                      </p>
                      <p>
                        🎯 <strong>File types:</strong> PDF guides + editable
                        Canva templates
                      </p>
                    </div>
                  </div>
                )}

                <button
                  onClick={() =>
                    copyToClipboard(
                      document.querySelector(".bg-gray-50").innerText,
                    )
                  }
                  className="w-full mt-4 bg-blue-600 text-white py-2 rounded-sm hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <Copy size={16} className="mr-2" />
                  Copy Listing Text
                </button>
              </div>
            </div>

            {/* Fulfillment Instructions */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Zap className="mr-2 text-yellow-600" size={24} />
                Automated Fulfillment
              </h2>

              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-bold text-green-800 mb-2">
                    🤖 AI Delivery Process:
                  </h3>
                  <ol className="list-decimal ml-5 space-y-1 text-sm text-green-700">
                    <li>Customer purchases on external platform</li>
                    <li>You receive their email address</li>
                    <li>Use AI tool to generate their content pack</li>
                    <li>Email automated template with download links</li>
                    <li>Done! No manual work required</li>
                  </ol>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-bold text-blue-800 mb-2">
                    📧 Email Template:
                  </h3>
                  <div className="text-sm text-blue-700">
                    <p className="font-bold">
                      Subject: Your AI {currentProduct.title} is Ready!
                    </p>
                    <p className="mt-2">Hi [NAME],</p>
                    <p>
                      Thanks for your purchase! Your AI-generated business
                      content pack is attached.
                    </p>
                    <p>
                      🎁 Download includes: {currentProduct.features.join(", ")}
                    </p>
                    <p>Questions? Reply to this email!</p>
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h3 className="font-bold text-purple-800 mb-2">
                    ⚡ AI Tools to Use:
                  </h3>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>
                      • <strong>ChatGPT:</strong> Generate business descriptions
                      & social posts
                    </li>
                    <li>
                      • <strong>Copy.ai:</strong> Marketing copy & email
                      templates
                    </li>
                    <li>
                      • <strong>Canva AI:</strong> Social media templates
                    </li>
                    <li>
                      • <strong>ClassiFind AI:</strong> Use your built-in AI
                      features
                    </li>
                  </ul>
                </div>
              </div>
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
            <Clock className="mx-auto mb-2 text-blue-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">5min</div>
            <div className="text-sm text-gray-600">Delivery Time</div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <Bot className="mx-auto mb-2 text-purple-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">0%</div>
            <div className="text-sm text-gray-600">Human Work</div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <Star className="mx-auto mb-2 text-yellow-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">{discount}%</div>
            <div className="text-sm text-gray-600">Discount</div>
          </div>
        </div>
      </div>
    </div>
  );
}
