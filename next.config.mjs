/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspDirectives },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/api/leads",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
        ],
      },
      {
        source: "/api/institutions(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/university-partners",
        destination: "/partner-with-us",
        statusCode: 301,
      },
      {
        source: "/study-abroad",
        destination: "/universities-in-india",
        statusCode: 301,
      },
      {
        source: "/study-in-uk",
        destination: "/universities-in-india",
        statusCode: 301,
      },
      {
        source: "/study-in-canada",
        destination: "/universities-in-india",
        statusCode: 301,
      },
      {
        source: "/study-in-australia",
        destination: "/universities-in-india",
        statusCode: 301,
      },
      {
        source: "/study-in-germany",
        destination: "/universities-in-india",
        statusCode: 301,
      },
      {
        source: "/universities/university-of-manchester",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/university-of-toronto",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/university-of-melbourne",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/technical-university-of-munich",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/uk-partner-placeholder",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/canada-partner-placeholder",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/australia-partner-placeholder",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/universities/germany-partner-placeholder",
        destination: "/universities",
        statusCode: 301,
      },
      {
        source: "/courses/ms-computer-science",
        destination: "/courses/mtech-data-science",
        statusCode: 301,
      },
      {
        source: "/resources/complete-guide-to-studying-abroad-for-indian-students",
        destination: "/resources/how-to-choose-the-right-university-in-india",
        statusCode: 301,
      },
      {
        source: "/resources/study-in-uk-admission-process-indian-students",
        destination: "/resources/how-to-choose-a-course-after-class-12",
        statusCode: 301,
      },
      {
        source: "/resources/study-in-canada-complete-admission-guide",
        destination: "/resources/how-to-choose-a-university-for-higher-education",
        statusCode: 301,
      },
      {
        source: "/resources/study-in-germany-courses-eligibility-requirements",
        destination: "/resources/best-courses-after-btech-for-career-growth",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
