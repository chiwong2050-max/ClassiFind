// @ts-nocheck
import { Users, Mail, Briefcase as Linkedin } from "lucide-react";

export function TeamSection({ teamMembers }) {
  if (!teamMembers || teamMembers.length === 0) return null;

  return (
    <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border-2 border-purple-200">
      <div className="text-center mb-10">
        <div className="inline-flex items-center bg-purple-100 px-6 py-3 rounded-full mb-4">
          <Users size={24} className="text-purple-600 mr-3" />
          <span className="text-purple-600 font-bold text-lg">Our Team</span>
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-3">
          Meet The Experts
        </h2>
        <p className="text-xl text-gray-600">
          The talented people behind our success
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-200"
          >
            {/* Photo */}
            <div className="relative h-64 overflow-hidden bg-linear-to-br from-purple-400 to-pink-400">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Users size={64} className="text-white" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-purple-600 font-semibold mb-3">
                {member.role || member.position || member.title}
              </p>

              {member.bio && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>
              )}

              {/* Social Links */}
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full text-purple-600 hover:bg-purple-600 hover:text-white transition-all"
                  >
                    <Mail size={18} />
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <Linkedin size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
