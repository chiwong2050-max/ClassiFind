// @ts-nocheck
import { Globe, Zap, BarChart3, Settings, DollarSign } from "lucide-react";

export function AdminToolsNavigation({ stats, globalStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {/* International Scaling Hub */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <Globe className="text-white" size={32} />
          <div className="text-right">
            <div className="text-2xl font-bold">100+</div>
            <div className="text-sm opacity-90">Countries Ready</div>
          </div>
        </div>
        <h3 className="text-lg font-bold mb-2">International Hub</h3>
        <p className="text-blue-100 text-sm mb-4">
          Automated global expansion with anti-spam protection
        </p>
        <div className="flex space-x-2">
          <a
            href="/admin/international-automation"
            className="flex-1 bg-white text-blue-600 px-3 py-2 rounded-lg text-center hover:bg-gray-100 transition-colors font-medium text-sm"
          >
            🚀 Launch
          </a>
          <a
            href="/admin/international"
            className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg text-center hover:bg-blue-400 transition-colors font-medium text-sm border border-blue-400"
          >
            📊 Strategy
          </a>
        </div>
      </div>

      {/* Monetization Hub */}
      <div className="bg-linear-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <DollarSign className="text-white" size={32} />
          <div className="text-right">
            <div className="text-2xl font-bold">$27</div>
            <div className="text-sm opacity-90">Lifetime Deal</div>
          </div>
        </div>
        <h3 className="text-lg font-bold mb-2">Monetization</h3>
        <p className="text-green-100 text-sm mb-4">
          Platforms to sell & lifetime deal stats
        </p>
        <div className="flex space-x-2">
          <a
            href="/admin/platforms-to-sell"
            className="flex-1 bg-white text-green-600 px-3 py-2 rounded-lg text-center hover:bg-gray-100 transition-colors font-medium text-sm"
          >
            🚀 Platforms
          </a>
          <a
            href="/admin/lifetime-deal-stats"
            className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg text-center hover:bg-green-400 transition-colors font-medium text-sm border border-green-400"
          >
            📊 Stats
          </a>
        </div>
      </div>

      {/* Automation Tools */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <Zap className="text-purple-600" size={24} />
          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">Active</div>
            <div className="text-sm text-gray-600">Automation</div>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Automation</h3>
        <p className="text-gray-600 text-sm mb-4">
          Manage domestic & international import systems
        </p>
        <div className="flex space-x-2">
          <a
            href="/admin/automation"
            className="flex-1 bg-purple-600 text-white px-3 py-2 rounded-lg text-center hover:bg-purple-700 transition-colors font-medium text-sm"
          >
            ⚡ Domestic
          </a>
          <a
            href="/admin/populate"
            className="flex-1 bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-center hover:bg-gray-300 transition-colors font-medium text-sm"
          >
            📈 Populate
          </a>
        </div>
      </div>

      {/* Analytics & Growth */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <BarChart3 className="text-green-600" size={24} />
          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">
              {globalStats.active_countries || 4}
            </div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Growth Analytics
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          Monitor scaling performance & predictions
        </p>
        <div className="flex space-x-2">
          <a
            href="/admin/growth-strategy"
            className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-center hover:bg-green-700 transition-colors font-medium text-sm"
          >
            📈 Strategy
          </a>
          <a
            href="/admin/easy-setup"
            className="flex-1 bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-center hover:bg-gray-300 transition-colors font-medium text-sm"
          >
            ⚙️ Setup
          </a>
        </div>
      </div>

      {/* Business Management */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <Settings className="text-orange-600" size={24} />
          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">Businesses</div>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Management</h3>
        <p className="text-gray-600 text-sm mb-4">
          Verify, feature and manage business listings
        </p>
        <div className="text-center">
          <span className="text-orange-600 font-medium text-sm">
            Current Section
          </span>
        </div>
      </div>
    </div>
  );
}
