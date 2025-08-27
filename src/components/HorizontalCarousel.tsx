'use client';

import { useState, useRef, ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import KeyboardNavigation from './KeyboardNavigation';

interface CarouselSection {
  id: string;
  title: string;
  children: ReactNode;
}
