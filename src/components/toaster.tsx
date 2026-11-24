"use client";

import { Toaster as Sonner } from "sonner";
import { useLangTheme } from "./lang-theme-provider";

/* O Sonner herda as cores do site pelos tokens em --normal-*, então o toast
   acompanha a troca de tema sem uma segunda paleta. */
export function Toaster() {
  const { theme } = useLangTheme();

  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      closeButton
      toastOptions={{
        style: {
          background: "var(--surface)",
          color: "var(--text)",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius)",
          fontFamily: "var(--sans)",
        },
      }}
    />
  );
}
