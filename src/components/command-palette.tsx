"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
  IconLanguage,
  IconMail,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import { useLangTheme } from "./lang-theme-provider";

const OPEN_EVENT = "palette:open";

/** Abre a paleta de fora (o botão do header usa isto). */
export function openPalette() {
  document.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

const EMAIL = "odomingosdavi@gmail.com";

const PAGES = [
  { href: "/#projetos", pt: "Projetos", en: "Projects" },
  { href: "/#sobre", pt: "Sobre", en: "About" },
  { href: "/#contato", pt: "Contato", en: "Contact" },
];

const CASES = [
  { href: "/projetos/rastria/", label: "RastrIA" },
  { href: "/projetos/sistema-gado/", label: "Sistema-Gado" },
  { href: "/projetos/gado-scraper/", label: "Gado-Scraper" },
  { href: "/projetos/polymorph/", label: "PolyMorph" },
  { href: "/projetos/gupy-orchestrator/", label: "Gupy Orchestrator" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { lang, theme, toggleLang, toggleTheme } = useLangTheme();
  const t = <T,>(pt: T, en: T) => (lang === "en" ? en : pt);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    fn();
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(EMAIL).then(
      () =>
        toast.success(
          lang === "en" ? "Email address copied" : "E-mail copiado",
          { description: EMAIL },
        ),
      () =>
        toast.error(
          lang === "en"
            ? "Could not copy. The address is " + EMAIL
            : "Não deu para copiar. O endereço é " + EMAIL,
        ),
    );
  }, [lang]);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      className="palette"
      label={t("Paleta de comandos", "Command palette")}
    >
      <Command.Input
        placeholder={t("Buscar uma página ou ação…", "Search a page or action…")}
      />
      <Command.List>
        <Command.Empty>
          {t("Nada com esse nome.", "Nothing by that name.")}
        </Command.Empty>

        <Command.Group heading={t("Páginas", "Pages")}>
          {PAGES.map((p) => (
            <Command.Item
              key={p.href}
              value={`${p.pt} ${p.en}`}
              onSelect={() => run(() => router.push(p.href))}
            >
              <IconArrowRight aria-hidden="true" />
              {t(p.pt, p.en)}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={t("Estudos de caso", "Case studies")}>
          {CASES.map((c) => (
            <Command.Item
              key={c.href}
              value={c.label}
              onSelect={() => run(() => router.push(c.href))}
            >
              <IconArrowRight aria-hidden="true" />
              {c.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={t("Ações", "Actions")}>
          <Command.Item
            value={t("tema escuro claro", "theme dark light")}
            onSelect={() => run(toggleTheme)}
          >
            {theme === "dark" ? (
              <IconSun aria-hidden="true" />
            ) : (
              <IconMoon aria-hidden="true" />
            )}
            {theme === "dark"
              ? t("Mudar para o tema claro", "Switch to the light theme")
              : t("Mudar para o tema escuro", "Switch to the dark theme")}
          </Command.Item>

          <Command.Item
            value={t("idioma inglês português", "language english portuguese")}
            onSelect={() => run(toggleLang)}
          >
            <IconLanguage aria-hidden="true" />
            {t("Ler em inglês", "Ler em português")}
          </Command.Item>

          <Command.Item
            value={t("copiar email", "copy email")}
            onSelect={() => run(copyEmail)}
          >
            <IconMail aria-hidden="true" />
            {t("Copiar meu e-mail", "Copy my email address")}
          </Command.Item>

          <Command.Item
            value={t("currículo pdf", "résumé pdf")}
            onSelect={() =>
              run(() =>
                window.open(
                  "/assets/davi-oliveira-curriculo.pdf",
                  "_blank",
                  "noopener",
                ),
              )
            }
          >
            <IconFileText aria-hidden="true" />
            {t("Abrir o currículo (PDF)", "Open the résumé (PDF)")}
          </Command.Item>

          <Command.Item
            value="github"
            onSelect={() =>
              run(() =>
                window.open("https://github.com/Dom1ng0s", "_blank", "noopener"),
              )
            }
          >
            <IconBrandGithub aria-hidden="true" />
            GitHub
          </Command.Item>

          <Command.Item
            value="linkedin"
            onSelect={() =>
              run(() =>
                window.open(
                  "https://www.linkedin.com/in/davidomingosdeoliveira/",
                  "_blank",
                  "noopener",
                ),
              )
            }
          >
            <IconBrandLinkedin aria-hidden="true" />
            LinkedIn
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
