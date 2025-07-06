"use client";

import { Suspense } from "react";
import LoadingEffect from "@/components/LoadingEffect";
import CollectionGrid from "@/components/CollectionGrid";


export default function ExploreCollectionsPage() {
  return (
    <Suspense fallback={<LoadingEffect />}>
      <CollectionGrid title="Explore All Collections" />
    </Suspense>
  );
} 