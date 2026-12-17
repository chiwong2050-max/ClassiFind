// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Zap, X, Crown, Clock } from "lucide-react";

export default function FloatingSignupButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [spotsLeft, setSpotsLeft] = useState(Math.floor(Math.random() * 5) + 3); // 3-7 spots
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    // Show after 10 seconds of page load
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10000);

    // Pulse animation toggle
    const pulseTimer = setInterval(() => {
      setPulse((prev) => !prev);
    }, 2000);

    // Randomly decrease spots to create urgency
    const spotsTimer = setInterval(() => {
      if (Math.random() < 0.2) {
        // 20% chance every 30 seconds
        setSpotsLeft((prev) => Math.max(1, prev - 1));
      }
    }, 30000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(pulseTimer);
      clearInterval(spotsTimer);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // Don't show again for this session
    sessionStorage.setItem("floating_button_dismissed", "true");
  };

  // Don't show if dismissed this session
  if (typeof window === "undefined" || sessionStorage.getItem("floating_button_dismissed")) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
      {/* Main Button */}
      <div
        className={`relative bg-linear-to-r from-red-500 to-pink-500 text-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 ${pulse ? "scale-105 shadow-3xl" : "scale-100"}`}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-white hover:text-red-200 transition-colors z-10"
        >
          <X size={18} />
        </button>

        {/* Gradient Shine Effect */}
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 animate-shine"></div>

        {/* Content */}
        <div className="p-4 pt-8 text-center relative z-10 max-w-xs">
          {/* Crown Icon */}
          <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
            <Crown className="text-yellow-300" size={24} />
          </div>

          {/* Urgent Message */}
          <div className="mb-3">
            <div className="font-black text-lg mb-1">
              🚨 ONLY {spotsLeft} LEFT!
            </div>
            <div className="text-red-100 text-sm font-medium">
              Founder spots in your city
            </div>
          </div>

          {/* Timer */}
          <div className="bg-white/20 rounded-lg p-2 mb-3">
            <div className="flex items-center justify-center text-sm">
              <Clock size={14} className="mr-1" />
              <span className="font-bold">Offer ends today!</span>
            </div>
          </div>

          {/* Benefits */}
          <div className="text-xs text-red-100 mb-4 text-left space-y-1">
            <div className="flex items-center">
              <span className="w-1 h-1 bg-yellow-300 rounded-full mr-2"></span>
              Lifetime FREE premium ($3,588 value)
            </div>
            <div className="flex items-center">
              <span className="w-1 h-1 bg-yellow-300 rounded-full mr-2"></span>
              Founder badge on your business page
            </div>
            <div className="flex items-center">
              <span className="w-1 h-1 bg-yellow-300 rounded-full mr-2"></span>
              Priority support for life
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="/australia/claim"
            className="block bg-white text-red-600 px-6 py-3 rounded-xl font-black text-sm hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-105 duration-200"
          >
            🏃‍♂️ CLAIM MY FOUNDER SPOT
          </a>

          {/* Trust Indicators */}
          <div className="mt-3 text-xs text-red-100 opacity-90">
            ✅ No credit card • ✅ 2-minute setup
          </div>
        </div>

        {/* Pulsing Border */}
        <div
          className={`absolute inset-0 border-4 border-yellow-300 rounded-2xl ${pulse ? "opacity-60" : "opacity-0"} transition-opacity duration-1000`}
        ></div>
      </div>

      {/* Floating Notification Dot */}
      <div className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
        <span className="text-red-600 font-black text-xs">{spotsLeft}</span>
      </div>

      {/* Floating Icons */}
      <div className="absolute -top-4 -right-4 animate-float">
        <div className="bg-yellow-400 text-red-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
          <Zap size={16} />
        </div>
      </div>
    </div>
  );
}

/* Add these styles to your global CSS */
/*
@keyframes slide-in-right {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes shine {
  0% { transform: translateX(-100%) skewX(-12deg); }
  100% { transform: translateX(200%) skewX(-12deg); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-slide-in-right {
  animation: slide-in-right 0.5s ease-out;
}

.animate-shine {
  animation: shine 2s infinite;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.shadow-3xl {
  box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
}
*/
