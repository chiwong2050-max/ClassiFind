// @ts-nocheck
import { Heart, Target, Award } from "lucide-react";

export function StorySection({ story, missionStatement, yearsExperience }) {
  if (!story && !missionStatement && !yearsExperience) return null;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border border-gray-100">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-900 mb-3">Our Story</h2>
          <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Years Experience Badge */}
        {yearsExperience && (
          <div className="flex justify-center mb-8">
            <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl">
              <div className="flex items-center">
                <Award size={28} className="mr-3" />
                <div className="text-left">
                  <div className="text-3xl font-black">{yearsExperience}+</div>
                  <div className="text-sm text-blue-100">
                    Years of Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Story */}
        {story && (
          <div className="mb-8">
            <div className="flex items-start mb-4">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <Heart size={24} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  How We Started
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                  {story}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mission Statement */}
        {missionStatement && (
          <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="flex items-start">
              <div className="bg-purple-100 rounded-full p-3 mr-4 shrink-0">
                <Target size={24} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {missionStatement}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
