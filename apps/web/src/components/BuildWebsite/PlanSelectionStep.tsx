// @ts-nocheck
"use client";
import { HeroSection } from "./HeroSection";
import { PricingCard } from "./PricingCard";
import { ValueProposition } from "./ValueProposition";
import { TrustIndicators } from "./TrustIndicators";

export function PlanSelectionStep({
  businessName,
  setBusinessName,
  previewUrl,
  plans,
  onPlanSelect,
}) {
  return (
    <>
      <HeroSection
        businessName={businessName}
        setBusinessName={setBusinessName}
        previewUrl={previewUrl}
      />

      {/* Plan Selection */}
      <div className="mb-20">
        <h3 className="text-3xl font-bold text-gray-900 text-center mb-4">
          Choose Your Website Package
        </h3>
        <p className="text-center text-gray-600 text-lg mb-12">
          All packages include professional website, mobile optimization, and
          real analytics
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onSelect={onPlanSelect} />
          ))}
        </div>

        <ValueProposition />
      </div>

      <TrustIndicators />
    </>
  );
}
