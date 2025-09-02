/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        const USER_SERVICE = process.env.NEXT_PUBLIC_USER_API || "http://localhost:8001";
        const STOCK_SERVICE = process.env.NEXT_PUBLIC_STOCK_API || "http://localhost:8002";
        return [
        { 
            source: '/api/auth/:path*',
            destination: `${USER_SERVICE}/:path*`, // Proxy to the back-end API
        },
        {
            source: '/api/stock/:path*',
            destination: `${STOCK_SERVICE}/:path*`, // Proxy to the back-end API
        }
        ];
    },
};

export default nextConfig;
