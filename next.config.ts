import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Galeri fotoğrafları panelde küçültülüp gönderilir; varsayılan 1 MB sınırı yetmez.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }]
  }
};

export default nextConfig;
