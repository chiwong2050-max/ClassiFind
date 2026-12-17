// @ts-nocheck
import { Globe } from "lucide-react";

export default function LoadingScreen({ message = "Loading..." }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-linear-to-br from-blue-200 to-purple-200 rounded-full blur-2xl opacity-50 animate-pulse transform scale-150"></div>
          <img
            src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
            alt="ClassiFind Logo"
            className="relative h-20 w-20 mx-auto rounded-xl shadow-lg animate-bounce"
          />
        </div>

        {/* Brand Name with Gradient */}
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          ClassiFind
        </h1>
        <p className="text-gray-600 font-medium mb-6">
          Global Business Directory
        </p>

        {/* Loading Message */}
        <p className="text-lg text-gray-700 mb-8">{message}</p>

        {/* Animated Loading Bar */}
        <div className="w-64 mx-auto">
          <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-linear-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mt-6">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
          <div
            className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-3 h-3 bg-pink-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>

        {/* Subtle tagline */}
        <p className="text-sm text-gray-500 mt-8">
          Connecting businesses worldwide
        </p>
      </div>
    </div>
  );
}

// Compact version for smaller areas
export function MiniLoader({ size = "small", message = "Loading..." }) {
  const sizeClasses = {
    small: "h-8 w-8",
    medium: "h-12 w-12",
    large: "h-16 w-16",
  };

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <img
        src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
        alt="ClassiFind Logo"
        className={`${sizeClasses[size]} rounded-lg shadow-xs animate-spin mb-3`}
      />
      <p className="text-gray-600 text-sm">{message}</p>
    </div>
  );
}

// Skeleton loader with professional styling
export function SkeletonLoader() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center mb-6">
        <div className="h-12 w-12 bg-linear-to-br from-blue-200 to-purple-200 rounded-lg mr-3"></div>
        <div className="space-y-2">
          <div className="h-4 bg-linear-to-r from-blue-200 to-purple-200 rounded-sm w-32"></div>
          <div className="h-3 bg-gray-200 rounded-sm w-20"></div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-4 bg-linear-to-r from-blue-200 to-purple-200 rounded-sm w-full"></div>
        <div className="h-4 bg-gray-200 rounded-sm w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded-sm w-4/6"></div>
      </div>
    </div>
  );
}
