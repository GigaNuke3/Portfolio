import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The résumé PDF retired: the catalogue prints a current one from the collection itself.
  async redirects() {
    return [{ source: "/resume.pdf", destination: "/catalogue", permanent: true }];
  },
};

export default nextConfig;
