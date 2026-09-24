/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Files in /public are served by Vercel with `public, max-age=0,
  // must-revalidate` by default — every visit revalidates. The static
  // assets below never change between deploys (the favicon, the resume
  // PDF, fonts), so we can long-cache them safely. If a file ever needs
  // to change, rename it.
  async headers() {
    const immutable = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ];
    return [
      { source: "/icon.svg", headers: immutable },
      { source: "/resume.pdf", headers: immutable },
      { source: "/fonts/:path*", headers: immutable },
    ];
  },
};

export default nextConfig;
