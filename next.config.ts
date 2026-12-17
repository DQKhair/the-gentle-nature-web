import type { NextConfig } from "next";

const ONE_MONTH = 60 * 60 * 24 * 30;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // WebP only + compact width steps keep Vercel Image Optimization transformations well within the free tier while compressing 2MB main.png photos.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1200],
    imageSizes: [128, 256, 384],
    // 90 keeps the text on product photos sharp; 75 is the default for everything else
    qualities: [75, 90],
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
