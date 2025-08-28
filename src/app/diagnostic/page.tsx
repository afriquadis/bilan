'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateDiagnosticPDF } from '@/utils/pdfGenerator';
import { saveBilan, Bilan } from '@/utils/bilanManager';

import {
  DocumentArrowDownIcon,
  BookmarkIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  UserIcon,
  CalendarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  CpuChipIcon,
  EyeIcon,
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
