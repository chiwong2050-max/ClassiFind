// @ts-nocheck
"use client";

import {
  X,
  Star,
  Zap,
  Gift,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function PromoBanner({
  type = "announcement",
  message,
  actionText,
  actionUrl,
  dismissible = true,
  autoHide = false,
  duration = 10000,
  storageKey = "classifind_banner_dismissed",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if banner was dismissed
    if (dismissible && storageKey) {
      const dismissed = localStorage.getItem(storageKey);
      if (dismissed) return;
    }

    setIsVisible(true);

    // Auto hide after duration
    if (autoHide && duration > 0) {
      setTimeout(() => {
        handleHide();
      }, duration);
    }
  }, [dismissible, storageKey, autoHide, duration]);

  const handleHide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsVisible(false);
      if (dismissible && storageKey) {
        localStorage.setItem(storageKey, "true");
      }
    }, 300);
  };

  const getBannerConfig = () => {
    switch (type) {
      case "success":
        return {
          icon: Star,
          bgGradient: "bg-gradient-to-r from-green-500 to-emerald-600",
          textColor: "text-white",
          iconColor: "text-yellow-300",
          buttonStyle: "bg-white text-green-600 hover:bg-gray-100",
        };
      case "warning":
        return {
          icon: Zap,
          bgGradient: "bg-gradient-to-r from-orange-500 to-red-500",
          textColor: "text-white",
          iconColor: "text-yellow-200",
          buttonStyle: "bg-white text-orange-600 hover:bg-gray-100",
        };
      case "promotion":
        return {
          icon: Gift,
          bgGradient: "bg-gradient-to-r from-purple-600 to-pink-600",
          textColor: "text-white",
          iconColor: "text-yellow-300",
          buttonStyle: "bg-white text-purple-600 hover:bg-gray-100",
        };
      case "growth":
        return {
          icon: TrendingUp,
          bgGradient: "bg-gradient-to-r from-blue-600 to-cyan-500",
          textColor: "text-white",
          iconColor: "text-cyan-200",
          buttonStyle: "bg-white text-blue-600 hover:bg-gray-100",
        };
      case "community":
        return {
          icon: Users,
          bgGradient: "bg-gradient-to-r from-indigo-600 to-purple-600",
          textColor: "text-white",
          iconColor: "text-indigo-200",
          buttonStyle: "bg-white text-indigo-600 hover:bg-gray-100",
        };
      default: // announcement
        return {
          icon: Star,
          bgGradient: "bg-gradient-to-r from-blue-600 to-purple-600",
          textColor: "text-white",
          iconColor: "text-blue-200",
          buttonStyle: "bg-white text-blue-600 hover:bg-gray-100",
        };
    }
  };

  if (!isVisible) return null;

  const config = getBannerConfig();
  const IconComponent = config.icon;

  return (
    <div
      className={`
        ${config.bgGradient} ${config.textColor}
        transition-all duration-300 ease-out
        ${isAnimating ? "transform -translate-y-full opacity-0" : "transform translate-y-0 opacity-100"}
        relative overflow-hidden
      `}
    >
      {/* Animated background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-white rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-white rounded-full opacity-15 animate-bounce"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 grow">
            {/* ClassiFind Logo */}
            <img
              src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
              alt="ClassiFind"
              className="h-8 w-8 rounded-lg shadow-xs shrink-0"
            />

            {/* Icon */}
            <IconComponent
              size={20}
              className={`${config.iconColor} shrink-0`}
            />

            {/* Message */}
            <div className="grow">
              <p className="font-medium text-sm sm:text-base leading-relaxed">
                {message}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 ml-4">
            {/* Action Button */}
            {actionText && actionUrl && (
              <a
                href={actionUrl}
                className={`
                  ${config.buttonStyle}
                  px-4 py-2 rounded-lg font-medium text-sm
                  transition-all duration-200 shadow-lg
                  flex items-center space-x-2
                  hover:shadow-xl transform hover:scale-105
                `}
              >
                <span>{actionText}</span>
                <ArrowRight size={14} />
              </a>
            )}

            {/* Dismiss Button */}
            {dismissible && (
              <button
                onClick={handleHide}
                className="p-1 rounded-full hover:bg-white/20 transition-colors shrink-0"
                aria-label="Dismiss banner"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Pre-defined banner configurations for common use cases
export const BannerPresets = {
  // Business growth banners
  freeHomepage: () => (
    <PromoBanner
      type="promotion"
      message="🎉 Get your FREE professional business homepage in 5 minutes with ClassiFind."
      actionText="Claim Now"
      actionUrl="/australia/claim"
      storageKey="free_homepage_promo"
    />
  ),

  newFeature: (featureName, url) => (
    <PromoBanner
      type="announcement"
      message={`🚀 New Feature: ${featureName} is now live! Check it out and let us know what you think.`}
      actionText="Try It Now"
      actionUrl={url}
      storageKey={`new_feature_${featureName.toLowerCase().replace(/\s+/g, "_")}`}
    />
  ),

  achievement: (milestone) => (
    <PromoBanner
      type="success"
      message={`🎊 Milestone achieved: ${milestone}! Thanks for being part of the ClassiFind community.`}
      actionText="Celebrate"
      actionUrl="/australia/leaderboard"
      storageKey={`milestone_${milestone.replace(/\s+/g, "_")}`}
      autoHide={true}
      duration={8000}
    />
  ),

  communityGrowth: (count) => (
    <PromoBanner
      type="community"
      message={`🌟 Amazing! We now have ${count}+ businesses on ClassiFind! Join the fastest-growing directory in Australia.`}
      actionText="Join Community"
      actionUrl="/australia/claim"
      storageKey="community_growth"
    />
  ),

  maintenance: (startTime, endTime) => (
    <PromoBanner
      type="warning"
      message={`⚠️ Scheduled maintenance: ${startTime} - ${endTime}. Some features may be temporarily unavailable.`}
      actionText="Learn More"
      actionUrl="/maintenance"
      dismissible={false}
      storageKey="maintenance_notice"
    />
  ),

  seasonalPromo: (season, offer) => (
    <PromoBanner
      type="promotion"
      message={`${season} Special: ${offer} Limited time offer for Australian businesses!`}
      actionText="Get Offer"
      actionUrl="/australia/claim"
      storageKey={`seasonal_${season.toLowerCase()}`}
    />
  ),

  referralBonus: () => (
    <PromoBanner
      type="growth"
      message="💰 Refer a business and both of you get featured placement! Grow together with ClassiFind's referral program."
      actionText="Start Referring"
      actionUrl="/australia/claim"
      storageKey="referral_bonus"
    />
  ),

  // Location-specific banners
  cityLaunch: (cityName) => (
    <PromoBanner
      type="announcement"
      message={`🎉 ClassiFind is now live in ${cityName}! Be among the first businesses to claim your free homepage.`}
      actionText="Claim Now"
      actionUrl="/australia/claim"
      storageKey={`city_launch_${cityName.toLowerCase().replace(/\s+/g, "_")}`}
    />
  ),

  // Engagement banners
  reviewRequest: () => (
    <PromoBanner
      type="community"
      message="⭐ Love ClassiFind? Help other businesses discover us with a quick review!"
      actionText="Leave Review"
      actionUrl="/reviews"
      storageKey="review_request"
      autoHide={true}
      duration={12000}
    />
  ),

  // Emergency/Important notices
  systemUpdate: () => (
    <PromoBanner
      type="announcement"
      message="🔧 System update completed! ClassiFind is now faster and more reliable than ever."
      actionText="See What's New"
      actionUrl="/changelog"
      storageKey="system_update"
      autoHide={true}
      duration={6000}
    />
  ),

  // Success celebrations
  businessMilestone: (businessName, milestone) => (
    <PromoBanner
      type="success"
      message={`🎊 Congratulations to ${businessName} for reaching ${milestone}! Amazing work from our ClassiFind community.`}
      actionText="View Success Stories"
      actionUrl="/australia/leaderboard"
      storageKey={`milestone_${businessName.replace(/\s+/g, "_")}`}
      autoHide={true}
      duration={10000}
    />
  ),
};

// Usage examples:
// <BannerPresets.freeHomepage />
// <BannerPresets.cityLaunch cityName="Melbourne" />
// <BannerPresets.seasonalPromo season="Summer" offer="Free premium features for 3 months" />
