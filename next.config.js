/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb", // Increase the limit to 20MB
    },
  },
};

module.exports = nextConfig;
