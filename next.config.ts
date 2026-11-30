import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/erpnext-implementation",
        destination: "/erp/implementation/erpnext",
        permanent: true,
      },
      {
        source: "/erp-implementation",
        destination: "/erp/implementation",
        permanent: true,
      },
      {
        source: "/erp-implementation/erpnext",
        destination: "/erp/implementation/erpnext",
        permanent: true,
      },
      {
        source: "/erp-modules",
        destination: "/erp/modules",
        permanent: true,
      },
      {
        source: "/erp-periodic-table",
        destination: "/erp/modules/periodic-table",
        permanent: true,
      },
      {
        source: "/erp-reference-architecture",
        destination: "/erp/architecture/reference",
        permanent: true,
      },
      {
        source: "/erp-architecture-data-security",
        destination: "/erp/architecture/data-security",
        permanent: true,
      },
      {
        source: "/what-is-erp",
        destination: "/erp/fundamentals/what-is-erp",
        permanent: true,
      },
      {
        source: "/erp-vs-crm",
        destination: "/erp/fundamentals/erp-vs-crm",
        permanent: true,
      },
      {
        source: "/compare",
        destination: "/erp/comparisons",
        permanent: true,
      },
      {
        source: "/compare/netsuite-vs-oracle-fusion-erp",
        destination: "/erp/comparisons/netsuite-vs-oracle-fusion-erp",
        permanent: true,
      },
      {
        source: "/compare/odoo-vs-netsuite",
        destination: "/erp/comparisons/odoo-vs-netsuite",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
