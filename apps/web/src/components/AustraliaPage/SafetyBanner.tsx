// @ts-nocheck
import { AlertTriangle } from "lucide-react";

export function SafetyBanner() {
  return (
    <div className="bg-linear-to-r from-red-50 to-orange-50 border-b border-red-200">
      <div className="max-w-7xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-red-700">
            <AlertTriangle size={16} className="mr-2" />
            <span className="font-medium">🚨 Safety First:</span>
            <span className="ml-1 hidden sm:inline">
              Always meet in public places. Never share personal financial
              information.
            </span>
            <span className="ml-1 sm:hidden">Meet in public places only.</span>
          </div>
          <a
            href="/australia/safety"
            className="text-blue-600 hover:text-blue-800 font-medium underline"
          >
            Safety Guide
          </a>
        </div>
      </div>
    </div>
  );
}
