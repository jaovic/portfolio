import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Providers from "./providers";
import { themeScript } from "@/lib/theme";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = "João Victor Martins · Desenvolvedor Back-end · Pagamentos";
const description =
  "Desenvolvedor back-end desde 2022 em sistemas que movimentam dinheiro: transações PIX e TED, cobrança por boleto, checkout e carteira digital. Disponível para novas oportunidades.";

/**
 * Endereço público do site. Na Vercel vem do domínio de produção do projeto
 * (muda sozinho quando um domínio próprio for ligado). Pode ser sobrescrito
 * com NEXT_PUBLIC_SITE_URL.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "back-end",
    "desenvolvedor back-end",
    "Go",
    "PHP",
    "Laravel",
    "Node.js",
    "fintech",
    "pagamentos",
    "iGaming",
    "multi-tenant",
    "Kafka",
    "Redis",
    "AWS",
    "Belo Horizonte",
  ],
  authors: [{ name: "João Victor Martins", url: "https://github.com/jaovic" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "João Victor Martins",
    type: "profile",
    locale: "pt_BR",
  },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
