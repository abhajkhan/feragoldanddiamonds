'use client'

import React from 'react';
import { Star, MapPin, Phone, MessageCircle, Crown, Sparkles, Award, Shield } from 'lucide-react';
import { FULL_ADDRESS, PRIMARY_PHONE, WHATSAPP_URL, GMAP_URL } from '../constants';
import Link from 'next/link';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-yellow-50">
      {/* Hero Section */}
      <section className="relative sm:h-screen flex items-center justify-center overflow-hidden" style={{height:"87vh"}}>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: "url('/logo-dark.png')" }}
        >
          <div className="absolute inset-0 bg-primary bg-opacity-40 pointer-events-none"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <img 
            src="/favicon.png" 
            alt="FERA Logo" 
            className="mx-auto mb-8 h-32 w-auto"
          />
          <h1 id="business-name" className="text-5xl md:text-7xl font-bold mb-4 tracking-wide">
            FERA Gold & Diamonds
          </h1>
          <p id="subtitle" className="text-xl md:text-2xl mb-12 font-light tracking-wide">
            Where Elegance Meets Tradition
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/collections" className="bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-opacity-90 hover:scale-105 active:scale-95 active:bg-opacity-80 focus:scale-105 focus:ring-2 focus:ring-yellow-400 transition-all duration-200 shadow-lg">
              Explore Our Collections
            </Link>
            <a href={GMAP_URL} target="_blank" rel="noopener noreferrer" className="bg-yellow-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-700 hover:scale-105 active:scale-95 active:bg-yellow-800 focus:scale-105 focus:ring-2 focus:ring-yellow-400 transition-all duration-200 shadow-lg">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
            Redefining Jewelry for a New Generation
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Discover a fresh take on fine jewelry at FERA—where modern elegance meets effortless style. Our carefully curated collections feature lightweight, contemporary designs that are as versatile as they are stunning.<br /><br />
            Whether you&apos;re marking a milestone or simply celebrating yourself, FERA offers pieces that fit seamlessly into your story. Thoughtfully crafted and fashion-forward, our jewelry reflects today&apos;s sensibilities without losing touch with timeless beauty.<br /><br />
            Step into a new tradition. Step into FERA.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Our Specialties
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center group hover:scale-105 transition-all duration-300">
              <Crown className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-yellow-600 transition-colors" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Bridal Collections</h3>
              <p className="text-gray-600">Exquisite wedding jewelry crafted for your special day</p>
            </div>
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center group hover:scale-105 transition-all duration-300">
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-yellow-600 transition-colors" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Custom Designs</h3>
              <p className="text-gray-600">Personalized jewelry made to your unique vision</p>
            </div>
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center group hover:scale-105 transition-all duration-300">
              <Award className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-yellow-600 transition-colors" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Gold Purity Guaranteed</h3>
              <p className="text-gray-600">Certified authentic gold with hallmark assurance</p>
            </div>
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center group hover:scale-105 transition-all duration-300">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-yellow-600 transition-colors" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Lifetime Service</h3>
              <p className="text-gray-600">Comprehensive after-sales care and maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Our Masterpieces
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative group overflow-hidden rounded-xl shadow-lg transition-transform duration-200 active:scale-95 focus-within:scale-105">
              <div className="h-64 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <div className="flex flex-col items-center justify-center text-center h-full w-full transition-opacity duration-300 group-hover:opacity-0 group-active:opacity-0 group-focus-within:opacity-0">
                  <Crown className="h-16 w-16 mx-auto mb-4 text-white drop-shadow-lg" />
                  <h3 className="text-xl font-semibold text-white drop-shadow-lg">Traditional Gold</h3>
                </div>
                <Link href="/collections?type=traditional" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-90 opacity-0 group-hover:opacity-100 group-active:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                  <span className="text-lg font-semibold text-white drop-shadow-lg">View Collection</span>
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl shadow-lg transition-transform duration-200 active:scale-95 focus-within:scale-105">
              <div className="h-64 bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
                <div className="flex flex-col items-center justify-center text-center h-full w-full transition-opacity duration-300 group-hover:opacity-0 group-active:opacity-0 group-focus-within:opacity-0">
                  <Sparkles className="h-16 w-16 mx-auto mb-4 text-white drop-shadow-lg" />
                  <h3 className="text-xl font-semibold text-white drop-shadow-lg">Diamond Jewelry</h3>
                </div>
                <Link href="/collections?type=diamond" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-90 opacity-0 group-hover:opacity-100 group-active:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                  <span className="text-lg font-semibold text-white drop-shadow-lg">View Collection</span>
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl shadow-lg transition-transform duration-200 active:scale-95 focus-within:scale-105">
              <div className="h-64 bg-gradient-to-br from-rose-400 to-red-600 flex items-center justify-center">
                <div className="flex flex-col items-center justify-center text-center h-full w-full transition-opacity duration-300 group-hover:opacity-0 group-active:opacity-0 group-focus-within:opacity-0">
                  <Award className="h-16 w-16 mx-auto mb-4 text-white drop-shadow-lg" />
                  <h3 className="text-xl font-semibold text-white drop-shadow-lg">Modern Elegance</h3>
                </div>
                <Link href="/collections?type=modern" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-90 opacity-0 group-hover:opacity-100 group-active:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                  <span className="text-lg font-semibold text-white drop-shadow-lg">View Collection</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &ldquo;FERA crafted the most beautiful wedding set for us. The attention to detail and quality is unmatched. 
                We couldn&apos;t be happier with our choice!&rdquo;
              </p>
              <p className="font-semibold text-gray-800">- Priya &amp; Raj</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &ldquo;Three generations of our family have trusted FERA. Their expertise and genuine care for customers 
                sets them apart from everyone else.&rdquo;
              </p>
              <p className="font-semibold text-gray-800">- Lakshmi Nair</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                &ldquo;The custom design process was seamless and the final piece exceeded all expectations. 
                FERA truly understands luxury jewelry.&rdquo;
              </p>
              <p className="font-semibold text-gray-800">- Arjun Menon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Info */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Visit Us
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Our Location</h3>
                    <p className="text-gray-600">
                      {FULL_ADDRESS.split(', ').map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}<br />
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Contact Us</h3>
                    <p className="text-gray-600">{PRIMARY_PHONE}</p>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors duration-300 flex items-center space-x-2" onClick={() => window.open(WHATSAPP_URL, '_blank')}>
                    <MessageCircle className="h-5 w-5" />
                    <span>WhatsApp Us</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg">
              <img
                src="/shop-image.jpg"
                alt="FERA Gold & Diamonds Storefront"
                className="w-full h-[300px] md:h-[400px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live Gold Price */}
      <section className="py-12 px-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border-t border-yellow-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Today&apos;s Gold Rate</h3>
              <p className="text-sm text-gray-600">Updated as of today</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <div className="space-y-2">
                <div className="text-lg font-semibold text-gray-800">
                  22K Gold – ---
                </div>
                <div className="text-lg font-semibold text-gray-800">
                  24K Gold – ---
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;