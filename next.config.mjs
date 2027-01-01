const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/My-Portefolio" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: isGithubPages ? "/My-Portefolio/" : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
