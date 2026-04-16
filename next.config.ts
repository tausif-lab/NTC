/*import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here *
  // Next.js automatically detects src/app when it exists
  // No special configuration needed for src/ directory structure
  
};

export default nextConfig;
*/
/** @type {import('next').NextConfig} */
const nextConfig = {
  api: {
    bodyParser: {
      sizeLimit: '50mb', // Adjust based on your needs
    },
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
}

module.exports = nextConfig