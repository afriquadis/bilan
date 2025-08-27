'use client';

import { useState, ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import SimpleKeyboardNavigation from './SimpleKeyboardNavigation';

interface CarouselSection {
  id: string;
  title: string;
  children: ReactNode;
}

interface SimpleCarouselProps {
  sections: CarouselSection[];
  className?: string;
}

export default function SimpleCarousel({
  sections,
  className = ''
}: SimpleCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0]?.clientX || null);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0]?.clientX || null);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      previousSlide();
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % sections.length;
    setCurrentIndex(nextIndex);
  };

  const previousSlide = () => {
    const prevIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
  };

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Keyboard Navigation */}
      <SimpleKeyboardNavigation
        onPrevious={previousSlide}
        onNext={nextSlide}
        onGoTo={goToSlide}
        totalSlides={sections.length}
        enabled={true}
      />
      
      {/* Carousel Container */}
      <div
        className="flex transition-transform duration-300 ease-in-out h-full"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="w-full flex-shrink-0"
            style={{ minWidth: '100%' }}
          >
            {section.children}
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {sections.length > 1 && (
        <>
          <button
            onClick={previousSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 text-secondary-600 hover:text-primary-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 border border-gray-200"
            aria-label="Section precedente"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 text-secondary-600 hover:text-primary-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 border border-gray-200"
            aria-label="Section suivante"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Indicators */}
      {sections.length > 1 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex space-x-3">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-primary-500 scale-125 shadow-lg'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Aller a la section ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Section Title Overlay */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-secondary-800">
            {sections[currentIndex]?.title || 'Section'}
          </h3>
          <span className="text-sm text-neutral-500">
            {currentIndex + 1} / {sections.length}
          </span>
        </div>
      </div>
    </div>
  );
}
