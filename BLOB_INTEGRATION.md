# Vercel Blob Integration for FERA Collections

This project now uses Vercel Blob storage to manage and display jewellery collection images with pagination.

## Setup

### 1. Vercel Blob Store Configuration

The blob store is configured with the name `fera-collections` and contains the following folder structure:

```
fera-collections/
├── bangles/
│   ├── bangle1.jpg
│   ├── bangle2.jpg
│   └── ...
├── earings/
│   ├── earring1.jpg
│   ├── earring2.jpg
│   └── ...
├── necklaces/
│   ├── necklace1.jpg
│   ├── necklace2.jpg
│   └── ...
└── rings/
    ├── ring1.jpg
    ├── ring2.jpg
    └── ...
```

### 2. Environment Variables

Make sure you have the following environment variables set in your Vercel project:

```env
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token
```

## Features

### 1. Category-based Collections
- **Bangles**: `/collections?type=bangles`
- **Earrings**: `/collections?type=earings`
- **Necklaces**: `/collections?type=necklaces`
- **Rings**: `/collections?type=rings`

### 2. All Collections
- **Explore All**: `/collections/explore`

### 3. Pagination
- Each category and the explore page supports pagination
- Default: 12 items per page
- "Load More" button for infinite scrolling

## Components

### `CollectionGrid`
- Displays images from blob storage with pagination
- Supports category filtering
- Responsive grid layout
- Loading states and error handling

### `CategoryCards`
- Shows category selection cards
- Links to specific collection categories
- Includes "Explore All" option

## API Functions

### `getCategoryImages(category, cursor?, limit?)`
Fetches images from a specific category with pagination.

### `getAllImages(cursor?, limit?)`
Fetches all images across all categories with pagination.

### `getCategoryImageCount(category)`
Gets the total count of images in a category.

### `getTotalImageCount()`
Gets the total count of all images.

## Usage Examples

### Display a specific category
```tsx
<CollectionGrid category="bangles" />
```

### Display all collections
```tsx
<CollectionGrid title="Explore All Collections" />
```

### Show category selection
```tsx
<CategoryCards />
```

## File Structure

```
src/
├── services/
│   └── blobService.ts          # Blob storage API functions
├── components/
│   ├── CollectionGrid.tsx      # Image grid with pagination
│   └── CategoryCards.tsx       # Category selection cards
└── app/
    └── collections/
        ├── page.tsx            # Main collections page
        └── explore/
            └── page.tsx        # Explore all collections page
```

## Adding New Categories

To add a new category:

1. Create a new folder in your blob store (e.g., `bracelets/`)
2. Add the category to `COLLECTION_CATEGORIES` in `blobService.ts`:

```typescript
export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  // ... existing categories
  { name: 'Bracelets', slug: 'bracelets', description: 'Elegant bracelet collections' },
];
```

## Performance

- Images are loaded with pagination (12 per page)
- Responsive image sizing with Next.js Image optimization
- Lazy loading for better performance
- Error handling for failed image loads

## Troubleshooting

### Images not loading
1. Check if the blob store name is correct
2. Verify environment variables are set
3. Ensure images are uploaded to the correct folders

### Pagination not working
1. Check the cursor implementation in blob service
2. Verify the blob store has the correct structure
3. Ensure the `@vercel/blob` package is up to date 