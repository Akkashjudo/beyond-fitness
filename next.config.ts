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

  /**
   * The hero assets are the only images the browser fetches directly rather
   * than through `/_next/image`, because the hero is art-directed and needs
   * a real <picture>. That route hands out `immutable` for a year; raw files
   * in `public/` get Vercel's default of `max-age=0, must-revalidate`, so
   * without this the LCP image is the one picture on the site that costs a
   * round trip on every repeat visit.
   *
   * A day of hard caching rather than a year: the filenames carry a width,
   * not a content hash, so re-cutting the crops reuses the same names. A
   * returning visitor should not be stuck with last month's hero.
   */
  async headers() {
    return [
      {
        source: "/media/:file(hero-[^/]*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
