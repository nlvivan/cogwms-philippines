import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the libSQL client (and its optional native binding) out of the bundle.
  serverExternalPackages: ["@libsql/client", "libsql"],
};

export default nextConfig;
