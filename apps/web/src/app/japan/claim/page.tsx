import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Japan | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Japan.",
  alternates: { canonical: "https://classifind.online/japan/claim" },
};

export default function JapanClaimPage() {
  return <ClaimPageContent countryName='Japan' />;
}
