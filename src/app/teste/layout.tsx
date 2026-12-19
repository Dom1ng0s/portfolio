import type { Metadata } from "next";
import "./teste.css";

export const metadata: Metadata = {
  title: "Três caminhos para o hero · Davi Oliveira",
  description: "Simulações visuais para o hero do portfólio de Davi Oliveira.",
  robots: { index: false, follow: false },
};

export default function TesteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
