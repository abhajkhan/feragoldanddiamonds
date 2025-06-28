import React from 'react';
import type { Metadata } from 'next';
import { BUSINESS_NAME, DOMAIN_URL, CITY, STATE } from '../../constants';

export const metadata: Metadata = {
  title: `About ${BUSINESS_NAME} - Premier Jewellery Shop in ${CITY}, ${STATE}`,
  description: `Learn about ${BUSINESS_NAME}, a premier jewellery destination in ${CITY}, ${STATE}. Traditional elegance meets modern aesthetics in our curated collections.`,
  keywords: `about ${BUSINESS_NAME}, jewellery shop ${CITY}, gold shop ${CITY}, diamond shop ${CITY}, ${BUSINESS_NAME} history`,
  openGraph: {
    title: `About ${BUSINESS_NAME} - Premier Jewellery Shop`,
    description: `Learn about ${BUSINESS_NAME}, a premier jewellery destination in ${CITY}, ${STATE}. Traditional elegance meets modern aesthetics.`,
    url: `${DOMAIN_URL}/about`,
    siteName: BUSINESS_NAME,
    images: [
      {
        url: '/logo-dark.png',
        width: 1200,
        height: 630,
        alt: `About ${BUSINESS_NAME}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${BUSINESS_NAME} - Premier Jewellery Shop`,
    description: `Learn about ${BUSINESS_NAME}, a premier jewellery destination in ${CITY}, ${STATE}.`,
    images: ['/logo-dark.png'],
  },
  alternates: {
    canonical: '/about',
  },
};

export default function About() {
  return (
    <section className="text-center p-4 sm:p-10">
      <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2 sm:mb-4">About Us</h2>
      <p className="max-w-xs sm:max-w-xl mx-auto text-sm sm:text-base text-gray-700">
        {BUSINESS_NAME} is a premier jewellery destination located at Erattupetta, Kottayam, Kerala.
        Our designs combine traditional elegance with modern aesthetics. Visit us to explore our curated collections.
      </p>
    </section>
  );
}