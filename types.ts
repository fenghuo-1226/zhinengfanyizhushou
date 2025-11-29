export enum TranslationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface Term {
  original: string;
  translation: string;
  definition: string;
}

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  terms: Term[];
  contextNote: string;
  timestamp: number;
  mode?: PromptMode; // Add mode to track what kind of generation this was
}

export interface HistoryItem extends TranslationResult {
  id: string;
}

export interface ProcessingError {
  message: string;
}

export interface AppSettings {
  siliconFlowToken: string;
}

export type PromptMode = 'translation' | 'note' | 'meeting' | 'polish';

export const PROMPT_MODES: { id: PromptMode; label: string; icon: string }[] = [
  { id: 'translation', label: '哲学深译', icon: 'Book' },
  { id: 'note', label: '学术笔记', icon: 'Notebook' },
  { id: 'meeting', label: '会议纪要', icon: 'Users' },
  { id: 'polish', label: '灵感润色', icon: 'Sparkles' },
];