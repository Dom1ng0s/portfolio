import type { Metadata } from "next";
/* O CSS do Mantine é importado só aqui: no App Router o CSS é separado por
   segmento de rota, então as páginas do portfólio não carregam nada disto. */
import "@mantine/core/styles.css";

export const metadata: Metadata = {
  title: "Componentes · Davi Oliveira",
  description:
    "Página de trabalho: as bibliotecas de interface instaladas no projeto, cada uma com um componente rodando.",
  // Página interna: não deve concorrer com o portfólio na busca.
  robots: { index: false, follow: false },
};

export default function UiLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
