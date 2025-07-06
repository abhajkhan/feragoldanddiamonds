"use client";

import { useSearchParams } from "next/navigation";
import CollectionGrid from "@/components/CollectionGrid";
import CategoryCards from "@/components/CategoryCards";

export default function CollectionPageContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("type");
  console.log(`category: ${category}`);

  // If no category is selected, show category cards
  if (category == null) {
    return <CategoryCards />;
  }

  // If a category is selected, show the collection grid
  return <CollectionGrid category={category} />;
} 