// @ts-nocheck
"use client";
import { useState, useEffect } from "react";

export function useBuildWebsite() {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState("free");
  const [businessName, setBusinessName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Update preview URL as user types
  useEffect(() => {
    if (businessName) {
      const slug = businessName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .trim("-");
      setPreviewUrl(`${slug}.classifind.com`);
    }
  }, [businessName]);

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    setStep(2);
  };

  const simulateWebsiteBuilding = () => {
    setIsBuilding(true);
    setTimeout(() => {
      setIsBuilding(false);
      setStep(3);
    }, 3000);
  };

  return {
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
  };
}
