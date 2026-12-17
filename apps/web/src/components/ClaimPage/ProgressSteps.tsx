// @ts-nocheck
export function ProgressSteps() {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-4">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
            1
          </div>
          <span className="ml-2 font-medium text-gray-700">Your Info</span>
        </div>
        <div className="w-16 h-1 bg-gray-300"></div>
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold">
            2
          </div>
          <span className="ml-2 font-medium text-gray-400">Preview</span>
        </div>
        <div className="w-16 h-1 bg-gray-300"></div>
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold">
            3
          </div>
          <span className="ml-2 font-medium text-gray-400">Done!</span>
        </div>
      </div>
    </div>
  );
}
