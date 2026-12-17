// @ts-nocheck
import { Filter } from "lucide-react";

export function CategoriesSection({ categories, loading }) {
  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Browse Categories</h2>
        <button className="flex items-center text-blue-600 hover:text-blue-800">
          <Filter size={16} className="mr-1" />
          Filter
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Loading skeleton */}
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-xs border border-gray-100 p-6"
            >
              <div className="animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-lg mb-3"></div>
                <div className="h-4 bg-gray-200 rounded-sm mb-2 w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded-sm w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : categories.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <a
              key={index}
              href={`/australia/${category.slug}`}
              className="group bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div
                    className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                  >
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {category.count} {category.count === "1" ? "ad" : "ads"}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Filter size={48} className="mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No Categories Available
          </h3>
          <p className="text-gray-500">
            Categories will appear here as listings are added
          </p>
        </div>
      )}
    </div>
  );
}
