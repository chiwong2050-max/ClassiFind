import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Spain | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Spain.",
  alternates: { canonical: "https://classifind.online/spain/claim" },
};

export default function SpainClaimPage() {
  return <ClaimPageContent countryName='Spain' />;
}
