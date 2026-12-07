import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site is fully static (no route handlers, no dynamic
  // APIs, generateStaticParams on both [slug] routes), so the build emits
  // plain HTML/CSS/JS into out/ for Vercel static hosting.
  output: "export",
  images: {
    // Required with output: "export" — there is no image-optimization
    // server at runtime, so next/image serves the source files as-is.
    // That is why the files in public/ are pre-optimized (see
    // pinterest-recipe-blog-optimized-images/ staging). The old
    // formats: ["image/avif", "image/webp"] list was dead config here:
    // no optimizer runs in a static export, so no AVIF/WebP variants
    // were ever generated.
    unoptimized: true,
  },
  // Drops the X-Powered-By response header (a few bytes per response,
  // and one less fingerprint).
  poweredByHeader: false,
};

export default nextConfig;
