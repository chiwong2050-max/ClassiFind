// @ts-nocheck
export function FormSection({ number, title, children }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm mr-2">
          {number}
        </div>
        {title}
      </h3>
      {children}
    </div>
  );
}
