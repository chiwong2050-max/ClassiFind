// @ts-nocheck
import { AlertCircle } from "lucide-react";

export function ErrorMessage({ error }) {
  if (!error) return null;

  return (
    <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
      <AlertCircle
        className="text-red-600 mr-3 shrink-0 mt-0.5"
        size={20}
      />
      <p className="text-red-800">{error}</p>
    </div>
  );
}
