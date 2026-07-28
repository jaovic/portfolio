import "./globals.css";
import type { Metadata } from "next";
import Providers from "./providers";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL("https://jaovic.dev"),
  title: "João Vitor — Back-end Engineer",
  description:
    "Desenvolvedor back-end especializado em sistemas de alta escala e criticidade: pagamentos, plataformas financeiras e arquiteturas multi-tenant.",
  keywords: [
    "back-end",
    "Go",
    "PHP",
    "Laravel",
    "iGaming",
    "pagamentos",
    "high scale",
    "multi-tenant",
    "Kafka",
    "AWS",
  ],
  authors: [{ name: "João Vitor", url: "https://github.com/jaovic" }],
  openGraph: {
    title: "João Vitor — Back-end Engineer",
    description:
      "Back-end de sistemas de alta escala: pagamentos, plataformas financeiras e arquiteturas multi-tenant.",
    url: "https://jaovic.dev",
    siteName: "João Vitor",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "João Vitor — Back-end Engineer",
    description:
      "Back-end de sistemas de alta escala: pagamentos, plataformas financeiras e arquiteturas multi-tenant.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
