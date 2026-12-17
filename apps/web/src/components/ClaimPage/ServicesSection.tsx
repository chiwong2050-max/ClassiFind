// @ts-nocheck
"use client";
import { Plus, X } from "lucide-react";
import { FormSection } from "./FormSection";

export function ServicesSection({
  formData,
  handleServiceChange,
  addService,
  removeService,
}) {
  const isProductSeller = formData.businessType === "product-seller";

  if (isProductSeller) {
    return (
      <FormSection number={6} title="Products You Sell">
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            List your main products to help customers find what they're looking
            for. You can add more details later.
          </p>
        </div>

        {formData.services.map((product, index) => (
          <div
            key={index}
            className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium text-gray-700">
                Product #{index + 1}
              </span>
              {formData.services.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeService(index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Product Name (e.g., BTS Love Yourself Album, Handmade Soap)"
                  value={product.name}
                  onChange={(e) =>
                    handleServiceChange(index, "name", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <textarea
                  placeholder="Description (e.g., Brand new sealed album with photobook, Organic lavender soap made locally)"
                  value={product.description}
                  onChange={(e) =>
                    handleServiceChange(index, "description", e.target.value)
                  }
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="25.00"
                      value={product.price}
                      onChange={(e) =>
                        handleServiceChange(index, "price", e.target.value)
                      }
                      min="0"
                      step="0.01"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stock Available
                  </label>
                  <input
                    type="number"
                    placeholder="10"
                    value={product.stock || ""}
                    onChange={(e) =>
                      handleServiceChange(index, "stock", e.target.value)
                    }
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Leave blank if unlimited
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Variants (optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Small/Medium/Large, Red/Blue/Green, Version A/B"
                  value={product.variants || ""}
                  onChange={(e) =>
                    handleServiceChange(index, "variants", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate different options with slashes (/)
                </p>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addService}
          className="flex items-center text-blue-600 hover:text-blue-700 font-medium mb-4"
        >
          <Plus size={18} className="mr-1" />
          Add Another Product
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="text-blue-600 mr-3 text-xl">🛍️</div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">Product Tip</h4>
              <p className="text-blue-700 text-sm">
                Start with your best-selling or most popular items. You can
                always add more products later through your dashboard. Clear
                photos and accurate descriptions help build trust with
                customers!
              </p>
            </div>
          </div>
        </div>
      </FormSection>
    );
  }

  // Service Provider version (original)
  return (
    <FormSection number={6} title="Services Offered">
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          List the main services you offer with descriptions and pricing to
          attract the right customers.
        </p>
      </div>

      {formData.services.map((service, index) => (
        <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium text-gray-700">
              Service #{index + 1}
            </span>
            {formData.services.length > 1 && (
              <button
                type="button"
                onClick={() => removeService(index)}
                className="text-red-600 hover:text-red-700"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            <input
              type="text"
              placeholder="Service Name (e.g., Women's Haircut, Plumbing Repair, Math Tutoring)"
              value={service.name}
              onChange={(e) =>
                handleServiceChange(index, "name", e.target.value)
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Description (e.g., Professional haircut with wash and style, includes consultation)"
              value={service.description}
              onChange={(e) =>
                handleServiceChange(index, "description", e.target.value)
              }
              rows={2}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Price (e.g., $50, From $30, $80/hour, Contact for quote)"
              value={service.price}
              onChange={(e) =>
                handleServiceChange(index, "price", e.target.value)
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addService}
        className="flex items-center text-blue-600 hover:text-blue-700 font-medium mb-4"
      >
        <Plus size={18} className="mr-1" />
        Add Another Service
      </button>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="text-green-600 mr-3 text-xl">💼</div>
          <div>
            <h4 className="font-semibold text-green-900 mb-2">Service Tip</h4>
            <p className="text-green-700 text-sm">
              Be specific about what's included in each service. Clear pricing
              helps customers understand value and reduces back-and-forth
              questions. You can always adjust later!
            </p>
          </div>
        </div>
      </div>
    </FormSection>
  );
}
