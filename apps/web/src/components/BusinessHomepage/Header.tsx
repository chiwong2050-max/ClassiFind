// @ts-nocheck
"use client";
import { Globe, Share2 } from "lucide-react";

export function Header({ onShareClick }) {
  return (
    <header className="bg-white shadow-xs border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <a href="/" className="flex items-center">
            <img
              src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
              alt="ClassiFind Logo"
              className="h-10 w-10 mr-2"
            />
            <div>
              <div className="text-lg font-bold text-blue-600">ClassiFind</div>
              <div className="text-xs text-gray-500">
                Global Business Directory
              </div>
            </div>
          </a>
          <button
            onClick={onShareClick}
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <Share2 size={18} className="mr-1" />
            Share
          </button>
        </div>
      </div>
    </header>
  );
}
