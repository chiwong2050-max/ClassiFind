// @ts-nocheck
"use client";

import { Check, X, Crown, Star, Zap, Users } from "lucide-react";

export default function PricingComparison({
  showLifetimeDeal = true,
  compact = false,
  onUpgrade = null,
}) {
  const plans = [
    {
      name: "Free Business Website",
      price: "$0",
      period: "Forever",
      popular: false,
      description: "Professional website to get started",
      features: [
        { name: "Professional business website", included: true },
        { name: "Contact information & details", included: true },
        { name: "Your business description", included: true },
        { name: "Profile photo + 3 service photos", included: true },
        { name: "Services list & basic pricing", included: true },
        { name: "Social media links", included: true },
        { name: "Business hours & availability", included: true },
        { name: "Mobile-friendly design", included: true },
        { name: "Basic view counter", included: true },
        {
          name: "ClassiFind.com/australia/your-business-name URL",
          included: true,
          note: "(helps market our platform too!)",
        },
        { name: "Custom short URL (yourname.classifind.com)", included: false },
        { name: "Unlimited photos (up to 20)", included: false },
        { name: "Product/service management tools", included: false },
        { name: "Special offers & promotions", included: false },
        { name: "Marketing templates & tools", included: false },
        { name: "Analytics dashboard with insights", included: false },
        { name: "Weekly performance emails", included: false },
        { name: "Achievement badges & milestones", included: false },
        { name: "Email & social media templates", included: false },
        { name: "Multiple business locations", included: false },
      ],
      cta: "Build Free Website",
      ctaLink: "/australia/build-website",
    },
    {
      name: "Professional Website",
      price: "$24",
      period: "/month",
      popular: false,
      description: "Custom URL + premium features",
      features: [
        { name: "Everything in Free Website", included: true },
        {
          name: "Custom short URL (yourname.classifind.com)",
          included: true,
          highlight: true,
        },
        {
          name: "Unlimited photos (up to 20)",
          included: true,
          highlight: true,
        },
        {
          name: "Product/service management tools",
          included: true,
          highlight: true,
        },
        {
          name: "Special offers & promotions creator",
          included: true,
          highlight: true,
        },
        {
          name: "Marketing templates & social posts",
          included: true,
          highlight: true,
        },
        {
          name: "Analytics dashboard with insights",
          included: true,
          highlight: true,
        },
        { name: "Weekly performance emails", included: true, highlight: true },
        {
          name: "Achievement badges & milestones",
          included: true,
          highlight: true,
        },
        {
          name: "Ready-made email & social templates",
          included: true,
          highlight: true,
        },
        {
          name: "Multiple business locations",
          included: true,
          highlight: true,
        },
        {
          name: "Inventory management (for sellers)",
          included: true,
          highlight: true,
        },
        {
          name: "Booking calendar integration",
          included: true,
          highlight: true,
        },
        { name: "Remove ClassiFind branding", included: true },
        { name: "Professional business badge", included: true },
      ],
      cta: "Build Professional Website",
      ctaLink: "/australia/build-website",
    },
  ];

  if (showLifetimeDeal) {
    plans.push({
      name: "Lifetime Professional",
      price: "$199",
      period: "One-time payment",
      popular: true,
      description: "Pay once, professional forever",
      originalPrice: "$19/month forever",
      lifetimeCalculation: {
        year1: "$228",
        year3: "$684",
        year5: "$1,140",
      },
      features: [
        { name: "Everything in Professional", included: true },
        {
          name: "LIFETIME access (never pay again)",
          included: true,
          highlight: true,
        },
        {
          name: "Early access to new countries",
          included: true,
          highlight: true,
        },
        {
          name: "Founder's badge (exclusive)",
          included: true,
          highlight: true,
        },
        {
          name: "Future features included FREE",
          included: true,
          highlight: true,
        },
        {
          name: "Priority feature requests",
          included: true,
          highlight: true,
        },
        {
          name: "Grandfathered pricing forever",
          included: true,
          highlight: true,
        },
        {
          name: "Early beta access to new tools",
          included: true,
          highlight: true,
        },
      ],
      cta: "Get Lifetime Access",
      ctaLink: "/lifetime-deal",
      badge: "BEST VALUE",
    });
  }

  return (
    <div className={`${compact ? "py-12" : "py-20"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Start free and upgrade when you're ready. All plans include
            professional tools to help you market your business.
          </p>

          {/* Honesty Statement */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 max-w-2xl mx-auto">
            <p className="text-blue-800 text-sm">
              💎 <strong>Honest Promise:</strong> We only offer features we
              actually have or can build. No fake "priority ranking" or features
              that don't exist. Your success is our success!
            </p>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${compact ? "lg:grid-cols-2" : "lg:grid-cols-3"} gap-8`}
        >
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-3xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl ${
                plan.popular
                  ? "border-blue-400 scale-105"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-blue-400 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                  <Crown size={16} className="inline mr-1" />
                  {plan.badge}
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>

                  <div className="mb-4">
                    {plan.originalPrice && (
                      <div className="text-lg text-red-500 line-through mb-1">
                        Usually: {plan.originalPrice}
                      </div>
                    )}
                    <div className="flex items-end justify-center">
                      <span
                        className={`${plan.popular ? "text-5xl text-blue-600" : "text-4xl text-gray-900"} font-bold`}
                      >
                        {plan.price}
                      </span>
                      <span className="text-gray-600 ml-1">{plan.period}</span>
                    </div>

                    {/* Lifetime Savings Calculation */}
                    {plan.lifetimeCalculation && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                        <div className="text-green-700 font-semibold mb-2">
                          💰 Your Lifetime Savings:
                        </div>
                        <div className="space-y-1 text-sm text-green-600">
                          <div>
                            After 1 year:{" "}
                            <span className="font-bold">
                              {plan.lifetimeCalculation.year1}
                            </span>
                          </div>
                          <div>
                            After 3 years:{" "}
                            <span className="font-bold">
                              {plan.lifetimeCalculation.year3}
                            </span>
                          </div>
                          <div>
                            After 5 years:{" "}
                            <span className="font-bold">
                              {plan.lifetimeCalculation.year5}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-green-500 mt-2">
                          + Never pay monthly fees again!
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  {onUpgrade && plan.name === "Lifetime Professional" ? (
                    <button
                      onClick={() => onUpgrade(plan)}
                      className="w-full bg-linear-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105"
                    >
                      <Star size={20} className="inline mr-2" />
                      {plan.cta}
                    </button>
                  ) : (
                    <a
                      href={plan.ctaLink}
                      className={`block w-full py-4 px-6 rounded-xl font-bold transition-all transform hover:scale-105 ${
                        plan.popular
                          ? "bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
                          : plan.name === "Free"
                            ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {plan.popular && (
                        <Star size={20} className="inline mr-2" />
                      )}
                      {plan.cta}
                    </a>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      {feature.included ? (
                        <Check
                          size={20}
                          className={`mr-3 mt-0.5 shrink-0 ${
                            feature.highlight
                              ? "text-blue-500"
                              : "text-green-500"
                          }`}
                        />
                      ) : (
                        <X
                          size={20}
                          className="mr-3 mt-0.5 shrink-0 text-gray-400"
                        />
                      )}
                      <div className="flex-1">
                        <span
                          className={`text-sm ${
                            feature.included
                              ? feature.highlight
                                ? "text-gray-900 font-semibold"
                                : "text-gray-700"
                              : "text-gray-400"
                          }`}
                        >
                          {feature.name}
                        </span>
                        {feature.note && (
                          <div className="text-xs text-gray-500 mt-1">
                            {feature.note}
                          </div>
                        )}
                      </div>
                      {feature.highlight && (
                        <Star
                          size={14}
                          className="ml-2 text-blue-500 shrink-0"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* What Premium Actually Gets You */}
        <div className="mt-16 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            🚀 What Professional Actually Gives You
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">🌐</div>
              <h4 className="font-bold text-gray-900 mb-2">Custom URL</h4>
              <p className="text-sm text-gray-600">
                yourname.classifind.com instead of the long default URL
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">📸</div>
              <h4 className="font-bold text-gray-900 mb-2">20 Photos</h4>
              <p className="text-sm text-gray-600">
                Showcase all your work, products, or services with unlimited
                photos
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-bold text-gray-900 mb-2">Special Offers</h4>
              <p className="text-sm text-gray-600">
                Create promotional banners and special deals to attract
                customers
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">📊</div>
              <h4 className="font-bold text-gray-900 mb-2">Real Analytics</h4>
              <p className="text-sm text-gray-600">
                See who visits, where they come from, and track your growth
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">✉️</div>
              <h4 className="font-bold text-gray-900 mb-2">Marketing Tools</h4>
              <p className="text-sm text-gray-600">
                Ready-made email & social media templates to promote yourself
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl mb-3">📦</div>
              <h4 className="font-bold text-gray-900 mb-2">Inventory Tools</h4>
              <p className="text-sm text-gray-600">
                Manage products, services, stock levels, and pricing easily
              </p>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-16 bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-yellow-800 text-center mb-4">
            ⚠️ Important Notice for All Users
          </h3>

          <div className="bg-white rounded-xl p-6 border border-yellow-200">
            <h4 className="font-bold text-gray-900 mb-3">
              🛡️ Transaction Safety
            </h4>
            <p className="text-gray-700 mb-4">
              ClassiFind is a <strong>directory platform only</strong>. We DO
              NOT process payments between buyers and sellers.
            </p>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm font-medium">
                <strong>⚠️ BUYER BEWARE:</strong> Always meet in safe, public
                places. Inspect items before paying. Use secure payment methods.
                ClassiFind is not responsible for transactions between users.
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-yellow-700 font-medium">
              We help you <strong>find</strong> and <strong>market</strong> your
              business - you handle your own sales safely! 🤝
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">6</div>
              <div className="text-sm text-gray-600">Countries Live</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-sm text-gray-600">Honest Platform</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                30-Day
              </div>
              <div className="text-sm text-gray-600">Money Back</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
