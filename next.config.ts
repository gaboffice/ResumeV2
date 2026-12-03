import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/images/**',
      },
    ],
    minimumCacheTTL:
      process.env.NODE_ENV === 'development' ? 0 : undefined,
  },
};

export default nextConfig;
