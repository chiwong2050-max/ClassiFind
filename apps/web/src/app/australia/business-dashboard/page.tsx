// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Globe,
  Eye,
  TrendingUp,
  Share2,
  Mail,
  Copy,
  Check,
  ExternalLink,
  BarChart3,
  Calendar,
  Users,
  MessageCircle,
} from "lucide-react";

export default function BusinessDashboard() {
  const [slug, setSlug] = useState("");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copiedItem, setCopiedItem] = useState(null);
  const [achievements, setAchievements] = useState(null);

  useEffect(() => {
    // Get slug from URL params
    const params = new URLSearchParams(window.location.search);
    const slugParam = params.get("slug");

    if (slugParam) {
      setSlug(slugParam);
      fetchStats(slugParam);
    } else {
      setError("No business slug provided");
      setLoading(false);
    }
  }, []);

  const fetchStats = async (businessSlug) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/dashboard/stats?slug=${businessSlug}`);

      if (!response.ok) {
        throw new Error("Failed to fetch stats");
      }

      const data = await response.json();
      setStats(data);

      // Fetch achievements
      if (data.business?.id) {
        fetchAchievements(data.business.id);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
      setError("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  const fetchAchievements = async (businessId) => {
    try {
      const response = await fetch(
        `/api/achievements/check?business_id=${businessId}`,
      );
      if (response.ok) {
        const data = await response.json();
        setAchievements(data);
      }
    } catch (error) {
      console.error("Error fetching achievements:", error);
    }
  };

  const businessUrl = `https://classifind.online/australia/${slug}`;

  const copyToClipboard = (text, item) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(item);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const shareOn = (platform, message) => {
    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(businessUrl)}`,
          "_blank",
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(message + " " + businessUrl)}`,
          "_blank",
        );
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(message + " " + businessUrl)}`,
          "_blank",
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(businessUrl)}`,
          "_blank",
        );
        break;
    }
  };

  // Email templates
  const emailTemplates = stats
    ? [
        {
          title: "Professional Introduction",
          subject: `Check out my business: ${stats.business.name}`,
          body: `Hi there,

I wanted to share my business homepage with you:

${businessUrl}

You can find all my contact information, services, and more on my page.

Looking forward to working with you!

Best regards,
${stats.business.owner}
${stats.business.name}`,
        },
        {
          title: "Customer Newsletter",
          subject: `${stats.business.name} - Easy ways to reach us`,
          body: `Dear valued customer,

We've created a new homepage where you can easily find:
• Our services and pricing
• Contact information
• Location and hours
• Latest updates

Visit us at: ${businessUrl}

Thank you for your continued support!

${stats.business.owner}
${stats.business.name}`,
        },
        {
          title: "Partnership Inquiry",
          subject: `Partnership Opportunity - ${stats.business.name}`,
          body: `Hello,

I'd love to explore potential partnership opportunities with you.

You can learn more about my business here: ${businessUrl}

I believe we could create great value together. Let me know if you'd be interested in discussing further.

Best regards,
${stats.business.owner}
${stats.business.name}`,
        },
      ]
    : [];

  // Social media templates
  const socialTemplates = stats
    ? [
        {
          platform: "Instagram",
          icon: "📸",
          message: `Check out my business page! Everything you need to know in one place 👉 Link in bio! #${stats.business.city} #SmallBusiness #Local`,
        },
        {
          platform: "Facebook",
          icon: "👍",
          message: `🎉 I'm excited to share my new business homepage! Find all my services, contact info, and more here:`,
        },
        {
          platform: "Twitter",
          icon: "🐦",
          message: `Check out my business page for ${stats.business.name} in ${stats.business.city}! All my services and contact info in one place:`,
        },
        {
          platform: "LinkedIn",
          icon: "💼",
          message: `I'm pleased to share my professional business homepage. Connect with me to learn more about my services:`,
        },
        {
          platform: "WhatsApp Status",
          icon: "💬",
          message: `New business page live! Check out my services 👉 ${businessUrl}`,
        },
      ]
    : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-6xl mb-4">📊</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Dashboard Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error || "Unable to load your dashboard. Please check your link."}
          </p>
          <a
            href="/australia/claim"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
          >
            Claim Your Business
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-linear-to-r from-white to-blue-50 shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <a
              href="/"
              className="flex items-center hover:opacity-90 transition-opacity"
            >
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-12 w-12 mr-3 rounded-lg shadow-xs"
              />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600 font-medium">
                  Business Dashboard
                </p>
              </div>
            </a>
            <div className="flex items-center space-x-4">
              <a
                href={`/australia/${slug}`}
                target="_blank"
                className="flex items-center text-blue-600 hover:text-blue-700 font-medium px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-xs border border-blue-200"
              >
                <ExternalLink size={18} className="mr-2" />
                View Page
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {stats.business.owner}! 👋
          </h2>
          <p className="text-gray-600 mb-2">
            Dashboard for <strong>{stats.business.name}</strong>
          </p>
          <a
            href="/australia/leaderboard"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            🏆 View Leaderboard - See how you rank against other businesses!
          </a>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Eye className="text-blue-600" size={32} />
              <span className="text-sm font-medium text-gray-500">
                Total Views
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats.business.totalViews}
            </div>
            <div className="text-sm text-gray-500 mt-1">All time</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-green-600" size={32} />
              <span className="text-sm font-medium text-gray-500">
                This Week
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats.stats.last7Days}
            </div>
            <div className="text-sm text-green-600 mt-1">📈 Growing</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-purple-600" size={32} />
              <span className="text-sm font-medium text-gray-500">
                This Month
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats.stats.last30Days}
            </div>
            <div className="text-sm text-gray-500 mt-1">Last 30 days</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-orange-600" size={32} />
              <span className="text-sm font-medium text-gray-500">Today</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats.stats.today}
            </div>
            <div className="text-sm text-orange-600 mt-1">🔥 Right now</div>
          </div>
        </div>

        {/* Achievements Section - NEW */}
        {achievements && (
          <div className="bg-linear-to-br from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  🏆 Your Achievements
                </h3>
                <p className="text-purple-100">
                  {achievements.unlockedCount} of {achievements.totalCount}{" "}
                  unlocked
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold">
                  {achievements.unlockedCount}
                </div>
                <div className="text-purple-200 text-sm">badges earned</div>
              </div>
            </div>

            {/* Progress to next milestone */}
            {achievements.nextMilestone && (
              <div className="bg-white/20 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">
                    Next: {achievements.nextMilestone.name}
                  </span>
                  <span className="font-bold">
                    {achievements.nextMilestone.viewsNeeded} views to go!
                  </span>
                </div>
                <div className="w-full bg-white/30 rounded-full h-3">
                  <div
                    className="bg-white rounded-full h-3 transition-all"
                    style={{
                      width: `${Math.min(
                        (achievements.viewCount /
                          achievements.nextMilestone.threshold) *
                          100,
                        100,
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>
            )}

            {/* Unlocked badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {achievements.allAchievements.slice(0, 8).map((achievement) => {
                const isUnlocked = achievements.unlocked.some(
                  (u) => u.achievement_type === achievement.type,
                );
                return (
                  <div
                    key={achievement.type}
                    className={`rounded-lg p-4 text-center transition-all ${
                      isUnlocked
                        ? "bg-white text-purple-600 shadow-lg transform scale-105"
                        : "bg-white/20 opacity-50"
                    }`}
                  >
                    <div className="text-3xl mb-2">{achievement.emoji}</div>
                    <div
                      className={`text-xs font-bold ${
                        isUnlocked ? "" : "text-white"
                      }`}
                    >
                      {achievement.name}
                    </div>
                    {!isUnlocked && (
                      <div className="text-xs text-purple-200 mt-1">
                        {achievement.threshold} views
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <p className="text-purple-100 text-sm">
                Keep sharing your page to unlock all achievements! 🚀
              </p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            📢 Share Your Page & Get More Views!
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() =>
                shareOn(
                  "facebook",
                  `Check out my business: ${stats.business.name}!`,
                )
              }
              className="bg-white text-blue-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold"
            >
              📘 Facebook
            </button>
            <button
              onClick={() =>
                shareOn(
                  "twitter",
                  `Check out ${stats.business.name} in ${stats.business.city}!`,
                )
              }
              className="bg-white text-blue-400 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold"
            >
              🐦 Twitter
            </button>
            <button
              onClick={() => shareOn("whatsapp", `Check out my business page!`)}
              className="bg-white text-green-600 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold"
            >
              💬 WhatsApp
            </button>
            <button
              onClick={() =>
                shareOn("linkedin", `Visit my professional business page`)
              }
              className="bg-white text-blue-700 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold"
            >
              💼 LinkedIn
            </button>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* View Sources */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="mr-2 text-blue-600" size={24} />
              Where Your Views Come From
            </h3>
            {stats.stats.referrers.length > 0 ? (
              <div className="space-y-3">
                {stats.stats.referrers.map((ref, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <span className="font-medium text-gray-900">
                        {ref.source}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="text-sm text-gray-500 mr-3">
                        {ref.views} views
                      </div>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${(ref.views / stats.stats.last30Days) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No views yet. Start sharing your page to see where visitors come
                from!
              </p>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calendar className="mr-2 text-purple-600" size={24} />
              Recent Views (Last 7 Days)
            </h3>
            {stats.stats.viewHistory.slice(0, 7).length > 0 ? (
              <div className="space-y-3">
                {stats.stats.viewHistory.slice(0, 7).map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="text-gray-700">
                      {new Date(day.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <div className="flex items-center">
                      <span className="font-bold text-gray-900 mr-3">
                        {day.views}
                      </span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min((day.views / Math.max(...stats.stats.viewHistory.slice(0, 7).map((d) => d.views))) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No views yet. Share your page to get started!
              </p>
            )}
          </div>
        </div>

        {/* Email Templates */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
            <Mail className="mr-3 text-blue-600" size={28} />📧 Email Templates
          </h3>
          <p className="text-gray-600 mb-6">
            Copy these templates to promote your business via email
          </p>

          <div className="space-y-4">
            {emailTemplates.map((template, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all"
              >
                <h4 className="font-bold text-gray-900 mb-3 text-lg">
                  {template.title}
                </h4>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    Subject: {template.subject}
                  </div>
                  <div className="text-sm text-gray-600 whitespace-pre-line">
                    {template.body}
                  </div>
                </div>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `Subject: ${template.subject}\n\n${template.body}`,
                      `email-${index}`,
                    )
                  }
                  className="flex items-center justify-center w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {copiedItem === `email-${index}` ? (
                    <>
                      <Check size={18} className="mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={18} className="mr-2" />
                      Copy Template
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Templates */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
            <MessageCircle className="mr-3 text-purple-600" size={28} />📱
            Social Media Post Templates
          </h3>
          <p className="text-gray-600 mb-6">
            Ready-to-post messages for your social media
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {socialTemplates.map((template, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all"
              >
                <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                  <span className="text-2xl mr-2">{template.icon}</span>
                  {template.platform}
                </h4>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700">{template.message}</p>
                  {template.platform !== "Instagram" && (
                    <p className="text-xs text-blue-600 mt-2 break-all">
                      {businessUrl}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      copyToClipboard(
                        template.platform === "Instagram"
                          ? template.message
                          : `${template.message} ${businessUrl}`,
                        `social-${index}`,
                      )
                    }
                    className="flex items-center justify-center bg-gray-100 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
                  >
                    {copiedItem === `social-${index}` ? (
                      <>
                        <Check size={16} className="mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={16} className="mr-1" />
                        Copy
                      </>
                    )}
                  </button>
                  {template.platform !== "Instagram" &&
                    template.platform !== "WhatsApp Status" && (
                      <button
                        onClick={() =>
                          shareOn(
                            template.platform.toLowerCase(),
                            template.message,
                          )
                        }
                        className="flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                      >
                        <Share2 size={16} className="mr-1" />
                        Share
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Tips */}
        <div className="bg-linear-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">💡 Tips to Get More Views</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h4 className="font-bold mb-1">Add to Instagram Bio</h4>
                <p className="text-green-100 text-sm">
                  Put your ClassiFind URL in your Instagram bio for instant
                  traffic
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h4 className="font-bold mb-1">Email Signature</h4>
                <p className="text-green-100 text-sm">
                  Add it to every email you send automatically
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h4 className="font-bold mb-1">Share Weekly</h4>
                <p className="text-green-100 text-sm">
                  Post your link on social media at least once per week
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">✅</span>
              <div>
                <h4 className="font-bold mb-1">Print Materials</h4>
                <p className="text-green-100 text-sm">
                  Add your URL to business cards, flyers, and receipts
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bookmark This Page Banner */}
      <div className="bg-blue-600 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-2">
            🔖 Bookmark This Dashboard!
          </h3>
          <p className="text-blue-100 mb-4">
            Save this page to check your stats anytime:{" "}
            <strong className="text-white break-all">
              {typeof window !== "undefined" ? window.location.href : ""}
            </strong>
          </p>
          <button
            onClick={() =>
              copyToClipboard(
                typeof window !== "undefined" ? window.location.href : "",
                "dashboard-url",
              )
            }
            className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-bold"
          >
            {copiedItem === "dashboard-url"
              ? "✓ Copied!"
              : "Copy Dashboard Link"}
          </button>
        </div>
      </div>
    </div>
  );
}
