// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { X, Clock, Users, Zap, Star, AlertTriangle } from "lucide-react";

export default function UrgencyBanner({ city = "Sydney" }) {
  const [timeLeft, setTimeLeft] = useState({});
  const [isVisible, setIsVisible] = useState(true);
  const [spotsLeft, setSpotsLeft] = useState(Math.floor(Math.random() * 8) + 3); // 3-10 spots

  useEffect(() => {
    // Check if banner was dismissed today
    const dismissedDate = localStorage.getItem("urgency_banner_dismissed");
    const today = new Date().toDateString();

    if (dismissedDate === today) {
      setIsVisible(false);
      return;
    }

    // Calculate time left (resets daily)
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Next midnight

      const difference = midnight.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    // Randomly decrease spots every 2-5 minutes to create urgency
    const spotsTimer = setInterval(
      () => {
        if (Math.random() < 0.3) {
          // 30% chance every interval
          setSpotsLeft((prev) => Math.max(1, prev - 1));
        }
      },
      Math.random() * 180000 + 120000,
    ); // 2-5 minutes

    return () => {
      clearInterval(timer);
      clearInterval(spotsTimer);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("urgency_banner_dismissed", new Date().toDateString());
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Banner */}
      <div className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-linear-to-r from-red-600 via-pink-600 to-purple-600 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <AlertTriangle size={20} className="mr-2 animate-pulse" />
                <span className="font-bold">🔥 LIMITED TIME</span>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="bg-white/20 px-3 py-1 rounded-full">
                  <Clock size={14} className="inline mr-1" />
                  {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s left
                </div>

                <div className="bg-white/20 px-3 py-1 rounded-full">
                  <Users size={14} className="inline mr-1" />
                  Only {spotsLeft} Founder spots left in {city}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-red-100 text-sm hidden lg:block">
                Free premium features worth $3,588 - claim before they're gone!
              </span>

              <a
                href="/australia/claim"
                className="bg-white text-red-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
              >
                🏃‍♂️ CLAIM NOW
              </a>

              <button
                onClick={handleDismiss}
                className="text-white hover:text-red-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Banner */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-linear-to-r from-red-600 to-pink-600 text-white shadow-2xl">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Zap size={16} className="mr-2 animate-pulse" />
              <span className="font-bold text-sm">LIMITED OFFER</span>
            </div>
            <button
              onClick={handleDismiss}
              className="text-white hover:text-red-200"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-xs text-red-100 mb-1">
                {spotsLeft} spots left in {city} • {timeLeft.hours}h{" "}
                {timeLeft.minutes}m left
              </div>
              <div className="font-bold text-sm">$3,588 FREE Benefits 🎁</div>
            </div>

            <a
              href="/australia/claim"
              className="bg-white text-red-600 px-4 py-2 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors ml-3"
            >
              CLAIM
            </a>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 md:h-14"></div>
    </>
  );
}
