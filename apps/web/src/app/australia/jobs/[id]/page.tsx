// @ts-nocheck
import {
  Globe,
  MapPin,
  DollarSign,
  Clock,
  Building,
  Heart,
  Share2,
  Star,
  ArrowLeft,
  Users,
  Briefcase,
} from "lucide-react";

export default async function JobDetailsPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const { id } = params;

  // In a real app, this would fetch from a database
  const job = {
    id: id,
    title: "Senior Software Engineer",
    company: "TechCorp Australia",
    location: "Sydney, NSW",
    salary: "$120,000 - $150,000",
    type: "Full-time",
    experience: "5+ years",
    posted: "2 days ago",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop",
    featured: true,
    skills: ["React", "Node.js", "AWS", "TypeScript", "Docker", "MongoDB"],
    companySize: "100-500 employees",
    industry: "Technology",
    description: `We are seeking a highly skilled Senior Software Engineer to join our innovative development team. In this role, you will be responsible for designing, developing, and maintaining scalable web applications that serve millions of users worldwide.

You'll work closely with our product managers, designers, and other engineers to deliver high-quality software solutions. This is an excellent opportunity to work with cutting-edge technologies and contribute to products that make a real impact.`,
    responsibilities: [
      "Design and develop scalable web applications using React and Node.js",
      "Collaborate with cross-functional teams to define, design, and ship new features",
      "Write clean, maintainable, and efficient code",
      "Participate in code reviews and mentor junior developers",
      "Optimize applications for maximum speed and scalability",
      "Stay up-to-date with emerging technologies and industry trends",
    ],
    requirements: [
      "Bachelor's degree in Computer Science or equivalent experience",
      "5+ years of experience in full-stack development",
      "Strong proficiency in JavaScript, React, and Node.js",
      "Experience with cloud platforms (AWS preferred)",
      "Knowledge of database technologies (SQL and NoSQL)",
      "Strong problem-solving skills and attention to detail",
      "Excellent communication and teamwork abilities",
    ],
    benefits: [
      "Competitive salary with equity options",
      "Comprehensive health and dental coverage",
      "Flexible working arrangements (hybrid/remote options)",
      "Professional development budget ($3,000 annually)",
      "25 days annual leave plus public holidays",
      "Modern office in Sydney CBD with free lunch",
      "Gym membership reimbursement",
      "Latest MacBook Pro and equipment",
    ],
    companyInfo: {
      description:
        "TechCorp Australia is a leading technology company specializing in innovative software solutions for businesses worldwide. Founded in 2015, we've grown to serve over 10,000 clients globally while maintaining our startup culture and commitment to innovation.",
      website: "https://techcorp.com.au",
      employees: "100-500",
      founded: "2015",
      headquarters: "Sydney, Australia",
    },
  };

  const relatedJobs = [
    {
      id: 2,
      title: "Frontend Developer",
      company: "Digital Agency",
      location: "Sydney, NSW",
      salary: "$80,000 - $100,000",
      logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      title: "Full Stack Engineer",
      company: "StartupTech",
      location: "Melbourne, VIC",
      salary: "$90,000 - $120,000",
      logo: "https://images.unsplash.com/photo-1560472354-ca28822d3f15?w=100&h=100&fit=crop",
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "CloudSolutions",
      location: "Sydney, NSW",
      salary: "$110,000 - $140,000",
      logo: "https://images.unsplash.com/photo-1560472355-109703aa3edc?w=100&h=100&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </h1>
                  <p className="text-xs text-gray-600">classifind.online</p>
                </div>
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <img
                  src="https://flagcdn.com/w40/au.png"
                  alt="Australia"
                  className="w-8 h-6 rounded-sm mr-2"
                />
                <span className="text-lg font-semibold text-gray-700">
                  Australia
                </span>
              </div>
              <a
                href="/australia/post-ad"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Post Job
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
          <a href="/" className="hover:text-blue-600">
            Home
          </a>
          <span>/</span>
          <a href="/australia" className="hover:text-blue-600">
            Australia
          </a>
          <span>/</span>
          <a href="/australia/jobs" className="hover:text-blue-600">
            Jobs
          </a>
          <span>/</span>
          <span className="text-gray-700">{job.title}</span>
        </nav>

        {/* Back Button */}
        <div className="mb-6">
          <a
            href="/australia/jobs"
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back to Jobs
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Header */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h1 className="text-3xl font-bold text-gray-800">
                      {job.title}
                    </h1>
                    {job.featured && (
                      <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <Star size={14} className="mr-1" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Building size={16} className="mr-1" />
                      <span className="font-semibold">{job.company}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-1" />
                      <span>{job.posted}</span>
                    </div>
                    <div className="flex items-center">
                      <Briefcase size={16} className="mr-1" />
                      <span>{job.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-3xl font-bold text-green-600 flex items-center">
                      <DollarSign size={24} />
                      {job.salary.replace("$", "")}
                    </div>
                    <div className="text-gray-500">per year</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Job Description
              </h2>
              <div className="prose prose-gray max-w-none">
                {job.description.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Key Responsibilities
              </h2>
              <ul className="space-y-3">
                {job.responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 shrink-0"></div>
                    <span className="text-gray-700">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Requirements
              </h2>
              <ul className="space-y-3">
                {job.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 shrink-0"></div>
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Benefits & Perks
              </h2>
              <ul className="space-y-3">
                {job.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 shrink-0"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Info */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                About {job.company}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {job.companyInfo.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">Company Size</div>
                  <div className="font-semibold flex items-center">
                    <Users size={14} className="mr-1" />
                    {job.companyInfo.employees}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">Founded</div>
                  <div className="font-semibold">{job.companyInfo.founded}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">Industry</div>
                  <div className="font-semibold">{job.industry}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">Website</div>
                  <a
                    href={job.companyInfo.website}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Visit Site
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 sticky top-4">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {job.salary}
                </div>
                <div className="text-gray-500 mb-4">
                  {job.type} • {job.experience}
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Apply Now
                </button>

                <div className="flex space-x-2">
                  <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 flex items-center justify-center">
                    <Heart size={16} className="mr-1" />
                    Save
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 flex items-center justify-center">
                    <Share2 size={16} className="mr-1" />
                    Share
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
                <p>Posted {job.posted}</p>
                <p className="mt-1">Job ID: {job.id}</p>
              </div>
            </div>

            {/* Similar Jobs */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Similar Jobs</h3>
              <div className="space-y-4">
                {relatedJobs.map((relatedJob) => (
                  <a
                    key={relatedJob.id}
                    href={`/australia/jobs/${relatedJob.id}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-200 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={relatedJob.logo}
                        alt={relatedJob.company}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-800 truncate">
                          {relatedJob.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {relatedJob.company}
                        </div>
                        <div className="text-sm text-green-600 font-semibold">
                          {relatedJob.salary}
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Globe className="text-blue-400 mr-2" size={24} />
              <span className="text-lg font-semibold">ClassiFind Jobs</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 ClassiFind.online Australia. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
