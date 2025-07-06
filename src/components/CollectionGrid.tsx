"use client";

import { useState, useEffect } from 'react';
import { CollectionImage, PaginatedResult } from '@/services/blobService';
import LoadingEffect from './LoadingEffect';
import ProductCard from './ProductCard';

interface CollectionGridProps {
  category?: string;
  title?: string;
}


export default function CollectionGrid({ category, title }: CollectionGridProps) {
  const [images, setImages] = useState<CollectionImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | undefined>();
  const [loadingMore, setLoadingMore] = useState(false);

  const loadImages = async (cursor?: string, append = false) => {
    const timestamp = new Date().toISOString();
    console.log(`[COLLECTION GRID ${timestamp}] Loading images:`, {
      category,
      cursor,
      append,
      isInitialLoad: !append
    });

    try {
      const isInitialLoad = !append;
      if (isInitialLoad) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      console.log(`[COLLECTION GRID ${timestamp}] Making API call...`);
      
      // Build API URL
      const params = new URLSearchParams();
      if (category) {
        params.append('action', 'category');
        params.append('category', category);
      } else {
        params.append('action', 'all');
      }
      if (cursor) {
        params.append('cursor', cursor);
      }
      params.append('limit', '12');

      const response = await fetch(`/api/collections?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }

      const result: PaginatedResult<CollectionImage> = await response.json();

      console.log(`[COLLECTION GRID ${timestamp}] API call completed:`, {
        result,
        imagesReceived: result.items?.length || 0,
        hasMore: result.hasMore
      });

      if (append) {
        setImages(prev => {
          const newImages = [...prev, ...(result.items || [])];
          console.log(`[COLLECTION GRID ${timestamp}] Appending images:`, {
            previousCount: prev.length,
            newCount: result.items?.length || 0,
            totalCount: newImages.length
          });
          return newImages;
        });
      } else {
        console.log(`[COLLECTION GRID ${timestamp}] Setting initial images:`, {
          count: result.items?.length || 0
        });
        setImages(result.items || []);
      }

      setHasMore(result.hasMore || false);
      setNextCursor(result.nextCursor);
    } catch (error) {
      console.error(`[COLLECTION GRID ${timestamp}] Error loading images:`, {
        error: error instanceof Error ? error.message : error,
        category,
        cursor
      });
    } finally {
      setLoading(false);
      setLoadingMore(false);
      console.log(`[COLLECTION GRID ${timestamp}] Loading completed`);
    }
  };

  useEffect(() => {
    loadImages();
  }, [category]);

  const loadMore = () => {
    if (hasMore && !loadingMore) {
      loadImages(nextCursor, true);
    }
  };

  if (loading) {
    return <LoadingEffect />;
  }

  if (images.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
            {title || (category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Collections` : 'Our Collections')}
          </h1>
          <div className="bg-white rounded-xl shadow-md p-8">
            <p className="text-gray-600 text-lg">
              No images found in this collection yet.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          {title || (category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Collections` : 'Our Collections')}
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((image) => (
            <ProductCard
              key={image.id}
              image={image}
              category={category}
            />
          ))}
        </div>

        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={loadMore}
              disabled={loadingMore}
              className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingMore ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}

        {loadingMore && (
          <div className="text-center mt-8">
            <LoadingEffect />
          </div>
        )}
      </div>
    </div>
  );
} 