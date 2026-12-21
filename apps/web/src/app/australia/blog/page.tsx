// @ts-nocheck
"use client";

import {
  Globe,
  Search,
  ArrowLeft,
  Calendar,
  User,
  Eye,
  BookOpen,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useState, useEffect } from "react";
import { generateSEOMetadata } from "@/components/SEO";
import { getAussielooUrl, trackAussielooClick } from "@/utils/aussieloo-promo";

const BLOG_BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://classifind.online/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Australia",
      item: "https://classifind.online/australia",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Blog",
      item: "https://classifind.online/australia/blog",
    },
  ],
};

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  // Load blog posts on component mount
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const category =
          selectedCategory !== "All Categories" ? selectedCategory : null;
        const categoryParam = category
          ? `?category=${encodeURIComponent(category)}`
          : "";

        const response = await fetch(`/api/blog${categoryParam}&limit=20`);
        if (response.ok) {
          const data = await response.json();
          setPosts(data.posts || mockBlogPosts);
        } else {
          // Initialize blog posts if none exist
          await initializeBlog();
          setPosts(mockBlogPosts);
        }
      } catch (error) {
        console.error("Failed to load blog posts:", error);
        setPosts(mockBlogPosts);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [selectedCategory]);

  // Initialize blog with AI-generated posts
  const initializeBlog = async () => {
    try {
      await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Top 10 Used Cars Under $15,000 in Sydney",
          category: "Cars & Vehicles",
          auto_generate: true,
          published: true,
        }),
      });
    } catch (error) {
      console.error("Failed to initialize blog:", error);
    }
  };

  // Mock blog posts for fallback
  const mockBlogPosts = [
    {
      id: 1,
      title: "Top 10 Used Cars Under $15,000 in Sydney",
      slug: "top-10-used-cars-under-15000-sydney",
      excerpt:
        "Discover the best used car deals in Sydney without breaking the bank. Our comprehensive guide covers reliable models, what to look for, and where to find them.",
      category: "Cars & Vehicles",
      author: "ClassiFind Team",
      featured_image:
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=400&fit=crop",
      view_count: 2847,
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      title: "How to Sell Your Old Phone Fast in Melbourne",
      slug: "how-to-sell-old-phone-fast-melbourne",
      excerpt:
        "Get the best price for your old smartphone with these proven strategies. From preparing your device to choosing the right platform, we've got you covered.",
      category: "Electronics",
      author: "ClassiFind Team",
      featured_image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop",
      view_count: 1923,
      created_at: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 3,
      title: "Pet Adoption Tips – Brisbane Edition",
      slug: "pet-adoption-tips-brisbane-edition",
      excerpt:
        "Everything you need to know about adopting a pet in Brisbane. From choosing the right companion to understanding local regulations and costs.",
      category: "Pets",
      author: "ClassiFind Team",
      featured_image:
        "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=400&fit=crop",
      view_count: 1654,
      created_at: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: 4,
      title: "Best Suburbs for First-Home Buyers in Perth",
      slug: "best-suburbs-first-home-buyers-perth",
      excerpt:
        "Navigate Perth's property market with confidence. Our guide highlights affordable suburbs with great potential for first-time home buyers.",
      category: "Real Estate",
      author: "ClassiFind Team",
      featured_image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=400&fit=crop",
      view_count: 3201,
      created_at: new Date(Date.now() - 259200000).toISOString(),
    },
    {
      id: 5,
      title: "Garage Sale Hacks for Gold Coast Weekends",
      slug: "garage-sale-hacks-gold-coast-weekends",
      excerpt:
        "Make the most of Gold Coast garage sales with insider tips on timing, negotiation, and finding hidden treasures in your neighborhood.",
      category: "General",
      author: "ClassiFind Team",
      featured_image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
      view_count: 987,
      created_at: new Date(Date.now() - 345600000).toISOString(),
    },
  ];

  const categories = [
    "All Categories",
    "Cars & Vehicles",
    "Electronics",
    "Real Estate",
    "Pets",
    "Home & Garden",
    "Fashion",
    "General",
  ];

  const filteredPosts =
    selectedCategory === "All Categories"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatViewCount = (count) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  // SEO metadata for blog page
  const seoData = generateSEOMetadata({
    title: "ClassiFind Blog - Tips & Guides for Australian Classifieds",
    description:
      "Get expert tips on buying, selling, and finding great deals across Australia. From cars to electronics, pets to real estate - we've got you covered.",
    url: "/australia/blog",
    keywords: [
      "classifieds tips Australia",
      "buying selling guides",
      "marketplace advice",
      "classified ads blog",
      "Australian deals",
    ],
  });

  const handleAussielooClick = () => {
    trackAussielooClick("blog_page");
    window.open(getAussielooUrl("classifind_blog"), "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Head */}
      <head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
      </head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_BREADCRUMB_JSON_LD) }}
      />

      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/australia" className="flex items-center mr-4">
                <ArrowLeft
                  className="text-gray-600 hover:text-blue-600"
                  size={24}
                />
              </a>
              <div className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </div>
                  <p className="text-xs text-gray-600">classifind.online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <img
                src="https://flagcdn.com/w40/au.png"
                alt="Australia"
                className="w-8 h-6 rounded-sm mr-2"
              />
              <span className="text-lg font-semibold text-gray-700">
                Australia
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-sm text-gray-500 mb-6"
        >
          <a href="/" className="hover:text-blue-600">
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a href="/australia" className="hover:text-blue-600">
            Australia
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-gray-700 flex items-center">
            <BookOpen size={16} className="mr-1" />
            Blog
          </span>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-6">
            <BookOpen className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            ClassiFind Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert tips, guides, and insights to help you buy, sell, and find
            amazing deals across Australia. Get the most out of your classified
            ad experience.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-xs border text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {posts.length}
            </div>
            <div className="text-sm text-gray-500">Blog Posts</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-xs border text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {formatViewCount(
                posts.reduce((sum, post) => sum + (post.view_count || 0), 0),
              )}
            </div>
            <div className="text-sm text-gray-500">Total Views</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-xs border text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">
              {categories.length - 1}
            </div>
            <div className="text-sm text-gray-500">Categories</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-xs border text-center">
            <div className="text-2xl font-bold text-orange-600 mb-2">
              <TrendingUp size={24} />
            </div>
            <div className="text-sm text-gray-500">Growing Daily</div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredPosts.length > 0 ? (
          <>
            {/* Featured Post */}
            {filteredPosts[0] && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <TrendingUp className="mr-2 text-blue-600" size={24} />
                  Featured Post
                </h2>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <img
                        src={filteredPosts[0].featured_image}
                        alt={filteredPosts[0].title}
                        className="w-full h-64 md:h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="md:w-1/2 p-8">
                      <div className="flex items-center mb-4">
                        <span className="inline-flex items-center px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded-full font-medium">
                          {filteredPosts[0].category}
                        </span>
                        <div className="ml-4 flex items-center text-gray-500 text-sm">
                          <Eye size={16} className="mr-1" />
                          {formatViewCount(filteredPosts[0].view_count || 0)}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">
                        <a
                          href={`/australia/blog/${filteredPosts[0].slug}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {filteredPosts[0].title}
                        </a>
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {filteredPosts[0].excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-sm">
                          <User size={16} className="mr-1" />
                          {filteredPosts[0].author}
                          <Calendar size={16} className="ml-4 mr-1" />
                          {formatDate(filteredPosts[0].created_at)}
                        </div>
                        <a
                          href={`/australia/blog/${filteredPosts[0].slug}`}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Posts Grid */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Clock className="mr-2 text-green-600" size={24} />
                Recent Posts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.slice(1).map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center px-2 py-1 text-xs bg-white/90 backdrop-blur-xs text-gray-800 rounded-full font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                        <a
                          href={`/australia/blog/${post.slug}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {post.title}
                        </a>
                      </h3>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <div className="flex items-center">
                          <User size={14} className="mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="flex items-center">
                            <Eye size={14} className="mr-1" />
                            {formatViewCount(post.view_count || 0)}
                          </span>
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {formatDate(post.created_at)}
                          </span>
                        </div>
                      </div>

                      <a
                        href={`/australia/blog/${post.slug}`}
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium text-center block"
                      >
                        Read Full Article
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* AussieLoo Pro Tip Section */}
            <div className="mb-12 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">🚽</span>
                </div>
                <h3 className="text-2xl font-bold text-blue-800 mb-4">
                  💡 Pro Tip for Deal Hunters
                </h3>
                <p className="text-lg text-blue-700 mb-6 max-w-2xl mx-auto">
                  Exploring Australia for deals? Stay refreshed during your
                  bargain hunts!
                  <strong> AussieLoo</strong> helps you find toilets in 67
                  languages—perfect for long shopping days across cities.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white/70 rounded-lg p-4">
                    <div className="text-2xl mb-2">🗺️</div>
                    <div className="text-sm font-medium text-blue-800">
                      Find Nearest Loos
                    </div>
                  </div>
                  <div className="bg-white/70 rounded-lg p-4">
                    <div className="text-2xl mb-2">♿</div>
                    <div className="text-sm font-medium text-blue-800">
                      Accessibility Info
                    </div>
                  </div>
                  <div className="bg-white/70 rounded-lg p-4">
                    <div className="text-2xl mb-2">🌍</div>
                    <div className="text-sm font-medium text-blue-800">
                      67 Languages
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleAussielooClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2"
                >
                  <span>🚽</span>
                  <span>Try AussieLoo Free</span>
                </button>

                <p className="text-xs text-blue-600 mt-3">
                  Free toilet finder across Australia • aussieloo.com
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No posts in this category yet
            </h3>
            <p className="text-gray-500 mb-6">
              Check back soon for helpful tips and guides!
            </p>
            <a
              href="/australia"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
            >
              Browse Classifieds
            </a>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Stay Updated with ClassiFind Tips
          </h3>
          <p className="mb-6">
            Get the latest guides, market insights, and exclusive tips delivered
            to your inbox weekly.
          </p>
          <div className="max-w-md mx-auto flex space-x-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg text-gray-800"
            />
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-xs mt-3 opacity-80">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </main>
    </div>
  );
}
