// @ts-nocheck
import { AlertCircle, Crown, Check } from "lucide-react";

export function ClaimBanner({ business }) {
  if (business.claim_status === "unclaimed") {
    return (
      <div className="bg-linear-to-r from-orange-500 to-red-500 rounded-2xl shadow-xl p-6 mb-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-start md:items-center mb-4 md:mb-0">
            <AlertCircle
              size={24}
              className="mr-3 shrink-0 mt-1 md:mt-0"
            />
            <div>
              <h3 className="text-xl font-bold mb-2">Is this your business?</h3>
              <p className="text-orange-100">
                This business listing was automatically created. Claim it to
                edit details, add photos, and unlock premium features.
              </p>
            </div>
          </div>
          <a
            href={`/australia/claim-business/${business.id}`}
            className="bg-white text-orange-600 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-bold flex items-center shadow-lg"
          >
            <Crown size={20} className="mr-2" />
            Claim This Business
          </a>
        </div>
      </div>
    );
  }

  if (business.claim_status === "claimed") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8">
        <div className="flex items-center">
          <Check className="text-green-600 mr-2" size={20} />
          <span className="text-green-800 font-medium">
            ✓ This is a verified business page managed by the owner
          </span>
        </div>
      </div>
    );
  }

  return null;
}
