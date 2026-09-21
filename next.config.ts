import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
  allowedDevOrigins: ["192.168.1.219"],
};

export default nextConfig;
