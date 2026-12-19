import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/examples/:slug",
        destination: "/examples/:slug/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
