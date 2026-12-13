import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [
      {
        source: '/1-in-a-krillion',
        destination: '/one-in-a-krillion',
        permanent: true,
      },
      {
        source: '/plane-game',
        destination: '/plain-game',
        permanent: true,
      },
      // Unlimited aliases
      {
        source: '/krillion-unlimited',
        destination: '/unlimited-krillion',
        permanent: true,
      },
      {
        source: '/infinite-krillion',
        destination: '/unlimited-krillion',
        permanent: true,
      },
      // Brand / home aliases
      {
        source: '/the-krillion',
        destination: '/',
        permanent: true,
      },
      {
        source: '/the-krillion-game',
        destination: '/',
        permanent: true,
      },
      // Common typos → home
      {
        source: '/krillon',
        destination: '/',
        permanent: true,
      },
      {
        source: '/krillon-game',
        destination: '/',
        permanent: true,
      },
      {
        source: '/kirllion',
        destination: '/',
        permanent: true,
      },
      {
        source: '/keillion',
        destination: '/',
        permanent: true,
      },
      // Long Shot aliases
      {
        source: '/longshot',
        destination: '/long-shot-krillion',
        permanent: true,
      },
      {
        source: '/long-shot',
        destination: '/long-shot-krillion',
        permanent: true,
      },
      // Too Clever meaning queries → keyword URL
      {
        source: '/guides/too-clever',
        destination: '/what-is-too-clever-in-krillion',
        permanent: true,
      },
      {
        source: '/what-does-too-clever-mean-in-krillion',
        destination: '/what-is-too-clever-in-krillion',
        permanent: true,
      },
      {
        source: '/what-is-a-too-clever-in-krillion',
        destination: '/what-is-too-clever-in-krillion',
        permanent: true,
      },
    ];
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  // Keep Wordplay dictionary/frequency files available to the standalone server.
  outputFileTracingIncludes: {
    '/api/dive/wordplay/judge': ['./data/wordplay/**/*'],
    '/wordplay-krillion': ['./data/wordplay/**/*'],
  },
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
