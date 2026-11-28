import type { NextConfig } from "next";

const ONE_MONTH = 60 * 60 * 24 * 30;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: ONE_MONTH,
  },
  async headers() {
    return [
      {
        // Files in public/images are not content-hashed, so keep revalidation possible.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: `public, max-age=${ONE_MONTH}, stale-while-revalidate=86400` },
        ],
      },
    ];
  },
};

export default nextConfig;
