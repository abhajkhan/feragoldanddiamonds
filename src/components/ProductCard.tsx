import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { CollectionImage } from '@/services/blobService';
import { WHATSAPP_URL } from '@/constants';

interface ProductCardProps {
  image: CollectionImage;
  category?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, category }) => {
  const router = useRouter();
  const imageRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Intersection Observer for preloading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect(); // Stop observing once in view
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.1
      }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppEnquiry = () => {
    // Create the WhatsApp message with product details
    const productUrl = `${window.location.origin}/collections/${encodeURIComponent(image.id)}`;
    const message = encodeURIComponent(
      `Hi! I'm interested in this ${category || 'jewellery'} piece.\n\n` +
      `View Product: ${productUrl}\n\n` +
      `Could you please provide more details about this piece?`
    );

    // Create WhatsApp URL with phone number and message
    const whatsappUrl = `${WHATSAPP_URL}?text=${message}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  };

  const handleShare = async () => {
    const productUrl = `${window.location.origin}/collections/${encodeURIComponent(image.id)}`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: `FERA Gold & Diamonds - ${image.name}`,
          text: `Check out this beautiful jewellery piece from FERA Gold & Diamonds`,
          url: productUrl,
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(productUrl);
        alert('Product link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(productUrl);
        alert('Product link copied to clipboard!');
      } catch (clipboardErr) {
        console.error('Error copying to clipboard:', clipboardErr);
      }
    }
  };

  const handleProductClick = () => {
    router.push(`/collections/${encodeURIComponent(image.id)}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95">
      {/* Product Image Container - Clickable */}
      <div 
        ref={imageRef}
        className="relative aspect-[4/5] group cursor-pointer"
        onClick={handleProductClick}
      >
        <Image
          src={image.url}
          alt={image.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={isInView}
          loading={isInView ? "eager" : "lazy"}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />
      </div>

      {/* Action Buttons */}
      <div className="p-3 md:p-4">
        <div className="flex items-center justify-center gap-3">
          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex-1 bg-white hover:bg-gray-100 active:bg-gray-200 text-gray-800 border border-gray-300 px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] touch-manipulation"
            title="Share Product"
            aria-label="Share this product"
          >
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
            <span className="text-xs font-medium">Share</span>
          </button>

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppEnquiry}
            className="flex-1 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] touch-manipulation"
            title="Enquire on WhatsApp"
            aria-label="Enquire about this product on WhatsApp"
          >
            <svg 
              className="w-4 h-4" 
              fill="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            <span className="text-xs font-medium">Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard; 