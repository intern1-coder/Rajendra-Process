import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Addresses from the current Wix site, mapped to the new category pages.
    return [
      { source: "/blank", destination: "/products/speciality-labels", permanent: true },
      { source: "/blank-1", destination: "/products/paper-labels", permanent: true },
      { source: "/blank-1-1", destination: "/products/film-labels", permanent: true },
      { source: "/blank-2", destination: "/products/direct-thermal-barcode-labels", permanent: true },
      { source: "/blank-3", destination: "/products/papers-boards-print-media", permanent: true },
    ];
  },
};

export default nextConfig;
