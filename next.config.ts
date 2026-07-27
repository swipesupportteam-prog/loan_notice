import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
};

export default withSentryConfig(nextConfig, {
  org: "debt-notice",
  project: "debt-notice-generator",
  widenClientFileUpload: true,
  sourcemaps: {
    disable: false,
  },
});
