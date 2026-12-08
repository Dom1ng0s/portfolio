import type { Metadata } from "next";
import { Treino } from "./treino";
import "./treino.css";

/* Rota escondida: nenhum link do site aponta pra cá e a busca não indexa. */
export const metadata: Metadata = {
  title: "Treino",
  description: "Plano de treino, segunda a sexta.",
  robots: { index: false, follow: false },
};

export default function TreinoPage() {
  return <Treino />;
}
