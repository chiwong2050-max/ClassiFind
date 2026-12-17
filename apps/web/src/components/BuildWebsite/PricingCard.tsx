// @ts-nocheck
"use client";
import { Star, Check, Shield } from "lucide-react";

export function PricingCard({ plan, onSelect }) {
  return (
    <div
      className={`relative bg-white rounded-3xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer ${
        plan.popular
          ? "border-blue-400 scale-105"
          : "border-gray-200 hover:border-blue-300"
      }`}
      onClick={() => onSelect(plan.id)}
    >
      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-blue-400 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold">
          {plan.popular && <Star size={16} className="inline mr-1" />}
          {plan.badge}
        </div>
      )}

      <div className="p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h4 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h4>
          <p className="text-gray-600 mb-4">{plan.description}</p>

          <div className="mb-6">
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
          </div>

          {/* CTA Button */}
          <button
            onClick={() => onSelect(plan.id)}
            className={`w-full py-4 px-6 rounded-xl font-bold transition-all transform hover:scale-105 ${
              plan.popular
                ? "bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
                : plan.id === "free"
                  ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {plan.popular && <Star size={20} className="inline mr-2" />}
            {plan.cta}
          </button>
        </div>

        {/* Features */}
        <div className="space-y-3">
          {plan.features.map((feature, featureIndex) => (
            <div key={featureIndex} className="flex items-start">
              <Check
                size={20}
                className={`mr-3 mt-0.5 shrink-0 ${
                  feature.includes("🌟") || feature.includes("👑")
                    ? "text-blue-500"
                    : "text-green-500"
                }`}
              />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>

        {/* Limitations for Free */}
        {plan.limitations && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500 mb-2">
              Free Plan Limitations:
            </div>
            <div className="space-y-1">
              {plan.limitations.map((limitation, index) => (
                <div
                  key={index}
                  className="flex items-start text-xs text-gray-400"
                >
                  <Shield size={14} className="mr-2 mt-0.5 shrink-0" />
                  {limitation}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
