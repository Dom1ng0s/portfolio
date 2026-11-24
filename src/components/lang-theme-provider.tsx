"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "pt" | "en";
export type Theme = "light" | "dark";

/* Os rótulos vinham do assets/js/main.js, iguais.
   O nome diz para onde o botão leva, não onde você está: é a única pista de
   estado que quem não enxerga a tela recebe. */
export const LABELS = {
  lang: {
    pt: { text: "EN", label: "EN — switch to English" },
    en: { text: "PT", label: "PT — mudar para português" },
  },
  theme: {
    pt: {
      light: "Mudar para o tema escuro",
      dark: "Mudar para o tema claro",
    },
    en: {
      light: "Switch to the dark theme",
      dark: "Switch to the light theme",
    },
  },
} as const;

type Ctx = {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
};

const LangThemeContext = createContext<Ctx | null>(null);

export function useLangTheme() {
  const ctx = useContext(LangThemeContext);
  if (!ctx) throw new Error("useLangTheme precisa estar dentro do provider");
  return ctx;
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado, armazenamento bloqueado: segue sem salvar */
  }
}

export function LangThemeProvider({ children }: { children: React.ReactNode }) {
  // O servidor renderiza sempre em PT/claro; o script inline do <head> já
  // corrigiu o DOM antes da hidratação, e o efeito abaixo alinha o React.
  const [lang, setLangState] = useState<Lang>("pt");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const l: Lang = root.getAttribute("data-lang") === "en" ? "en" : "pt";
    const attr = root.getAttribute("data-theme");
    const t: Theme =
      attr === "dark" || attr === "light"
        ? attr
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    /* O setState aqui é de propósito, e só na montagem: o estado inicial
       verdadeiro está no DOM, escrito pelo script do <head> antes da primeira
       pintura, e o React precisa ser alinhado a ele. Ler isso durante o render
       daria divergência de hidratação, porque o servidor não tem como saber o
       tema salvo no navegador. */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(l);
    setThemeState(t);
    root.setAttribute("data-theme", t);
  }, []);

  const setLang = useCallback((l: Lang) => {
    const root = document.documentElement;
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "en" ? "en" : "pt-BR");
    store("lang", l);
    setLangState(l);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    document.documentElement.setAttribute("data-theme", t);
    store("theme", t);
    setThemeState(t);
  }, []);

  const toggleLang = useCallback(
    () => setLang(lang === "en" ? "pt" : "en"),
    [lang, setLang],
  );
  const toggleTheme = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme, setTheme],
  );

  /* Link marcado como aria-disabled continua sendo um <a href>: sem isto o
     clique navega. Era o mesmo listener global do main.js. */
  useEffect(() => {
    function block(e: MouseEvent) {
      const el = e.target as HTMLElement | null;
      if (el?.closest('[aria-disabled="true"]')) e.preventDefault();
    }
    document.addEventListener("click", block);
    return () => document.removeEventListener("click", block);
  }, []);

  return (
    <LangThemeContext.Provider
      value={{ lang, theme, setLang, setTheme, toggleLang, toggleTheme }}
    >
      {children}
    </LangThemeContext.Provider>
  );
}
