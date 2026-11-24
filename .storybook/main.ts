import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: { name: "@storybook/nextjs-vite", options: {} },
  // As stories usam as imagens e o SVG do site pelos mesmos caminhos da página.
  staticDirs: ["../public"],
};

export default config;
