import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // The root layouts are per language, so the 404 page is a document of its own (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // The guides (Markdown) and the legal texts' headings are read from disk when a page renders.
  outputFileTracingIncludes: { "/*": ["./src/content/**/*.md", "./src/content/**/*.mdx"], "/invite/[token]/opengraph-image": ["./src/assets/fonts/*.ttf"] },
  async rewrites() {
    // Short invite link: the same page, the URL stays /k/<token>
    return [{ source: "/k/:token", destination: "/invite/:token" }];
  },
  async redirects() {
    // English guide slugs of the previous site
    return [
      { source: "/en/guides/before-a-group-trip", destination: "/en/guides/talk-about-money-before-a-trip", permanent: true },
      { source: "/en/guides/flatmate-bills-rules", destination: "/en/guides/split-utility-bills-with-flatmates", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
      {
        // Screenshots: their names carry no hash, so a week, not a year
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

const withMDX = createMDX({});
export default withMDX(nextConfig);
