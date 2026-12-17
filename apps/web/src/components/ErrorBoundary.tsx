// @ts-nocheck
"use client";

import { AlertTriangle, RefreshCw, Home, MessageCircle } from "lucide-react";
import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });

    // Log to console for debugging
    console.error("Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
          <div className="max-w-md mx-auto text-center">
            {/* Professional Error Display */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-linear-to-br from-red-200 to-orange-200 rounded-full blur-2xl opacity-30 transform scale-150"></div>
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="relative h-16 w-16 mx-auto rounded-xl shadow-lg opacity-75"
              />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <AlertTriangle className="text-red-600" size={32} />
                </div>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Oops! Something went wrong
              </h1>

              <p className="text-gray-600 mb-6">
                We're sorry, but something unexpected happened. Don't worry -
                your data is safe and our team has been notified.
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => window.location.reload()}
                  className="w-full flex items-center justify-center bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg"
                >
                  <RefreshCw size={18} className="mr-2" />
                  Try Again
                </button>

                <button
                  onClick={() => (window.location.href = "/australia")}
                  className="w-full flex items-center justify-center bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  <Home size={18} className="mr-2" />
                  Go to Homepage
                </button>
              </div>

              {/* Help Section */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-3">
                  Still having trouble? We're here to help:
                </p>
                <a
                  href="mailto:support@classifind.online"
                  className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <MessageCircle size={16} className="mr-1" />
                  Contact Support
                </a>
              </div>
            </div>

            {/* Debug Info (only in development) */}
            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="mt-6 text-left bg-gray-100 rounded-lg p-4">
                <summary className="cursor-pointer font-medium text-gray-700 mb-2">
                  Debug Information (Dev Only)
                </summary>
                <pre className="text-xs text-gray-600 overflow-auto">
                  {this.state.error && this.state.error.toString()}
                  <br />
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            {/* Brand Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-400">
                ClassiFind - Global Business Directory
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Functional error component for simpler cases
export function ErrorMessage({
  title = "Something went wrong",
  message = "Please try again later",
  onRetry = null,
  showHomeButton = true,
}) {
  return (
    <div className="text-center p-8">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
        <AlertTriangle className="text-red-600" size={24} />
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{message}</p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <RefreshCw size={16} className="mr-2" />
            Try Again
          </button>
        )}

        {showHomeButton && (
          <a
            href="/australia"
            className="flex items-center justify-center bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            <Home size={16} className="mr-2" />
            Go Home
          </a>
        )}
      </div>
    </div>
  );
}

// 404 Not Found component
export function NotFound({
  title = "Page Not Found",
  message = "The page you're looking for doesn't exist or has been moved.",
}) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto text-center">
        <div className="relative mb-8">
          <img
            src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
            alt="ClassiFind Logo"
            className="h-16 w-16 mx-auto rounded-xl shadow-lg opacity-75 mb-4"
          />
          <div className="text-6xl font-bold text-gray-300 mb-4">404</div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-600 mb-8">{message}</p>

        <div className="space-y-3">
          <a
            href="/australia"
            className="block bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg"
          >
            <Home size={18} className="inline mr-2" />
            Back to Homepage
          </a>

          <a
            href="/australia/browse"
            className="block bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Browse All Businesses
          </a>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;
