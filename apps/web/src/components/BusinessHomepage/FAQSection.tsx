// @ts-nocheck
"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export function FAQSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border border-gray-100">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-green-100 px-6 py-3 rounded-full mb-4">
          <HelpCircle size={24} className="text-green-600 mr-3" />
          <span className="text-green-600 font-bold text-lg">
            Got Questions?
          </span>
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-600">Everything you need to know</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-green-300 transition-all"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-bold text-lg text-gray-900 pr-8">
                {faq.question}
              </span>
              {openIndex === index ? (
                <ChevronUp size={24} className="text-green-600 shrink-0" />
              ) : (
                <ChevronDown
                  size={24}
                  className="text-gray-400 shrink-0"
                />
              )}
            </button>
            {openIndex === index && (
              <div className="px-6 pb-6 text-gray-700 leading-relaxed bg-green-50/50">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Still Have Questions CTA */}
      <div className="mt-10 text-center bg-linear-to-r from-green-50 to-blue-50 rounded-2xl p-8 border-2 border-green-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Still have questions?
        </h3>
        <p className="text-gray-600 mb-4">
          We're here to help! Get in touch with us today.
        </p>
        <a
          href="#contact"
          className="inline-block bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 transition-all font-bold shadow-lg transform hover:scale-105"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
