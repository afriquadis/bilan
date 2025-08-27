'use client';

import { useEffect } from 'react';

interface SimpleKeyboardNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  onGoTo?: (index: number) => void;
  totalSlides?: number;
  enabled?: boolean;
}

export default function SimpleKeyboardNavigation({
  onPrevious,
  onNext,
  onGoTo,
  totalSlides = 0,
  enabled = true
}: SimpleKeyboardNavigationProps) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          onPrevious();
          break;
        case 'ArrowRight':
          event.preventDefault();
          onNext();
          break;
        case 'Home':
          event.preventDefault();
          if (onGoTo) onGoTo(0);
          break;
        case 'End':
          event.preventDefault();
          if (onGoTo && totalSlides > 0) onGoTo(totalSlides - 1);
          break;
        default:
          // Check for number keys (1-9) to jump to specific slide
          const num = parseInt(event.key);
          if (!isNaN(num) && num > 0 && num <= totalSlides && onGoTo) {
            event.preventDefault();
            onGoTo(num - 1);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onPrevious, onNext, onGoTo, totalSlides, enabled]);

  // Ce composant ne rend rien visuellement, il gère juste la navigation clavier
  return null;
}
