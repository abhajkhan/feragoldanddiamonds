// Contact Information
export const CONTACT_EMAIL = "feragoldanddiamond@gmail.com";
export const PRIMARY_PHONE = "+919605949094";
export const SECONDARY_PHONE = "+919539396303";

// Business Information
export const BUSINESS_NAME = "FERA Gold & Diamonds";
export const BUSINESS_DESCRIPTION = "Premier jewellery destination in Erattupetta, Kottayam offering the finest collection of gold and diamond jewellery. Best jewellery shop in Erattupetta for traditional and modern designs.";

// Address Information
export const STREET_ADDRESS = "20/117 Pazhayaparambil Arcade, Kurikkal Nagar";
export const CITY = "Erattupetta";
export const STATE = "Kerala";
export const COUNTRY = "India";
export const PINCODE = "686001";

// Full Address
export const FULL_ADDRESS = `${STREET_ADDRESS}, ${CITY}, ${STATE} ${PINCODE}, ${COUNTRY}`;

// Domain and URLs
export const DOMAIN_URL = "https://www.feragoldanddiamonds.com";
export const WEBSITE_URL = DOMAIN_URL;

// Social Media (add these when you have social media accounts)
export const FACEBOOK_URL = "https://www.facebook.com/share/16YKGNhNDX/";
export const INSTAGRAM_URL = "https://www.instagram.com/feragoldanddiamonds?igsh=amI5bGwzajVocm50";
export const YOUTUBE_URL = "https://youtube.com/@feragoldanddiamond?feature=shared";
export const WHATSAPP_URL = `https://wa.me/${PRIMARY_PHONE.replace('+', '')}`;
export const GMAP_URL = "https://maps.app.goo.gl/bhdojCCjXBV5kR7Q7";

// Business Hours
export const BUSINESS_HOURS = "Monday - Saturday: 9:00 AM - 7:00 PM";
export const BUSINESS_HOURS_SCHEMA = "Mo-Sa 09:00-19:00";

// Enhanced SEO Keywords for Local Search
export const SEO_KEYWORDS = [
  // Primary Keywords
  "jewellery shop Erattupetta",
  "gold shop Erattupetta",
  "diamond shop Erattupetta",
  "jewellery store Kottayam",
  "gold jewellery shop Erattupetta",
  "diamond jewellery shop Erattupetta",
  "FERA Gold and Diamonds",
  "best jewellery shop Erattupetta",
  "jewellery shop near me",
  "gold shop near me",
  
  // Product Keywords
  "gold jewellery",
  "diamond jewellery", 
  "jewellery store",
  "gold rings",
  "diamond rings",
  "necklaces",
  "earrings",
  "wedding jewellery",
  "traditional jewellery",
  "luxury jewellery",
  "bridal jewellery",
  "gold chains",
  "diamond earrings",
  "gold bangles",
  "traditional gold jewellery",
  "modern jewellery designs",
  "certified diamonds",
  "hallmarked gold",
  "lightweight gold jewellery",
  "custom jewellery designs",
  
  // Local Keywords
  "Erattupetta jewellery",
  "Kottayam jewellery",
  "Kerala jewellery shop",
  "Erattupetta gold shop",
  "Kottayam gold shop",
  "jewellery shop Kerala",
  "gold shop Kerala",
  "diamond shop Kerala",
  
  // Service Keywords
  "jewellery repair",
  "jewellery cleaning",
  "jewellery exchange",
  "gold exchange",
  "diamond certification",
  "jewellery valuation",
  "custom jewellery",
  "jewellery consultation"
].join(", ");

// Coordinates for Erattupetta
export const GEO_COORDINATES = {
  latitude: "9.6869",
  longitude: "76.7789"
};

// Collection types are now handled by the blob service
// See src/services/blobService.ts for collection categories

// Vercel Blob configuration
export const BLOB_BASE_URL = 'https://mwjskorjumwouhzp.public.blob.vercel-storage.com/';

/**
 * Constructs the full blob URL from a pathname
 */
export function getBlobUrl(pathname: string): string {
  return `${BLOB_BASE_URL}${pathname}`;
}