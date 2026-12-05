import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['sharp'],
  async redirects() {
    return [
      { source: '/privacidad', destination: '/politica-de-privacidad', permanent: true },
      { source: '/privacy', destination: '/politica-de-privacidad', permanent: true },
      { source: '/privacy-policy', destination: '/politica-de-privacidad', permanent: true },
    ]
  },
  // Negociación de contenido para agentes de IA: si el cliente pide
  // `Accept: text/markdown`, la misma URL responde en Markdown (src/app/md/).
  // Los navegadores nunca mandan ese Accept, así que no afecta a las personas.
  async rewrites() {
    return {
      beforeFiles: [
        {
          // Fuera: rutas internas/privadas y archivos (llms.txt, sitemap.xml, imágenes…)
          source: '/:path((?!_next/|api/|uploads/|feed/|md/|admin|render|backups|.*\\.[a-zA-Z0-9]{2,5}$).*)',
          has: [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }],
          destination: '/md/:path',
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
  async headers() {
    return [
      {
        source: '/((?!_next/static|uploads|feed/).*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate, proxy-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'CDN-Cache-Control', value: 'no-store' },
          { key: 'Cloudflare-CDN-Cache-Control', value: 'no-store' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // connect.facebook.net = script del Meta Pixel; www.facebook.com/tr = envío de eventos.
              // El pixel real (con config en Meta) envía por <form> POST dentro de un iframe oculto,
              // por eso www.facebook.com también va en frame-src y form-action.
              "script-src 'self' 'unsafe-inline' https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://connect.facebook.net https://www.facebook.com",
              "frame-src https://www.google.com https://maps.google.com https://www.facebook.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self' https://www.facebook.com",
              "object-src 'none'",
              "upgrade-insecure-requests",
            ].join('; '),
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/uploads/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800' },
        ],
      },
    ]
  },
}
export default nextConfig
