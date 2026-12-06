import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/blog/training-a-nueral-network',
        destination: '/blog/training-a-neural-network',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
