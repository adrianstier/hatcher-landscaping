import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/outdoorlighting", destination: "/services", permanent: true },
      { source: "/work-videos", destination: "/projects", permanent: true },
      {
        source: "/santabarbarawaterwiserebate",
        destination: "/water-wise-rebate",
        permanent: true,
      },
      { source: "/book-online", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
