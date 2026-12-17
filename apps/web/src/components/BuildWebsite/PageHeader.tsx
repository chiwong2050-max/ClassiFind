// @ts-nocheck
export function PageHeader({ step }) {
  return (
    <header className="bg-white/90 backdrop-blur-xs shadow-xs border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img
              src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
              alt="ClassiFind Logo"
              className="h-12 w-12 mr-3"
            />
            <div>
              <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
              <p className="text-xs text-gray-600">Business Website Builder</p>
            </div>
          </a>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Step {step} of 3</span>
          </div>
        </div>
      </div>
    </header>
  );
}
