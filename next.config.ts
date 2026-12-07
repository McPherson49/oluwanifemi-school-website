import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for upload to ordinary web hosting (see the `out` folder after building).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
