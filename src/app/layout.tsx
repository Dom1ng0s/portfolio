import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@/styles/globals.css";
import { LangThemeProvider } from "@/components/lang-theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandPalette } from "@/components/command-palette";
import { Toaster } from "@/components/toaster";

const SITE = "https://davioliveira.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Davi Oliveira · Fullstack Developer",
  description:
    "Desenvolvedor fullstack, estudante de Computação na UFAL e desenvolvedor web no GEDO. Automação e IA como diferencial. Disponível para estágio.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Davi Oliveira · Fullstack Developer",
    description: "Sistemas web de ponta a ponta para problemas reais. Disponível para estágio em TI.",
    url: "/",
    images: [{ url: `${SITE}/assets/img/og.png`, width: 1200, height: 630, alt: "Davi Domingos de Oliveira, Fullstack Developer" }],
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: "/hexagon-letter-d.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#011936",
};

/* O estado inicial de tema e idioma é aplicado antes da primeira pintura.
   Sem isso a página pisca no tema errado enquanto o React hidrata. É o mesmo
   script que estava no <head> do HTML original. */
const BOOTSTRAP = `(function(){var r=document.documentElement,l,t;try{l=localStorage.getItem('lang');t=localStorage.getItem('theme')}catch(e){}
if(!l)l=(navigator.language||'pt').slice(0,2)==='pt'?'pt':'en';r.setAttribute('data-lang',l);r.lang=l==='en'?'en':'pt-BR';if(t)r.setAttribute('data-theme',t)})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-lang="pt" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOTSTRAP }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        {/* O aviso do lint é sobre o Pages Router (fonte que carrega só numa
            página). Aqui o link está no layout raiz, então vale para o site
            inteiro, e é o mesmo <link> do HTML original — trocar por
            next/font mudaria o nome da família que o site.css referencia. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:wght@500;600&display=swap"
        />
      </head>
      <body>
        <LangThemeProvider>
          <a className="skip-link" href="#main">
            <span lang="pt">Pular para o conteúdo</span>
            <span lang="en">Skip to content</span>
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <CommandPalette />
          <Toaster />
        </LangThemeProvider>
        <Script
          id="cf-beacon"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "6d72d795a2404662a071fd8514574c62"}'
        />
      </body>
    </html>
  );
}
