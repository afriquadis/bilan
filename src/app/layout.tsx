import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { HeartIcon } from "@heroicons/react/24/outline";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Bilan Express - Diagnostic de Santé Intelligent",
  description: "Réalisez un bilan de santé complet et personnalisé basé sur vos symptômes avec l'intelligence artificielle.",
  keywords: ["diagnostic", "santé", "symptômes", "AFRIQUADIS", "bilan", "médical"],
  authors: [{ name: "AFRIQUADIS" }],
  category: "Health & Medical",
  themeColor: "#0ea5e9",
  icons: {
    icon: "/afriquadis-logo.png",
    shortcut: "/afriquadis-logo.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  userScalable: false,
  themeColor: "#0ea5e9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0ea5e9" />
      </head>
      <body className={`${inter.className} bg-gradient-to-br from-neutral-50 to-neutral-100 min-h-screen font-sans antialiased`}>
        {/* Navigation Simple */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <HeartIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                  AFRIQUADIS
                </span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Accueil
                </Link>
                <Link href="/diagnostic" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Diagnostic
                </Link>
                <Link href="/catalogue" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Catalogue
                </Link>
                <Link href="/consultation" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Consultation
                </Link>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                  Connexion
                </button>
                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                  Inscription
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Contenu Principal */}
        <div className="min-h-screen pt-16">
          {children}
        </div>

        {/* Footer Simple */}
        <footer className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <Link href="/" className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <HeartIcon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
                    AFRIQUADIS
                  </span>
                </Link>
                <p className="text-gray-300 mb-4">
                  Votre partenaire de confiance pour un diagnostic de santé intelligent et personnalisé.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Services</h3>
                <ul className="space-y-2">
                  <li><Link href="/diagnostic" className="text-gray-300 hover:text-orange-400 transition-colors">Diagnostic IA</Link></li>
                  <li><Link href="/consultation" className="text-gray-300 hover:text-orange-400 transition-colors">Consultations</Link></li>
                  <li><Link href="/catalogue" className="text-gray-300 hover:text-orange-400 transition-colors">Produits Santé</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Support</h3>
                <ul className="space-y-2">
                  <li><Link href="/contact" className="text-gray-300 hover:text-orange-400 transition-colors">Contact</Link></li>
                  <li><Link href="/help" className="text-gray-300 hover:text-orange-400 transition-colors">Aide</Link></li>
                  <li><Link href="/faq" className="text-gray-300 hover:text-orange-400 transition-colors">FAQ</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center">
              <p className="text-gray-400">
                © {new Date().getFullYear()} AFRIQUADIS. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}