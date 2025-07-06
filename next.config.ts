import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mwjskorjumwouhzp.public.blob.vercel-storage.com',
        port: '',
        pathname: '/**',
      },
      // Add any other Vercel Blob domains you might use
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
