// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { CheckCircle, AlertTriangle, Info, X, AlertCircle } from "lucide-react";

// Toast context and provider would go here in a real app
// For now, we'll create a simple toast system

let toastQueue = [];
let toastListeners = [];

export const showToast = (message, type = "info", duration = 5000) => {
  const toast = {
    id: Date.now() + Math.random(),
    message,
    type,
    duration,
    timestamp: Date.now(),
  };

  toastQueue.push(toast);
  toastListeners.forEach((listener) => listener(toastQueue));

  // Auto remove after duration
  if (duration > 0) {
    setTimeout(() => {
      removeToast(toast.id);
    }, duration);
  }
};

export const removeToast = (id) => {
  toastQueue = toastQueue.filter((toast) => toast.id !== id);
  toastListeners.forEach((listener) => listener(toastQueue));
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const listener = (newToasts) => setToasts([...newToasts]);
    toastListeners.push(listener);

    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener);
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onRemove={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

function Toast({ toast, onRemove }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Slide in animation
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleRemove = () => {
    setIsVisible(false);
    setTimeout(onRemove, 300); // Wait for animation
  };

  const getToastConfig = () => {
    switch (toast.type) {
      case "success":
        return {
          icon: CheckCircle,
          bgColor: "bg-gradient-to-r from-green-500 to-emerald-500",
          borderColor: "border-green-400",
          textColor: "text-white",
        };
      case "error":
        return {
          icon: AlertCircle,
          bgColor: "bg-gradient-to-r from-red-500 to-pink-500",
          borderColor: "border-red-400",
          textColor: "text-white",
        };
      case "warning":
        return {
          icon: AlertTriangle,
          bgColor: "bg-gradient-to-r from-yellow-500 to-orange-500",
          borderColor: "border-yellow-400",
          textColor: "text-white",
        };
      default:
        return {
          icon: Info,
          bgColor: "bg-gradient-to-r from-blue-500 to-purple-500",
          borderColor: "border-blue-400",
          textColor: "text-white",
        };
    }
  };

  const config = getToastConfig();
  const IconComponent = config.icon;

  return (
    <div
      className={`
        transform transition-all duration-300 ease-out
        ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
        ${config.bgColor} ${config.textColor}
        rounded-xl shadow-2xl border ${config.borderColor}
        min-w-80 max-w-md p-4
        backdrop-blur-xs
      `}
    >
      <div className="flex items-start space-x-3">
        {/* ClassiFind logo for branding */}
        <div className="shrink-0 flex items-center space-x-2">
          <img
            src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
            alt="ClassiFind"
            className="h-6 w-6 rounded-sm opacity-90"
          />
          <IconComponent size={20} className="opacity-90" />
        </div>

        <div className="grow">
          <p className="font-medium text-sm leading-relaxed">{toast.message}</p>
        </div>

        <button
          onClick={handleRemove}
          className="shrink-0 opacity-70 hover:opacity-100 transition-opacity p-1 hover:bg-white/20 rounded-full"
        >
          <X size={16} />
        </button>
      </div>

      {/* Progress bar for timed toasts */}
      {toast.duration > 0 && (
        <div className="mt-3 h-1 bg-white/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full animate-shrink-width"
            style={{ animationDuration: `${toast.duration}ms` }}
          ></div>
        </div>
      )}
    </div>
  );
}

// Utility functions for different toast types
export const showSuccess = (message, duration) =>
  showToast(message, "success", duration);
export const showError = (message, duration) =>
  showToast(message, "error", duration);
export const showWarning = (message, duration) =>
  showToast(message, "warning", duration);
export const showInfo = (message, duration) =>
  showToast(message, "info", duration);

// Business-specific toast messages
export const businessToasts = {
  homepageClaimed: () =>
    showSuccess(
      "🎉 Business homepage claimed successfully! Check your email for next steps.",
      8000,
    ),
  listingPosted: () =>
    showSuccess(
      "✅ Your listing is live! It's now visible to thousands of potential customers.",
      6000,
    ),
  profileUpdated: () => showSuccess("👍 Profile updated successfully!", 4000),
  linkCopied: () => showInfo("🔗 Link copied to clipboard!", 3000),
  shareSuccess: () =>
    showSuccess(
      "📤 Shared successfully! Thanks for spreading the word about ClassiFind.",
      5000,
    ),
  validationError: (field) =>
    showError(`❌ Please check your ${field} and try again.`, 5000),
  networkError: () =>
    showError(
      "🌐 Connection issue. Please check your internet and try again.",
      6000,
    ),
  featureComingSoon: () =>
    showInfo(
      "🚀 This feature is coming soon! We're working hard to bring it to you.",
      4000,
    ),
  welcomeNewUser: (name) =>
    showSuccess(
      `🎉 Welcome to ClassiFind, ${name}! Your journey to connecting with Australian businesses starts now.`,
      8000,
    ),
  reviewSubmitted: () =>
    showSuccess(
      "⭐ Review submitted! Thanks for helping other customers make informed choices.",
      6000,
    ),
  favoriteAdded: () =>
    showInfo("❤️ Added to favorites! Find it anytime in your dashboard.", 4000),
  favoriteRemoved: () => showInfo("💔 Removed from favorites.", 3000),
  messagesSent: () =>
    showSuccess(
      "📧 Message sent! The business owner will get back to you soon.",
      5000,
    ),
  searchSaved: () =>
    showInfo(
      "🔔 Search saved! We'll notify you when new matches are found.",
      5000,
    ),
  dataExported: () =>
    showSuccess(
      "📊 Data exported successfully! Check your downloads folder.",
      4000,
    ),
  bulkActionCompleted: (count) =>
    showSuccess(`✅ ${count} items processed successfully!`, 4000),
  achievementUnlocked: (achievement) =>
    showSuccess(
      `🏆 Achievement unlocked: ${achievement}! Keep up the great work!`,
      8000,
    ),
  weeklyStatsReady: () =>
    showInfo(
      "📈 Your weekly business stats are ready! Check your dashboard.",
      6000,
    ),
};

// CSS for the shrinking progress bar animation
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shrink-width {
      from { width: 100%; }
      to { width: 0%; }
    }
    
    .animate-shrink-width {
      animation: shrink-width linear;
    }
  `;
  document.head.appendChild(style);
}
