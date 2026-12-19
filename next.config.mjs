/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // O CSS é pequeno: embutido no HTML, evita uma requisição que bloqueia a exibição.
    inlineCss: true,
  },
};

export default nextConfig;
