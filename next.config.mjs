/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the Turbopack root to this app so the parent lockfile doesn't confuse
  // workspace inference when the repo is opened from the project root.
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
