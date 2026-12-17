// @ts-nocheck
import { Award, Shield, CheckCircle } from "lucide-react";

export function AwardsSection({ certifications, awards }) {
  const allItems = [
    ...(certifications || []).map((cert) => ({
      ...cert,
      type: "certification",
    })),
    ...(awards || []).map((award) => ({ ...award, type: "award" })),
  ];

  if (allItems.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border border-gray-100">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-indigo-100 px-6 py-3 rounded-full mb-4">
          <Award size={24} className="text-indigo-600 mr-3" />
          <span className="text-indigo-600 font-bold text-lg">Recognition</span>
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-3">
          Awards & Certifications
        </h2>
        <p className="text-xl text-gray-600">
          Proven excellence and professional credentials
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allItems.map((item, index) => (
          <div
            key={index}
            className={`relative bg-linear-to-br ${
              item.type === "certification"
                ? "from-blue-50 to-indigo-50 border-blue-200"
                : "from-yellow-50 to-orange-50 border-yellow-200"
            } rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2`}
          >
            {/* Icon Badge */}
            <div
              className={`absolute -top-4 -left-4 ${
                item.type === "certification" ? "bg-blue-600" : "bg-yellow-500"
              } rounded-full p-4 shadow-xl`}
            >
              {item.type === "certification" ? (
                <Shield size={28} className="text-white" />
              ) : (
                <Award size={28} className="text-white" />
              )}
            </div>

            {/* Content */}
            <div className="mt-6">
              <div className="flex items-start">
                {item.logo && (
                  <img
                    src={item.logo}
                    alt={item.name || item.title}
                    className="w-16 h-16 object-contain mr-4 bg-white rounded-lg p-2 shadow-md"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.name || item.title}
                  </h3>

                  {item.issuer && (
                    <p className="text-gray-600 font-semibold mb-2">
                      Issued by: {item.issuer}
                    </p>
                  )}

                  {item.description && (
                    <p className="text-gray-600 text-sm mb-3">
                      {item.description}
                    </p>
                  )}

                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    {item.year && (
                      <span className="flex items-center">
                        <CheckCircle
                          size={16}
                          className="mr-1 text-green-600"
                        />
                        {item.year}
                      </span>
                    )}
                    {item.date && (
                      <span className="flex items-center">
                        <CheckCircle
                          size={16}
                          className="mr-1 text-green-600"
                        />
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  {item.credential_id && (
                    <div className="mt-3 text-xs text-gray-500">
                      ID: {item.credential_id}
                    </div>
                  )}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors text-sm"
                    >
                      Verify Credential →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Banner */}
      <div className="mt-10 bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
        <h3 className="text-2xl font-bold mb-2">
          Trusted & Certified Professional
        </h3>
        <p className="text-lg text-indigo-100">
          Committed to excellence and continuous professional development
        </p>
      </div>
    </div>
  );
}
