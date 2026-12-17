import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://irp.cdn-website.com https://*.supabase.co https://www.facebook.com; connect-src 'self' https://*.supabase.co https://challenges.cloudflare.com https://www.google-analytics.com; frame-src https://challenges.cloudflare.com;",
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "irp.cdn-website.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/אביזרי-שולחן", destination: "/catalog/office-accessories", permanent: true },
      { source: "/%D7%90%D7%91%D7%99%D7%96%D7%A8%D7%99-%D7%A9%D7%95%D7%9C%D7%97%D7%9F", destination: "/catalog/office-accessories", permanent: true },
      { source: "/חולצות-וכובעים", destination: "/catalog/textile-workwear", permanent: true },
      { source: "/%D7%97%D7%95%D7%9C%D7%A6%D7%95%D7%AA-%D7%95%D7%9B%D7%95%D7%91%D7%A2%D7%99%D7%9D", destination: "/catalog/textile-workwear", permanent: true },
      { source: "/בקבוקים-וכוסות", destination: "/catalog/bottles-mugs", permanent: true },
      { source: "/%D7%91%D7%A7%D7%91%D7%95%D7%A7%D7%99%D7%9D-%D7%95%D7%9B%D7%95%D7%A1%D7%95%D7%AA", destination: "/catalog/bottles-mugs", permanent: true },
      { source: "/מוצרי-usb", destination: "/catalog/usb-electronics", permanent: true },
      { source: "/%D7%9E%D7%95%D7%A6%D7%A8%D7%99-usb", destination: "/catalog/usb-electronics", permanent: true },
      { source: "/מחזיקי-מפתחות", destination: "/catalog/keychains", permanent: true },
      { source: "/%D7%9E%D7%97%D7%96%D7%99%D7%A7%D7%99-%D7%9E%D7%A4%D7%AA%D7%97%D7%95%D7%AA", destination: "/catalog/keychains", permanent: true },
      { source: "/תיקים-ומזוודות", destination: "/catalog/bags-luggage", permanent: true },
      { source: "/%D7%AA%D7%99%D7%A7%D7%99%D7%9D-%D7%95%D7%9E%D7%96%D7%95%D7%95%D7%93%D7%95%D7%AA", destination: "/catalog/bags-luggage", permanent: true },
      { source: "/צידניות", destination: "/catalog/coolers", permanent: true },
      { source: "/%D7%A6%D7%99%D7%93%D7%A0%D7%99%D7%95%D7%AA", destination: "/catalog/coolers", permanent: true },
      { source: "/שונות", destination: "/catalog/misc-gifts", permanent: true },
      { source: "/%D7%A9%D7%95%D7%A0%D7%95%D7%AA", destination: "/catalog/misc-gifts", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/post/:path*", destination: "/", permanent: true },
      { source: "/posts/:path*", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/feed/:path*", destination: "/", permanent: true },
      { source: "/rss", destination: "/", permanent: true },
      { source: "/rss.xml", destination: "/", permanent: true },
      { source: "/category/:path*", destination: "/", permanent: true },
      { source: "/tag/:path*", destination: "/", permanent: true },
      { source: "/author/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
