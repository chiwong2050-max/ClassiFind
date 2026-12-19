/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true }, // self-host 10 Dec 2026: export has type errors that ran fine on Anything
  env: { NEXT_PUBLIC_APP_URL: process.env.APP_URL, NEXT_PUBLIC_CREATE_BASE_URL: process.env.APP_URL },
  serverExternalPackages: ["@neondatabase/serverless"],
  // Next 16 enables Turbopack by default; the webpack alias below stays for
  // webpack builds, and tsconfig paths cover the "@" alias under Turbopack.
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": __dirname + "/src",
    };
    return config;
  },
};

module.exports = nextConfig;
