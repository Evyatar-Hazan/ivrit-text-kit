export interface CleanHebrewOptions {
  niqqud?: boolean;
  cantillation?: boolean;
  bidiControls?: boolean;
}
export function cleanHebrew(text: string, options?: CleanHebrewOptions): string;
