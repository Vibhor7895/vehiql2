/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false,// defaults to true, set to false to disable caching of server components during development, which can help ensure that changes to server components are reflected immediately without needing to restart the development server.
  },

  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname:"esuqeuycmlkabzqlydja.supabase.co",

      },
    ],
  },
  
  async headers() {
    return[
      {
        source:"/embed",
        headers:[
          {
            key:"Content-Security-Policy",
          value:"frame-src 'self' https://vibhor.created.app;",
        }
        ]
      }
    ]
  }
};

export default nextConfig;
