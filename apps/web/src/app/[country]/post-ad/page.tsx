// Country post-ad URLs (/germany/post-ad and the other country sections) render
// the shared ad form instead of redirecting to Australia, so each URL keeps its
// own country title from seo-pages.ts. Unknown countries still 404.
import { notFound } from "next/navigation";
import PostAdPage from "@/app/australia/post-ad/page";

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

export default async function CountryPostAdPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  if (!COUNTRIES.has(country)) notFound();
  return <PostAdPage />;
}
