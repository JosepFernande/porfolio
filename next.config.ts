import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The preview image moved under the locale segment; links shared before
      // the per-language URLs still point at the old path.
      { source: "/opengraph-image", destination: "/es/opengraph-image", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
