import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Mexico | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Mexico.",
  alternates: { canonical: "https://classifind.online/mexico/claim" },
};

export default function MexicoClaimPage() {
  return <ClaimPageContent countryName='Mexico' />;
}
