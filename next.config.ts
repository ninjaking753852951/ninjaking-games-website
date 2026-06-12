import type { NextConfig } from "next";

// Set by .github/workflows/github-pages.yml for static prototype deploys.
// Local dev and the Netlify production build leave these unset.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export" as const,
    basePath: basePath || undefined,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
