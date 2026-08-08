import type { NextConfig } from "next";

// CSP now lives in middleware.ts (needs a per-request nonce for script-src,
// which a static next.config header can't generate). Keeping it in one
// place only — duplicating it here too would just create a second policy
// that silently drifts out of sync with the real one.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  experimental: {
    // @react-three/drei removed: nothing in the codebase imports it, and
    // leaving it here was dead config. lucide-react is the only package
    // that actually benefits from this transform.
    optimizePackageImports: ["lucide-react"],
  },
  webpack: (config) => {
    // Force every chunk — including the async, ssr:false Hero3D/LatticeScene
    // chunk loaded via next/dynamic — to resolve react/react-dom to the
    // exact same module instance. Without this, react-reconciler (pulled in
    // by @react-three/fiber inside that async chunk) can end up reading
    // React's internals (__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED)
    // from a differently-resolved copy of the react package than the one
    // the rest of the app is using, which throws
    // "Cannot read properties of undefined (reading 'ReactCurrentBatchConfig')"
    // the moment the 3D scene chunk executes. Pinning the resolution path
    // eliminates the possibility of two module instances entirely.
    // "$" pins these to an EXACT match only (bare "react" / "react-dom"
    // specifiers) — without it, webpack treats the key as a prefix and
    // mangles subpath imports like "react/jsx-runtime" into a broken path.
    config.resolve.alias = {
      ...config.resolve.alias,
      react$: require.resolve("react"),
      "react-dom$": require.resolve("react-dom"),
    };
    return config;
  },
};

export default nextConfig;
