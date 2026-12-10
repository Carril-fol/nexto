import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// The browser talks to the API through /backend on this same domain (see rewrites): the session
// cookie then belongs to the front, so proxy.ts can see it and the browser doesn't drop it as third-party
const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://0.0.0.0:8000";

// Google login, CV downloads and Calendar links are page navigations, which CSP doesn't restrict
const contentSecurityPolicy = [
  "default-src 'self'",
  // Next inlines its bootstrap scripts; dev also needs eval for React's error overlay
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Dev adds the hot-reload websocket
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "img-src 'self' data:",
  "font-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // frame-ancestors covers modern browsers; this one covers old ones
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [{ source: "/backend/:path*", destination: `${apiUrl}/:path*` }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
