/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "eseimperialhomes.com",
      },
      {
        protocol: "https",
        hostname: "images.pixieset.com",
      },
    ],
  },
};

module.exports = nextConfig;
