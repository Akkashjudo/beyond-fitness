import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP as the fallback — the source JPEGs are Instagram-grade
    // and re-encode very well.
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 82 is used for the hero, which is upscaled on wide
    // viewports (no source asset is wider than 1600px) and shows artefacts
    // sooner than the rest.
    qualities: [75, 82],
    deviceSizes: [390, 640, 828, 1080, 1200, 1440, 1920],
    imageSizes: [128, 256, 384],
  },
};

export default nextConfig;
