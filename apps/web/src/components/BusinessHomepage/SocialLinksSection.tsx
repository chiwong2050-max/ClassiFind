// @ts-nocheck
import { Camera as Instagram, Share2 as Facebook, Globe as Chrome } from "lucide-react";

export function SocialLinksSection({ business }) {
  if (
    !business.instagram &&
    !business.facebook &&
    !business.tiktok &&
    !business.website
  ) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Follow Me
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {business.instagram && (
          <a
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-linear-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-medium"
          >
            <Instagram size={20} className="mr-2" />
            Instagram
          </a>
        )}
        {business.facebook && (
          <a
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all font-medium"
          >
            <Facebook size={20} className="mr-2" />
            Facebook
          </a>
        )}
        {business.tiktok && (
          <a
            href={business.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all font-medium"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0011.14-4.02v-6.95a8.16 8.16 0 004.65 1.46v-3.4a4.84 4.84 0 01-1.2-.5z" />
            </svg>
            TikTok
          </a>
        )}
        {business.website && (
          <a
            href={business.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all font-medium"
          >
            <Chrome size={20} className="mr-2" />
            Website
          </a>
        )}
      </div>
    </div>
  );
}
