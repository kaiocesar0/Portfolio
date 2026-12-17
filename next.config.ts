import type { NextConfig } from "next";

// cacheComponents fica desligado: o layout lê o cookie `universo` no servidor
// para a página chegar no tema certo, o que torna a rota dinâmica.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
