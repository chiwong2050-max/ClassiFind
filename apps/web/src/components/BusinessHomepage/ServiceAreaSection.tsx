// @ts-nocheck
import { Navigation, MapPin } from "lucide-react";

const getServiceScopeLabel = (scope, country) => {
  const scopeLabels = {
    local: "Local Service Areas",
    citywide: "Citywide Service",
    statewide: "Statewide Service",
    countrywide: `${country}-Wide Service`,
    global: "Global/Online Service",
  };
  return scopeLabels[scope] || "Service Area";
};

export function ServiceAreaSection({ business, serviceRegions }) {
  const country = business.country || "Australia";

  if (!business.service_scope && serviceRegions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
      <div className="flex items-center mb-4">
        <Navigation size={24} className="text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">
          {getServiceScopeLabel(business.service_scope, country)}
        </h2>
      </div>

      {business.service_scope === "local" && serviceRegions.length > 0 ? (
        <div>
          <p className="text-gray-600 mb-4">
            I provide services in the following areas:
          </p>
          <div className="flex flex-wrap gap-2">
            {serviceRegions.map((region, index) => (
              <span
                key={index}
                className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-800 rounded-full text-sm font-medium border border-blue-200"
              >
                <MapPin size={14} className="mr-2" />
                {region}
              </span>
            ))}
          </div>
        </div>
      ) : business.service_scope === "citywide" ? (
        <p className="text-gray-700 text-lg">
          ✓ I service the entire <strong>{business.city}</strong> metro area
        </p>
      ) : business.service_scope === "statewide" ? (
        <p className="text-gray-700 text-lg">
          ✓ I service across the entire state
        </p>
      ) : business.service_scope === "countrywide" ? (
        <p className="text-gray-700 text-lg">
          ✓ I service anywhere in {country}
        </p>
      ) : business.service_scope === "global" ? (
        <p className="text-gray-700 text-lg">
          ✓ I can service clients anywhere (online/remote services available)
        </p>
      ) : null}
    </div>
  );
}
