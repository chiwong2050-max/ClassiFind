// @ts-nocheck
"use client";
import { useState } from "react";
import { Crown, Sparkles, Zap } from "lucide-react";
import useSubscription from "@/utils/useSubscription";
import useUser from "@/utils/useUser";

export default function UpgradeButton({
  plan = "professional",
  businessId = null,
  className = "",
  children,
  variant = "primary",
  size = "md",
}) {
  const {
    initiateSubscription,
    isPremium,
    loading: subscriptionLoading,
  } = useSubscription();
  const { data: user, loading: userLoading } = useUser();
  const [upgradeLoading, setUpgradeLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user && !userLoading) {
      // Redirect to signup first
      window.location.href = `/account/signup?redirect=${encodeURIComponent(window.location.href)}`;
      return;
    }

    try {
      setUpgradeLoading(true);
      await initiateSubscription(plan, businessId);
    } catch (error) {
      console.error("Upgrade error:", error);
      alert(
        "Sorry, there was an issue starting the upgrade process. Please try again.",
      );
    } finally {
      setUpgradeLoading(false);
    }
  };

  // Don't show if already premium
  if (isPremium && !subscriptionLoading) {
    return null;
  }

  const planDetails = {
    professional: {
      name: "Professional",
      price: "$24/mo",
      icon: Crown,
      color: "blue",
    },
    vip: {
      name: "VIP Business",
      price: "$49/mo",
      icon: Sparkles,
      color: "purple",
    },
    lifetime: {
      name: "Lifetime",
      price: "$199 once",
      icon: Zap,
      color: "green",
    },
  };

  const detail = planDetails[plan] || planDetails.professional;
  const Icon = detail.icon;

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    primary: `bg-gradient-to-r from-${detail.color}-600 to-${detail.color}-700 text-white hover:from-${detail.color}-700 hover:to-${detail.color}-800`,
    secondary: `border-2 border-${detail.color}-600 text-${detail.color}-600 hover:bg-${detail.color}-50`,
    ghost: `text-${detail.color}-600 hover:bg-${detail.color}-50`,
  };

  return (
    <button
      onClick={handleUpgrade}
      disabled={upgradeLoading || subscriptionLoading || userLoading}
      className={`
        inline-flex items-center justify-center font-medium rounded-lg transition-all
        transform hover:scale-105 disabled:opacity-50 disabled:transform-none
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {upgradeLoading || subscriptionLoading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
          Starting...
        </>
      ) : (
        <>
          <Icon size={18} className="mr-2" />
          {children || (
            <>
              Upgrade to {detail.name}
              <span className="ml-2 text-sm opacity-90">{detail.price}</span>
            </>
          )}
        </>
      )}
    </button>
  );
}
