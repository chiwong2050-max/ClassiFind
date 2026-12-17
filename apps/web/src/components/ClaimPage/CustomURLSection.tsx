// @ts-nocheck
"use client";
import { Check, Loader2, X, AlertTriangle } from "lucide-react";
import { FormSection } from "./FormSection";

export function CustomURLSection({
  formData,
  handleInputChange,
  checkingSlug,
  slugAvailable,
  slugError,
}) {
  return (
    <FormSection number={3} title="Your Custom URL">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Choose Your URL <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center">
          <span className="text-gray-500 bg-gray-100 px-4 py-3 rounded-l-lg border border-r-0 border-gray-300">
            classifind.online/australia/
          </span>
          <input
            type="text"
            name="customSlug"
            value={formData.customSlug}
            onChange={handleInputChange}
            required
            placeholder="your-business-name"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {checkingSlug && (
          <p className="text-sm text-gray-500 mt-2 flex items-center">
            <Loader2 size={14} className="animate-spin mr-2" />
            Checking availability with AI validation...
          </p>
        )}

        {!checkingSlug && slugAvailable === true && (
          <p className="text-sm text-green-600 mt-2 flex items-center">
            <Check size={14} className="mr-2" />✓ This URL is available and
            verified by AI!
          </p>
        )}

        {!checkingSlug && slugAvailable === false && (
          <p className="text-sm text-red-600 mt-2 flex items-center">
            <X size={14} className="mr-2" />
            {slugError}
          </p>
        )}

        {!checkingSlug && slugAvailable === "warning" && (
          <p className="text-sm text-yellow-600 mt-2 flex items-center">
            <AlertTriangle size={14} className="mr-2" />
            {slugError}
          </p>
        )}

        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs font-medium text-blue-900 mb-2">
            🛡️ AI-Powered URL Protection:
          </p>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Use your actual business name (no suburb names)</li>
            <li>• AI checks for offensive or misleading content</li>
            <li>• Prevents impersonation of brands or official entities</li>
            <li>• Keep it short, memorable, and professional</li>
          </ul>
        </div>
      </div>
    </FormSection>
  );
}
