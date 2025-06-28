import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { FULL_ADDRESS, PRIMARY_PHONE, GMAP_URL } from '../constants';
import Link from 'next/link';
import Image from "next/image";
import WhatsAppButton from '../components/WhatsAppButton';
import CollectionCard from '../components/CollectionCard';
import TestimonialCard from '../components/TestimonialCard';
import SpecialtyCard from '../components/SpecialtyCard';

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
          <Image 
            src="/favicon.png" 
            alt="FERA Logo" 
            className="mx-auto mb-8 h-32 w-auto"
            width={128}
            height={128}
            priority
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
            <SpecialtyCard 
              iconName="Crown"
              title="Lightweight Collections"
              description="Delicate designs crafted for effortless everyday elegance"
            />
            <SpecialtyCard 
              iconName="Sparkles"
              title="Custom Designs"
              description="Personalized jewelry made to your unique vision"
            />
            <SpecialtyCard 
              iconName="Award"
              title="Gold Purity Guaranteed"
              description="Certified authentic gold with hallmark assurance"
            />
            <SpecialtyCard 
              iconName="Shield"
              title="Lifetime Service"
              description="Comprehensive after-sales care and maintenance"
            />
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
            <CollectionCard 
              title="Traditional Gold"
              imageUrl="/collections/traditional-gold-cover.png"
              href="/collections?type=traditional"
            />
            <CollectionCard 
              title="Diamond Jewelry"
              imageUrl="/collections/diamond-jewelry-cover.png"
              href="/collections?type=diamond"
            />
            <CollectionCard 
              title="Modern Elegance"
              imageUrl="/collections/modern-elegance-cover.png"
              href="/collections?type=modern"
            />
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
            <TestimonialCard 
              text="Absolutely loved the lightweight gold jewelry collection at Fera Gold and Diamond! Their designs are elegant and unique. The staff was extremely polite and helpful throughout the visit. A special mention to the owner, Mr. Abu—his customer service was outstanding, and he offered a very good discount. Really impressed with the overall experience. Highly recommended!"
              author="Risam Rahim"
            />
            <TestimonialCard 
              text="I recently purchased a neckalce and I am more than happier! The craftsmanship is exceptional—the item looks even more beautiful than I expected. The piece feels sturdy and well-made, with no visible flaws."
              author="Thouseef Muhammed"
            />
            <TestimonialCard 
              text="I'm very happy with their collections and service.They have best options for light weight chains for reasonable prices.Thanks to Abu for your quick response and good customer service."
              author="Sumin Fathima"
            />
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
                      <a href={`tel:${PRIMARY_PHONE.replace('+', '')}`} className="underline text-primary hover:text-primary/80">{PRIMARY_PHONE.replace('+', '')}</a>
                    </div>
                </div>
                <div className="pt-4">
                  <WhatsAppButton />
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/shop-image.jpg"
                alt="FERA Gold & Diamonds Storefront"
                width={600}
                height={400}
                className="w-full h-[300px] md:h-[400px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live Gold Price */}
      {/* <section className="py-12 px-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border-t border-yellow-200">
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
      </section> */}
    </div>
  );
};

export default Home;