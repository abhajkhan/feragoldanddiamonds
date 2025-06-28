import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  BUSINESS_NAME,
  BUSINESS_DESCRIPTION,
  DOMAIN_URL,
  SEO_KEYWORDS,
  FULL_ADDRESS,
  PRIMARY_PHONE,
  CITY,
  STATE,
  PINCODE,
  COUNTRY,
  BUSINESS_HOURS_SCHEMA,
  GEO_COORDINATES,
  CONTACT_EMAIL
} from "../constants";

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_NAME} - Best Jewellery Shop in ${CITY}, ${STATE} | Gold & Diamond Jewellery`,
    template: `%s | ${BUSINESS_NAME} - Jewellery Shop in ${CITY}, ${STATE}`
  },
  description: BUSINESS_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  authors: [{ name: BUSINESS_NAME }],
  creator: BUSINESS_NAME,
  publisher: BUSINESS_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(DOMAIN_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${BUSINESS_NAME} - Best Jewellery Shop in ${CITY}, ${STATE}`,
    description: BUSINESS_DESCRIPTION,
    url: DOMAIN_URL,
    siteName: BUSINESS_NAME,
    images: [
      {
        url: '/logo-dark.png',
        width: 1200,
        height: 630,
        alt: `${BUSINESS_NAME} - Premium Jewellery Collection in ${CITY}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS_NAME} - Best Jewellery Shop in ${CITY}, ${STATE}`,
    description: BUSINESS_DESCRIPTION,
    images: ['/logo-dark.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || '',
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  other: {
    'geo.region': 'IN-KL',
    'geo.placename': CITY,
    'geo.position': `${GEO_COORDINATES.latitude};${GEO_COORDINATES.longitude}`,
    'ICBM': `${GEO_COORDINATES.latitude}, ${GEO_COORDINATES.longitude}`,
    'business:contact_data:street_address': FULL_ADDRESS,
    'business:contact_data:locality': CITY,
    'business:contact_data:region': STATE,
    'business:contact_data:postal_code': PINCODE,
    'business:contact_data:country_name': COUNTRY,
    'business:contact_data:phone_number': PRIMARY_PHONE,
    'business:contact_data:email': CONTACT_EMAIL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link 
          rel="preload"
          href="/fonts/Posterama2001-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link 
          rel="preload"
          href="/fonts/Posterama2001-Light.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#7e1a56" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content={BUSINESS_NAME} />
        <meta name="geo.region" content="IN-KL" />
        <meta name="geo.placename" content={CITY} />
        <meta name="geo.position" content={`${GEO_COORDINATES.latitude};${GEO_COORDINATES.longitude}`} />
        <meta name="ICBM" content={`${GEO_COORDINATES.latitude}, ${GEO_COORDINATES.longitude}`} />
        
        {/* Enhanced Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "JewelryStore",
              "name": BUSINESS_NAME,
              "description": BUSINESS_DESCRIPTION,
              "url": DOMAIN_URL,
              "logo": `${DOMAIN_URL}/logo-dark.png`,
              "image": `${DOMAIN_URL}/logo-dark.png`,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": FULL_ADDRESS,
                "addressLocality": CITY,
                "addressRegion": STATE,
                "postalCode": PINCODE,
                "addressCountry": COUNTRY
              },
              "telephone": PRIMARY_PHONE,
              "email": CONTACT_EMAIL,
              "openingHours": BUSINESS_HOURS_SCHEMA,
              "priceRange": "₹₹₹",
              "paymentAccepted": "Cash, Credit Card, Debit Card, UPI",
              "currenciesAccepted": "INR",
              "areaServed": {
                "@type": "City",
                "name": CITY
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": GEO_COORDINATES.latitude,
                "longitude": GEO_COORDINATES.longitude
              },
              "sameAs": [
                "https://www.facebook.com/share/16YKGNhNDX/",
                "https://www.instagram.com/feragoldanddiamonds?igsh=amI5bGwzajVocm50",
                "https://youtube.com/@feragoldanddiamond?feature=shared"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Jewellery Collections",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Gold Jewellery",
                      "description": "Traditional and modern gold jewellery designs"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Diamond Jewellery",
                      "description": "Certified diamond jewellery and rings"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Bridal Jewellery",
                      "description": "Complete bridal jewellery collections"
                    }
                  }
                ]
              }
            })
          }}
        />
        
        {/* Local Business Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": BUSINESS_NAME,
              "description": BUSINESS_DESCRIPTION,
              "url": DOMAIN_URL,
              "telephone": PRIMARY_PHONE,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": FULL_ADDRESS,
                "addressLocality": CITY,
                "addressRegion": STATE,
                "postalCode": PINCODE,
                "addressCountry": COUNTRY
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": GEO_COORDINATES.latitude,
                "longitude": GEO_COORDINATES.longitude
              },
              "openingHours": BUSINESS_HOURS_SCHEMA,
              "priceRange": "₹₹₹"
            })
          }}
        />
      </head>
      <body className="antialiased">
        <Header />
        <main className="pt-30 sm:pt-18 ">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
