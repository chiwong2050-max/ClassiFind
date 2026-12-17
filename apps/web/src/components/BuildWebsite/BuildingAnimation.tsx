// @ts-nocheck
"use client";
import { Sparkles } from "lucide-react";

export function BuildingAnimation({ onContinue }) {
  return (
    <div className="text-center py-20">
      <div className="max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
          <Sparkles size={16} className="mr-2" />
          Building Your Professional Website
        </div>

        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Creating Your Website...
        </h2>

        <div className="bg-white rounded-2xl shadow-xl p-12 mb-8">
          <div className="animate-pulse">
            <div className="h-4 bg-blue-200 rounded-sm mb-4"></div>
            <div className="h-4 bg-blue-300 rounded-sm mb-4"></div>
            <div className="h-4 bg-blue-400 rounded-sm mb-8"></div>

            <div className="text-6xl mb-6">🏗️</div>

            <div className="space-y-2 text-blue-600">
              <div>✅ Setting up your professional domain</div>
              <div>✅ Optimizing for mobile devices</div>
              <div>✅ Configuring SEO settings</div>
              <div>⏳ Adding marketing tools...</div>
            </div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
        >
          Continue to Website Details
        </button>
      </div>
    </div>
  );
}
