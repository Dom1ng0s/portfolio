import Link from "next/link";
import { PageMeta } from "@/components/page-meta";

/* No export estático isto vira out/404.html, que é exatamente o arquivo que o
   GitHub Pages serve em qualquer endereço inexistente. */

const META = {
  pt: {
    title: "Página não encontrada · Davi Oliveira",
    desc: "O endereço pode estar com erro de digitação, ou era de um projeto que saiu do site.",
    ogdesc: "Página não encontrada.",
  },
  en: {
    title: "Page not found · Davi Oliveira",
    desc: "The address may have a typo, or it belonged to a project that left the site.",
    ogdesc: "Page not found.",
  },
};

export default function NotFound() {
  return (
    <>
      <PageMeta pt={META.pt} en={META.en} />
      <section className="hero">
        <div className="container">
          <p className="eyebrow">404</p>
          <h1>
            <span lang="pt">Esta página não existe.</span>
            <span lang="en">This page doesn’t exist.</span>
          </h1>
          <p className="lede">
            <span lang="pt">
              O endereço pode estar com erro de digitação, ou era de um projeto
              que saiu do site.
            </span>
            <span lang="en">
              The address may have a typo, or it belonged to a project that left
              the site.
            </span>
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/#projetos">
              <span lang="pt">Ver os projetos</span>
              <span lang="en">See the projects</span>
            </Link>
            <Link className="btn" href="/">
              <span lang="pt">Ir para o início</span>
              <span lang="en">Go to the home page</span>
            </Link>
          </div>
          <div className="minor-links">
            <Link href="/projetos/rastria/">RastrIA</Link>
            <Link href="/projetos/sistema-gado/">Sistema-Gado</Link>
            <Link href="/projetos/gado-scraper/">Gado-Scraper</Link>
            <Link href="/projetos/polymorph/">PolyMorph</Link>
            <Link href="/projetos/gupy-orchestrator/">Gupy Orchestrator</Link>
          </div>
        </div>
      </section>
    </>
  );
}
