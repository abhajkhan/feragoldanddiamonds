"use client";

import { Suspense } from "react";
import LoadingEffect from "@/components/LoadingEffect";
import CollectionPageContent from "./CollectionPageContent";

export default function CollectionsPage() {
  return (
    <Suspense fallback={<LoadingEffect />}>
      <CollectionPageContent />
    </Suspense>
  );
}
