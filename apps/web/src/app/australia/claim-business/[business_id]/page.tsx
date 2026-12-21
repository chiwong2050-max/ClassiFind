// @ts-nocheck
"use client";
import { useParams as __useParams } from "next/navigation";

import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import { Header } from "@/components/AustraliaPage/Header";
import { Footer } from "@/components/AustraliaPage/Footer";
import {
  CheckCircle,
  AlertTriangle,
  Phone,
  Mail,
  FileText,
  Crown,
  ArrowLeft,
} from "lucide-react";

export default function ClaimBusinessPage({ params: __paramsPromise }) {
  const params = __useParams() as any;
  const { business_id } = params;
  const { data: user, loading: userLoading } = useUser();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState("email_domain");
  const [formData, setFormData] = useState({
    contact_name: "",
    contact_email: "",
    phone_number: "",
    business_email_domain: "",
    upload_document: "",
  });
  const [claimResult, setClaimResult] = useState(null);

  useEffect(() => {
    fetchBusiness();
  }, [business_id]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        contact_name: user.name || "",
        contact_email: user.email || "",
      }));
    }
  }, [user]);

  const fetchBusiness = async () => {
    try {
      const response = await fetch(`/api/homepage/${encodeURIComponent(String(business_id))}`);
      if (response.ok) {
        const data = await response.json();
        setBusiness(data.business ?? data);
      } else {
        setBusiness(null);
      }
    } catch (error) {
      console.error("Error fetching business:", error);
      setBusiness(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async (e) => {
    e.preventDefault();
    setClaiming(true);

    try {
      const response = await fetch("/api/claim/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_id: parseInt(String(business?.id ?? business_id), 10),
          verification_method: verificationMethod,
          contact_name: formData.contact_name,
          contact_email: formData.contact_email,
          phone_number: formData.phone_number,
          business_email_domain: formData.business_email_domain,
          upload_document: formData.upload_document,
        }),
      });

      const result = await response.json();
      setClaimResult(result);
    } catch (error) {
      console.error("Error claiming business:", error);
      setClaimResult({
        error: "Failed to submit claim. Please try again.",
      });
    } finally {
      setClaiming(false);
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} userLoading={userLoading} />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} userLoading={userLoading} />
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <AlertTriangle className="mx-auto mb-4 text-orange-500" size={48} />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Business not found
            </h2>
            <p className="text-gray-600 mb-6">
              We couldn&apos;t find that business listing. It may have been removed or the link may be incorrect.
            </p>
            <a
              href="/australia/claim"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Search for a business to claim
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} userLoading={userLoading} />
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <AlertTriangle className="mx-auto mb-4 text-orange-500" size={48} />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Sign In Required
            </h2>
            <p className="text-gray-600 mb-6">
              You need to sign in to claim a business listing.
            </p>
            <a
              href="/account/signin"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Sign In to Continue
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (business.claim_status === "claimed") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} userLoading={userLoading} />
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <CheckCircle className="mx-auto mb-4 text-green-500" size={48} />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Already Claimed
            </h2>
            <p className="text-gray-600 mb-6">
              This business has already been claimed by another user.
            </p>
            <a
              href={`/australia/${business.slug}`}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Business Page
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (claimResult) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} userLoading={userLoading} />
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            {claimResult.error ? (
              <>
                <AlertTriangle
                  className="mx-auto mb-4 text-red-500"
                  size={48}
                />
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Claim Failed
                </h2>
                <p className="text-gray-600 mb-6">{claimResult.error}</p>
              </>
            ) : (
              <>
                <CheckCircle
                  className="mx-auto mb-4 text-green-500"
                  size={48}
                />
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {claimResult.auto_approved
                    ? "Claim Approved!"
                    : "Claim Submitted!"}
                </h2>
                <p className="text-gray-600 mb-6">{claimResult.message}</p>
                {claimResult.auto_approved && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <Crown className="mx-auto mb-2 text-purple-600" size={24} />
                    <p className="text-sm text-purple-800">
                      You can now edit this business page and add premium
                      features like special offers!
                    </p>
                  </div>
                )}
              </>
            )}
            <div className="space-x-4">
              <button
                onClick={() => setClaimResult(null)}
                className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Try Again
              </button>
              <a
                href={
                  claimResult.auto_approved
                    ? `/australia/dashboard`
                    : `/australia/${business.slug}`
                }
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {claimResult.auto_approved
                  ? "Go to Dashboard"
                  : "View Business Page"}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} userLoading={userLoading} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Business Page
        </button>

        {/* Business Info */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Claim Your Business
          </h1>
          <p className="text-gray-600 mb-6">
            Verify that you own or represent this business to gain control of
            its page.
          </p>

          <div className="border rounded-lg p-4 bg-gray-50">
            <h3 className="font-bold text-lg text-gray-900">
              {business.business_name}
            </h3>
            <p className="text-gray-600">{business.service_type}</p>
            <p className="text-sm text-gray-500 mt-2">
              📍 {business.city}, {business.country}
            </p>
            {business.phone && (
              <p className="text-sm text-gray-500">📞 {business.phone}</p>
            )}
            {business.email && (
              <p className="text-sm text-gray-500">✉️ {business.email}</p>
            )}
          </div>
        </div>

        {/* Claim Benefits */}
        <div className="bg-linear-to-r from-purple-600 to-blue-600 rounded-xl p-6 mb-8 text-white">
          <h3 className="text-xl font-bold mb-4">
            ✨ What You Get When You Claim:
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">🆓 FREE Features:</h4>
              <ul className="text-sm space-y-1">
                <li>• Edit business information</li>
                <li>• Add photos and services</li>
                <li>• Respond to customer inquiries</li>
                <li>• Basic analytics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">
                👑 Premium Features Available:
              </h4>
              <ul className="text-sm space-y-1">
                <li>• Featured listings ($19/month)</li>
                <li>• Special offers & discounts</li>
                <li>• Advanced analytics</li>
                <li>• Priority customer support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Verification Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Verify Business Ownership
          </h3>

          <form onSubmit={handleClaim}>
            {/* Verification Method Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                How would you like to verify ownership?
              </label>
              <div className="space-y-3">
                <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="verification"
                    value="email_domain"
                    checked={verificationMethod === "email_domain"}
                    onChange={(e) => setVerificationMethod(e.target.value)}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="flex items-center">
                      <Mail className="mr-2" size={18} />
                      <strong>Email Domain Match</strong>
                      <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-sm">
                        INSTANT
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      If your email domain matches the business email, you'll be
                      approved instantly!
                    </p>
                  </div>
                </label>

                <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="verification"
                    value="phone"
                    checked={verificationMethod === "phone"}
                    onChange={(e) => setVerificationMethod(e.target.value)}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="flex items-center">
                      <Phone className="mr-2" size={18} />
                      <strong>Phone Verification</strong>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      We'll call the business number to verify ownership.
                    </p>
                  </div>
                </label>

                <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="verification"
                    value="document"
                    checked={verificationMethod === "document"}
                    onChange={(e) => setVerificationMethod(e.target.value)}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="flex items-center">
                      <FileText className="mr-2" size={18} />
                      <strong>Business Document</strong>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Upload business license, ABN certificate, or other
                      official document.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.contact_name}
                  onChange={(e) =>
                    setFormData({ ...formData, contact_name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.contact_email}
                  onChange={(e) =>
                    setFormData({ ...formData, contact_email: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Method-specific fields */}
            {verificationMethod === "phone" && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Same number as listed on business page"
                  value={formData.phone_number}
                  onChange={(e) =>
                    setFormData({ ...formData, phone_number: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Must match: {business.phone}
                </p>
              </div>
            )}

            {verificationMethod === "email_domain" && (
              <div className="mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Email Domain Verification
                  </h4>
                  <p className="text-sm text-blue-800 mb-3">
                    Business email: <strong>{business.email}</strong>
                  </p>
                  <p className="text-sm text-blue-800">
                    Your email: <strong>{formData.contact_email}</strong>
                  </p>
                  {business.email &&
                    formData.contact_email &&
                    business.email.split("@")[1] ===
                      formData.contact_email.split("@")[1] && (
                      <div className="mt-3 flex items-center text-green-600">
                        <CheckCircle size={16} className="mr-2" />
                        <span className="text-sm font-semibold">
                          Domain match! Your claim will be approved instantly.
                        </span>
                      </div>
                    )}
                </div>
              </div>
            )}

            {verificationMethod === "document" && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Document Upload
                </label>
                <input
                  type="url"
                  required
                  placeholder="Paste document URL (upload to Google Drive, Dropbox, etc.)"
                  value={formData.upload_document}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      upload_document: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Accepted: Business license, ABN certificate, utility bill,
                  etc.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={claiming}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {claiming ? "Submitting Claim..." : "Submit Claim Request"}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
