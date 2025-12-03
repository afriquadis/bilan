import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";
import Providers from "@/components/Providers";
import dynamic from 'next/dynamic';

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "AFRIQUADIS - Diagnostic de Santé Intelligent",
  description: "Plateforme de diagnostic médical révolutionnaire utilisant l'intelligence artificielle pour vous accompagner dans votre parcours de santé.",
  keywords: ["diagnostic", "santé", "IA", "médical", "symptômes", "AFRIQUADIS", "intelligence artificielle"],
  authors: [{ name: "AFRIQUADIS" }],
  category: "Health & Medical",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "AFRIQUADIS - Diagnostic de Santé Intelligent",
    description: "Plateforme de diagnostic médical révolutionnaire utilisant l'intelligence artificielle",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "AFRIQUADIS - Diagnostic de Santé Intelligent",
    description: "Plateforme de diagnostic médical révolutionnaire utilisant l'intelligence artificielle",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  userScalable: false,
  themeColor: "#0ea5e9",
};

// Dynamically import A11yAudit only in development
const A11yAudit = process.env.NODE_ENV === 'development'
  ? dynamic(() => import('@/components/A11yAudit'), { ssr: false })
  : () => null;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
        <Providers>
          <Layout>
            {children}
          </Layout>
        </Providers>
        <A11yAudit />
      </body>
    </html>
  );
}