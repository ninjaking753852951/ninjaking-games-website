/**
 * Prefixes a public asset path with the configured base path.
 *
 * next/link rewrites hrefs automatically when basePath is set, but next/image
 * and plain asset URLs do not — use this for anything served from /public
 * so GitHub Pages prototype deploys (hosted under /<repo-name>/) work.
 */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
