// @ts-nocheck
"use client";

import PostSignupUpsell from "@/components/PostSignupUpsell";
import {
  Globe,
  Check,
  Share2,
  ExternalLink,
  Eye,
  TrendingUp,
  Users,
  BarChart3,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function ClaimSuccessPage() {
  const [slug, setSlug] = useState("");
  const [copied, setCopied] = useState(false);
  const [showShareReminder, setShowShareReminder] = useState(true);
  const [viewCount, setViewCount] = useState(0);
  const [showUpsell, setShowUpsell] = useState(false);
  const [businessName, setBusinessName] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slugParam = params.get("slug");
    const nameParam = params.get("businessName");

    if (slugParam) {
      setSlug(slugParam);
      // Fetch view count for this business
      fetchViewCount(slugParam);
    }

    if (nameParam) {
      setBusinessName(decodeURIComponent(nameParam));
    }

    // Show upsell after 5 seconds to let them celebrate first
    const upsellTimer = setTimeout(() => {
      setShowUpsell(true);
    }, 5000);

    // Show share reminder after 10 seconds if they haven't shared
    const shareTimer = setTimeout(() => {
      setShowShareReminder(true);
    }, 10000);

    return () => {
      clearTimeout(upsellTimer);
      clearTimeout(shareTimer);
    };
  }, []);

  const fetchViewCount = async (businessSlug) => {
    try {
      const response = await fetch(`/api/homepage/${businessSlug}`);
      if (response.ok) {
        const data = await response.json();
        setViewCount(data.view_count || 0);
      }
    } catch (error) {
      console.error("Failed to fetch view count:", error);
    }
  };

  const businessUrl = `https://classifind.online/australia/${slug}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(businessUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOn = (platform) => {
    const title = "Check out my new business homepage!";
    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(businessUrl)}`,
          "_blank",
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(businessUrl)}&text=${encodeURIComponent(title)}`,
          "_blank",
        );
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(title + " " + businessUrl)}`,
          "_blank",
        );
        break;
      case "instagram":
        // Instagram doesn't support direct sharing, so we just copy the link
        copyToClipboard();
        alert("Link copied! Paste it in your Instagram bio or stories.");
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <Globe className="text-blue-600 mr-3" size={28} />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">Free Business Homepages</p>
              </div>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce">
            <Check className="text-green-600" size={48} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            🎉 Success! Your Homepage is Live!
          </h2>
          <p className="text-xl text-gray-600">
            Your professional business homepage has been created and is now
            available worldwide
          </p>
        </div>

        {/* Dashboard CTA - NEW */}
        <div className="bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 mb-8 text-white">
          <div className="text-center">
            <BarChart3 size={48} className="mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-3">
              📊 Your Business Dashboard is Ready!
            </h3>
            <p className="text-xl text-purple-100 mb-6">
              Track views, get sharing templates, and see where your traffic
              comes from
            </p>
            <a
              href={`/australia/business-dashboard?slug=${slug}`}
              className="inline-block bg-white text-purple-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-all font-bold text-lg shadow-2xl transform hover:scale-105"
            >
              Open Your Dashboard →
            </a>
            <p className="text-sm text-purple-200 mt-4">
              💡 Bookmark this dashboard to check your stats anytime!
            </p>
          </div>
        </div>

        {/* URGENT: Share Now Section - NEW */}
        <div className="bg-linear-to-r from-orange-500 to-red-500 rounded-2xl shadow-2xl p-8 mb-8 text-white animate-pulse">
          <div className="text-center">
            <Share2 size={48} className="mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-3">
              🚀 Your Page is Live! Share It NOW!
            </h3>
            <p className="text-xl text-orange-100 mb-6">
              The more you share, the more customers find you. Most successful
              businesses share within the first hour!
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
              <button
                onClick={() => shareOn("facebook")}
                className="bg-white text-blue-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm"
              >
                📘 Facebook
              </button>
              <button
                onClick={() => shareOn("instagram")}
                className="bg-white text-purple-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm"
              >
                📸 Instagram
              </button>
              <button
                onClick={() => shareOn("twitter")}
                className="bg-white text-blue-400 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm"
              >
                🐦 Twitter
              </button>
              <button
                onClick={() => shareOn("whatsapp")}
                className="bg-white text-green-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm"
              >
                💬 WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* View Count Stats - NEW */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Eye className="text-blue-600 mr-3" size={32} />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {viewCount} Views
                </h3>
                <p className="text-gray-600">
                  People have seen your page so far
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl mb-1">🎯</div>
              <p className="text-xs text-gray-500">
                Share to get
                <br />
                100+ views/week!
              </p>
            </div>
          </div>
        </div>

        {/* Homepage URL Card - Enhanced */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Your Homepage URL
          </h3>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <a
                href={businessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-mono text-lg break-all"
              >
                {businessUrl}
              </a>
              <button
                onClick={copyToClipboard}
                className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check size={16} className="mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <ExternalLink size={16} className="mr-2" />
                    Copy Link
                  </>
                )}
              </button>
            </div>

            <a
              href={`/australia/${slug}`}
              target="_blank"
              className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-bold text-lg flex items-center justify-center"
            >
              View Your Homepage →
            </a>
          </div>

          {/* Share Section - Enhanced */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4 text-center flex items-center justify-center">
              <Share2 className="mr-2 text-blue-600" size={20} />
              Share Your Homepage & Get More Customers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-4">
              <button
                onClick={() => shareOn("facebook")}
                className="flex items-center justify-center px-4 py-3 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 text-blue-600 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </button>
              <button
                onClick={() => shareOn("twitter")}
                className="flex items-center justify-center px-4 py-3 border-2 border-blue-400 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 text-blue-400 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
                Twitter
              </button>
              <button
                onClick={() => shareOn("whatsapp")}
                className="flex items-center justify-center px-4 py-3 border-2 border-green-600 rounded-lg hover:bg-green-50 transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 text-green-600 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp
              </button>
              <button
                onClick={() => shareOn("instagram")}
                className="flex items-center justify-center px-4 py-3 border-2 border-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 text-purple-600 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Instagram
              </button>
            </div>
            <p className="text-center text-sm text-gray-600">
              💡 <strong>Pro Tip:</strong> Businesses that share on 3+ platforms
              get 5x more views!
            </p>
          </div>
        </div>

        {/* Where to Share Checklist - NEW */}
        <div className="bg-linear-to-br from-green-50 to-blue-50 rounded-2xl shadow-lg p-8 mb-8 border-2 border-green-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            ✅ Share Checklist: Get 100+ Views This Week
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Instagram Bio
                  </h4>
                  <p className="text-sm text-gray-600">
                    Add your URL to your Instagram bio RIGHT NOW
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Facebook Post
                  </h4>
                  <p className="text-sm text-gray-600">
                    Share on your personal + business pages
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    WhatsApp Status
                  </h4>
                  <p className="text-sm text-gray-600">
                    Post to your WhatsApp status (reaches 100+ contacts!)
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Google Business
                  </h4>
                  <p className="text-sm text-gray-600">
                    Add to your Google My Business website field
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  5
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Email Signature
                  </h4>
                  <p className="text-sm text-gray-600">
                    Add to every email you send automatically
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start">
                <div className="shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  6
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Business Cards
                  </h4>
                  <p className="text-sm text-gray-600">
                    Print on new cards or add sticker to existing ones
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Next Steps</h3>

          <div className="space-y-4">
            <div className="flex items-start">
              <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-4">
                1
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">
                  Share Your URL Everywhere
                </h4>
                <p className="text-gray-600">
                  Add your link to Instagram bio, Facebook, business cards,
                  email signature, and anywhere else customers can find you.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-4">
                2
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">
                  Google Will Index Your Page
                </h4>
                <p className="text-gray-600">
                  Your page is SEO-optimized and will appear in Google searches
                  for your service type and location in 1-2 weeks.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-4">
                3
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Update Anytime</h4>
                <p className="text-gray-600">
                  Need to update your info? Just contact us and we'll help you
                  update your homepage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">💡 Pro Tips for Success</h3>
          <ul className="space-y-3 text-blue-50">
            <li className="flex items-start">
              <span className="mr-3">✓</span>
              <span>
                Add your ClassiFind URL to your Instagram bio for instant
                credibility
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">✓</span>
              <span>
                Include your URL in your email signature and on business cards
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">✓</span>
              <span>
                Share your page on social media to let people know about your
                services
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3">✓</span>
              <span>
                Your service regions help customers know if you can reach them!
              </span>
            </li>
          </ul>
        </div>
      </main>

      {/* Sticky Share Reminder Banner - NEW */}
      {showShareReminder && (
        <div className="fixed bottom-0 left-0 right-0 bg-linear-to-r from-purple-600 to-pink-600 text-white py-4 px-4 shadow-2xl z-50 animate-slide-up">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center">
              <TrendingUp size={24} className="mr-3 shrink-0" />
              <div>
                <p className="font-bold text-sm md:text-base">
                  Don't forget to share your page!
                </p>
                <p className="text-xs text-purple-100">
                  Get 100+ views this week by sharing now
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm whitespace-nowrap"
              >
                {copied ? "✓ Copied!" : "Copy Link"}
              </button>
              <button
                onClick={() => setShowShareReminder(false)}
                className="text-white hover:text-gray-200 text-xl px-2"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post-Signup Upsell Modal */}
      {showUpsell && (
        <PostSignupUpsell
          onClose={() => setShowUpsell(false)}
          businessName={businessName || "your business"}
        />
      )}

      <style jsx global>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
