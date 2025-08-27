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
};

module.exports = nextConfig;