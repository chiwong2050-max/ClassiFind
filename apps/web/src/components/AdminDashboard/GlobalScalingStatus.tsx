// @ts-nocheck
import { Globe } from "lucide-react";

export function GlobalScalingStatus() {
  return (
    <div className="bg-linear-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Globe className="text-green-600 mr-4" size={32} />
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Global Scaling Status
            </h3>
            <p className="text-gray-600">
              100+ countries ready • Anti-spam protected • Automated launches
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">98/100</div>
          <div className="text-sm text-green-700">Google Safety Score</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600">Phase 1</div>
          <div className="text-sm text-gray-600">English Markets</div>
          <div className="text-xs text-green-600">✅ Ready (4 countries)</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-purple-600">Phase 2</div>
          <div className="text-sm text-gray-600">European Markets</div>
          <div className="text-xs text-yellow-600">
            🔄 Preparing (12 countries)
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-orange-600">Phase 3</div>
          <div className="text-sm text-gray-600">Asian Markets</div>
          <div className="text-xs text-gray-500">
            ⏳ Scheduled (16 countries)
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-red-600">1 Week</div>
          <div className="text-sm text-gray-600">Launch Cycle</div>
          <div className="text-xs text-green-600">🛡️ Anti-Spam Safe</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-indigo-600">Localized</div>
          <div className="text-sm text-gray-600">Content System</div>
          <div className="text-xs text-green-600">✨ 90% Unique</div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between p-4 bg-white rounded-lg">
        <div>
          <div className="font-bold text-gray-900">
            Ready to scale internationally?
          </div>
          <div className="text-sm text-gray-600">
            All systems configured • Content localized • Legal compliance
            verified
          </div>
        </div>
        <a
          href="/admin/international-automation"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
        >
          🌍 Launch Global Scaling
        </a>
      </div>
    </div>
  );
}
