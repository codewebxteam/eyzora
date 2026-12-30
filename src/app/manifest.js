export default function manifest() {
  return {
    name: 'Eyzora International — Luxury Eyewear',
    short_name: 'Eyzora',
    description:
      'Prescription eyeglasses, polarized sunglasses, blue-cut computer frames, contact lenses & studio eye care.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#16261E',
    theme_color: '#16261E',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };
}
