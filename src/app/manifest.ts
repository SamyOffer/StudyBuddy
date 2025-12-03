export default function manifest() {
  return {
    name: 'StudyBuddy - AI Focus Tracker',
    short_name: 'StudyBuddy',
    description: 'Privacy-first AI focus tracking for better study sessions',
    start_url: '/',
    display: 'standalone',
    background_color: '#1e293b',
    theme_color: '#8b5cf6',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
