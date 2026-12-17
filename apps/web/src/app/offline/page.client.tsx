// @ts-nocheck
"use client";
import { Globe, Wifi, RefreshCw } from "lucide-react";


export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto text-center">
        {/* Header */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            <Globe className="text-blue-600 mr-3" size={40} />
            <div>
              <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
              <p className="text-sm text-gray-600">classifind.online</p>
            </div>
          </div>
        </div>

        {/* Offline Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Wifi size={64} className="text-gray-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-1 bg-red-500 rotate-45 rounded-sm"></div>
            </div>
          </div>
        </div>

        {/* Offline Message */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            You're Offline
          </h2>
          <p className="text-gray-600 mb-6">
            It looks like you've lost your internet connection. Don't worry -
            ClassiFind works offline too! You can still browse listings you've
            already viewed.
          </p>

          <div className="space-y-4">
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              Browse previously loaded listings
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              View saved favorites
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
              Post new listings (when back online)
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
              Search new listings (when back online)
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <RefreshCw size={20} className="mr-2" />
            Try Again
          </button>

          <button
            onClick={() => window.history.back()}
            className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Go Back
          </button>

          <a
            href="/australia"
            className="block w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors text-center"
          >
            Browse Australia
          </a>
        </div>

        {/* Tips */}
        <div className="mt-8 text-left bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2 text-sm">
            💡 Offline Tips:
          </h3>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• Check your Wi-Fi or mobile data connection</li>
            <li>• Try moving to an area with better signal</li>
            <li>• ClassiFind saves your recent activity for offline viewing</li>
            <li>
              • Your draft listings will be saved and posted when back online
            </li>
          </ul>
        </div>

        {/* Install PWA prompt */}
        <div className="mt-6 p-3 bg-orange-50 rounded-lg border border-orange-200">
          <p className="text-xs text-orange-800">
            <strong>Install ClassiFind:</strong> Add to your home screen for
            better offline experience and faster loading!
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div
          className="absolute top-1/2 -right-8 w-96 h-96 bg-indigo-200 rounded-full opacity-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-200 rounded-full opacity-15 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
    </div>
  );
}
