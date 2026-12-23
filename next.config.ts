import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      // Insights section retired in favour of the Blog — preserve old URLs.
      { source: "/insights", destination: "/blog", permanent: true },
      {
        source: "/insights/marketplace-growth-foundations",
        destination: "/blog/ecommerce-listing-optimization-guide",
        permanent: true,
      },
      {
        source: "/insights/website-conversion-essentials",
        destination: "/blog/website-conversion-essentials",
        permanent: true,
      },
      {
        source: "/insights/performance-marketing-without-vanity-metrics",
        destination: "/blog/performance-marketing-metrics-that-matter",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
