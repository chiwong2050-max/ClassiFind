// @ts-nocheck
import { Briefcase, ExternalLink } from "lucide-react";

export function PortfolioSection({ portfolioItems, galleryImages }) {
  const allItems = [...(portfolioItems || []), ...(galleryImages || [])];

  if (allItems.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border border-gray-100">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-blue-100 px-6 py-3 rounded-full mb-4">
          <Briefcase size={24} className="text-blue-600 mr-3" />
          <span className="text-blue-600 font-bold text-lg">Portfolio</span>
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-3">
          Our Best Work
        </h2>
        <p className="text-xl text-gray-600">
          See the quality and craftsmanship we deliver
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allItems.map((item, index) => (
          <div
            key={index}
            className="group relative bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={typeof item === "string" ? item : item.image || item.photo}
                alt={
                  typeof item === "string"
                    ? `Portfolio ${index + 1}`
                    : item.title || item.name || `Project ${index + 1}`
                }
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Content */}
            {typeof item === "object" &&
              (item.title || item.name || item.description) && (
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title || item.name}
                  </h3>
                  {item.description && (
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {item.description}
                    </p>
                  )}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                    >
                      View Project
                      <ExternalLink size={16} className="ml-2" />
                    </a>
                  )}
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}
