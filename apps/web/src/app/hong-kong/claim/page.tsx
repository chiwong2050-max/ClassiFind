import ClaimPageContent from "@/components/ClaimPage/ClaimPageContent";

export const metadata = {
  title: "Claim Your Business in Hong Kong | ClassiFind",
  description: "Claim your free business listing on ClassiFind in Hong Kong.",
  alternates: { canonical: "https://classifind.online/hong-kong/claim" },
};

export default function HongKongClaimPage() {
  return <ClaimPageContent countryName='Hong Kong' />;
}
