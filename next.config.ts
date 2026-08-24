import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    // Next.js je detektovao dodatni lockfile van projekta (npr. u C:\Users\<user>)
    // i pogrešno nagađao workspace root. Eksplicitno fiksiramo root na ovaj
    // direktorijum da build bude deterministički i lokalno i na Vercel-u.
    root: path.join(__dirname),
  },
};

export default nextConfig;
