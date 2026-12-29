import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root to this project so Turbopack ignores the
    // stray package-lock.json in the home directory.
    root: path.join(__dirname),
  },
};

export default nextConfig;
