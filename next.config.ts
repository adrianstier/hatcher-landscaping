import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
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
