import path from "node:path";
import type { NextConfig } from "next";

// This site lives in the ccola/ folder of a larger repository. Vercel
// packages deployments relative to the repository root, so file tracing
// must be rooted there too. (Builds use webpack — see package.json — because
// Turbopack's monorepo handling picks up the parent app's files.)
const repoRoot = path.resolve(__dirname, "..");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: repoRoot,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
