import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/MudaAlgarve',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
