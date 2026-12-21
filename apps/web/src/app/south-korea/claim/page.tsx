import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in South Korea | ClassiFind",
  description: "Claim your free business listing on ClassiFind in South Korea.",
  alternates: { canonical: "https://classifind.online/south-korea/claim" },
};

export default function SouthKoreaClaimPage() {
  return <ClaimPageContent countryName='South Korea' />;
}
