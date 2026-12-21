// Country build-website URLs (/usa/build-website and the other country
// sections) render the shared website builder instead of redirecting to
// Australia, so each URL keeps its own country title from seo-pages.ts.
// Unknown countries still 404.
import { notFound } from "next/navigation";
import BuildWebsitePage from "@/app/australia/build-website/page";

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

export default async function CountryBuildWebsitePage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  if (!COUNTRIES.has(country)) notFound();
  return <BuildWebsitePage />;
}
