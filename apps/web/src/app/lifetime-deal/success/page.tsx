// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Check,
  Crown,
  Star,
  Gift,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";

export default function LifetimeDealSuccess() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const emailParam = urlParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-green-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-10 w-10 mr-3"
              />
              <div>
                <h1 className="text-xl font-bold text-white">ClassiFind</h1>
                <p className="text-xs text-green-200">Welcome, Founder!</p>
              </div>
            </div>
            <div className="flex items-center text-green-400">
              <Crown size={20} className="mr-2" />
              <span className="text-sm">Lifetime Member</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Hero */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-6">
              <Check size={48} className="text-white" />
            </div>
            <div className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white rounded-full text-sm font-bold mb-6 ml-4">
              <Crown size={16} className="mr-2" />
              LIFETIME ACCESS ACTIVATED!
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Welcome to the
            <br />
            <span className="text-yellow-400">Founder's Club! 🎉</span>
          </h1>

          <p className="text-2xl text-green-100 max-w-3xl mx-auto mb-8">
            Congratulations! You're now a lifetime member with exclusive founder
            benefits.
            <br />
            <span className="font-bold text-yellow-300">
              Your account: {email}
            </span>
          </p>
        </div>

        {/* What's Next */}
        <div className="bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10 mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            🚀 What's Next? Your Founder Journey Begins
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-6 border border-blue-400/30">
              <div className="flex items-center mb-4">
                <Globe size={24} className="text-blue-400 mr-3" />
                <h3 className="text-xl font-bold text-white">
                  Create Your First Business
                </h3>
              </div>
              <p className="text-blue-200 mb-4">
                Start with Australia (live) or any of the 11 countries launching
                this month. Custom URLs, unlimited photos, and priority ranking
                included.
              </p>
              <a
                href="/australia/claim"
                className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold"
              >
                Start in Australia
                <ArrowRight size={16} className="ml-1" />
              </a>
            </div>

            <div className="bg-linear-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-yellow-400/30">
              <div className="flex items-center mb-4">
                <Crown size={24} className="text-yellow-400 mr-3" />
                <h3 className="text-xl font-bold text-white">
                  Claim Your Founder Badge
                </h3>
              </div>
              <p className="text-yellow-200 mb-4">
                You now have an exclusive "Founder" badge that will appear on
                all your business listings forever. This shows you were an early
                supporter!
              </p>
              <div className="inline-flex items-center bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-semibold">
                <Star size={16} className="mr-2" />
                Founder Badge Active
              </div>
            </div>
          </div>
        </div>

        {/* Your Lifetime Benefits */}
        <div className="bg-linear-to-r from-green-500/10 to-blue-500/10 backdrop-blur-xs rounded-3xl p-8 border border-green-400/20 mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            🎯 Your Lifetime Benefits (Active Now)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Custom business URLs (yours forever)</span>
            </div>
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Unlimited photo uploads</span>
            </div>
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Priority search ranking</span>
            </div>
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Analytics dashboard</span>
            </div>
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Social media integration</span>
            </div>
            <div className="flex items-center text-green-400">
              <Check size={20} className="mr-3 shrink-0" />
              <span>Early access to all 16 countries</span>
            </div>
            <div className="flex items-center text-yellow-400">
              <Star size={20} className="mr-3 shrink-0" />
              <span>Exclusive founder badge</span>
            </div>
            <div className="flex items-center text-yellow-400">
              <Star size={20} className="mr-3 shrink-0" />
              <span>Priority customer support</span>
            </div>
            <div className="flex items-center text-yellow-400">
              <Star size={20} className="mr-3 shrink-0" />
              <span>All future features FREE forever</span>
            </div>
          </div>
        </div>

        {/* Country Access */}
        <div className="bg-white/5 backdrop-blur-xs rounded-3xl p-8 border border-white/10 mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            🌍 Your Global Access (16 Countries)
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {/* Live Countries */}
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇦🇺</div>
              <div className="text-sm font-semibold text-green-400">
                Australia
              </div>
              <div className="text-xs text-green-300">LIVE</div>
            </div>
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇬🇧</div>
              <div className="text-sm font-semibold text-green-400">UK</div>
              <div className="text-xs text-green-300">LIVE</div>
            </div>
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇨🇦</div>
              <div className="text-sm font-semibold text-green-400">Canada</div>
              <div className="text-xs text-green-300">LIVE</div>
            </div>
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇳🇿</div>
              <div className="text-sm font-semibold text-green-400">
                New Zealand
              </div>
              <div className="text-xs text-green-300">LIVE</div>
            </div>
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇿🇦</div>
              <div className="text-sm font-semibold text-green-400">
                South Africa
              </div>
              <div className="text-xs text-green-300">LIVE</div>
            </div>

            {/* Coming Soon Countries */}
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇩🇪</div>
              <div className="text-sm font-semibold text-blue-400">Germany</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇫🇷</div>
              <div className="text-sm font-semibold text-blue-400">France</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇪🇸</div>
              <div className="text-sm font-semibold text-blue-400">Spain</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇮🇹</div>
              <div className="text-sm font-semibold text-blue-400">Italy</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇸🇬</div>
              <div className="text-sm font-semibold text-blue-400">
                Singapore
              </div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇭🇰</div>
              <div className="text-sm font-semibold text-blue-400">
                Hong Kong
              </div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇯🇵</div>
              <div className="text-sm font-semibold text-blue-400">Japan</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇰🇷</div>
              <div className="text-sm font-semibold text-blue-400">
                South Korea
              </div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇧🇷</div>
              <div className="text-sm font-semibold text-blue-400">Brazil</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇲🇽</div>
              <div className="text-sm font-semibold text-blue-400">Mexico</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🇮🇳</div>
              <div className="text-sm font-semibold text-blue-400">India</div>
              <div className="text-xs text-blue-300">READY</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            🎯 Quick Actions to Get Started
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="/australia/claim"
              className="bg-linear-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl hover:from-green-400 hover:to-blue-400 transition-all transform hover:scale-105"
            >
              <Globe size={24} className="mx-auto mb-2" />
              Create Australia Business
            </a>

            <a
              href="/australia"
              className="bg-linear-to-r from-blue-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-400 hover:to-purple-400 transition-all transform hover:scale-105"
            >
              <Users size={24} className="mx-auto mb-2" />
              Browse Australia Directory
            </a>

            <a
              href="/"
              className="bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-400 hover:to-pink-400 transition-all transform hover:scale-105"
            >
              <Crown size={24} className="mx-auto mb-2" />
              View All Countries
            </a>
          </div>
        </div>

        {/* Contact Support */}
        <div className="text-center mt-16">
          <div className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 border border-white/10 inline-block">
            <h3 className="text-xl font-bold text-white mb-2">
              🛟 Need Help? Founder Priority Support
            </h3>
            <p className="text-blue-200 mb-4">
              As a founder member, you get priority support. Contact us anytime!
            </p>
            <div className="text-sm text-blue-300">
              Email:{" "}
              <span className="font-semibold">support@classifind.online</span>
              <br />
              Response time:{" "}
              <span className="font-semibold text-green-400">
                Within 2 hours for founders
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-xs mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-8 w-8 mr-3"
                loading="lazy"
                decoding="async"
              />
              <span className="text-lg font-semibold text-white">
                ClassiFind
              </span>
              <Crown size={20} className="ml-2 text-yellow-400" />
            </div>
            <p className="text-green-200 text-sm">
              Welcome to the Founder's Club! You're part of ClassiFind history.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
