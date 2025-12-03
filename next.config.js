/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration stable et sans bugs
  reactStrictMode: false,
  poweredByHeader: false,
  
  // Configuration des images
  images: {
    unoptimized: true,
    domains: ['localhost']
  },
  
  // Export statique pour Capacitor (décommentez si besoin d'un build statique)
  // output: 'export',
  // trailingSlash: true,
  
  // Configuration webpack stable
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      // Configuration stable pour éviter les erreurs de chunk
      config.optimization = {
        splitChunks: false,
        runtimeChunk: false,
        minimize: false,
        removeAvailableModules: false,
        removeEmptyChunks: false
      };
      
      // Configuration de watch stable
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: /node_modules/
      };
    }
    
    return config;
  }
};

module.exports = nextConfig;