'use client'

import React from 'react';
import Link from 'next/link';

interface CollectionCardProps {
  title: string;
  imageUrl: string;
  href: string;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ title, imageUrl, href }) => {
  return (
    <div className="relative group overflow-hidden rounded-xl shadow-lg transition-transform duration-200 active:scale-95 focus-within:scale-105 h-64">
      {/* Background image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: `url('${imageUrl}')` }} 
      />
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-60 group-active:bg-opacity-60 group-focus-within:bg-opacity-60" />
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center h-full w-full">
        <h3 className="text-2xl font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] tracking-wide">
          {title}
        </h3>
      </div>
      <Link 
        href={href} 
        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-90 opacity-0 group-hover:opacity-100 group-active:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 z-30"
      >
        <span className="text-lg font-semibold text-white drop-shadow-lg">View Collection</span>
      </Link>
    </div>
  );
};

export default CollectionCard; 