// @ts-nocheck
"use client";
import { useState, useEffect } from "react";

export function useClaimForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [slugAvailable, setSlugAvailable] = useState(null);
  const [slugError, setSlugError] = useState("");
  const [checkingSlug, setCheckingSlug] = useState(false);
  const [regionInput, setRegionInput] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    city: "",
    businessType: "", // 'service-provider' or 'product-seller'
    customSlug: "",
    serviceType: "",
    customServiceType: "",
    productCategory: "",
    customProductCategory: "",
    serviceScope: "local",
    serviceRegions: [],
    // Product seller fields
    offerPickup: false,
    offerDelivery: false,
    offerShipping: false,
    pickupLocation: "",
    deliveryFee: "",
    freeDeliveryOver: "",
    shippingFee: "",
    freeShippingOver: "",
    phone: "",
    email: "",
    bio: "",
    profilePic: null,
    servicePhotos: [],
    services: [
      { name: "", description: "", price: "", stock: "", variants: "" },
    ],
    instagram: "",
    facebook: "",
    tiktok: "",
    website: "",
    availability: "",
  });

  // Auto-generate slug from business name
  useEffect(() => {
    if (formData.businessName && !formData.customSlug) {
      const autoSlug = formData.businessName
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .substring(0, 50);
      setFormData((prev) => ({ ...prev, customSlug: autoSlug }));
    }
  }, [formData.businessName]);

  // Check slug availability with AI validation
  const checkSlugAvailability = async (slug) => {
    if (!slug || slug.length < 3) {
      setSlugAvailable(null);
      setSlugError("");
      return;
    }

    setCheckingSlug(true);
    setSlugError("");

    try {
      const response = await fetch("/api/homepage/validate-slug", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      const data = await response.json();

      if (data.valid) {
        setSlugAvailable(true);
        setSlugError("");

        // If there's an AI warning, show it but still allow submission
        if (data.warning) {
          setSlugAvailable("warning");
          setSlugError(data.warning);
        }
      } else {
        setSlugAvailable(false);
        setSlugError(data.reason || "This URL is not available");
      }
    } catch (error) {
      console.error("Error checking slug:", error);
      setSlugError("Failed to check URL availability");
      setSlugAvailable(false);
    } finally {
      setCheckingSlug(false);
    }
  };

  // Debounce slug check
  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.customSlug) {
        checkSlugAvailability(formData.customSlug);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [formData.customSlug]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (index, field, value) => {
    const newServices = [...formData.services];
    newServices[index][field] = value;
    setFormData((prev) => ({ ...prev, services: newServices }));
  };

  const addService = () => {
    setFormData((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        { name: "", description: "", price: "", stock: "", variants: "" },
      ],
    }));
  };

  const removeService = (index) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const addServiceRegion = () => {
    if (
      regionInput.trim() &&
      !formData.serviceRegions.includes(regionInput.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        serviceRegions: [...prev.serviceRegions, regionInput.trim()],
      }));
      setRegionInput("");
    }
  };

  const removeServiceRegion = (region) => {
    setFormData((prev) => ({
      ...prev,
      serviceRegions: prev.serviceRegions.filter((r) => r !== region),
    }));
  };

  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleSubmit = async (e, botDefenseData = {}) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (
      !formData.fullName ||
      !formData.businessName ||
      !formData.city ||
      !formData.businessType ||
      !formData.customSlug ||
      !formData.email
    ) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    // Validate business type specific fields
    if (formData.businessType === "service-provider" && !formData.serviceType) {
      setError("Please select a service type");
      setLoading(false);
      return;
    }

    if (formData.businessType === "product-seller") {
      if (!formData.productCategory) {
        setError("Please select a product category");
        setLoading(false);
        return;
      }
      if (
        !formData.offerPickup &&
        !formData.offerDelivery &&
        !formData.offerShipping
      ) {
        setError("Please select at least one delivery/pickup option");
        setLoading(false);
        return;
      }
    }

    // Allow submission with warning state (AI has concerns but not blocking)
    if (!slugAvailable && slugAvailable !== "warning") {
      setError("This URL is not available. Please choose a different one.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/homepage/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          // Include bot defense data
          honeypot: botDefenseData.honeypot || "",
          formLoadTime: botDefenseData.formLoadTime,
          mathChallengeId: botDefenseData.mathChallengeId,
          mathAnswer: botDefenseData.mathAnswer,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create homepage");
      }

      // Return data for potential payment processing
      return { success: true, ...data };
    } catch (error) {
      console.error("Error creating homepage:", error);
      setError(error.message || "Something went wrong. Please try again.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    loading,
    error,
    slugAvailable,
    slugError,
    checkingSlug,
    regionInput,
    setRegionInput,
    handleInputChange,
    handleServiceChange,
    addService,
    removeService,
    addServiceRegion,
    removeServiceRegion,
    updateFormData,
    handleSubmit,
  };
}
