import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images are pre-resized to WebP locally (public/images); skip the Vercel Image Optimization quota.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:dir(images|media)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
