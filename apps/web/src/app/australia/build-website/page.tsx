// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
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

export default function BuildWebsitePage() {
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
      <PageHeader step={step} />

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
