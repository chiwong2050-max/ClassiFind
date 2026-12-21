// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useUpload } from "@/utils/useUpload";
import { useClaimForm } from "@/hooks/useClaimForm";
import useSubscription from "@/utils/useSubscription";
import { useBuildWebsite } from "@/hooks/useBuildWebsite";
import { useWebsiteSubmit } from "@/hooks/useWebsiteSubmit";
import { useFileUpload } from "@/hooks/useFileUpload";
import { pricingPlans } from "@/utils/pricingPlans";
import { PageHeader } from "@/components/BuildWebsite/PageHeader";
import { PlanSelectionStep } from "@/components/BuildWebsite/PlanSelectionStep";
import { BuildingAnimation } from "@/components/BuildWebsite/BuildingAnimation";
import { BusinessInfoForm } from "@/components/BuildWebsite/BusinessInfoForm";

// The same page is rendered for /australia/build-website and the other country
// sections (see app/[country]/build-website), so the breadcrumb follows the URL.
const COUNTRY_NAMES: Record<string, string> = {
  australia: "Australia",
  uk: "UK",
  usa: "USA",
  canada: "Canada",
  "new-zealand": "New Zealand",
  france: "France",
  germany: "Germany",
  netherlands: "Netherlands",
  singapore: "Singapore",
};

function buildWebsiteBreadcrumb(pathname: string) {
  const countrySlug = (pathname || "").split("/").filter(Boolean)[0];
  const slug = countrySlug && COUNTRY_NAMES[countrySlug] ? countrySlug : "australia";
  const countryName = COUNTRY_NAMES[slug];
  return {
    countrySlug: slug,
    countryName,
    jsonLd: {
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
          name: countryName,
          item: `https://classifind.online/${slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Build a Website",
          item: `https://classifind.online/${slug}/build-website`,
        },
      ],
    },
  };
}

export default function BuildWebsitePage() {
  const pathname = usePathname();
  const breadcrumb = buildWebsiteBreadcrumb(pathname);
  const { uploadFiles } = useUpload();
  const { initiateSubscription } = useSubscription();
  const {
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
    handleSubmit: originalHandleSubmit,
  } = useClaimForm();

  const {
    step,
    selectedPlan,
    businessName,
    previewUrl,
    isBuilding,
    paymentLoading,
    setBusinessName,
    setPaymentLoading,
    handlePlanSelect,
    simulateWebsiteBuilding,
  } = useBuildWebsite();

  // Bot defense state
  const [botDefenseData, setBotDefenseData] = useState({});

  // Update formData slug when businessName changes
  useEffect(() => {
    if (businessName) {
      const slug = businessName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .trim("-");
      updateFormData({ slug });
    }
  }, [businessName, updateFormData]);

  const { handleFileChange } = useFileUpload({
    uploadFiles,
    selectedPlan,
    formData,
    updateFormData,
  });

  const { handleSubmit } = useWebsiteSubmit({
    selectedPlan,
    businessName,
    formData,
    updateFormData,
    originalHandleSubmit,
    setPaymentLoading,
    botDefenseData,
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb.jsonLd) }}
      />
      <PageHeader step={step} />

      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-sm text-gray-500"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="hover:text-blue-600">
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a
              href={`/${breadcrumb.countrySlug}`}
              className="hover:text-blue-600"
            >
              {breadcrumb.countryName}
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-gray-700">
            Build a Website
          </li>
        </ol>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Step 1: Plan Selection */}
        {step === 1 && (
          <PlanSelectionStep
            businessName={businessName}
            setBusinessName={setBusinessName}
            previewUrl={previewUrl}
            plans={pricingPlans}
            onPlanSelect={handlePlanSelect}
          />
        )}

        {/* Step 2: Building Animation */}
        {step === 2 && (
          <BuildingAnimation onContinue={simulateWebsiteBuilding} />
        )}

        {/* Step 3: Business Information Form */}
        {step === 3 && (
          <BusinessInfoForm
            formData={formData}
            businessName={businessName}
            previewUrl={previewUrl}
            error={error}
            loading={loading}
            paymentLoading={paymentLoading}
            slugAvailable={slugAvailable}
            selectedPlan={selectedPlan}
            handleInputChange={handleInputChange}
            handleFileChange={handleFileChange}
            handleSubmit={handleSubmit}
            setBusinessName={setBusinessName}
            botDefenseData={botDefenseData}
            setBotDefenseData={setBotDefenseData}
          />
        )}
      </main>
    </div>
  );
}
