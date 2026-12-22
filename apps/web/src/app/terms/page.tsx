// @ts-nocheck
"use client";

import { Shield, AlertTriangle, CheckCircle, FileText } from "lucide-react";

const TERMS_BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://classifind.online/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Terms",
      item: "https://classifind.online/terms",
    },
  ],
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TERMS_BREADCRUMB_JSON_LD) }}
      />
      <div className="max-w-4xl mx-auto px-4">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
          <ol className="flex items-center gap-2">
            <li>
              <a href="/" className="hover:text-blue-600">Home</a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-700">Terms</li>
          </ol>
        </nav>

        {/* Enhanced Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <FileText className="text-blue-600 mr-4" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Terms of Service
              </h1>
              <p className="text-gray-600 mt-2">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Legal Protections Alert */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <Shield
                className="text-blue-600 mr-3 shrink-0 mt-1"
                size={20}
              />
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">
                  Legal Protections in Place
                </h3>
                <div className="text-sm text-blue-700 space-y-1">
                  <p>
                    ✓ Data sourced from publicly available APIs and directories
                  </p>
                  <p>✓ Easy business claiming and removal process</p>
                  <p>✓ Compliance with Australian Privacy Principles</p>
                  <p>✓ DMCA-style takedown procedures</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            {/* Business Listings Policy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="text-green-600 mr-3" size={24} />
                Business Listings Policy
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Data Sources:</strong> Business information on
                  ClassiFind is compiled from publicly available sources
                  including:
                </p>
                <ul>
                  <li>
                    <strong>Google Places API:</strong> Business names,
                    addresses, photos, and contact information
                  </li>
                  <li>
                    <strong>Australian Business Register:</strong> Official
                    business registration data and ABN information
                  </li>
                  <li>
                    <strong>Yellow Pages and White Pages:</strong> Publicly
                    listed business directories
                  </li>
                  <li>
                    <strong>User-submitted information:</strong> Voluntarily
                    provided business details
                  </li>
                  <li>
                    <strong>Third-party business APIs:</strong> Legitimate
                    business directory services
                  </li>
                </ul>

                <p>
                  <strong>Business Owner Rights:</strong> If you are a business
                  owner and your business appears on our platform:
                </p>
                <ul>
                  <li>
                    You can{" "}
                    <a
                      href="/australia/claim"
                      className="text-blue-600 underline"
                    >
                      claim your business listing
                    </a>{" "}
                    for free at any time
                  </li>
                  <li>
                    You can request immediate updates, corrections, or complete
                    removal of your listing
                  </li>
                  <li>You have full editorial control over claimed listings</li>
                  <li>
                    You can add photos, services, pricing, hours, and detailed
                    contact information
                  </li>
                  <li>
                    You can mark your business as "premium" with verification
                  </li>
                </ul>

                <p>
                  <strong>Accuracy Disclaimer:</strong> While we implement
                  quality controls and verification processes, business
                  information is provided "as is" and may not be current. We
                  strongly encourage users to verify details directly with
                  businesses before making decisions.
                </p>
              </div>
            </section>

            {/* Enhanced Privacy Section */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="text-purple-600 mr-3" size={24} />
                Privacy & Data Protection
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Australian Privacy Principles Compliance:</strong> We
                  fully comply with the Privacy Act 1988 (Cth) and the
                  Australian Privacy Principles (APPs).
                </p>

                <p>
                  <strong>Business Information We Collect:</strong>
                </p>
                <ul>
                  <li>Public business names and trading names</li>
                  <li>Business addresses visible to the public</li>
                  <li>
                    Publicly listed phone numbers and business email addresses
                  </li>
                  <li>Business category, services, and public descriptions</li>
                  <li>Public website URLs and social media profiles</li>
                  <li>
                    Customer reviews and ratings (where applicable and
                    consented)
                  </li>
                </ul>

                <p>
                  <strong>We DO NOT collect:</strong> Personal residential
                  addresses, private phone numbers, internal business data,
                  customer databases, or any private information not publicly
                  available.
                </p>

                <p>
                  <strong>Data Processing Legal Basis:</strong> We process
                  business information under the legitimate interest basis for
                  providing a business directory service that benefits both
                  businesses and consumers.
                </p>
              </div>
            </section>

            {/* Enhanced Takedown Process */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="text-red-600 mr-3" size={24} />
                Business Listing Removal Process
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Immediate Removal Options:</strong>
                </p>
                <ol>
                  <li>
                    <strong>Self-Service Removal:</strong> Visit your business
                    page and click "Report this listing" → "Remove my business"
                  </li>
                  <li>
                    <strong>Email Request:</strong> Send removal requests to{" "}
                    <a
                      href="mailto:remove@classifind.com.au"
                      className="text-blue-600 underline"
                    >
                      remove@classifind.com.au
                    </a>
                  </li>
                  <li>
                    <strong>Phone Request:</strong> Call our business support
                    line during business hours
                  </li>
                  <li>
                    <strong>Legal Notice:</strong> For urgent legal matters,
                    contact{" "}
                    <a
                      href="mailto:legal@classifind.com.au"
                      className="text-blue-600 underline"
                    >
                      legal@classifind.com.au
                    </a>
                  </li>
                </ol>

                <p>
                  <strong>Required Information for Removal:</strong>
                </p>
                <ul>
                  <li>Business name exactly as it appears on our site</li>
                  <li>Business address or location</li>
                  <li>
                    Proof of business ownership: ABN certificate, business email
                    from business domain, or business registration documents
                  </li>
                  <li>Preferred contact method for confirmation</li>
                </ul>

                <p>
                  <strong>Processing Timeline:</strong>
                </p>
                <ul>
                  <li>
                    <strong>Standard requests:</strong> Processed within 24-48
                    hours
                  </li>
                  <li>
                    <strong>Urgent requests:</strong> Same business day (if
                    received during business hours)
                  </li>
                  <li>
                    <strong>Legal notices:</strong> Within 24 hours
                  </li>
                </ul>

                <p>
                  <strong>Verification Process:</strong> We may require
                  additional verification to prevent fraudulent removal requests
                  and protect legitimate business owners.
                </p>
              </div>
            </section>

            {/* Enhanced Business Owner Rights */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Enhanced Business Owner Rights
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Claiming Process:</strong>
                </p>
                <ul>
                  <li>
                    <strong>Email verification:</strong> Using your business
                    domain email address
                  </li>
                  <li>
                    <strong>Phone verification:</strong> Using your listed
                    business phone number
                  </li>
                  <li>
                    <strong>Document verification:</strong> ABN certificate or
                    business registration
                  </li>
                  <li>
                    <strong>Google My Business sync:</strong> If you're the
                    verified owner on Google
                  </li>
                </ul>

                <p>
                  <strong>After Claiming Your Business:</strong>
                </p>
                <ul>
                  <li>Full editorial control over your business information</li>
                  <li>Add unlimited photos and service descriptions</li>
                  <li>Set business hours and holiday schedules</li>
                  <li>Add pricing information and special offers</li>
                  <li>Respond to customer inquiries through our platform</li>
                  <li>Access basic analytics about your listing views</li>
                  <li>Request premium features and verification badges</li>
                </ul>
              </div>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                User Responsibilities
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Legitimate Use Only:</strong> Users agree to use
                  ClassiFind for legitimate business discovery, research, and
                  connection purposes only.
                </p>

                <p>
                  <strong>Strictly Prohibited:</strong>
                </p>
                <ul>
                  <li>
                    Automated scraping or bulk downloading of business data
                  </li>
                  <li>
                    Using business information for spam, unsolicited marketing,
                    or cold calling
                  </li>
                  <li>
                    Creating fake business listings or submitting false
                    information
                  </li>
                  <li>
                    Harassing, defaming, or making false claims about businesses
                  </li>
                  <li>Attempting to claim businesses you don't own</li>
                  <li>Using the platform for any illegal activities</li>
                </ul>

                <p>
                  <strong>Reporting Violations:</strong> Users can report
                  suspected violations to{" "}
                  <a
                    href="mailto:abuse@classifind.com.au"
                    className="text-blue-600 underline"
                  >
                    abuse@classifind.com.au
                  </a>
                </p>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Limitation of Liability
              </h2>
              <div className="space-y-4">
                <p>
                  ClassiFind operates as a directory platform connecting users
                  with businesses. To the maximum extent permitted by law, we
                  are not responsible for:
                </p>
                <ul>
                  <li>
                    The quality, accuracy, safety, or legality of business
                    services
                  </li>
                  <li>
                    Any transactions, agreements, or disputes between users and
                    listed businesses
                  </li>
                  <li>
                    Temporary inaccuracies in business information due to
                    external data source changes
                  </li>
                  <li>
                    Business closures, relocations, or service changes not yet
                    reflected in our directory
                  </li>
                  <li>
                    User experiences or outcomes from business interactions
                  </li>
                </ul>

                <p>
                  <strong>Service Availability:</strong> We strive for 99.9%
                  uptime but cannot guarantee uninterrupted service
                  availability.
                </p>
              </div>
            </section>

            {/* Google Attribution & API Compliance */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Third-Party API Compliance
              </h2>
              <div className="space-y-4">
                <p>
                  <strong>Google Places API:</strong> Some business information
                  and photos are sourced from Google Places API. We provide
                  proper attribution as required by Google's Terms of Service
                  and comply with all usage policies.
                </p>

                <p>
                  <strong>Australian Business Register:</strong> ABN and
                  business registration data is sourced from the Australian
                  Business Register under permitted public access provisions.
                </p>

                <p>
                  <strong>Data Refresh:</strong> Business information is
                  refreshed regularly to maintain accuracy, typically every
                  30-90 days depending on the source.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
              <h3 className="font-bold text-blue-900 mb-3 flex items-center">
                <FileText className="mr-2" size={20} />
                Contact Information
              </h3>
              <div className="space-y-2 text-blue-800">
                <p>
                  <strong>General inquiries:</strong>{" "}
                  <a
                    href="mailto:hello@classifind.com.au"
                    className="underline"
                  >
                    hello@classifind.com.au
                  </a>
                </p>
                <p>
                  <strong>Business removal requests:</strong>{" "}
                  <a
                    href="mailto:remove@classifind.com.au"
                    className="underline"
                  >
                    remove@classifind.com.au
                  </a>
                </p>
                <p>
                  <strong>Legal matters:</strong>{" "}
                  <a
                    href="mailto:legal@classifind.com.au"
                    className="underline"
                  >
                    legal@classifind.com.au
                  </a>
                </p>
                <p>
                  <strong>Abuse reports:</strong>{" "}
                  <a
                    href="mailto:abuse@classifind.com.au"
                    className="underline"
                  >
                    abuse@classifind.com.au
                  </a>
                </p>
                <p>
                  <strong>Response time:</strong> Within 48 hours (24 hours for
                  urgent matters)
                </p>
                <p>
                  <strong>Business address:</strong> ClassiFind Pty Ltd,
                  Australia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
