import type { NextConfig } from "next";
import { getApiUrl } from "./src/lib/apiUrl";

/** Admin photo uploads go through a Server Action, so its body limit matches the API's 10 MB per image. */
const ADMIN_UPLOAD_LIMIT = "12mb";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A self-contained server for the Docker image (the Dockerfile sets NEXT_OUTPUT=standalone).
  // Left off elsewhere, so `next start` and Vercel work as usual.
  ...(process.env.NEXT_OUTPUT === "standalone" && { output: "standalone" as const }),
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 keeps the text on product photos sharp; 75 is the default for everything else
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    serverActions: { bodySizeLimit: ADMIN_UPLOAD_LIMIT },
  },
  /*
   * The browser talks to the API through the site's own origin: no CORS, and product photos are served
   * from the shop's domain. API_URL is read at build time, so set it before `next build`.
   */
  async rewrites() {
    const apiUrl = getApiUrl();
    return [
      { source: "/api/chat", destination: `${apiUrl}/api/chat` },
      { source: "/api/consult", destination: `${apiUrl}/api/consult` },
      { source: "/uploads/:path*", destination: `${apiUrl}/uploads/:path*` },
    ];
  },
};

export default nextConfig;
