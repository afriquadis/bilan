'use client';

import { ReactNode } from 'react';
import SimpleCarousel from './SimpleCarousel';

interface CarouselWrapperProps {
  children: ReactNode;
  className?: string;
  height?: string;
}

export default function CarouselWrapper({ 
  children, 
  className = '',
  height = 'min-h-screen'
}: CarouselWrapperProps) {
  // Extraire les sections enfants et les transformer en format carrousel
  const sections = Array.isArray(children) ? children : [children];
  
  const carouselSections = sections.map((section, index) => {
    // Extraire le titre de la section si possible
    let title = `Section ${index + 1}`;
    
    // Essayer de trouver un titre dans les props ou le contenu
    if (section && typeof section === 'object' && 'props' in section) {
      const props = section.props as any;
      if (props.title) {
        title = props.title;
      } else if (props.children) {
        // Chercher un titre dans les enfants
        const findTitle = (children: any): string | null => {
          if (typeof children === 'string') {
            return children.length > 0 ? children : null;
          }
          if (Array.isArray(children)) {
            for (const child of children) {
              const found = findTitle(child);
              if (found) return found;
            }
          }
          if (children && typeof children === 'object' && children.props) {
            return findTitle(children.props.children);
          }
          return null;
        };
        
        const foundTitle = findTitle(props.children);
        if (foundTitle && foundTitle.length < 50) {
          title = foundTitle;
        }
      }
    }
    
    return {
      id: `section-${index}`,
      title,
      children: section
    };
  });

  return (
    <div className={`w-full ${height} ${className}`}>
      <SimpleCarousel 
        sections={carouselSections}
        className=""
      />
    </div>
  );
}

// Composants de section spécialisés pour le carrousel
export function CarouselSection({ 
  children, 
  title, 
  className = '' 
}: { 
  children: ReactNode; 
  title: string; 
  className?: string; 
}) {
  return (
    <div className={`w-full h-full ${className}`}>
      {children}
    </div>
  );
}
