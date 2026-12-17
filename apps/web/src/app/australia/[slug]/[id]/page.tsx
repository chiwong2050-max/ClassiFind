// @ts-nocheck
"use client";
// /australia/[slug]/[id]
//  - numeric [id]  -> real listing detail page (404 if the listing does not exist)
//  - otherwise     -> city + category listing page (e.g. /australia/sydney/electronics)
import { useParams as __useParams } from "next/navigation";
import CategoryListings from "@/components/CategoryListings";
import ListingDetail from "@/components/ListingDetail";
import { CITIES, CATS } from "@/lib/seo-pages";

export default function AustraliaSlugIdPage() {
  const params = __useParams() as any;
  const slug = String(params.slug || "");
  const id = String(params.id || "");

  if (/^\d+$/.test(id)) {
    return <ListingDetail id={id} categorySlug={slug} />;
  }

  return (
    <CategoryListings
      categorySlug={id}
      categoryName={CATS[id]}
      citySlug={CITIES[slug] ? slug : undefined}
      cityName={CITIES[slug]}
    />
  );
}
