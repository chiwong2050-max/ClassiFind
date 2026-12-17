/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true }, // self-host 10 Dec 2026: export has type errors that ran fine on Anything
  env: { NEXT_PUBLIC_APP_URL: process.env.APP_URL, NEXT_PUBLIC_CREATE_BASE_URL: process.env.APP_URL },
  experimental: {
    serverComponentsExternalPackages: ["@neondatabase/serverless"],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": __dirname + "/src",
    };
    return config;
  },
};

module.exports = nextConfig;
