import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md flex flex-col sm:flex-row items-center sm:items-center justify-between px-2 py-2 sm:px-8 sm:py-2 gap-2 sm:gap-0 transition-all">
      <Link to="/" className="flex items-center justify-center space-x-2 sm:space-x-3 w-full sm:w-auto">
        <img src="/logo-only-light.png" alt="FERA Logo" className="h-14 w-auto sm:h-14" />
        <img src="/text-only-light.png" alt="FERA Gold & Diamonds" className="h-12 w-auto sm:block" />
      </Link>
      <Link to="/contact-us" className="w-full sm:w-auto text-center text-white font-semibold px-4 py-2 rounded shadow hover:scale-105 transition-transform duration-200" style={{ backgroundColor: 'rgb(124 31 77 / var(--tw-text-opacity, 1))' }}>Contact Us</Link>
    </header>
  );
} 