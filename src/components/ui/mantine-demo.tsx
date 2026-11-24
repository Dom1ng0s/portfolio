"use client";

import {
  Badge,
  Button as MantineButton,
  Group,
  MantineProvider,
  Slider,
  Stack,
  Switch,
  createTheme,
} from "@mantine/core";
import { useLangTheme } from "@/components/lang-theme-provider";

/* O Mantine traz o próprio sistema de estilo (CSS Modules + variáveis
   --mantine-*), independente do Tailwind. Ele não herda os tokens do site, por
   isso o tema abaixo repassa a cor e as fontes na mão; sem isso o bloco do
   Mantine ficaria com a cara padrão dele no meio do site.
   O CSS do Mantine é importado em src/app/ui/layout.tsx, só nessa rota, para
   não entrar no bundle das páginas do portfólio. */
const theme = createTheme({
  fontFamily: "var(--sans)",
  headings: { fontFamily: "var(--serif)" },
  defaultRadius: 6,
});

export function MantineDemo() {
  const { theme: siteTheme } = useLangTheme();

  return (
    <MantineProvider
      theme={theme}
      forceColorScheme={siteTheme}
      cssVariablesSelector=":root"
    >
      <Stack gap="md">
        <Group gap="sm">
          <MantineButton size="sm">Botão</MantineButton>
          <MantineButton size="sm" variant="default">
            Secundário
          </MantineButton>
          <Badge variant="light">120+ componentes</Badge>
        </Group>
        <Switch label="Um switch do Mantine" />
        <Slider defaultValue={40} label={null} />
      </Stack>
    </MantineProvider>
  );
}
