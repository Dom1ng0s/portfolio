import type { Preview, Decorator } from "@storybook/nextjs-vite";
import { useEffect } from "react";
import "../src/styles/globals.css";
import { LangThemeProvider } from "../src/components/lang-theme-provider";

/* Os componentes leem tema e idioma do provider do site, então toda story roda
   dentro dele. O seletor de tema e o de idioma ficam na toolbar do Storybook e
   escrevem nos mesmos atributos do <html> que o site usa. */
function SiteFrame({
  theme,
  lang,
  children,
}: {
  theme: string;
  lang: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "en" ? "en" : "pt-BR");
  }, [theme, lang]);

  return (
    <LangThemeProvider>
      <div
        style={{ background: "var(--bg)", color: "var(--text)", padding: 24 }}
      >
        {children}
      </div>
    </LangThemeProvider>
  );
}

const withSite: Decorator = (Story, context) => {
  const { theme, lang } = context.globals as { theme: string; lang: string };
  return (
    <SiteFrame theme={theme} lang={lang}>
      <Story />
    </SiteFrame>
  );
};

const preview: Preview = {
  decorators: [withSite],
  globalTypes: {
    theme: {
      description: "Tema do site",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Claro" },
          { value: "dark", title: "Escuro" },
        ],
        dynamicTitle: true,
      },
    },
    lang: {
      description: "Idioma",
      defaultValue: "pt",
      toolbar: {
        icon: "globe",
        items: [
          { value: "pt", title: "Português" },
          { value: "en", title: "English" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
  },
};

export default preview;
