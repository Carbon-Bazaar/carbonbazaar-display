// Amplify sets AWS_APP_ID in every build. There the site runs as a normal Next.js app (Amplify serves
// the prerendered pages) and hands the forms to our platform. Anywhere else it is a static export.
const onAws = !!process.env.AWS_APP_ID;

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(onAws
    ? { rewrites: async () => [{ source: '/api/contact', destination: 'https://dev.carbonbazaar.co.in/api/contact' }] }
    : { output: 'export' }),
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'www.carbonbazaar.co.in' },
    ],
  },
  poweredByHeader: false,
  trailingSlash: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
