"use client";

import Link from 'next/link';
import { COLLECTION_CATEGORIES } from '@/services/blobService';

export default function CategoryCards() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          Our Collections
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLLECTION_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/collections?type=${encodeURI(category.slug)}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 transform group-hover:scale-105">
                <div className="aspect-[4/5] bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center">
                  <div className="text-center p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="text-gray-600 text-sm">
                        {category.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/collections/explore"
            className="inline-block bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition"
          >
            Explore All Collections
          </Link>
        </div>
      </div>
    </div>
  );
} 