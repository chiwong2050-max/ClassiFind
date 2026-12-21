// @ts-nocheck
"use client";
import {
  Globe,
  Upload,
  MapPin,
  DollarSign,
  Tag,
  FileText,
  Image as ImageIcon,
  Eye,
  ArrowLeft,
  Shield,
  AlertTriangle,
  X,
} from "lucide-react";
import { useState } from "react";
import BotDefenseFields from "@/components/BotDefenseFields";

export default function PostAdPage() {
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    price: "",
    location: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    images: [],
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [previewMode, setPreviewMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);
  const [showSafetyWarning, setShowSafetyWarning] = useState(true);
  const [botDefenseData, setBotDefenseData] = useState({});

  const categories = [
    { id: "jobs", name: "Jobs", icon: "💼" },
    { id: "cars", name: "Cars & Vehicles", icon: "🚗" },
    { id: "real-estate", name: "Real Estate", icon: "🏠" },
    { id: "electronics", name: "Electronics", icon: "📱" },
    { id: "home-garden", name: "Home & Garden", icon: "🏡" },
    { id: "fashion", name: "Fashion", icon: "👕" },
    { id: "services", name: "Services", icon: "🔧" },
    { id: "sports", name: "Sports & Leisure", icon: "⚽" },
  ];

  const australianStates = [
    "New South Wales (NSW)",
    "Victoria (VIC)",
    "Queensland (QLD)",
    "Western Australia (WA)",
    "South Australia (SA)",
    "Tasmania (TAS)",
    "Australian Capital Territory (ACT)",
    "Northern Territory (NT)",
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...imageUrls].slice(0, 5), // Max 5 images
    }));
  };

  const removeImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.contactName ||
      !formData.contactEmail
    ) {
      setSubmitError("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Map category names to slugs
      const categorySlugMap = {
        jobs: "jobs",
        cars: "cars-and-vehicles",
        "real-estate": "real-estate",
        electronics: "electronics",
        "home-garden": "home-and-garden",
        fashion: "fashion",
        services: "services",
        sports: "sports-and-leisure",
      };

      const listingData = {
        title: formData.title,
        description: formData.description,
        price: formData.price ? `$${formData.price}` : "Contact for price",
        priceType: "sale",
        category: categorySlugMap[formData.category] || formData.category,
        location: formData.location,
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        images: formData.images, // In a real app, these would be uploaded to a CDN first
        specifications: {},
        // Add bot defense data
        honeypot: botDefenseData.honeypot || "",
        formLoadTime: botDefenseData.formLoadTime,
        mathChallengeId: botDefenseData.mathChallengeId,
        mathAnswer: botDefenseData.mathAnswer,
      };

      const response = await fetch("/api/listings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(listingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create listing");
      }

      const result = await response.json();

      // Redirect to the Australia page with success message
      window.location.href = "/australia?posted=true";
    } catch (error) {
      console.error("Error creating listing:", error);
      setSubmitError(
        error.message || "Failed to create listing. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepComplete = (step) => {
    switch (step) {
      case 1:
        return formData.category !== "";
      case 2:
        return formData.title && formData.description;
      case 3:
        return formData.contactName && formData.contactEmail;
      default:
        return false;
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              currentStep >= step
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            {step}
          </div>
          {step < 3 && (
            <div
              className={`w-16 h-1 mx-2 ${
                currentStep > step ? "bg-blue-600" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  if (previewMode) {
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
                    <div className="text-2xl font-bold text-blue-600">
                      ClassiFind
                    </div>
                    <p className="text-xs text-gray-600">classifind.online</p>
                  </div>
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setPreviewMode(false)}
                  className="flex items-center text-gray-600 hover:text-blue-600"
                >
                  <ArrowLeft size={16} className="mr-1" />
                  Back to Edit
                </button>
                <button
                  onClick={handleSubmit}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                >
                  Publish Ad
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Preview Content */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <Eye size={20} className="text-blue-600 mr-2" />
              <span className="text-blue-800 font-semibold">Preview Mode</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden">
            {formData.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 border-b">
                {formData.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}

            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {formData.title || "Your Ad Title"}
                  </h1>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      <span>{formData.location || "Location"}</span>
                    </div>
                    <div className="flex items-center">
                      <Tag size={16} className="mr-1" />
                      <span>
                        {categories.find((c) => c.id === formData.category)
                          ?.name || "Category"}
                      </span>
                    </div>
                  </div>
                </div>
                {formData.price && (
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-600">
                      ${formData.price}
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Description
                </h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {formData.description ||
                    "Your ad description will appear here..."}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Name</div>
                    <div className="font-semibold">
                      {formData.contactName || "Your Name"}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-semibold">
                      {formData.contactEmail || "your.email@example.com"}
                    </div>
                  </div>
                  {formData.contactPhone && (
                    <div>
                      <div className="text-sm text-gray-500">Phone</div>
                      <div className="font-semibold">
                        {formData.contactPhone}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Safety Warning Modal */}
      {showSafetyWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-4">
              <Shield className="text-red-600 mx-auto mb-3" size={48} />
              <h2 className="text-xl font-bold text-red-800 mb-2">
                🚨 Safety First Before You List
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="font-bold text-red-800 mb-2">
                  ⚠️ Critical Safety Reminders:
                </h3>
                <ul className="text-red-700 space-y-1">
                  <li>
                    • <strong>Never</strong> invite strangers to your home
                  </li>
                  <li>
                    • <strong>Always</strong> meet in busy public places
                  </li>
                  <li>
                    • <strong>Bring someone</strong> with you to meetings
                  </li>
                  <li>
                    • <strong>Trust your instincts</strong> - if it feels wrong,
                    walk away
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">
                  📍 Safe Meeting Places:
                </h3>
                <p className="text-blue-700">
                  Police stations, busy shopping centers, banks with CCTV
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h3 className="font-bold text-yellow-800 mb-2">
                  🚩 Red Flags - Walk Away If They:
                </h3>
                <ul className="text-yellow-700 space-y-1 text-xs">
                  <li>• Want to come to your home immediately</li>
                  <li>• Offer to pay more than asking price</li>
                  <li>• Want to pay via gift cards or cryptocurrency</li>
                  <li>• Refuse to meet in public during daylight</li>
                </ul>
              </div>

              <div className="text-center">
                <a
                  href="/australia/safety"
                  target="_blank"
                  className="text-blue-600 hover:text-blue-800 font-medium underline"
                >
                  📖 Read Full Safety Guide
                </a>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowSafetyWarning(false)}
                className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700"
              >
                I Understand - Continue
              </button>
              <button
                onClick={() => (window.location.href = "/australia/safety")}
                className="px-4 py-3 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50"
              >
                Safety Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </div>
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
                href="/australia"
                className="text-gray-600 hover:text-blue-600"
              >
                Browse Ads
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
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
          <span className="text-gray-700">Post Ad</span>
        </nav>

        <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Post Your Ad
            </h1>
            <p className="text-gray-600">
              Reach millions of potential buyers across Australia
            </p>
          </div>

          {renderStepIndicator()}

          {/* Error Message */}
          {submitError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800">{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Category Selection */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Choose a Category
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleInputChange("category", category.id)}
                      className={`p-6 border-2 rounded-xl text-center transition-colors ${
                        formData.category === category.id
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <div className="text-3xl mb-2">{category.icon}</div>
                      <div className="font-semibold text-gray-800">
                        {category.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Ad Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Add Details
                </h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ad Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="What are you selling?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    placeholder="Describe your item in detail..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Price (AUD)
                    </label>
                    <div className="relative">
                      <DollarSign
                        className="absolute left-3 top-3 text-gray-400"
                        size={20}
                      />
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) =>
                          handleInputChange("price", e.target.value)
                        }
                        placeholder="0.00"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Location *
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) =>
                        handleInputChange("location", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select State</option>
                      {australianStates.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Photos (Max 5)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex flex-col items-center cursor-pointer"
                    >
                      <ImageIcon size={48} className="text-gray-400 mb-2" />
                      <span className="text-gray-600">
                        Click to upload images
                      </span>
                    </label>
                  </div>

                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={image}
                            alt={`Upload ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Contact Information */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Contact Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.contactName}
                      onChange={(e) =>
                        handleInputChange("contactName", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) =>
                        handleInputChange("contactEmail", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.contactPhone}
                    onChange={(e) =>
                      handleInputChange("contactPhone", e.target.value)
                    }
                    placeholder="+61 xxx xxx xxx"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Bot Defense Fields */}
                <BotDefenseFields onUpdate={setBotDefenseData} />

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    Privacy & Safety
                  </h4>
                  <p className="text-sm text-yellow-700">
                    Your contact information will only be shown to interested
                    buyers. We recommend meeting in public places for exchanges
                    and never sharing personal financial information.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <button
                type="button"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                className={`px-6 py-3 rounded-lg font-semibold ${
                  currentStep === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                disabled={currentStep === 1}
              >
                Previous
              </button>

              <div className="flex space-x-3">
                {currentStep === 3 && (
                  <button
                    type="button"
                    onClick={() => setPreviewMode(true)}
                    className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 flex items-center"
                  >
                    <Eye size={16} className="mr-1" />
                    Preview
                  </button>
                )}

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!isStepComplete(currentStep)}
                    className={`px-6 py-3 rounded-lg font-semibold ${
                      isStepComplete(currentStep)
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-6 py-3 rounded-lg font-semibold ${
                      isSubmitting
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {isSubmitting ? "Publishing..." : "Publish Ad"}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
