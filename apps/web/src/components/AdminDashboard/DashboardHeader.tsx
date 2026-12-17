// @ts-nocheck
import { Shield } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="bg-white shadow-xs border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="text-blue-600 mr-3" size={28} />
            <div>
              <h1 className="text-2xl font-bold text-blue-600">
                Admin Dashboard
              </h1>
              <p className="text-xs text-gray-600">
                Manage ClassiFind Businesses & International Scaling
              </p>
            </div>
          </div>
          <a
            href="/australia"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Site
          </a>
        </div>
      </div>
    </header>
  );
}
