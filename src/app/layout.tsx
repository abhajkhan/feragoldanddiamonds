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
  GEO_COORDINATES
} from "../constants";

export const metadata: Metadata = {
  title: `${BUSINESS_NAME} - Premier Jewellery Destination in ${CITY}`,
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
    title: `${BUSINESS_NAME} - Premier Jewellery Destination`,
    description: BUSINESS_DESCRIPTION,
    url: DOMAIN_URL,
    siteName: BUSINESS_NAME,
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: `${BUSINESS_NAME} - Premium Jewellery Collection`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS_NAME} - Premier Jewellery Destination`,
    description: BUSINESS_DESCRIPTION,
    images: ['/banner.png'],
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
  // verification: {
  //   google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || '',
  // },
  icons: {
    icon: '/favicon.png',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "JewelryStore",
              "name": BUSINESS_NAME,
              "description": BUSINESS_DESCRIPTION,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": FULL_ADDRESS,
                "addressLocality": CITY,
                "addressRegion": STATE,
                "postalCode": PINCODE,
                "addressCountry": COUNTRY
              },
              "telephone": PRIMARY_PHONE,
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
