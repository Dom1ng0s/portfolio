"use client";

import Link from "next/link";
import { IconMoon, IconSun, IconCommand } from "@tabler/icons-react";
import { LABELS, useLangTheme } from "./lang-theme-provider";
import { openPalette } from "./command-palette";

export function SiteHeader() {
  const { lang, theme, toggleLang, toggleTheme } = useLangTheme();
  const langLabel = LABELS.lang[lang];

  return (
    <header className="site-header">
      <div className="container">
        <Link className="brand" href="/" aria-label="Davi Oliveira, início">
          {/* next/image não entra aqui: é um SVG de 32px, sem nada a otimizar. */}
          <img src="/hexagon-letter-d.svg" alt="" width={32} height={32} />
          <span>Davi Oliveira</span>
        </Link>

        <nav className="nav" aria-label="Principal">
          <Link href="/#projetos">
            <span lang="pt">Projetos</span>
            <span lang="en">Projects</span>
          </Link>
          <Link href="/#sobre">
            <span lang="pt">Sobre</span>
            <span lang="en">About</span>
          </Link>
          <Link href="/#contato">
            <span lang="pt">Contato</span>
            <span lang="en">Contact</span>
          </Link>
        </nav>

        <div className="controls">
          <button
            className="icon-btn"
            type="button"
            onClick={openPalette}
            aria-label={
              lang === "en"
                ? "Open the command palette, Ctrl or Command K"
                : "Abrir a paleta de comandos, Ctrl ou Command K"
            }
          >
            <IconCommand aria-hidden="true" />
          </button>

          <button
            className="icon-btn"
            type="button"
            onClick={toggleLang}
            aria-label={langLabel.label}
          >
            {langLabel.text}
          </button>

          {/* Os dois ícones ficam no DOM e o CSS escolhe pelo data-theme.
             Renderizar só um faria o ícone errado aparecer no primeiro frame,
             antes de o React hidratar e saber o tema. */}
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={LABELS.theme[lang][theme]}
          >
            <IconMoon className="theme-light-icon" aria-hidden="true" />
            <IconSun className="theme-dark-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
