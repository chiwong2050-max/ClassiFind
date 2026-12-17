// @ts-nocheck
"use client";
import { Plus, X } from "lucide-react";
import { FormSection } from "./FormSection";

const serviceScopeOptions = [
  {
    value: "local",
    label: "Local (specific suburbs/areas)",
    description: "I service specific suburbs or neighborhoods",
  },
  {
    value: "citywide",
    label: "Citywide",
    description: "I service the entire city",
  },
  {
    value: "statewide",
    label: "Statewide",
    description: "I service across the state",
  },
  {
    value: "countrywide",
    label: "Countrywide",
    description: "I service Australia-wide",
  },
  {
    value: "global",
    label: "Global/Online",
    description: "I can service anywhere (online/remote)",
  },
];

export function ServiceAreaSection({
  formData,
  handleInputChange,
  regionInput,
  setRegionInput,
  addServiceRegion,
  removeServiceRegion,
}) {
  const isProductSeller = formData.businessType === "product-seller";

  if (isProductSeller) {
    return (
      <FormSection number={2} title="Delivery & Shipping Options">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              How do customers get your products?{" "}
              <span className="text-red-500">*</span>
            </label>
            <div className="space-y-3">
              <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300">
                <input
                  type="checkbox"
                  name="offerPickup"
                  checked={formData.offerPickup || false}
                  onChange={(e) =>
                    handleInputChange({
                      target: { name: "offerPickup", value: e.target.checked },
                    })
                  }
                  className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-sm"
                />
                <div>
                  <span className="font-medium text-gray-900">
                    Pickup Available
                  </span>
                  <p className="text-sm text-gray-600">
                    Customers can collect in person
                  </p>
                </div>
              </label>

              <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300">
                <input
                  type="checkbox"
                  name="offerDelivery"
                  checked={formData.offerDelivery || false}
                  onChange={(e) =>
                    handleInputChange({
                      target: {
                        name: "offerDelivery",
                        value: e.target.checked,
                      },
                    })
                  }
                  className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-sm"
                />
                <div>
                  <span className="font-medium text-gray-900">
                    Local Delivery
                  </span>
                  <p className="text-sm text-gray-600">
                    I deliver to customers locally
                  </p>
                </div>
              </label>

              <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300">
                <input
                  type="checkbox"
                  name="offerShipping"
                  checked={formData.offerShipping || false}
                  onChange={(e) =>
                    handleInputChange({
                      target: {
                        name: "offerShipping",
                        value: e.target.checked,
                      },
                    })
                  }
                  className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-sm"
                />
                <div>
                  <span className="font-medium text-gray-900">
                    Australia Post Shipping
                  </span>
                  <p className="text-sm text-gray-600">
                    Ship anywhere in Australia
                  </p>
                </div>
              </label>
            </div>
          </div>

          {(formData.offerPickup || formData.offerDelivery) && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {formData.offerPickup && formData.offerDelivery
                  ? "Pickup Location & Delivery Area"
                  : formData.offerPickup
                    ? "Pickup Location"
                    : "Delivery Area"}
              </label>
              <input
                type="text"
                name="pickupLocation"
                value={formData.pickupLocation || ""}
                onChange={handleInputChange}
                placeholder={
                  formData.offerPickup
                    ? "e.g., Shop 5/123 Main St, Sydney CBD (or delivery to Inner West Sydney)"
                    : "e.g., Inner West Sydney, North Shore, Eastern Suburbs"
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {formData.offerDelivery && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Local Delivery Fee
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    name="deliveryFee"
                    value={formData.deliveryFee || ""}
                    onChange={handleInputChange}
                    placeholder="10"
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Leave blank if free delivery
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Free Delivery Over
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    name="freeDeliveryOver"
                    value={formData.freeDeliveryOver || ""}
                    onChange={handleInputChange}
                    placeholder="100"
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Optional minimum for free delivery
                </p>
              </div>
            </div>
          )}

          {formData.offerShipping && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Standard Shipping Fee
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    name="shippingFee"
                    value={formData.shippingFee || ""}
                    onChange={handleInputChange}
                    placeholder="15"
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Free Shipping Over
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    name="freeShippingOver"
                    value={formData.freeShippingOver || ""}
                    onChange={handleInputChange}
                    placeholder="150"
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Optional minimum for free shipping
                </p>
              </div>
            </div>
          )}

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <div className="text-green-600 mr-3 text-xl">💡</div>
              <div>
                <h4 className="font-semibold text-green-900 mb-2">
                  Shipping Tip
                </h4>
                <p className="text-green-700 text-sm">
                  Offer multiple options to increase sales! Many customers
                  prefer pickup to save on shipping, while others value the
                  convenience of delivery. Free shipping thresholds encourage
                  larger orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FormSection>
    );
  }

  // Service Provider version (original)
  return (
    <FormSection number={2} title="Service Area">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Scope <span className="text-red-500">*</span>
        </label>
        <div className="space-y-3">
          {serviceScopeOptions.map((option) => (
            <label
              key={option.value}
              className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.serviceScope === option.value
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <input
                type="radio"
                name="serviceScope"
                value={option.value}
                checked={formData.serviceScope === option.value}
                onChange={handleInputChange}
                className="mt-1 mr-3"
              />
              <div>
                <div className="font-medium text-gray-900">{option.label}</div>
                <div className="text-sm text-gray-600">
                  {option.description}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {formData.serviceScope === "local" && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Specific Regions/Suburbs You Service
          </label>
          <p className="text-xs text-gray-500 mb-3">
            Add specific suburbs, neighborhoods, or regions where you provide
            services. This helps customers know if you can reach them!
          </p>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={regionInput}
              onChange={(e) => setRegionInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addServiceRegion();
                }
              }}
              placeholder="e.g., Sydney CBD, North Sydney, Bondi..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addServiceRegion}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus size={18} />
            </button>
          </div>
          {formData.serviceRegions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.serviceRegions.map((region, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {region}
                  <button
                    type="button"
                    onClick={() => removeServiceRegion(region)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </FormSection>
  );
}
