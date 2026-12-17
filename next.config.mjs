const isDev = process.env.NODE_ENV === "development";

// Report-only for now: browsers log violations but block nothing.
// To enforce it, rename the header to Content-Security-Policy and drop the
// separate frame-ancestors policy below.
const reportOnlyCsp = [
  "default-src 'self'",
  // 'unsafe-inline' covers the theme script in src/app/layout.js and the inline
  // scripts Next.js adds to static pages, which cannot carry a nonce.
  `script-src 'self' 'unsafe-inline' https://core.sanity-cdn.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://cdn.sanity.io https://*.sanity.io https://img.youtube.com https://lh3.googleusercontent.com https://avatars.githubusercontent.com",
  "media-src 'self' blob: https://cdn.sanity.io",
  `connect-src 'self' https://*.sanity.io wss://*.api.sanity.io https://*.sanity-cdn.com${isDev ? " ws:" : ""}`,
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://*.sanity.io",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const youtube = '"https://www.youtube.com"';

const permissionsPolicy = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "serial=()",
  "hid=()",
  "midi=()",
  "display-capture=()",
  "browsing-topics=()",
  // Used by the YouTube player on the media page
  `accelerometer=(self ${youtube})`,
  `gyroscope=(self ${youtube})`,
  `autoplay=(self ${youtube})`,
  `encrypted-media=(self ${youtube})`,
  `fullscreen=(self ${youtube})`,
  `picture-in-picture=(self ${youtube})`,
].join(", ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
