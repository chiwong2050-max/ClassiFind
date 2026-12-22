// Country safety URLs (/usa/safety and the other country sections) render the
// shared safety guide instead of redirecting to Australia, so each URL keeps
// its own country title from seo-pages.ts. Unknown countries still 404.
import { notFound } from "next/navigation";
import SafetyPage from "@/app/australia/safety/page";

const COUNTRIES = new Set([
  "uk",
  "usa",
  "canada",
  "new-zealand",
  "france",
  "germany",
  "netherlands",
  "singapore",
]);

export default async function CountrySafetyPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  if (!COUNTRIES.has(country)) notFound();
  return <SafetyPage />;
}
