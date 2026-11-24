"use client";

import { useEffect } from "react";
import { useLangTheme } from "./lang-theme-provider";

export type MetaStrings = {
  title: string;
  desc: string;
  ogdesc: string;
  ogtitle?: string;
};

function setMeta(selector: string, value?: string) {
  if (!value) return;
  document.querySelector(selector)?.setAttribute("content", value);
}

/* Título e metadados acompanham o idioma, senão quem compartilha a versão em
   inglês manda um preview em português. No HTML original isso vinha de
   atributos data-*-pt / data-*-en no <html>; aqui vem por props da página. */
export function PageMeta({ pt, en }: { pt: MetaStrings; en: MetaStrings }) {
  const { lang } = useLangTheme();

  useEffect(() => {
    const m = lang === "en" ? en : pt;
    document.title = m.title;
    setMeta('meta[property="og:title"]', m.ogtitle ?? m.title);
    setMeta('meta[name="description"]', m.desc);
    setMeta('meta[property="og:description"]', m.ogdesc);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "pt_BR");
  }, [lang, pt, en]);

  return null;
}
