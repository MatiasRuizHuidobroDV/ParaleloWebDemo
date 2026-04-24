import type { NextConfig } from 'next';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')?.[1] || '';
const isUserSite = repoName?.endsWith('.github.io');
const basePath = repoName && !isUserSite ? `/${repoName}` : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
