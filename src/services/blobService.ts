import { list } from '@vercel/blob';

export interface CollectionImage {
  id: string;
  name: string;
  url: string;
  size: number;
  uploadedAt: Date;
}

export interface PaginatedResult<T> {
  items: T[];
  hasMore: boolean;
  nextCursor?: string;
}

export interface CollectionCategory {
  name: string;
  slug: string;
  description?: string;
}

// Available collection categories
export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  { name: 'Bangles & Bracelets', slug: 'bangles ', description: 'Elegant bangle collections' },
  { name: 'Earrings', slug: 'earings ', description: 'Beautiful earring designs' },
  { name: 'Necklaces', slug: 'necklaces ', description: 'Stunning necklace collections' },
  { name: 'Rings', slug: 'rings', description: 'Exquisite ring designs' },
];

const ITEMS_PER_PAGE = 12;

// Debug logging utility
function logDebug(message: string, data?: unknown) {
  const timestamp = new Date().toISOString();
  console.log(`[BLOB DEBUG ${timestamp}] ${message}`, data ? data : '');
}

// Environment variable debugging
function debugEnvironmentVariables() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const hasToken = !!token;
  const tokenLength = token ? token.length : 0;
  const tokenStart = token ? token.substring(0, 10) + '...' : 'none';
  
  logDebug('🔧 Environment Variables Check:', {
    hasToken,
    tokenLength,
    tokenStart,
    nodeEnv: process.env.NODE_ENV,
    vercelUrl: process.env.NEXT_PUBLIC_VERCEL_URL
  });
  
  return hasToken;
}

/**
 * Fetch images from a specific category with pagination
 */
export async function getCategoryImages(
  category: string,
  cursor?: string,
  limit: number = ITEMS_PER_PAGE
): Promise<PaginatedResult<CollectionImage>> {
    
  logDebug(`🔍 Fetching images for category: "${category}"`, {
    cursor,
    limit,
    timestamp: new Date().toISOString()
  });

  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return {
      items: [],
      hasMore: false,
    };
  }

  try {
    logDebug(`📡 Making API call to list blobs with prefix: "${category}/"`);
    
    const { blobs, cursor: nextCursor } = await list({
      prefix: `${category}/`,
      limit,
      cursor,
    });

    logDebug(`✅ API call successful for category "${category}"`, {
      totalBlobsFound: blobs.length,
      hasNextCursor: !!nextCursor,
      blobPaths: blobs.map(blob => blob.pathname)
    });

    // Filter out folders and only include actual image files
    const imageFiles = blobs.filter(blob => {
      const fileName = blob.pathname.split('/').pop() || '';
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
      const isNotFolder = fileName.includes('.');
      
      logDebug(`🔍 Checking blob: ${blob.pathname}`, {
        fileName,
        isImage,
        isNotFolder,
        size: blob.size
      });
      
      return isImage && isNotFolder;
    });

    const images: CollectionImage[] = imageFiles.map((blob) => {
      const image = {
        id: blob.pathname,
        name: blob.pathname.split('/').pop() || '',
        url: blob.url,
        size: blob.size,
        uploadedAt: new Date(blob.uploadedAt),
      };
      
      logDebug(`📸 Processed image: ${image.name}`, {
        path: blob.pathname,
        size: blob.size,
        url: blob.url
      });
      
      return image;
    });

    const result = {
      items: images,
      hasMore: !!nextCursor,
      nextCursor,
    };

    logDebug(`📊 Category "${category}" results:`, {
      imagesCount: images.length,
      hasMore: result.hasMore,
      nextCursor: result.nextCursor
    });

    return result;
  } catch (error) {
    logDebug(`❌ Error fetching ${category} images:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      category,
      cursor,
      limit
    });
    
    return {
      items: [],
      hasMore: false,
    };
  }
}

/**
 * Fetch all images across all categories with pagination
 */
export async function getAllImages(
  cursor?: string,
  limit: number = ITEMS_PER_PAGE
): Promise<PaginatedResult<CollectionImage>> {
  logDebug(`🌐 Fetching ALL images`, {
    cursor,
    limit,
    timestamp: new Date().toISOString()
  });

  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return {
      items: [],
      hasMore: false,
    };
  }

  try {
    logDebug(`📡 Making API call to list all blobs`);
    
    const { blobs, cursor: nextCursor } = await list({
      limit,
      cursor,
    });

    logDebug(`✅ API call successful for all images`, {
      totalBlobsFound: blobs.length,
      hasNextCursor: !!nextCursor,
      blobPaths: blobs.map(blob => blob.pathname)
    });

    // Group blobs by category for debugging
    const categoryGroups = blobs.reduce((acc, blob) => {
      const category = blob.pathname.split('/')[0];
      if (!acc[category]) acc[category] = [];
      acc[category].push(blob.pathname);
      return acc;
    }, {} as Record<string, string[]>);

    logDebug(`📁 Images grouped by category:`, categoryGroups);

    // Filter out folders and only include actual image files
    const imageFiles = blobs.filter(blob => {
      const fileName = blob.pathname.split('/').pop() || '';
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
      const isNotFolder = fileName.includes('.');
      
      logDebug(`🔍 Checking blob: ${blob.pathname}`, {
        fileName,
        isImage,
        isNotFolder,
        size: blob.size,
        category: blob.pathname.split('/')[0]
      });
      
      return isImage && isNotFolder;
    });

    const images: CollectionImage[] = imageFiles.map((blob) => {
      const image = {
        id: blob.pathname,
        name: blob.pathname.split('/').pop() || '',
        url: blob.url,
        size: blob.size,
        uploadedAt: new Date(blob.uploadedAt),
      };
      
      logDebug(`📸 Processed image: ${image.name}`, {
        path: blob.pathname,
        category: blob.pathname.split('/')[0],
        size: blob.size,
        url: blob.url
      });
      
      return image;
    });

    const result = {
      items: images,
      hasMore: !!nextCursor,
      nextCursor,
    };

    logDebug(`📊 All images results:`, {
      imagesCount: images.length,
      hasMore: result.hasMore,
      nextCursor: result.nextCursor,
      categoriesFound: Object.keys(categoryGroups)
    });

    return result;
  } catch (error) {
    logDebug(`❌ Error fetching all images:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      cursor,
      limit
    });
    
    return {
      items: [],
      hasMore: false,
    };
  }
}

/**
 * Get total count of images in a category
 */
export async function getCategoryImageCount(category: string): Promise<number> {
  logDebug(`🔢 Getting image count for category: "${category}"`);
  
  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return 0;
  }
  
  try {
    logDebug(`📡 Making API call to count images in "${category}/"`);
    
    const { blobs } = await list({
      prefix: `${category}/`,
      limit: 1000, // Get all images to count
    });

    // Filter to only count actual image files
    const imageFiles = blobs.filter(blob => {
      const fileName = blob.pathname.split('/').pop() || '';
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
      const isNotFolder = fileName.includes('.');
      return isImage && isNotFolder;
    });

    logDebug(`✅ Count successful for category "${category}"`, {
      totalBlobs: blobs.length,
      imageFiles: imageFiles.length,
      paths: imageFiles.map(blob => blob.pathname)
    });

    return imageFiles.length;
  } catch (error) {
    logDebug(`❌ Error getting count for ${category}:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      category
    });
    return 0;
  }
}

/**
 * Get total count of all images
 */
export async function getTotalImageCount(): Promise<number> {
  logDebug(`🔢 Getting total image count across all categories`);
  
  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return 0;
  }
  
  try {
    logDebug(`📡 Making API call to count all images`);
    
    const { blobs } = await list({
      limit: 1000, // Get all images to count
    });

    // Filter to only count actual image files
    const imageFiles = blobs.filter(blob => {
      const fileName = blob.pathname.split('/').pop() || '';
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
      const isNotFolder = fileName.includes('.');
      return isImage && isNotFolder;
    });

    // Group by category for debugging
    const categoryGroups = imageFiles.reduce((acc, blob) => {
      const category = blob.pathname.split('/')[0];
      if (!acc[category]) acc[category] = [];
      acc[category].push(blob.pathname);
      return acc;
    }, {} as Record<string, string[]>);

    logDebug(`✅ Total count successful`, {
      totalBlobs: blobs.length,
      imageFiles: imageFiles.length,
      categoryBreakdown: Object.fromEntries(
        Object.entries(categoryGroups).map(([category, paths]) => [category, paths.length])
      ),
      allPaths: imageFiles.map(blob => blob.pathname)
    });

    return imageFiles.length;
  } catch (error) {
    logDebug(`❌ Error getting total count:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined
    });
    return 0;
  }
}

/**
 * Fetch a specific image by its pathname
 */
export async function getImageByPathname(pathname: string): Promise<CollectionImage | null> {
  logDebug(`🔍 Fetching specific image: "${pathname}"`);
  
  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return null;
  }
  
  try {
    // Extract category and filename from pathname
    const pathParts = pathname.split('/');
    const category = pathParts[0];
    const fileName = pathParts[pathParts.length - 1];
    
    logDebug(`📡 Searching for image in category: "${category}"`, {
      fileName,
      fullPathname: pathname
    });
    
    // List blobs with the category prefix to narrow down search
    const { blobs } = await list({
      prefix: `${category}/`,
      limit: 1000, // Get all blobs in this category
    });

    logDebug(`✅ Found ${blobs.length} blobs in category "${category}"`, {
      blobPaths: blobs.map(blob => blob.pathname)
    });

    // Find the exact blob by pathname
    const targetBlob = blobs.find(blob => blob.pathname === pathname);
    
    if (!targetBlob) {
      logDebug(`❌ Image not found: "${pathname}"`);
      return null;
    }

    // Validate it's an image file
    const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
    const isNotFolder = fileName.includes('.');
    
    if (!isImage || !isNotFolder) {
      logDebug(`❌ Not a valid image file: "${pathname}"`, {
        fileName,
        isImage,
        isNotFolder
      });
      return null;
    }

    const image: CollectionImage = {
      id: targetBlob.pathname,
      name: targetBlob.pathname.split('/').pop() || '',
      url: targetBlob.url,
      size: targetBlob.size,
      uploadedAt: new Date(targetBlob.uploadedAt),
    };

    logDebug(`✅ Image found successfully:`, {
      id: image.id,
      name: image.name,
      size: image.size,
      category: image.id.split('/')[0],
      url: image.url
    });

    return image;
  } catch (error) {
    logDebug(`❌ Error fetching image "${pathname}":`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      pathname
    });
    return null;
  }
}

/**
 * Debug function to list all available categories and their contents
 */
export async function debugBlobStore(): Promise<void> {
  logDebug(`🔍 Starting blob store debug scan`);
  
  // Check environment variables first
  const hasToken = debugEnvironmentVariables();
  if (!hasToken) {
    logDebug('❌ No BLOB_READ_WRITE_TOKEN found in environment variables');
    return;
  }
  
  try {
    const { blobs } = await list({
      limit: 1000,
    });

    // Filter to only include actual image files
    const imageFiles = blobs.filter(blob => {
      const fileName = blob.pathname.split('/').pop() || '';
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);
      const isNotFolder = fileName.includes('.');
      return isImage && isNotFolder;
    });

    const categoryGroups = imageFiles.reduce((acc, blob) => {
      const category = blob.pathname.split('/')[0];
      if (!acc[category]) acc[category] = [];
      acc[category].push({
        path: blob.pathname,
        name: blob.pathname.split('/').pop(),
        size: blob.size,
        uploadedAt: blob.uploadedAt
      });
      return acc;
    }, {} as Record<string, Array<{
      path: string;
      name: string | undefined;
      size: number;
      uploadedAt: Date;
    }>>);

    logDebug(`📊 Blob Store Structure:`, {
      totalBlobs: blobs.length,
      imageFiles: imageFiles.length,
      categories: Object.keys(categoryGroups),
      categoryDetails: categoryGroups
    });

    // Check if all expected categories exist
    const expectedCategories = COLLECTION_CATEGORIES.map(cat => cat.slug);
    const foundCategories = Object.keys(categoryGroups);
    
    logDebug(`✅ Category Validation:`, {
      expected: expectedCategories,
      found: foundCategories,
      missing: expectedCategories.filter(cat => !foundCategories.includes(cat)),
      extra: foundCategories.filter(cat => !expectedCategories.includes(cat))
    });

  } catch (error) {
    logDebug(`❌ Error during blob store debug:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined
    });
  }
} 