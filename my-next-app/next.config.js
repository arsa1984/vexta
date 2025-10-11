const nextConfig = {
  experimental: {},
  turbopack: {
    root: __dirname, // مسیر ریشه پروژه: my-next-app
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://127.0.0.1:8000/api/:path*'
      }
    ];
  }
};

module.exports = nextConfig;

