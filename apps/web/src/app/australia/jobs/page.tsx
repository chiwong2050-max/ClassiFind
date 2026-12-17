// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Clock,
  Building,
  ChevronDown,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function JobsPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    salary: "",
    jobType: "",
    location: "",
    experience: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Australia",
      location: "Sydney, NSW",
      salary: "$120,000 - $150,000",
      type: "Full-time",
      experience: "5+ years",
      posted: "2 days ago",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      featured: true,
      description:
        "Join our innovative tech team building next-generation applications...",
      skills: ["React", "Node.js", "AWS", "TypeScript"],
    },
    {
      id: 2,
      title: "Marketing Manager",
      company: "Digital Solutions",
      location: "Melbourne, VIC",
      salary: "$80,000 - $95,000",
      type: "Full-time",
      experience: "3-5 years",
      posted: "1 day ago",
      logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=100&h=100&fit=crop",
      featured: true,
      description: "Lead our marketing initiatives across digital channels...",
      skills: ["Digital Marketing", "SEO", "Analytics", "Content Strategy"],
    },
    {
      id: 3,
      title: "UX/UI Designer",
      company: "Creative Agency",
      location: "Brisbane, QLD",
      salary: "$70,000 - $85,000",
      type: "Full-time",
      experience: "2-4 years",
      posted: "3 days ago",
      logo: "https://images.unsplash.com/photo-1560472354-ca28822d3f15?w=100&h=100&fit=crop",
      featured: false,
      description: "Design beautiful and intuitive user experiences...",
      skills: ["Figma", "Adobe Creative Suite", "Prototyping", "User Research"],
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "Analytics Plus",
      location: "Perth, WA",
      salary: "$95,000 - $115,000",
      type: "Full-time",
      experience: "3+ years",
      posted: "4 days ago",
      logo: "https://images.unsplash.com/photo-1560472355-109703aa3edc?w=100&h=100&fit=crop",
      featured: false,
      description: "Analyze complex datasets to drive business insights...",
      skills: ["Python", "R", "SQL", "Machine Learning"],
    },
    {
      id: 5,
      title: "Sales Representative",
      company: "SalesForce Pro",
      location: "Adelaide, SA",
      salary: "$55,000 - $70,000 + Commission",
      type: "Full-time",
      experience: "1-3 years",
      posted: "5 days ago",
      logo: "https://images.unsplash.com/photo-1560472355-a9a6ea4a3fbe?w=100&h=100&fit=crop",
      featured: false,
      description:
        "Drive revenue growth through strategic sales initiatives...",
      skills: ["Sales", "CRM", "Negotiation", "Lead Generation"],
    },
    {
      id: 6,
      title: "Project Manager",
      company: "Build Corp",
      location: "Gold Coast, QLD",
      salary: "$85,000 - $100,000",
      type: "Full-time",
      experience: "4+ years",
      posted: "1 week ago",
      logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=100&h=100&fit=crop",
      featured: false,
      description:
        "Manage large-scale construction projects from start to finish...",
      skills: [
        "Project Management",
        "Construction",
        "Budgeting",
        "Team Leadership",
      ],
    },
    {
      id: 7,
      title: "Registered Nurse",
      company: "Melbourne General Hospital",
      location: "Melbourne, VIC",
      salary: "$65,000 - $75,000",
      type: "Full-time",
      experience: "Newly graduated welcome",
      posted: "2 days ago",
      logo: "https://images.unsplash.com/photo-1560472354-ca28822d3f15?w=100&h=100&fit=crop",
      featured: false,
      description: "Provide compassionate patient care in our medical ward...",
      skills: [
        "Patient Care",
        "Medical Procedures",
        "Documentation",
        "Teamwork",
      ],
    },
    {
      id: 8,
      title: "Graphic Designer",
      company: "Creative Studio",
      location: "Sydney, NSW",
      salary: "$60,000 - $75,000",
      type: "Part-time",
      experience: "2+ years",
      posted: "3 days ago",
      logo: "https://images.unsplash.com/photo-1560472355-a9a6ea4a3fbe?w=100&h=100&fit=crop",
      featured: false,
      description:
        "Create stunning visual designs for various client projects...",
      skills: [
        "Adobe Creative Suite",
        "Brand Design",
        "Print Design",
        "Web Design",
      ],
    },
  ];

  const cities = [
    "All Australia",
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Canberra",
    "Newcastle",
    "Wollongong",
    "Sunshine Coast",
  ];

  const salaryRanges = [
    "Any Salary",
    "$40,000 - $60,000",
    "$60,000 - $80,000",
    "$80,000 - $100,000",
    "$100,000 - $120,000",
    "$120,000+",
  ];

  const jobTypes = [
    "All Types",
    "Full-time",
    "Part-time",
    "Contract",
    "Casual",
    "Internship",
  ];

  const experienceLevels = [
    "Any Experience",
    "Entry Level",
    "1-2 years",
    "3-5 years",
    "5+ years",
    "Senior Level",
  ];

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesLocation =
      !selectedFilters.location ||
      selectedFilters.location === "All Australia" ||
      job.location.includes(selectedFilters.location);

    const matchesType =
      !selectedFilters.jobType ||
      selectedFilters.jobType === "All Types" ||
      job.type === selectedFilters.jobType;

    return matchesSearch && matchesLocation && matchesType;
  });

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
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Plus size={16} className="mr-1" />
                Post Job
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4 flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Job title, company, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <select
              value={selectedFilters.location}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  location: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.jobType}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  jobType: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {jobTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.salary}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  salary: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {salaryRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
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
          <span className="text-gray-700">Jobs</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Jobs in Australia
            </h1>
            <p className="text-gray-600">{filteredJobs.length} jobs found</p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Salary High to Low</option>
              <option>Sort by: Salary Low to High</option>
              <option>Sort by: Company Name</option>
            </select>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <a
                        href={`/australia/jobs/${job.id}`}
                        className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors"
                      >
                        {job.title}
                      </a>
                      {job.featured && (
                        <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <Star size={12} className="mr-1" />
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Building size={16} className="mr-1" />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-1" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock size={16} className="mr-1" />
                        <span>{job.posted}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-3">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:text-right mt-4 lg:mt-0 lg:ml-6">
                  <div className="flex items-center justify-between lg:flex-col lg:items-end lg:space-y-4">
                    <div>
                      <div className="text-2xl font-bold text-green-600 flex items-center">
                        <DollarSign size={20} />
                        {job.salary.replace("$", "")}
                      </div>
                      <div className="text-sm text-gray-500">
                        {job.type} • {job.experience}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="p-2 border border-gray-300 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors">
                        <Heart
                          size={16}
                          className="text-gray-600 hover:text-red-500"
                        />
                      </button>
                      <a
                        href={`/australia/jobs/${job.id}`}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Apply Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            Load More Jobs
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Globe className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">ClassiFind Jobs</span>
              </div>
              <p className="text-gray-400 text-sm">
                Find your dream job across Australia. Connect with top employers
                and advance your career.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Job Categories</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/jobs/technology"
                  className="text-gray-400 hover:text-white block"
                >
                  Technology
                </a>
                <a
                  href="/australia/jobs/healthcare"
                  className="text-gray-400 hover:text-white block"
                >
                  Healthcare
                </a>
                <a
                  href="/australia/jobs/finance"
                  className="text-gray-400 hover:text-white block"
                >
                  Finance
                </a>
                <a
                  href="/australia/jobs/education"
                  className="text-gray-400 hover:text-white block"
                >
                  Education
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Locations</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/jobs/sydney"
                  className="text-gray-400 hover:text-white block"
                >
                  Sydney Jobs
                </a>
                <a
                  href="/australia/jobs/melbourne"
                  className="text-gray-400 hover:text-white block"
                >
                  Melbourne Jobs
                </a>
                <a
                  href="/australia/jobs/brisbane"
                  className="text-gray-400 hover:text-white block"
                >
                  Brisbane Jobs
                </a>
                <a
                  href="/australia/jobs/perth"
                  className="text-gray-400 hover:text-white block"
                >
                  Perth Jobs
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Employers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/post-job"
                  className="text-gray-400 hover:text-white block"
                >
                  Post a Job
                </a>
                <a
                  href="/employer-pricing"
                  className="text-gray-400 hover:text-white block"
                >
                  Pricing
                </a>
                <a
                  href="/employer-resources"
                  className="text-gray-400 hover:text-white block"
                >
                  Resources
                </a>
                <a
                  href="/contact"
                  className="text-gray-400 hover:text-white block"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 ClassiFind.online Australia Jobs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
