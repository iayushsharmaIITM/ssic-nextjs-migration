import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      { source: "/gallery.html", destination: "/gallery", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/blog-post.html", destination: "/blog", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/up-toppers/toppers.html", destination: "/toppers", permanent: true },
      { source: "/Entrance-topper/entrance.html", destination: "/entrance-toppers", permanent: true },
      { source: "/Faculty/team.html", destination: "/faculty", permanent: true },
      { source: "/Alumini/alumni.html", destination: "/alumni", permanent: true },
    ];
  },
};

export default nextConfig;
