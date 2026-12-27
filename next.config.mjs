/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/ubud-nature-proposal", destination: "/ubud-proposal", permanent: true },
      { source: "/waterfall-proposal", destination: "/waterfall-proposal-bali", permanent: true },
      { source: "/helicopter-proposal", destination: "/custom-proposal-bali", permanent: true },
      { source: "/rose-proposal", destination: "/beach-proposal-bali", permanent: true },
      { source: "/bali-helicopter-proposal", destination: "/custom-proposal-bali", permanent: true },
      { source: "/romantic-rose-proposal", destination: "/beach-proposal-bali", permanent: true },
      { source: "/bali-waterfall-proposal", destination: "/waterfall-proposal-bali", permanent: true },
    ];
  },
};

export default nextConfig;
