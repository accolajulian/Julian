import path from "node:path";
import type { NextConfig } from "next";

// This site lives inside the LeadEmm repo; pin the project root to this
// folder so Next.js never picks up the parent app's config or files.
const root = path.resolve(__dirname);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root },
  outputFileTracingRoot: root,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
