import React from 'react';
import type { Metadata } from 'next';
import { 
  BUSINESS_NAME,
  DOMAIN_URL,
  CITY,
  STATE,
  PRIMARY_PHONE
} from '../../constants';
import ContactForm from '../../components/ContactForm';

export const metadata: Metadata = {
  title: `Contact ${BUSINESS_NAME} - Jewellery Shop in ${CITY}, ${STATE} | Get Directions`,
  description: `Contact ${BUSINESS_NAME} in ${CITY}, ${STATE}. Visit our jewellery shop for gold and diamond jewellery. Call ${PRIMARY_PHONE} or get directions to our store.`,
  keywords: `contact ${BUSINESS_NAME}, jewellery shop contact, gold shop ${CITY}, diamond shop ${CITY}, ${BUSINESS_NAME} phone, ${BUSINESS_NAME} address`,
  openGraph: {
    title: `Contact ${BUSINESS_NAME} - Jewellery Shop`,
    description: `Contact ${BUSINESS_NAME} in ${CITY}, ${STATE}. Visit our jewellery shop for gold and diamond jewellery.`,
    url: `${DOMAIN_URL}/contact-us`,
    siteName: BUSINESS_NAME,
    images: [
      {
        url: '/logo-dark.png',
        width: 1200,
        height: 630,
        alt: `Contact ${BUSINESS_NAME}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact ${BUSINESS_NAME} - Jewellery Shop`,
    description: `Contact ${BUSINESS_NAME} in ${CITY}, ${STATE}. Visit our jewellery shop for gold and diamond jewellery.`,
    images: ['/logo-dark.png'],
  },
  alternates: {
    canonical: '/contact-us',
  },
};

export default function Contact() {
  return <ContactForm />;
}