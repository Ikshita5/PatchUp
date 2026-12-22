import type { LucideIcon } from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export type QuestionType = 'yesno' | 'choice' | 'text';

export interface AssessmentQuestion {
  id: string;
  label: string;
  type: QuestionType;
  options?: string[];
}

export interface RecoveryPlan {
  now: string[];
  next: string[];
  later: string[];
}

export interface Situation {
  id: string;
  categoryId: string;
  title: string;
  blurb: string;
  keywords: string[];
  /** When present, the situation can become dangerous or high-stakes without professional help. */
  urgentNote?: string;
  /** Verified official resources relevant to the situation. */
  officialSources?: { label: string; url: string }[];
  questions: AssessmentQuestion[];
  plan: RecoveryPlan;
}

export type SituationAnswers = Record<string, string>;
