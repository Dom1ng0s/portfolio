import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/* /treino, /teste e /ui são páginas de trabalho com noindex e ficam de fora. */
const PATHS = ["/", "/projetos/radar-de-vagas/", "/projetos/rastria/", "/projetos/sistema-gado/", "/projetos/gado-scraper/", "/projetos/vitrineic/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `https://davioliveira.is-a.dev${path}` }));
}
