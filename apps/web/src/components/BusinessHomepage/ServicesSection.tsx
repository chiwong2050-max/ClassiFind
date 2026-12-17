// @ts-nocheck
import { Check, Briefcase } from "lucide-react";

export function ServicesSection({ services }) {
  if (!services || services.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 mb-8 border border-gray-100">
      <div className="flex items-center mb-8">
        <div className="bg-purple-600 rounded-full p-3 mr-4">
          <Briefcase size={28} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Services Offered</h2>
          <p className="text-purple-600 font-medium">What we can do for you</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="group relative bg-linear-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Service Number Badge */}
            <div className="absolute -top-3 -right-3 bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
              {index + 1}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <Check size={20} className="text-green-600 mr-2 shrink-0" />
              {service.name}
            </h3>

            {service.description && (
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
            )}

            {service.price && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-gray-500 font-medium">
                    Starting at
                  </span>
                  <div className="text-2xl font-bold text-purple-600">
                    {service.price}
                  </div>
                </div>
              </div>
            )}

            {/* Hover Effect Indicator */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-purple-600 text-sm font-semibold">
                Learn More →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA at Bottom */}
      <div className="mt-8 pt-8 border-t border-gray-200 text-center">
        <p className="text-gray-600 mb-4">
          Can't find what you're looking for?
        </p>
        <a
          href="#contact"
          className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition-colors font-bold shadow-lg"
        >
          Get a Custom Quote
        </a>
      </div>
    </div>
  );
}
