import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // O site usa <img> de propósito. O srcset escrito à mão (-700/-520 em
      // WebP) é mais preciso que o que o next/image geraria, e no export
      // estático não há otimizador para o next/image usar.
      "@next/next/no-img-element": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Saídas de build: bundle minificado não se linta.
    "storybook-static/**",
    "node_modules/**",
  ]),
]);

export default eslintConfig;
