// ClassiFind - free business listing claim page.
// Owners search the directory, then use the existing claim form at
// /australia/claim-business/[business_id] to verify ownership.
import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export default function AustraliaClaimPage() {
  return (
    <ClaimPageContent
      countryName="Australia"
      builderHref="/australia/build-website"
    />
  );
}
