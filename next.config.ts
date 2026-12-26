import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  serverExternalPackages: ['@prisma/adapter-neon', '@neondatabase/serverless', 'ws', 'bufferutil', 'utf-8-validate'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'togethertechgroups.in' }],
        destination: 'https://www.togethertechgroups.in/:path*',
        statusCode: 301,
      },
      {
        source: '/services/seo',
        destination: '/services/seo-services',
        statusCode: 301,
      },
      {
        source: '/services/meta-google-ads',
        destination: '/services/meta-ads-management',
        statusCode: 301,
      },
      {
        source: '/portfolio',
        destination: '/services',
        statusCode: 301,
      },
      {
        source: '/portfolio/:path*',
        destination: '/services',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,PUT,OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
        ]
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https://cdn.21st.dev https://images.unsplash.com https://img.youtube.com https://images.pexels.com https://www.google-analytics.com https://www.googletagmanager.com; media-src 'self' https://cdn.21st.dev blob:; font-src 'self' https://fonts.gstatic.com data:; connect-src 'self' https://cdn.21st.dev https://va.vercel-insights.com https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net; object-src 'none'; base-uri 'self';"
          }
        ]
      }
    ];
  }
};

export default nextConfig;

