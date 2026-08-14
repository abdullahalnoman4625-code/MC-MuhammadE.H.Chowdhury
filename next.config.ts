import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `standalone` is used by the self-hosted (Caddy/Docker) path.
  // Vercel ignores it and builds normally — harmless here.
  output: "standalone",

  // Enable React strict mode for safer effect/lifecycle behavior.
  reactStrictMode: true,

  // Do NOT ignore TypeScript errors in production builds.
  // Run `npx next build` locally first to surface any before deploying.
  typescript: {
    ignoreBuildErrors: false,
  },

  // Security headers applied at the Next.js layer (defense-in-depth;
  // also enforced by the edge/Caddy in self-hosted deployments).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
