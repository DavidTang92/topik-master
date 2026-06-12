/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  // 靜態輸出（GitHub Pages 不支援 Node.js 伺服器）
  output: "export",
  // GitHub Pages 網址為 https://<帳號>.github.io/topik-master/
  basePath: isProd ? "/topik-master" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
