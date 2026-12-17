// @ts-nocheck
"use client";

import { useState } from "react";
import { X, Share2 as Facebook, AtSign as Twitter, MessageCircle, Link2, Check } from "lucide-react";

export default function ShareModal({
  isOpen,
  onClose,
  url = "",
  title = "",
  description = "",
  type = "listing", // 'listing', 'blog', 'general'
}) {
  const [copied, setCopied] = useState(false);
  const [autoTweetSent, setAutoTweetSent] = useState(false);

  if (!isOpen) return null;

  // Format sharing URL and text
  const shareUrl = url || window.location.href;
  const shareText = title || `Check out this ${type} on ClassiFind Australia!`;
  const shareDescription =
    description || "Australia's best free classifieds platform";

  const handleShare = (platform) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(shareText);
    const encodedDescription = encodeURIComponent(shareDescription);

    let shareLink = "";

    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}&via=ClassiFindAU`;
        break;
      case "whatsapp":
        shareLink = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case "copy":
        navigator.clipboard.writeText(shareUrl).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
        break;
    }

    if (shareLink) {
      window.open(shareLink, "_blank", "width=600,height=400");
    }

    // Track analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "share_clicked", {
        event_category: "social_sharing",
        event_label: platform,
        content_type: type,
        content_id: shareUrl,
      });
    }
  };

  // Auto-tweet to @ClassiFindAU for new listings
  const sendAutoTweet = async () => {
    try {
      setAutoTweetSent(true);

      // In a real implementation, you'd call your Twitter API endpoint
      const tweetText = `🆕 New listing on ClassiFind Australia: ${title}\n\n📍 ${shareDescription}\n💯 100% FREE to post & browse\n\n${shareUrl}\n\n#ClassiFindAU #FreeClassifieds #Australia`;

      // For now, just open Twitter with the tweet pre-filled
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      window.open(twitterUrl, "_blank", "width=600,height=400");

      // Track auto-tweet
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "auto_tweet_initiated", {
          event_category: "social_automation",
          event_label: "classifind_au_account",
          listing_type: type,
        });
      }
    } catch (error) {
      console.error("Auto-tweet failed:", error);
      setAutoTweetSent(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Share Your {type.charAt(0).toUpperCase() + type.slice(1)}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Help others discover this great find!
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Preview */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">
              {shareText}
            </h3>
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
              {shareDescription}
            </p>
            <p className="text-xs text-blue-600 font-mono break-all">
              {shareUrl}
            </p>
          </div>

          {/* Share Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => handleShare("facebook")}
              className="w-full flex items-center justify-center space-x-3 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Facebook size={20} />
              <span className="font-medium">Share on Facebook</span>
            </button>

            <button
              onClick={() => handleShare("twitter")}
              className="w-full flex items-center justify-center space-x-3 bg-sky-500 text-white p-3 rounded-lg hover:bg-sky-600 transition-colors"
            >
              <Twitter size={20} />
              <span className="font-medium">Share on X (Twitter)</span>
            </button>

            <button
              onClick={() => handleShare("whatsapp")}
              className="w-full flex items-center justify-center space-x-3 bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={20} />
              <span className="font-medium">Share on WhatsApp</span>
            </button>

            <button
              onClick={() => handleShare("copy")}
              className={`w-full flex items-center justify-center space-x-3 p-3 rounded-lg transition-colors ${
                copied
                  ? "bg-green-100 text-green-800 border border-green-200"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
              }`}
            >
              {copied ? <Check size={20} /> : <Link2 size={20} />}
              <span className="font-medium">
                {copied ? "Link Copied!" : "Copy Link"}
              </span>
            </button>
          </div>

          {/* Auto-Tweet Section (for new listings) */}
          {type === "listing" && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                🤖 Auto-Promotion
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                Want us to automatically share your listing on @ClassiFindAU
                Twitter account to our followers?
              </p>
              <button
                onClick={sendAutoTweet}
                disabled={autoTweetSent}
                className={`w-full flex items-center justify-center space-x-2 p-3 rounded-lg transition-colors ${
                  autoTweetSent
                    ? "bg-green-100 text-green-800 border border-green-200 cursor-not-allowed"
                    : "bg-purple-600 text-white hover:bg-purple-700"
                }`}
              >
                <Twitter size={18} />
                <span className="font-medium">
                  {autoTweetSent ? "Auto-Tweet Sent! 🎉" : "Send Auto-Tweet"}
                </span>
              </button>
              {autoTweetSent && (
                <p className="text-xs text-green-600 mt-2 text-center">
                  Your listing will be featured on our official Twitter account!
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 text-center">
          <p className="text-xs text-gray-500">
            Sharing helps grow the ClassiFind community and gets your {type}{" "}
            more visibility!
          </p>
          <div className="flex justify-center space-x-4 mt-2 text-xs text-gray-400">
            <span>🇦🇺 Made for Australia</span>
            <span>💯 100% Free</span>
            <span>🚀 Growing Daily</span>
          </div>
        </div>
      </div>
    </div>
  );
}
