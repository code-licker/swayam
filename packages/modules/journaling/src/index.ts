import type { SyncMetadata } from '@swayam/core';

export type JournalStarRating = 1 | 2 | 3 | 4 | 5;
export type JournalExtractionEngine = 'paddleocr-onnx' | 'tesseract' | 'llama-vlm' | 'manual';

export interface JournalEntryRecord extends SyncMetadata {
  entryDate: string;
  starRating: JournalStarRating | null;
  reflectionText: string;
  stampNotes: string[];
  triviaQuestion: string | null;
  triviaAnswer: string | null;
  photoRelPath: string | null;
  extractionEngine: JournalExtractionEngine;
  rawOcrText: string | null;
}

export const JOURNALING_MODULE_ID = 'journaling' as const;
export const JOURNALING_TABLE_PREFIX = 'jrn_' as const;
