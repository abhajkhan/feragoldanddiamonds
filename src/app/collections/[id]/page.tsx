"use client";

import { Suspense } from "react";
import LoadingEffect from "@/components/LoadingEffect";
import ProductDetailContent from './ProductDetailContent';

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<LoadingEffect />}>
      <ProductDetailContent />
    </Suspense>
  );
} 