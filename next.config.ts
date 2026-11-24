import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only: `next build` writes `out/`.
  output: "export",

  // Mantém as URLs atuais: /projetos/<nome>/ com barra no fim, do jeito que
  // já estão indexadas e linkadas entre os estudos de caso.
  trailingSlash: true,

  // O Pages não tem otimizador de imagem. O srcset escrito à mão
  // (-700/-520 em WebP) continua fazendo esse trabalho.
  images: { unoptimized: true },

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
