/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@mediapipe/face_mesh', '@mediapipe/holistic'],
  outputFileTracingRoot: __dirname,
}

module.exports = nextConfig
