import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Brazil | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Brazil.",
  alternates: { canonical: "https://classifind.online/brazil/claim" },
};

export default function BrazilClaimPage() {
  return <ClaimPageContent countryName='Brazil' />;
}
