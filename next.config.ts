import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "res.cloudinary.com",
      "160.30.113.74", // giữ lại nếu bạn có ảnh từ backend
    ],
  },
};

export default nextConfig;
