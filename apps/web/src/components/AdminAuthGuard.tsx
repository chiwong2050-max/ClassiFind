// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { Shield, Lock, AlertTriangle } from "lucide-react";
import useUser from "@/utils/useUser";

export default function AdminAuthGuard({ children }) {
  const { data: user, loading } = useUser();
  const [isAuthorized, setIsAuthorized] = useState(false);

  // ⚠️ IMPORTANT: Add your admin email addresses here! ⚠️
  // Replace these with your actual admin email addresses
  const adminEmails = [
    "admin@classifind.com",
    "admin@createanything.com",
    // 👆 ADD YOUR ADMIN EMAIL HERE 👆
    // Example: "your-email@domain.com",
  ];

  useEffect(() => {
    if (!loading && user) {
      // Check if user is an admin
      const isAdmin = adminEmails.includes(user.email.toLowerCase());
      setIsAuthorized(isAdmin);
    }
  }, [user, loading]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Verifying Access...
          </h2>
          <p className="text-gray-600">Checking admin credentials</p>
        </div>
      </div>
    );
  }

  // Show login required
  if (!user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-2xl border border-red-200">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="text-red-600" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              🔒 Admin Authentication Required
            </h2>
            <p className="text-gray-600 mb-6">
              You must be signed in as an administrator to access this admin
              dashboard.
            </p>
            <a
              href="/account/signin?callbackUrl=/admin"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-block"
            >
              Sign In to Continue
            </a>
            <a
              href="/"
              className="block mt-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Show unauthorized access
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-linear-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-2xl border border-red-200">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="text-red-600" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              🚫 Access Denied
            </h2>
            <p className="text-gray-600 mb-2">
              Your account doesn't have admin permissions for this ClassiFind
              admin area.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Signed in as:{" "}
              <span className="font-mono text-blue-600">{user.email}</span>
            </p>

            {/* Developer Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-start">
                <AlertTriangle
                  className="text-yellow-600 mr-2 shrink-0 mt-0.5"
                  size={16}
                />
                <div className="text-yellow-800 text-xs">
                  <strong>Developer:</strong> To add admin access, edit{" "}
                  <code className="bg-yellow-200 px-1 rounded-sm">
                    /src/components/AdminAuthGuard.jsx
                  </code>{" "}
                  and add "{user.email}" to the adminEmails array.
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href="/"
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-block"
              >
                Back to Home
              </a>
              <a
                href="/account/logout"
                className="block text-gray-600 hover:text-gray-800 transition-colors"
              >
                Sign Out
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // User is authenticated and authorized - show admin content
  return (
    <div>
      {/* Admin Security Header */}
      <div className="bg-linear-to-r from-green-600 to-green-700 text-white p-2 text-center text-sm font-medium">
        <Shield size={16} className="inline mr-2" />🔐 Admin Access Active -{" "}
        {user.email} | ClassiFind Admin Dashboard
      </div>
      {children}
    </div>
  );
}
