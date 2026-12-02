import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server writes to its own folder, so `npm run build` can run
  // alongside `npm run dev` without breaking it.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
