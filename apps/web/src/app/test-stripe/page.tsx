// @ts-nocheck
"use client";

import { useState } from "react";
import { Crown, Sparkles, Zap, RefreshCw } from "lucide-react";
import useSubscription from "@/utils/useSubscription";
import useUser from "@/utils/useUser";
import SubscriptionStatus from "@/components/SubscriptionStatus";
import UpgradeButton from "@/components/UpgradeButton";

export default function StripeTestPage() {
  const { status, plan, isPremium, loading, refetchSubscription } =
    useSubscription();
  const { data: user, loading: userLoading } = useUser();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchSubscription();
    setRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              🧪 Stripe Integration Test
            </h1>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw
                size={16}
                className={`mr-2 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh Status
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* User Status */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            👤 User Authentication Status
          </h2>

          {userLoading ? (
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded-sm w-32 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded-sm w-48"></div>
            </div>
          ) : user ? (
            <div className="space-y-2">
              <div className="flex items-center text-green-600">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="font-semibold">Authenticated</span>
              </div>
              <p className="text-gray-600">Email: {user.email}</p>
              <p className="text-gray-600">Name: {user.name || "Not set"}</p>
              <p className="text-gray-600">ID: {user.id}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center text-orange-600">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                <span className="font-semibold">Not Authenticated</span>
              </div>

              {/* Auth Testing Section */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h3 className="font-bold text-orange-900 mb-3">
                  🔧 Test Authentication:
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Email Test */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-orange-800">
                      Test Email/Password:
                    </p>
                    <div className="flex space-x-2">
                      <a
                        href="/account/signin"
                        className="px-3 py-2 bg-blue-600 text-white rounded-sm text-sm hover:bg-blue-700 transition-colors"
                      >
                        Sign In
                      </a>
                      <a
                        href="/account/signup"
                        className="px-3 py-2 bg-green-600 text-white rounded-sm text-sm hover:bg-green-700 transition-colors"
                      >
                        Sign Up
                      </a>
                    </div>
                  </div>

                  {/* Google Test */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-orange-800">
                      Test Social Auth:
                    </p>
                    <div className="text-xs text-orange-700">
                      Try the Google/Facebook buttons on the sign-in page. If
                      they don't work, you may need to configure OAuth in the
                      Google Cloud Console.
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 rounded-sm text-xs text-yellow-800">
                  💡 <strong>Google OAuth Setup:</strong> If Google sign-in
                  isn't working, you may need to:
                  <br />• Set up OAuth 2.0 credentials in Google Cloud Console
                  <br />• Add your domain to authorized origins
                  <br />• Configure redirect URIs
                  <br />• Enable Google+ API (if required)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Subscription Status */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            💎 Subscription Status
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Current Status:</span>
              <SubscriptionStatus />
            </div>

            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-gray-200 rounded-sm w-32"></div>
                <div className="h-4 bg-gray-200 rounded-sm w-48"></div>
              </div>
            ) : (
              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Status:</span>{" "}
                  {status || "None"}
                </p>
                <p>
                  <span className="font-medium">Plan:</span> {plan || "Free"}
                </p>
                <p>
                  <span className="font-medium">Premium:</span>{" "}
                  {isPremium ? "✅ Yes" : "❌ No"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Test Payment Buttons */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🔥 Test Stripe Payments
          </h2>

          {!user ? (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <p className="text-orange-800">
                ⚠️ You need to be signed in to test payments
              </p>
            </div>
          ) : isPremium ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 flex items-center">
                <Crown size={20} className="mr-2" />🎉 You already have premium
                access! Thank you for your support.
              </p>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Professional Plan */}
            <div className="border-2 border-blue-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
              <div className="flex items-center mb-4">
                <Crown size={24} className="text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">
                  Professional
                </h3>
              </div>

              <div className="text-3xl font-bold text-blue-600 mb-4">
                $24<span className="text-lg text-gray-500">/month</span>
              </div>

              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>✓ Custom URL (yourname.classifind.com)</li>
                <li>✓ 20-photo gallery</li>
                <li>✓ Analytics dashboard</li>
                <li>✓ Priority support</li>
                <li>✓ Featured placement</li>
              </ul>

              <UpgradeButton plan="professional" className="w-full" />
            </div>

            {/* VIP Plan */}
            <div className="border-2 border-purple-200 rounded-xl p-6 hover:border-purple-400 transition-colors relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold">
                MOST POPULAR
              </div>

              <div className="flex items-center mb-4">
                <Sparkles size={24} className="text-purple-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">
                  VIP Business
                </h3>
              </div>

              <div className="text-3xl font-bold text-purple-600 mb-4">
                $49<span className="text-lg text-gray-500">/month</span>
              </div>

              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>✓ Everything in Professional</li>
                <li>✓ Personal account manager</li>
                <li>✓ Marketing automation</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Custom domain setup</li>
              </ul>

              <UpgradeButton plan="vip" className="w-full" />
            </div>

            {/* Lifetime Plan */}
            <div className="border-2 border-green-200 rounded-xl p-6 hover:border-green-400 transition-colors">
              <div className="flex items-center mb-4">
                <Zap size={24} className="text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">Lifetime</h3>
              </div>

              <div className="text-3xl font-bold text-green-600 mb-4">
                $199<span className="text-lg text-gray-500"> once</span>
              </div>

              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>✓ Professional features forever</li>
                <li>✓ No monthly payments</li>
                <li>✓ Lifetime updates</li>
                <li>✓ Priority support</li>
                <li>✓ Save $941 over 5 years</li>
              </ul>

              <UpgradeButton plan="lifetime" className="w-full" />
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-bold text-blue-900 mb-2">🧪 Testing Notes:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use Stripe test card: 4242 4242 4242 4242</li>
              <li>• Any future expiry date and any CVC</li>
              <li>• All plans include a 7-day free trial</li>
              <li>• Payments are processed securely through Stripe</li>
            </ul>
          </div>
        </div>

        {/* Developer Info */}
        <div className="bg-gray-900 text-white rounded-2xl p-8 mt-8">
          <h2 className="text-2xl font-bold mb-6">🔧 Developer Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-bold text-gray-300 mb-2">API Endpoints:</h3>
              <ul className="space-y-1 text-gray-400">
                <li>• POST /api/stripe-checkout-link</li>
                <li>• POST /api/get-subscription-status</li>
                <li>• POST /api/homepage/create</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-300 mb-2">Database Tables:</h3>
              <ul className="space-y-1 text-gray-400">
                <li>• auth_users (subscription columns)</li>
                <li>• premium_subscriptions</li>
                <li>• business_homepages</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-300 mb-2">Stripe Account:</h3>
              <ul className="space-y-1 text-gray-400">
                <li>• Account ID: acct_1STjoLRee7vOQ1tH</li>
                <li>• Currency: AUD (Australian Dollars)</li>
                <li>• Business: ClassiFind.online</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-300 mb-2">Features:</h3>
              <ul className="space-y-1 text-gray-400">
                <li>• 7-day free trials</li>
                <li>• Subscription management</li>
                <li>• Lifetime payments</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
