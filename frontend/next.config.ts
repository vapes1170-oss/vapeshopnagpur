import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "vapeshopnagpur.in",
          },
        ],
        destination: "https://www.vapeshopnagpur.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
