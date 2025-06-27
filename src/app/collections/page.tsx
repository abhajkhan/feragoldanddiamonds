"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { COLLECTIONS } from "../../constants";
import CollectionCard from "../../components/CollectionCard";
import {capitalizeFirstLetter} from '@/utils'
import ComingSoon from "@/components/ComingSoon";

const CollectionsPage: React.FC = () => {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  const filteredCollections = type
    ? COLLECTIONS.filter((col) => col.type === type)
    : COLLECTIONS;

  return (
    <>
      {filteredCollections.length === 0 ? (
        <ComingSoon/>
      ) : (
        <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
            {type ? `${capitalizeFirstLetter(type)} Collections` : "Our Collections"}
          </h1>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredCollections.map((col) => (
              <CollectionCard
                key={col.type}
                name={col.name}
                image={col.image}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default CollectionsPage;
