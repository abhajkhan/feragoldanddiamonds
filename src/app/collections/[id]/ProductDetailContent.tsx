"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { CollectionImage } from '@/services/blobService';
import { WHATSAPP_URL, getBlobUrl } from '@/constants';
import LoadingEffect from '@/components/LoadingEffect';

export default function ProductDetailContent() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<CollectionImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productId = params.id as string;

  useEffect(() => {
    const createProductFromPathname = () => {
      try {
        setLoading(true);
        
        // Decode the product ID (it's URL encoded)
        const decodedId = decodeURIComponent(productId);
        
        // Extract filename from the pathname
        const pathParts = decodedId.split('/');
        const category = pathParts[0];
        
        // Construct the full blob URL using the utility function
        const fullImageUrl = getBlobUrl(decodedId);
        
        // Create product data directly from pathname
        const productData: CollectionImage = {
          id: decodedId,
          name: category || 'Product',
          url: fullImageUrl,
          size: 0, // We don't have size info without API call
          uploadedAt: new Date(), // We don't have upload date without API call
        };
        
        setProduct(productData);
        
        console.log('Product created from pathname:', {
          id: productData.id,
          name: productData.name,
          category: category,
          url: productData.url
        });
      } catch (err) {
        setError('Failed to load product');
        console.error('Error creating product from pathname:', err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      createProductFromPathname();
    }
  }, [productId]);

  const handleWhatsAppEnquiry = () => {
    // Create the WhatsApp message with product details
    const productUrl = `${window.location.origin}/collections/${productId}`;
    const message = encodeURIComponent(
      `Hi! I'm interested in this ${product?.name || 'jewellery'} piece.\n\n` +
      `View Product: ${productUrl}\n\n` +
      `Could you please provide more details about this piece?`
    );

    // Create WhatsApp URL with phone number and message
    const whatsappUrl = `${WHATSAPP_URL}?text=${message}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  };

  const handleShare = async () => {
    if (!product) return;

    const shareUrl = `${window.location.origin}/collections/${productId}`;
    const shareData = {
      title: `FERA Gold & Diamonds `,
      text: `Check out this beautiful jewellery piece from FERA Gold & Diamonds`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(shareUrl);
        alert('Product link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert('Product link copied to clipboard!');
      } catch (clipboardErr) {
        console.error('Error copying to clipboard:', clipboardErr);
      }
    }
  };

  if (loading) {
    return <LoadingEffect />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
            Product Not Found
          </h1>
          <div className="bg-white rounded-xl shadow-md p-8">
            <p className="text-gray-600 text-lg mb-6">
              {error || 'The product you are looking for could not be found.'}
            </p>
            <button
              onClick={() => router.back()}
              className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="text-gray-600 hover:text-gray-800 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Collections
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
            <Image
              src={product.url}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {product.name.replace(/\.[^/.]+$/, '')}
            </h1>
            
            <p className="text-gray-600 text-lg mb-8">
              Discover this exquisite piece from our premium jewellery collection. 
              Each piece is crafted with attention to detail and quality.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleWhatsAppEnquiry}
                className="flex-1 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-6 py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 font-medium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Enquire on WhatsApp
              </button>

              <button
                onClick={handleShare}
                className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-800 px-6 py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 font-medium"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Share Product
              </button>
            </div>

            {/* Product Features */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Product Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Premium quality materials
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Expert craftsmanship
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Authentic certification
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 