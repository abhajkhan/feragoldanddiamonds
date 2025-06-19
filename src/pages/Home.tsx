import React from 'react';

export default function Home() {
  return (
    <section className="bg-white text-center sm:p-5">
      {/* <img src="/banner.png" alt="FERA Banner" className="w-full rounded-xl mb-4 sm:mb-8 max-h-40 sm:max-h-96 object-cover"/> */}
      <img src="/logo-dark.png" alt="FERA Logo" className="w-full sm:rounded-xl mb-4 sm:mb-8 sm:max-h-96 object-contain bg-primary"/>
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">FERA Gold & Diamonds</h1>
      <p className="text-sm sm:text-base text-gray-600 mb-4">Where elegance meets tradition</p>
    </section>
  );
}