// @ts-nocheck
"use client";
import { Globe, Plus, LogIn, User, Heart, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { getCountry } from "@/utils/countries";

export function Header({ user, userLoading, country = "australia" }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const countryConfig = getCountry(country);
  const t = countryConfig.ui || {
    postAd: "Post Ad",
    signIn: "Sign In",
    signUp: "Sign Up",
    signOut: "Sign Out",
    dashboard: "Dashboard",
    myFavorites: "My Favorites",
    messages: "Messages",
  };
  const countryPath = countryConfig.path;

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest(".user-menu-container")) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                width={48}
                height={48}
                className="h-12 w-12 mr-3"
              />
              <div>
                <div className="text-2xl font-bold text-blue-600">ClassiFind</div>
                <p className="text-xs text-gray-600">
                  Global Business Directory
                </p>
              </div>
            </a>
          </div>

          {/* Country Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <img
                src={countryConfig.flag}
                alt={countryConfig.name}
                width={32}
                height={24}
                className="w-8 h-6 rounded-sm mr-2"
              />
              <span className="text-lg font-semibold text-gray-700">
                {countryConfig.name}
              </span>
            </div>

            {/* User Authentication */}
            {userLoading ? (
              <div className="w-8 h-8 animate-pulse bg-gray-200 rounded-full"></div>
            ) : user ? (
              <div className="relative user-menu-container">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User size={16} className="text-blue-600" />
                  </div>
                  <span className="font-medium">{user.name}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-3 border-b border-gray-100">
                      <div className="font-medium text-gray-800">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-600">{user.email}</div>
                    </div>
                    <div className="py-2">
                      <a
                        href={`${countryPath}/dashboard`}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <User size={16} className="mr-3" />
                        {t.dashboard}
                      </a>
                      <a
                        href={`${countryPath}/dashboard?tab=favorites`}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Heart size={16} className="mr-3" />
                        {t.myFavorites}
                      </a>
                      <a
                        href={`${countryPath}/dashboard?tab=messages`}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <MessageCircle size={16} className="mr-3" />
                        {t.messages}
                      </a>
                    </div>
                    <div className="border-t border-gray-100 py-2">
                      <a
                        href="/account/logout"
                        className="block px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        {t.signOut}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <a
                  href="/account/signin"
                  className="text-gray-700 hover:text-blue-600 font-medium flex items-center"
                >
                  <LogIn size={16} className="mr-1" />
                  {t.signIn}
                </a>
                <a
                  href="/account/signup"
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 font-medium"
                >
                  {t.signUp}
                </a>
              </div>
            )}

            <a
              href={
                user
                  ? `${countryPath}/post-ad`
                  : `/account/signin?callbackUrl=${countryPath}/post-ad`
              }
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Plus size={16} className="mr-1" />
              {t.postAd}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
