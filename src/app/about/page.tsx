import React from 'react';
import { BUSINESS_NAME } from '../../constants';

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