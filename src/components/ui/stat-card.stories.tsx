import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StatCard } from "./stat-card";

const meta: Meta<typeof StatCard> = {
  title: "UI/StatCard",
  component: StatCard,
  args: { label: "Praças coletadas", value: "33" },
};
export default meta;

type Story = StoryObj<typeof StatCard>;

export const Simple: Story = {};

export const WithHint: Story = {
  args: { hint: "Gado-Scraper, por dia" },
};

export const WithDelta: Story = {
  args: {
    label: "Rodando sem falha",
    value: "6 meses",
    delta: { value: "0 intervenções", direction: "up", good: true },
  },
};

/** A direção nunca é só cor: vem com ícone e com o sinal no texto. */
export const DeltaDown: Story = {
  args: {
    label: "Tempo de leitura por semana",
    value: "12 min",
    delta: { value: "40 min", direction: "down", good: true },
  },
};
