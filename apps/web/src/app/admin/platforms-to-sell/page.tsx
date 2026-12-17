// @ts-nocheck
"use client";

import {
  Star,
  DollarSign,
  Users,
  Zap,
  Crown,
  Globe,
  TrendingUp,
} from "lucide-react";

export default function PlatformsToSellPage() {
  const platforms = [
    {
      name: "AppSumo",
      category: "Lifetime Deal Platform",
      audience: "500K+ entrepreneurs",
      reach: "Very High",
      commission: "70-80%",
      requirements: "Proven SaaS with traction",
      timeline: "2-3 months application process",
      benefits: [
        "Massive reach to entrepreneurs",
        "Credibility boost",
        "Email list building",
        "International audience",
      ],
      considerations: [
        "High commission rate",
        "Must prove product-market fit",
        "Long application process",
      ],
      recommended: true,
    },
    {
      name: "PitchGround",
      category: "Lifetime Deal Platform",
      audience: "100K+ SaaS buyers",
      reach: "High",
      commission: "50-70%",
      requirements: "Working SaaS product",
      timeline: "4-6 weeks application",
      benefits: [
        "Easier approval than AppSumo",
        "Good for newer products",
        "Active community",
        "Marketing support",
      ],
      considerations: ["Smaller than AppSumo", "Still significant commission"],
      recommended: true,
    },
    {
      name: "DealFuel",
      category: "Lifetime Deal Platform",
      audience: "50K+ entrepreneurs",
      reach: "Medium",
      commission: "60%",
      requirements: "SaaS with some users",
      timeline: "2-4 weeks application",
      benefits: [
        "Quick approval process",
        "Good for testing demand",
        "Lower barrier to entry",
      ],
      considerations: ["Smaller audience than major platforms"],
      recommended: false,
    },
    {
      name: "StackCommerce",
      category: "Deal Distribution Network",
      audience: "Distributed across many sites",
      reach: "Very High",
      commission: "50-60%",
      requirements: "Established product",
      timeline: "1-2 months",
      benefits: [
        "Distributes to 100+ sites",
        "Includes major publications",
        "Huge potential reach",
      ],
      considerations: [
        "Less control over presentation",
        "Varied audience quality",
      ],
      recommended: true,
    },
    {
      name: "ProductHunt",
      category: "Product Launch Platform",
      audience: "Tech enthusiasts & early adopters",
      reach: "High",
      commission: "0% (free)",
      requirements: "Interesting product story",
      timeline: "1-2 weeks preparation",
      benefits: [
        "Free marketing",
        "Tech community credibility",
        "Media attention potential",
        "Investor visibility",
      ],
      considerations: [
        "One-time opportunity",
        "Need strong launch day coordination",
      ],
      recommended: true,
    },
    {
      name: "Reddit (r/entrepreneur, r/SaaS)",
      category: "Community Marketing",
      audience: "Millions of entrepreneurs",
      reach: "Very High",
      commission: "0% (organic)",
      requirements: "Authentic engagement",
      timeline: "Immediate",
      benefits: [
        "Free organic reach",
        "Authentic feedback",
        "Viral potential",
        "Direct customer interaction",
      ],
      considerations: [
        "Must provide genuine value",
        "Anti-promotional culture",
        "Can backfire if too salesy",
      ],
      recommended: true,
    },
    {
      name: "Indie Hackers",
      category: "Entrepreneur Community",
      audience: "100K+ indie entrepreneurs",
      reach: "High",
      commission: "0% (organic)",
      requirements: "Transparent founder story",
      timeline: "Immediate",
      benefits: [
        "Perfect audience fit",
        "Supportive community",
        "Networking opportunities",
        "Feedback and ideas",
      ],
      considerations: [
        "Need to be authentic",
        "Community-first approach required",
      ],
      recommended: true,
    },
    {
      name: "Black Friday/Cyber Monday",
      category: "Seasonal Sales",
      audience: "General consumers + businesses",
      reach: "Very High",
      commission: "0% (direct sales)",
      requirements: "Marketing preparation",
      timeline: "November annually",
      benefits: [
        "Massive shopping mindset",
        "Expected discount timing",
        "Media coverage opportunities",
        "Can run alongside other platforms",
      ],
      considerations: [
        "Seasonal only",
        "High competition",
        "Need strong marketing push",
      ],
      recommended: true,
    },
  ];

  const strategies = [
    {
      title: "The AppSumo Strategy",
      description: "Apply to AppSumo as the main platform",
      steps: [
        "Build to 100+ paying customers first",
        "Create compelling pitch deck",
        "Apply with strong metrics",
        "Prepare for 70%+ commission but massive reach",
      ],
      timeline: "3-6 months",
      potential: "50,000-100,000 customers",
    },
    {
      title: "The Multi-Platform Approach",
      description: "Hit multiple smaller platforms simultaneously",
      steps: [
        "Start with PitchGround & DealFuel",
        "Use Reddit & Indie Hackers for organic buzz",
        "Launch on ProductHunt for credibility",
        "Save AppSumo for when you have proven demand",
      ],
      timeline: "1-2 months",
      potential: "10,000-25,000 customers",
    },
    {
      title: "The Organic-First Strategy",
      description: "Build buzz organically before paid platforms",
      steps: [
        "Share founder journey on Indie Hackers",
        "Post value-first content on Reddit",
        "Build email list with ProductHunt launch",
        "Use social proof for platform applications",
      ],
      timeline: "1-3 months",
      potential: "5,000-15,000 customers",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🚀 Where to Sell Your Lifetime Deal
              </h1>
              <p className="text-gray-600 mt-2">
                Complete guide to platforms and strategies for selling
                ClassiFind lifetime access
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">$27</div>
              <div className="text-sm text-gray-500">Lifetime Deal Price</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Platform Comparison */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            🎯 Platform Comparison
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg border-2 p-6 ${
                  platform.recommended
                    ? "border-green-400 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                {platform.recommended && (
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold inline-block mb-4">
                    <Star size={14} className="inline mr-1" />
                    RECOMMENDED
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {platform.name}
                    </h3>
                    <p className="text-sm text-gray-600">{platform.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-blue-600">
                      {platform.reach}
                    </div>
                    <div className="text-xs text-gray-500">Reach</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">Audience</div>
                    <div className="font-semibold">{platform.audience}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Commission</div>
                    <div className="font-semibold text-red-600">
                      {platform.commission}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-1">Requirements</div>
                  <div className="text-sm">{platform.requirements}</div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-1">Timeline</div>
                  <div className="text-sm font-semibold">
                    {platform.timeline}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">✅ Benefits</div>
                  <ul className="text-sm space-y-1">
                    {platform.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center">
                        <div className="w-1 h-1 bg-green-500 rounded-full mr-2"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-sm text-gray-600 mb-2">
                    ⚠️ Considerations
                  </div>
                  <ul className="text-sm space-y-1">
                    {platform.considerations.map((consideration, i) => (
                      <li key={i} className="flex items-center">
                        <div className="w-1 h-1 bg-orange-500 rounded-full mr-2"></div>
                        {consideration}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Strategies */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            📈 Recommended Strategies
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {strategies.map((strategy, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {strategy.title}
                </h3>
                <p className="text-gray-600 mb-4">{strategy.description}</p>

                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">
                    Steps:
                  </div>
                  <ol className="text-sm space-y-2">
                    {strategy.steps.map((step, i) => (
                      <li key={i} className="flex items-start">
                        <div className="bg-blue-100 text-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-2 mt-0.5">
                          {i + 1}
                        </div>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                  <div>
                    <div className="text-xs text-gray-500">Timeline</div>
                    <div className="text-sm font-semibold">
                      {strategy.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Potential</div>
                    <div className="text-sm font-semibold text-green-600">
                      {strategy.potential}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Plan */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">🎯 30-Day Action Plan</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-6">
              <div className="text-yellow-400 mb-3">
                <Crown size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Week 1-2: Foundation</h3>
              <ul className="text-sm space-y-2">
                <li>• Prepare pitch materials</li>
                <li>• Create demo videos</li>
                <li>• Gather user testimonials</li>
                <li>• Set up tracking systems</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-6">
              <div className="text-yellow-400 mb-3">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Week 3-4: Launch</h3>
              <ul className="text-sm space-y-2">
                <li>• Apply to PitchGround</li>
                <li>• Post on Indie Hackers</li>
                <li>• Submit to ProductHunt</li>
                <li>• Engage on Reddit</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-6">
              <div className="text-yellow-400 mb-3">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Month 2-3: Scale</h3>
              <ul className="text-sm space-y-2">
                <li>• Apply to AppSumo</li>
                <li>• Leverage social proof</li>
                <li>• Expand to more platforms</li>
                <li>• Optimize based on data</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="bg-white/20 backdrop-blur-xs rounded-2xl p-6 inline-block">
              <div className="text-2xl font-bold mb-2">Potential Revenue</div>
              <div className="text-lg">
                10,000 customers × $27 ={" "}
                <span className="text-yellow-300 font-bold">$270,000</span>
              </div>
              <div className="text-sm text-blue-200 mt-2">
                (Before platform commissions)
              </div>
            </div>
          </div>
        </div>

        {/* Success Tips */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            💡 Success Tips
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-green-600 mb-3">
                ✅ Do This
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Focus on the "4 countries live" angle - it's your strongest
                    selling point
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2"></div>
                  <span>Emphasize the $1,713 lifetime savings calculation</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Create urgency with "first 1,000 founders" messaging
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2"></div>
                  <span>Show real business listings as social proof</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Position as "global expansion tool" for businesses
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-red-600 mb-3">
                ❌ Avoid This
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Don't mention it's "just a directory" - call it a "business
                    growth platform"
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Don't lead with the fact that most countries aren't live yet
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Don't undersell the "founder's badge" - it's an exclusive
                    benefit
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Don't be too salesy on Reddit - provide value first
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2"></div>
                  <span>
                    Don't apply to multiple lifetime deal platforms
                    simultaneously
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
