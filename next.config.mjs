/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
