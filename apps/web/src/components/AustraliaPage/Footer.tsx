// @ts-nocheck
"use client";
import { Globe, Share2 as Facebook, AtSign as Twitter, Share2, Users, Star, TrendingUp, Zap } from "lucide-react";
import { getAussielooUrl, trackAussielooClick } from "@/utils/aussieloo-promo";
import { getCountry } from "@/utils/countries";

export function Footer({ country = "australia" }) {
  const countryConfig = getCountry(country);
  const t = countryConfig.ui || {
    browseCategories: "Browse Categories",
    popularCities: "Popular Cities",
    blog: "Blog & Guides",
    safety: "Safety Guide",
    help: "Help Center",
    freeHomepage: "Free Professional Business Homepage",
    getFreeHomepage: "Get Your Free Homepage →",
    browseBusinesses: "Browse Businesses",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    countries: "Countries",
  };
  const countryPath = countryConfig.path;
  const isAustralia = country === "australia";

  const handleAussielooClick = () => {
    trackAussielooClick("footer");
    window.open(getAussielooUrl("classifind"), "_blank");
  };

  return (
    <footer className="bg-gray-900 text-white mt-16">
      {/* Prominent ClassiFind Business Homepage CTA */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <Star
              className="inline-block text-yellow-400 animate-bounce"
              size={32}
            />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            ✨ {t.freeHomepage}?
          </h3>
          <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto">
            {isAustralia
              ? "Join Australian businesses with a free SEO-optimized homepage. Set up in 5 minutes. Share your link everywhere!"
              : `Free SEO-optimized business homepages for ${countryConfig.name}. Set up in 5 minutes. Share your link everywhere!`}
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
            <a
              href={`${countryPath}/build-website`}
              className="bg-white text-blue-600 px-10 py-5 rounded-full hover:bg-gray-100 transition-all font-bold text-xl shadow-2xl transform hover:scale-105 inline-flex items-center justify-center"
            >
              {t.getFreeHomepage}
            </a>
            <a
              href={`${countryPath}/browse`}
              className="bg-blue-800/50 text-white px-8 py-5 rounded-full hover:bg-blue-800 transition-all font-bold text-lg backdrop-blur-xs border-2 border-white/20"
            >
              {t.browseBusinesses}
            </a>
          </div>

          {/* Social Proof Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div>
              <Zap className="mx-auto mb-2 text-yellow-300" size={24} />
              <div className="text-2xl font-bold">5 Min</div>
              <div className="text-blue-100 text-sm">
                {isAustralia ? "Setup Time" : "Setup"}
              </div>
            </div>
            <div>
              <TrendingUp className="mx-auto mb-2 text-green-300" size={24} />
              <div className="text-2xl font-bold">100% Free</div>
              <div className="text-blue-100 text-sm">Forever</div>
            </div>
            <div>
              <Users className="mx-auto mb-2 text-purple-300" size={24} />
              <div className="text-2xl font-bold">{countryConfig.name}</div>
              <div className="text-blue-100 text-sm">
                {isAustralia ? "Businesses" : "Local Businesses"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Original Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                width={32}
                height={32}
                className="h-8 w-8 mr-2"
              />
              <span className="text-lg font-semibold">
                ClassiFind {countryConfig.name}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              {countryConfig.tagline} — free classifieds with AI-powered search,
              social sharing, and referral rewards. Find everything you need
              across {countryConfig.name}.
            </p>

            {/* Social Media Links */}
            <div className="space-y-3">
              <h4 className="font-medium text-white text-sm">
                Follow Us & Share
              </h4>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com/classifindau"
                  className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook
                    size={16}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span className="text-xs">Facebook</span>
                </a>
                <a
                  href="https://twitter.com/classifindau"
                  className="flex items-center space-x-2 text-gray-400 hover:text-sky-400 transition-colors group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter
                    size={16}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span className="text-xs">X/Twitter</span>
                </a>
                <div className="flex items-center space-x-2 text-gray-400">
                  <Share2 size={16} />
                  <span className="text-xs">Share & Earn</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.browseCategories}</h3>
            <div className="space-y-2 text-sm">
              {countryConfig.categories.map((cat) => (
                <a
                  key={cat.slug}
                  href={`${countryPath}/${cat.slug}`}
                  className="text-gray-400 hover:text-white block"
                >
                  {cat.emoji} {cat.name}
                  {cat.isNew && (
                    <span className="text-green-400 text-xs"> NEW</span>
                  )}
                </a>
              ))}
            </div>

            {/* AussieLoo promo - Australia only */}
            {isAustralia && countryConfig.showAussieloo && (
              <div className="mt-6">
                <h4 className="font-medium mb-3 text-sm">
                  Handy Tools for Aussies
                </h4>
                <button
                  onClick={handleAussielooClick}
                  className="text-gray-400 hover:text-white block text-sm text-left transition-colors"
                >
                  🚽 Need a Loo? Try AussieLoo – Toilets in 67 Languages
                </button>
              </div>
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources & Tips</h3>
            <div className="space-y-2 text-sm">
              <a
                href={`${countryPath}/blog`}
                className="text-gray-400 hover:text-white block flex items-center"
              >
                📚 {t.blog}
              </a>
              <a
                href={`${countryPath}/safety`}
                className="text-gray-400 hover:text-white block"
              >
                🛡️ {t.safety}
              </a>
              <a href="/help" className="text-gray-400 hover:text-white block">
                ❓ {t.help}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.popularCities}</h3>
            <div className="space-y-2 text-sm">
              {countryConfig.cities.map((city) => (
                <a
                  key={city.slug}
                  href={`${countryPath}/city/${city.slug}`}
                  className="text-gray-400 hover:text-white block"
                >
                  {city.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Trust & Transparency */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-sm text-gray-400">
                © 2026 ClassiFind.online. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                🌍 Global Business Directory • 🤖 AI-Powered • 🚀 Social Growth
                • 💯 100% Free Forever
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-xs text-gray-500">
              <div className="flex items-center space-x-4">
                <span className="flex items-center">✅ No Fees</span>
                <span className="flex items-center">🔒 Secure Platform</span>
                <span className="flex items-center">🚀 Fast & Reliable</span>
              </div>
              <div className="flex items-center space-x-2">
                <a href="/privacy" className="hover:text-white">
                  {t.privacy}
                </a>
                <span>•</span>
                <a href="/terms" className="hover:text-white">
                  {t.terms}
                </a>
                <span>•</span>
                <a href="/help" className="hover:text-white">
                  {t.support}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
