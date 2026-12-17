// @ts-nocheck
"use client";
import {
  Check,
  X,
  Star,
  Eye,
  Trash2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export function BusinessListItem({
  business,
  expandedBusiness,
  setExpandedBusiness,
  actionLoading,
  handleVerify,
  handleFeature,
  handleDelete,
}) {
  const isExpanded = expandedBusiness === business.id;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900">
                {business.business_name}
              </h3>
              {business.verified && (
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center">
                  <Check size={12} className="mr-1" /> Verified
                </span>
              )}
              {business.featured && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center">
                  <Star size={12} className="mr-1" /> Featured
                </span>
              )}
            </div>
            <p className="text-gray-600 mb-1">{business.full_name}</p>
            <p className="text-sm text-gray-500">
              {business.email} • {business.city}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {business.service_type}
            </p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center">
                <Eye size={14} className="mr-1" />
                {business.view_count || 0} views
              </span>
              <span>
                Created: {new Date(business.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() =>
                setExpandedBusiness(isExpanded ? null : business.id)
              }
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center"
            >
              {isExpanded ? (
                <>
                  <ChevronUp size={16} className="mr-1" /> Collapse
                </>
              ) : (
                <>
                  <ChevronDown size={16} className="mr-1" /> Details
                </>
              )}
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mt-4">
          <a
            href={`/australia/${business.slug}`}
            target="_blank"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm"
          >
            <ExternalLink size={14} className="mr-2" />
            View Page
          </a>

          <button
            onClick={() => handleVerify(business.id, !business.verified)}
            disabled={actionLoading === business.id}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center text-sm ${
              business.verified
                ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            {business.verified ? (
              <>
                <X size={14} className="mr-2" />
                Unverify
              </>
            ) : (
              <>
                <Check size={14} className="mr-2" />
                Verify
              </>
            )}
          </button>

          <button
            onClick={() => handleFeature(business.id, !business.featured)}
            disabled={actionLoading === business.id}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center text-sm ${
              business.featured
                ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                : "bg-purple-600 text-white hover:bg-purple-700"
            }`}
          >
            {business.featured ? (
              <>
                <Star size={14} className="mr-2" />
                Unfeature
              </>
            ) : (
              <>
                <Star size={14} className="mr-2" />
                Feature
              </>
            )}
          </button>

          <button
            onClick={() => handleDelete(business.id)}
            disabled={actionLoading === business.id}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center text-sm"
          >
            <Trash2 size={14} className="mr-2" />
            Delete
          </button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Contact Info</h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Phone:</span>{" "}
                  {business.phone || "Not provided"}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {business.email}
                </p>
                <p>
                  <span className="font-medium">City:</span> {business.city}
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Service Area</h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Scope:</span>{" "}
                  {business.service_scope || "local"}
                </p>
                {business.service_regions &&
                  business.service_regions.length > 0 && (
                    <div>
                      <span className="font-medium">Regions:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {business.service_regions.map((region, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-800 rounded-sm text-xs"
                          >
                            {region}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {business.bio && (
              <div className="md:col-span-2">
                <h4 className="font-bold text-gray-900 mb-3">Bio</h4>
                <p className="text-sm text-gray-600">{business.bio}</p>
              </div>
            )}

            {business.services && business.services.length > 0 && (
              <div className="md:col-span-2">
                <h4 className="font-bold text-gray-900 mb-3">Services</h4>
                <div className="space-y-2">
                  {business.services.map((service, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-white rounded-lg border border-gray-200"
                    >
                      <div className="font-medium text-gray-900">
                        {service.name}
                      </div>
                      {service.description && (
                        <div className="text-sm text-gray-600">
                          {service.description}
                        </div>
                      )}
                      {service.price && (
                        <div className="text-sm font-medium text-blue-600 mt-1">
                          {service.price}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="md:col-span-2">
              <h4 className="font-bold text-gray-900 mb-3">
                Social Media & Website
              </h4>
              <div className="space-y-2 text-sm">
                {business.instagram && (
                  <p>
                    <span className="font-medium">Instagram:</span>{" "}
                    <a
                      href={business.instagram}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      {business.instagram}
                    </a>
                  </p>
                )}
                {business.facebook && (
                  <p>
                    <span className="font-medium">Facebook:</span>{" "}
                    <a
                      href={business.facebook}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      {business.facebook}
                    </a>
                  </p>
                )}
                {business.website && (
                  <p>
                    <span className="font-medium">Website:</span>{" "}
                    <a
                      href={business.website}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      {business.website}
                    </a>
                  </p>
                )}
                {!business.instagram &&
                  !business.facebook &&
                  !business.website && (
                    <p className="text-gray-500">No social links provided</p>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
