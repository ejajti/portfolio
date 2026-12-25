import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Eksplicitan root da build bude isti lokalno i na Vercel-u, i kad van
    // projekta postoji drugi lockfile.
    root: path.join(__dirname),
  },
  experimental: {
    // Dva korenska layout-a (srpski i engleski) nemaju zajednički okvir za 404.
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
