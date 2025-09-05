import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Financial Hub - Rastreamento, Câmbio e Mercados",
  description: "Plataforma completa para rastreamento de encomendas, conversão de moedas e acompanhamento de mercados financeiros e criptomoedas.",
  keywords: ["rastreamento", "câmbio", "bolsa", "criptomoedas", "financeiro", "conversor", "mercados"],
  authors: [{ name: "Financial Hub Team" }],
  openGraph: {
    title: "Financial Hub - Plataforma Financeira Completa",
    description: "Rastreamento de encomendas, conversão de moedas e acompanhamento de mercados em um só lugar",
    url: "https://financialhub.dev",
    siteName: "Financial Hub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Hub - Plataforma Financeira Completa",
    description: "Rastreamento de encomendas, conversão de moedas e acompanhamento de mercados em um só lugar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
