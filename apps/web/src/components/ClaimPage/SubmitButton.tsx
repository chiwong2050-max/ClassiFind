// @ts-nocheck
import { Loader2 } from "lucide-react";

export function SubmitButton({ loading, slugAvailable }) {
  return (
    <div className="pt-6 border-t border-gray-200">
      <button
        type="submit"
        disabled={loading || !slugAvailable}
        className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-bold text-lg shadow-lg flex items-center justify-center"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin mr-2" size={20} />
            Creating Your Homepage...
          </>
        ) : (
          "Create My Free Homepage →"
        )}
      </button>
      <p className="text-center text-sm text-gray-500 mt-4">
        By continuing, you agree to our{" "}
        <a href="/terms" className="text-blue-600 hover:underline">
          Terms
        </a>{" "}
        and{" "}
        <a href="/privacy" className="text-blue-600 hover:underline">
          Privacy Policy
        </a>
      </p>
    </div>
  );
}
