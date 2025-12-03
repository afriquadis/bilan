'use client';

import React from 'react';
import Header from '@/components/Header';
// Footer replaced by a floating panel button
import dynamic from 'next/dynamic';
const FooterPanel = dynamic(() => import('@/components/FooterPanel'), { ssr: false });
import ModernBottomNavigation from '@/components/ModernBottomNavigation';
import ModernFooter from '@/components/ModernFooter';
import { NotificationProvider } from '@/components/NotificationSystem';
import { ToastProvider } from '@/components/Toast';
import { ErrorBoundary } from '@/components/ErrorHandling';
import ChunkErrorBoundary from '@/components/ChunkErrorBoundary';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider } from '@/hooks/useLanguage';
import { AuthProvider } from '@/hooks/useAuth';
import { ModeProvider } from '@/hooks/useMode';
import PerformanceToggle from './PerformanceToggle';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <ChunkErrorBoundary>
      <ModeProvider>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <NotificationProvider>
                <ToastProvider>
                  <ErrorBoundary>
                  <div className="min-h-screen app-surface-bg transition-colors duration-300">
                    {/* Lien d'évitement pour l'accessibilité */}
                    <a href="#main-content" className="skip-link">Passer au contenu principal</a>
                    <Header />
                    
                    {/* Contenu principal avec padding pour le header fixe */}
                    <main id="main-content" className="pt-16 lg:pt-20 page-transition pb-20 md:pb-0" role="main">
                      {children}
                    </main>
                    
                    {/* Modern footer */}
                    <ModernFooter />
                    {/* Optional floating quick info button */}
                    <FooterPanel />

                    {/* Bottom navigation - visible on all pages/sizes */}
                    <ModernBottomNavigation />
                    
                    {/* Bouton de performance (développement uniquement) */}
                    <PerformanceToggle />
                  </div>
                  </ErrorBoundary>
                </ToastProvider>
              </NotificationProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </ModeProvider>
    </ChunkErrorBoundary>
  );
};

export default Layout;
