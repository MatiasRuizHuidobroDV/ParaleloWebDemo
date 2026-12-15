import type { NextConfig } from 'next';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')?.[1] || '';
const isUserSite = repoName?.endsWith('.github.io');
const basePath = repoName && !isUserSite ? `/${repoName}` : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
