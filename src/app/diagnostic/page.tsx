'use client';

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

interface Symptom {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
}
