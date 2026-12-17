// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { Globe, Share2, Copy, Star, Users, Zap, Crown, CheckCircle, ExternalLink, Mail, Share2 as Facebook, AtSign as Twitter, Camera as Instagram, Briefcase as Linkedin } from "lucide-react";
import useSubscription from "@/utils/useSubscription";

export default function WebsiteSuccessPage() {
  const [businessData, setBusinessData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  // Stripe subscription integration
  const { status, plan, isPremium, refetchSubscription } = useSubscription();
  const [paymentVerified, setPaymentVerified] = useState(false);

  // Get data from URL params or localStorage
  useEffect(() => {
    // Parse URL parameters manually
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get("slug");
    const planParam = urlParams.get("plan") || "free";
    const businessName = urlParams.get("name");
    const sessionId = urlParams.get("session_id");
    const paymentSuccess = urlParams.get("payment") === "success";

    if (slug && businessName) {
      setBusinessData({
        slug,
        plan: planParam,
        businessName,
        websiteUrl: `https://classifind.com/australia/${slug}`,
        customUrl:
          planParam !== "free" ? `https://${slug}.classifind.com` : null,
        created: new Date().toISOString(),
        sessionId,
        paymentSuccess,
      });
    } else {
      // Fallback to localStorage if params not available
      const savedData = localStorage.getItem("newWebsiteData");
      if (savedData) {
        setBusinessData(JSON.parse(savedData));
        localStorage.removeItem("newWebsiteData");
      }
    }
    setLoading(false);

    // If there's a session ID, refetch subscription status to verify payment
    if (sessionId && paymentSuccess) {
      const checkPayment = async () => {
        // Give Stripe some time to process
        setTimeout(async () => {
          await refetchSubscription();
          setPaymentVerified(true);
        }, 2000);
      };
      checkPayment();
    }
  }, [refetchSubscription]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareText = businessData
    ? `Check out my new professional business website: ${businessData.customUrl || businessData.websiteUrl} - Built with ClassiFind!`
    : "";

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(businessData?.customUrl || businessData?.websiteUrl || "")}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(businessData?.customUrl || businessData?.websiteUrl || "")}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(businessData?.customUrl || businessData?.websiteUrl || "")}`,
    email: `mailto:?subject=${encodeURIComponent("Check out my new business website!")}&body=${encodeURIComponent(shareText)}`,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!businessData) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Website data not found
          </h1>
          <a
            href="/australia/build-website"
            className="text-blue-600 hover:underline"
          >
            Build a new website →
          </a>
        </div>
      </div>
    );
  }

  // Determine actual plan based on subscription status
  const actualPlan = isPremium ? plan : businessData?.plan || "free";
  const isUpgraded = isPremium && actualPlan !== "free";

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xs shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-12 w-12 mr-3"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">
                  Business Website Builder
                </p>
              </div>
            </a>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-green-600 font-medium">
                ✅ Website Live
              </span>
              {isPremium && (
                <span className="text-sm text-purple-600 font-medium flex items-center">
                  <Crown size={16} className="mr-1" />
                  Premium Active
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Success Animation with Payment Status */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-8">
            <CheckCircle size={48} className="text-green-600" />
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            🎉 Your Website is Live!
          </h1>

          <p className="text-2xl text-gray-600 mb-6">
            <strong>{businessData?.businessName}</strong> now has a professional
            website
          </p>

          {/* Payment Status Messages */}
          {paymentVerified && isPremium && (
            <div className="inline-flex items-center justify-center px-6 py-3 bg-green-100 text-green-800 rounded-full text-lg font-medium mb-6">
              <Crown size={20} className="mr-2" />🎉 Payment Confirmed - Premium
              Features Active!
            </div>
          )}

          {businessData?.sessionId && !paymentVerified && (
            <div className="inline-flex items-center justify-center px-6 py-3 bg-blue-100 text-blue-800 rounded-full text-lg font-medium mb-6">
              <Star size={20} className="mr-2" />⏳ Verifying Payment - Premium
              Features Activating...
            </div>
          )}

          {/* Website URL Display */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              🌐 Your Professional Website URLs:
            </h2>

            {/* Main Website URL */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
              <div className="text-sm text-blue-600 mb-2">
                Your Main Website:
              </div>
              <div className="text-2xl font-bold text-blue-800 mb-4 break-all">
                {businessData?.websiteUrl}
              </div>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => copyToClipboard(businessData?.websiteUrl)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Copy size={16} className="mr-2" />
                  {copied ? "Copied!" : "Copy URL"}
                </button>
                <a
                  href={businessData?.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Website
                </a>
              </div>
            </div>

            {/* Custom URL for Premium Users */}
            {(isUpgraded || businessData?.customUrl) && (
              <div className="bg-linear-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
                <div className="text-sm text-purple-600 mb-2 flex items-center justify-center">
                  <Crown size={16} className="mr-1" />
                  Your Premium Custom URL:
                </div>
                <div className="text-2xl font-bold text-purple-800 mb-4 break-all">
                  {businessData?.slug}.classifind.com
                </div>
                <div className="text-xs text-purple-600 mb-4">
                  Perfect for business cards, social media, and marketing!
                </div>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `https://${businessData?.slug}.classifind.com`,
                      )
                    }
                    className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Copy size={16} className="mr-2" />
                    Copy Custom URL
                  </button>
                  <a
                    href={`https://${businessData?.slug}.classifind.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    View Premium Site
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Share Your Website */}
          <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-12">
            <h3 className="text-2xl font-bold mb-4">
              📢 Share Your New Website!
            </h3>
            <p className="text-blue-100 mb-6">
              Let the world know about your professional online presence
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors"
              >
                <Facebook size={16} className="mr-2" />
                Facebook
              </a>
              <a
                href={shareLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 bg-[#1DA1F2] text-white rounded-lg hover:bg-[#0C90E0] transition-colors"
              >
                <Twitter size={16} className="mr-2" />
                Twitter
              </a>
              <a
                href={shareLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 bg-[#0077B5] text-white rounded-lg hover:bg-[#006396] transition-colors"
              >
                <Linkedin size={16} className="mr-2" />
                LinkedIn
              </a>
              <a
                href={shareLinks.email}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Mail size={16} className="mr-2" />
                Email
              </a>
            </div>
          </div>

          {/* What You Can Do Next */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              🚀 What You Can Do Next:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-left p-6 bg-blue-50 rounded-xl border border-blue-200">
                <Globe size={32} className="text-blue-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Add to Your Marketing
                </h4>
                <p className="text-gray-600 mb-4">
                  Add your website URL to business cards, Instagram bio, Google
                  My Business, and all your marketing materials.
                </p>
                <div className="text-sm text-blue-600 font-medium">
                  ✓ Professional online presence
                </div>
              </div>

              <div className="text-left p-6 bg-green-50 rounded-xl border border-green-200">
                <Users size={32} className="text-green-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Start Getting Customers
                </h4>
                <p className="text-gray-600 mb-4">
                  Customers can now find you on Google, view your services, and
                  contact you directly through your professional website.
                </p>
                <div className="text-sm text-green-600 font-medium">
                  ✓ 24/7 customer acquisition
                </div>
              </div>

              <div className="text-left p-6 bg-purple-50 rounded-xl border border-purple-200">
                <Star size={32} className="text-purple-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Upgrade for More Features
                </h4>
                <p className="text-gray-600 mb-4">
                  Get custom URLs, 20 photos, analytics dashboard, and marketing
                  tools with our Professional plan.
                </p>
                <a
                  href="/pricing"
                  className="text-sm text-purple-600 font-medium hover:underline"
                >
                  ✓ View upgrade options →
                </a>
              </div>

              <div className="text-left p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                <Zap size={32} className="text-yellow-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Optimize Your Content
                </h4>
                <p className="text-gray-600 mb-4">
                  Add more photos, update your services, and keep your
                  information current to attract more customers.
                </p>
                <a
                  href={businessData.websiteUrl + "/edit"}
                  className="text-sm text-yellow-600 font-medium hover:underline"
                >
                  ✓ Edit your website →
                </a>
              </div>
            </div>
          </div>

          {/* Success Testimonial */}
          <div className="mt-12 bg-linear-to-r from-green-50 to-blue-50 rounded-2xl p-8 border border-green-200">
            <div className="flex items-center justify-center mb-6">
              <div className="text-4xl">🎯</div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              You Just Saved $2,000+ and Hours of Work!
            </h3>
            <p className="text-gray-700 mb-4">
              Professional website design typically costs $2,000-$5,000 and
              takes weeks to complete. You just built yours in 5 minutes for
              free!
            </p>
            <div className="text-sm text-green-600 font-semibold">
              💰 Professional website design: $2,500 ✅ FREE
              <br />⏰ Typical build time: 2-4 weeks ✅ 5 minutes
              <br />🔧 Technical skills required: Advanced ✅ None
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-12">
            <a
              href="/australia"
              className="inline-flex items-center bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl"
            >
              Explore Australian Businesses →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
