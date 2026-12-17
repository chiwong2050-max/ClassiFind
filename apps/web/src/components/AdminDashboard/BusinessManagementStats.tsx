// @ts-nocheck
export function BusinessManagementStats({ stats, globalStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="text-3xl font-bold text-blue-600 mb-2">
          {globalStats.total_businesses || stats.total}
        </div>
        <div className="text-sm text-gray-600">Total Businesses</div>
        <div className="text-xs text-green-600 mt-1">
          {globalStats.active_countries > 1
            ? `Across ${globalStats.active_countries} countries`
            : "Australia"}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="text-3xl font-bold text-green-600 mb-2">
          {stats.verified}
        </div>
        <div className="text-sm text-gray-600">Verified Businesses</div>
        <div className="text-xs text-gray-500 mt-1">
          {Math.round((stats.verified / stats.total) * 100) || 0}% verification
          rate
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="text-3xl font-bold text-purple-600 mb-2">
          {stats.featured}
        </div>
        <div className="text-sm text-gray-600">Featured Businesses</div>
        <div className="text-xs text-gray-500 mt-1">
          Premium placement & visibility
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="text-3xl font-bold text-orange-600 mb-2">
          {globalStats.success_rate ||
            Math.round((stats.verified / stats.total) * 100) ||
            0}
          %
        </div>
        <div className="text-sm text-gray-600">Success Rate</div>
        <div className="text-xs text-gray-500 mt-1">
          Import & verification quality
        </div>
      </div>
    </div>
  );
}
