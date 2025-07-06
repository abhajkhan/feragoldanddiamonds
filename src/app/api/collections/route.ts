import { NextRequest, NextResponse } from 'next/server';
import { getCategoryImages, getAllImages } from '@/services/blobService';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const cursor = searchParams.get('cursor');
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 12;
    const action = searchParams.get('action');

    console.log(`[API] Collections request:`, {
      category,
      cursor,
      limit,
      action,
      timestamp: new Date().toISOString()
    });

    let result;

    switch (action) {
      case 'category':
        if (!category) {
          return NextResponse.json(
            { error: 'Category parameter is required for category action' },
            { status: 400 }
          );
        }
        result = await getCategoryImages(category, cursor || undefined, limit);
        break;

      case 'all':
        result = await getAllImages(cursor || undefined, limit);
        break;

      // case 'count':
      //   if (category) {
      //     const count = await getCategoryImageCount(category);
      //     result = { count };
      //   } else {
      //     const count = await getTotalImageCount();
      //     result = { count };
      //   }
      //   break;

      default:
        return NextResponse.json(
          { error: 'Action parameter is required (category or all)' },
          { status: 400 }
        );
    }

    console.log(`[API] Collections response:`, {
      action,
      category,
      resultType: typeof result,
      hasData: !!result,
      result,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(`[API] Collections error:`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 