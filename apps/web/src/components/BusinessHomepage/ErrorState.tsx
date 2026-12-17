// @ts-nocheck
export function ErrorState({ error }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Business Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          {error || "This business homepage doesn't exist or has been removed."}
        </p>
        <a
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
        >
          Go to Homepage
        </a>
      </div>
    </div>
  );
}
