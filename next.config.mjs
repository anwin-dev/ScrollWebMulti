/** @type {import('next').NextConfig} */
const nextConfig = {
  // The scroll scenes are imperative (Three.js/GSAP); strict mode's double-mount in dev
  // would start them twice, so it is turned off. Cleanup still runs on unmount.
  reactStrictMode: false,
};
export default nextConfig;
