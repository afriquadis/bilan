/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration pour le développement local
  // output: 'export', // Commenté pour le développement
  // trailingSlash: true, // Commenté pour le développement
  images: {
    unoptimized: true
  },
  // Configuration pour le développement
  reactStrictMode: true,
  poweredByHeader: false,
  // Pas de basePath pour éviter les problèmes de CSS
  basePath: '',
  assetPrefix: '',
  // Désactiver temporairement le type checking
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Configuration de base pour Vercel
  trailingSlash: false,
  // Désactiver Prisma pour Vercel
  experimental: {
    serverComponentsExternalPackages: process.env.NODE_ENV === 'production' ? ['@prisma/client'] : [],
    // Configuration pour Vercel
    workerThreads: false,
    cpus: 1,
  },
  // Configuration optimisée pour le développement
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      }
      // Optimiser la compilation
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            vendor: {
              name: 'vendor',
              chunks: 'all',
              test: /node_modules/,
            },
          },
        },
      }
    }
    return config
  },
  // Désactiver le service worker
  async rewrites() {
    return []
  },
};

module.exports = nextConfig;