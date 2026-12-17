// @ts-nocheck
import { Star, Quote } from "lucide-react";

export function TestimonialsSection({ testimonials }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="bg-linear-to-br from-yellow-50 to-orange-50 rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border-2 border-yellow-200">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-yellow-100 px-6 py-3 rounded-full mb-4">
          <Star size={24} className="text-yellow-600 mr-3 fill-yellow-600" />
          <span className="text-yellow-700 font-bold text-lg">
            Client Reviews
          </span>
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-3">
          What Our Clients Say
        </h2>
        <p className="text-xl text-gray-600">
          Real feedback from real customers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-yellow-200"
          >
            {/* Quote Icon */}
            <Quote size={48} className="text-yellow-300 mb-4 opacity-50" />

            {/* Stars */}
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={`${
                    i < (testimonial.rating || 5)
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              "{testimonial.review || testimonial.text || testimonial.comment}"
            </p>

            {/* Author */}
            <div className="flex items-center border-t border-gray-200 pt-4">
              {testimonial.photo && (
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-3 border-2 border-yellow-200"
                />
              )}
              <div>
                <div className="font-bold text-gray-900">
                  {testimonial.name || "Anonymous"}
                </div>
                {testimonial.title && (
                  <div className="text-sm text-gray-600">
                    {testimonial.title}
                  </div>
                )}
                {testimonial.date && (
                  <div className="text-xs text-gray-500">
                    {new Date(testimonial.date).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-10">
        <p className="text-lg text-gray-700 mb-4">
          Join our happy clients today!
        </p>
        <a
          href="#contact"
          className="inline-block bg-yellow-500 text-white px-8 py-4 rounded-full hover:bg-yellow-600 transition-all font-bold text-lg shadow-xl transform hover:scale-105"
        >
          Get Started Now
        </a>
      </div>
    </div>
  );
}
