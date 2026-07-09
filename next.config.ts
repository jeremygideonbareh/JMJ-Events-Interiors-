import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/JMJ-Events-Interiors-",
  assetPrefix: "/JMJ-Events-Interiors-/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
