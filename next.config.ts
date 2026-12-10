import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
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
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({});
export default withMDX(nextConfig);
