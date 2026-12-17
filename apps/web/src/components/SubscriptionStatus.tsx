// @ts-nocheck
"use client";
import { Crown, Star, Shield } from "lucide-react";
import useSubscription from "@/utils/useSubscription";

export default function SubscriptionStatus({ className = "" }) {
  const { status, plan, isPremium, loading } = useSubscription();

  if (loading) {
    return (
      <div
        className={`bg-gray-100 animate-pulse rounded-lg px-4 py-2 ${className}`}
      >
        <div className="h-4 bg-gray-200 rounded-sm w-20"></div>
      </div>
    );
  }

  if (!status || status === "unauthenticated") {
    return (
      <div
        className={`bg-gray-100 text-gray-600 rounded-lg px-4 py-2 text-sm ${className}`}
      >
        <Shield size={16} className="inline mr-2" />
        Free Account
      </div>
    );
  }

  if (isPremium) {
    return (
      <div
        className={`bg-linear-to-r from-purple-100 to-blue-100 text-purple-800 rounded-lg px-4 py-2 text-sm font-medium ${className}`}
      >
        <Crown size={16} className="inline mr-2" />
        {plan === "lifetime"
          ? "Lifetime Professional"
          : plan === "vip"
            ? "VIP Business"
            : plan === "professional"
              ? "Professional"
              : "Premium"}
        {status === "trialing" && (
          <span className="ml-2 text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded-full">
            Trial
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`bg-blue-100 text-blue-800 rounded-lg px-4 py-2 text-sm ${className}`}
    >
      <Star size={16} className="inline mr-2" />
      Free Plan
    </div>
  );
}
