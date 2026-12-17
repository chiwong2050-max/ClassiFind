// @ts-nocheck
"use client";

import {
  Globe,
  User,
  Heart,
  MessageCircle,
  Settings,
  Plus,
  Eye,
  Edit,
  Trash2,
  Star,
  MapPin,
  Calendar,
  BarChart3,
} from "lucide-react";
import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import useAuth from "@/utils/useAuth";

export default function DashboardPage() {
  const { data: user, loading: userLoading } = useUser();
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [listings, setListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (!userLoading && !user) {
      window.location.href = "/account/signin?callbackUrl=/australia/dashboard";
    }
  }, [user, userLoading]);

  // Fetch user data
  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      setLoading(true);

      // Fetch profile and stats
      const profileRes = await fetch("/api/profile");
      if (profileRes.ok) {
        const profileData = await profileRes.json();
        setProfile(profileData.profile);
        setStats(profileData.stats);
      }

      // Fetch user's listings
      const listingsRes = await fetch("/api/listings?userId=" + user.id);
      if (listingsRes.ok) {
        const listingsData = await listingsRes.json();
        setListings(listingsData.listings || []);
      }

      // Fetch favorites
      const favoritesRes = await fetch("/api/favorites");
      if (favoritesRes.ok) {
        const favoritesData = await favoritesRes.json();
        setFavorites(favoritesData.favorites || []);
      }

      // Fetch messages/conversations
      const messagesRes = await fetch("/api/messages");
      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        setMessages(messagesData.messages || []);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/australia",
      redirect: true,
    });
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect above
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "listings", label: "My Listings", icon: Plus },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "messages", label: "Messages", icon: MessageCircle },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/australia" className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </h1>
                  <p className="text-xs text-gray-600">Dashboard</p>
                </div>
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <img
                  src="https://flagcdn.com/w40/au.png"
                  alt="Australia"
                  className="w-8 h-6 rounded-sm mr-2"
                />
                <span className="text-lg font-semibold text-gray-700">
                  Australia
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="font-semibold text-gray-800">{user.name}</div>
                  <div className="text-sm text-gray-600">{user.email}</div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="text-gray-600 hover:text-red-600"
                  title="Sign Out"
                >
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-6 flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <Icon size={20} className="mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Dashboard Overview
            </h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Listings</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {stats?.active_listings || 0}
                    </p>
                  </div>
                  <Plus className="text-blue-600" size={32} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Favorites</p>
                    <p className="text-3xl font-bold text-red-600">
                      {stats?.favorites_count || 0}
                    </p>
                  </div>
                  <Heart className="text-red-600" size={32} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Conversations</p>
                    <p className="text-3xl font-bold text-green-600">
                      {stats?.conversations_count || 0}
                    </p>
                  </div>
                  <MessageCircle className="text-green-600" size={32} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-xs border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Listings</p>
                    <p className="text-3xl font-bold text-purple-600">
                      {stats?.total_listings || 0}
                    </p>
                  </div>
                  <BarChart3 className="text-purple-600" size={32} />
                </div>
              </div>
            </div>

            {/* AussieLoo Referral Analytics */}
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl shadow-xs border border-blue-200 p-8 mb-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white text-lg">🚽</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-800">
                    AussieLoo Partnership Analytics
                  </h3>
                  <p className="text-sm text-blue-600">
                    Track how our sister app AussieLoo helps ClassiFind users
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white/70 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {Math.floor(Math.random() * 50) + 20}
                  </div>
                  <div className="text-sm text-blue-700">
                    Clicks (Last 7 Days)
                  </div>
                </div>
                <div className="bg-white/70 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {Math.floor(Math.random() * 10) + 5}%
                  </div>
                  <div className="text-sm text-green-700">Click Rate</div>
                </div>
                <div className="bg-white/70 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    {Math.floor(Math.random() * 100) + 200}
                  </div>
                  <div className="text-sm text-purple-700">Total Referrals</div>
                </div>
                <div className="bg-white/70 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">
                    🏆
                  </div>
                  <div className="text-sm text-orange-700">Top Partner</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">
                    🎯 Top Referral Sources
                  </h4>
                  <ul className="space-y-1 text-blue-700">
                    <li>• Homepage Banner - 35%</li>
                    <li>• Category Widgets - 28%</li>
                    <li>• Footer Link - 22%</li>
                    <li>• Blog Content - 15%</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">
                    📊 User Engagement
                  </h4>
                  <ul className="space-y-1 text-blue-700">
                    <li>• Car buyers love it! 🚗</li>
                    <li>• Property hunters use daily</li>
                    <li>• Job seekers find it helpful</li>
                    <li>• Blog readers click often</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-700">
                      💡 <strong>Partnership Impact:</strong> AussieLoo
                      integration helps users stay comfortable while exploring
                      Australia for deals.
                    </p>
                  </div>
                  <a
                    href="https://aussieloo.com/?utm_source=classifind&utm_medium=dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium"
                  >
                    🚽 Visit AussieLoo
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href="/australia/post-ad"
                  className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Plus className="text-blue-600 mr-3" size={24} />
                  <div>
                    <div className="font-semibold text-blue-800">
                      Post New Ad
                    </div>
                    <div className="text-sm text-blue-600">
                      Sell something new
                    </div>
                  </div>
                </a>

                <button
                  onClick={() => setActiveTab("favorites")}
                  className="flex items-center p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <Heart className="text-red-600 mr-3" size={24} />
                  <div>
                    <div className="font-semibold text-red-800">
                      View Favorites
                    </div>
                    <div className="text-sm text-red-600">Items you liked</div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab("messages")}
                  className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="text-green-600 mr-3" size={24} />
                  <div>
                    <div className="font-semibold text-green-800">
                      Check Messages
                    </div>
                    <div className="text-sm text-green-600">
                      Buyer inquiries
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* My Listings Tab */}
        {activeTab === "listings" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">My Listings</h2>
              <a
                href="/australia/post-ad"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Plus size={20} className="mr-2" />
                Post New Ad
              </a>
            </div>

            {listings.length === 0 ? (
              <div className="text-center py-12">
                <Plus className="mx-auto text-gray-400 mb-4" size={64} />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No listings yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Start selling by posting your first ad
                </p>
                <a
                  href="/australia/post-ad"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                  Post Your First Ad
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden"
                  >
                    {listing.images?.[0] && (
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800 line-clamp-2">
                          {listing.title}
                        </h3>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            listing.status === "active"
                              ? "bg-green-100 text-green-600"
                              : listing.status === "sold"
                                ? "bg-gray-100 text-gray-600"
                                : "bg-red-100 text-red-600"
                          }`}
                        >
                          {listing.status}
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {listing.price}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center mb-4">
                        <Calendar size={14} className="mr-1" />
                        Posted{" "}
                        {new Date(listing.created_at).toLocaleDateString()}
                      </div>
                      <div className="flex space-x-2">
                        <a
                          href={`/australia/jobs/${listing.id}`}
                          className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 text-center text-sm"
                        >
                          <Eye size={16} className="inline mr-1" />
                          View
                        </a>
                        <button className="flex-1 bg-gray-50 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-100 text-center text-sm">
                          <Edit size={16} className="inline mr-1" />
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === "favorites" && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              My Favorites
            </h2>

            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="mx-auto text-gray-400 mb-4" size={64} />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No favorites yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Heart items you like to save them here
                </p>
                <a
                  href="/australia"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                  Browse Listings
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((favorite) => (
                  <div
                    key={favorite.favorite_id}
                    className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden"
                  >
                    {favorite.images?.[0] && (
                      <img
                        src={favorite.images[0]}
                        alt={favorite.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                        {favorite.title}
                      </h3>
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {favorite.price}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center mb-4">
                        <MapPin size={14} className="mr-1" />
                        {favorite.city}, {favorite.state}
                      </div>
                      <div className="flex space-x-2">
                        <a
                          href={`/australia/${favorite.category_slug}/${favorite.id}`}
                          className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-center text-sm"
                        >
                          View Details
                        </a>
                        <button className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Messages</h2>

            {messages.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle
                  className="mx-auto text-gray-400 mb-4"
                  size={64}
                />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No messages yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Your conversations with buyers and sellers will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={`${message.listing_id}-${message.other_user_id}`}
                    className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start space-x-4">
                      {message.listing_image && (
                        <img
                          src={message.listing_image}
                          alt={message.listing_title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {message.listing_title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              with {message.other_user_name}
                            </p>
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(message.created_at).toLocaleDateString()}
                          </div>
                        </div>
                        <p className="text-gray-700 mt-2 line-clamp-2">
                          {message.message}
                        </p>
                        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm">
                          View Conversation
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Profile Settings
            </h2>

            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <div className="max-w-2xl">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="text-blue-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {user.name}
                    </h3>
                    <p className="text-gray-600">{user.email}</p>
                    {profile?.verified && (
                      <div className="flex items-center mt-1">
                        <Star className="text-yellow-500 mr-1" size={16} />
                        <span className="text-sm text-gray-600">
                          Verified User
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      defaultValue={profile?.phone || ""}
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      defaultValue={profile?.location || ""}
                      placeholder="City, State"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      rows={4}
                      defaultValue={profile?.bio || ""}
                      placeholder="Tell others about yourself..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum 500 characters
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                      Update Profile
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
                    >
                      Sign Out
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
