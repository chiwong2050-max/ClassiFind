import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Italy | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Italy.",
  alternates: { canonical: "https://classifind.online/italy/claim" },
};

export default function ItalyClaimPage() {
  return <ClaimPageContent countryName='Italy' />;
}
