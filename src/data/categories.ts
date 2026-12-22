import {
  Plane,
  FileSearch,
  Laptop,
  Wallet,
  GraduationCap,
  Home,
  HeartPulse,
  Users,
  CloudLightning,
  type LucideIcon,
} from 'lucide-react';
import type { Category } from '@/types';

export interface CategoryWithMeta extends Category {}

export const DISASTER_CATEGORY_ID = 'disasters';

export const categories: Category[] = [
  {
    id: 'travel',
    name: 'Travel emergencies',
    description: 'Things going wrong while you are far from home.',
    icon: Plane as LucideIcon,
    accent: 'indigo',
  },
  {
    id: 'belongings',
    name: 'Lost belongings and documents',
    description: 'Wallets, phones, bags and important papers gone missing.',
    icon: FileSearch as LucideIcon,
    accent: 'amber',
  },
  {
    id: 'digital',
    name: 'Digital emergencies',
    description: 'Accounts, devices and files under attack or out of reach.',
    icon: Laptop as LucideIcon,
    accent: 'teal',
  },
  {
    id: 'money',
    name: 'Financial problems',
    description: 'Bills, rent, jobs and money that ran out too soon.',
    icon: Wallet as LucideIcon,
    accent: 'violet',
  },
  {
    id: 'work-study',
    name: 'Academic and work crises',
    description: 'Exams, deadlines, conflicts and things going wrong at school or work.',
    icon: GraduationCap as LucideIcon,
    accent: 'lavender',
  },
  {
    id: 'home',
    name: 'Home emergencies',
    description: 'Water, power, locks and heat - when home stops cooperating.',
    icon: Home as LucideIcon,
    accent: 'indigo',
  },
  {
    id: 'health',
    name: 'Health and wellbeing',
    description: 'Body and mind needing a gentler, steadier plan.',
    icon: HeartPulse as LucideIcon,
    accent: 'teal',
  },
  {
    id: 'personal',
    name: 'Personal and family emergencies',
    description: 'The people you love, and the relationships that hold you up.',
    icon: Users as LucideIcon,
    accent: 'violet',
  },
  {
    id: 'disasters',
    name: 'Natural Disasters & Public Safety',
    description: 'Fires, floods, storms and other threats where safety comes first.',
    icon: CloudLightning as LucideIcon,
    accent: 'coral',
  },
];

export function getCategory(categoryId: string): Category {
  return categories.find((c) => c.id === categoryId) ?? categories[0];
}
