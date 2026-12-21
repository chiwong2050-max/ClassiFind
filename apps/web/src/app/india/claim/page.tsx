import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in India | ClassiFind",
  description: "Claim your free business listing on ClassiFind in India.",
  alternates: { canonical: "https://classifind.online/india/claim" },
};

export default function IndiaClaimPage() {
  return <ClaimPageContent countryName='India' />;
}
