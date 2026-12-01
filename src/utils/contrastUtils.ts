import { ContrastResult } from '../types/palette';
import { hexToRgb } from './colourUtils';

/**
 * Computes WCAG 2.1 relative luminance for a HEX colour (0 to 1).
 */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);

  const linearize = (channel: number): number => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };

  const rLin = linearize(r);
  const gLin = linearize(g);
  const bLin = linearize(b);

  return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
}

/**
 * Computes WCAG contrast ratio between two HEX colours (1 to 21).
 */
export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateContrast(foregroundHex: string, backgroundHex: string): ContrastResult {
  const ratio = getContrastRatio(foregroundHex, backgroundHex);
  const rounded = Math.round(ratio * 100) / 100;

  return {
    ratio,
    formattedRatio: `${rounded.toFixed(2)}:1`,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
    aaaLarge: ratio >= 4.5,
  };
}

/**
 * Picks the highest-contrast text colour (#101114 or #F4F5F7) for a given background swatch.
 */
export function getReadableTextColour(backgroundHex: string): '#101114' | '#F4F5F7' {
  const darkInk = '#101114';
  const lightInk = '#F4F5F7';
  const darkRatio = getContrastRatio(darkInk, backgroundHex);
  const lightRatio = getContrastRatio(lightInk, backgroundHex);
  return lightRatio >= darkRatio ? lightInk : darkInk;
}

export interface AccessiblePairSuggestion {
  foreground: string;
  background: string;
  result: ContrastResult;
}

export function findAccessiblePalettePairs(hexes: string[]): AccessiblePairSuggestion[] {
  const unique = Array.from(new Set(hexes));
  const pairs: AccessiblePairSuggestion[] = [];

  for (let i = 0; i < unique.length; i++) {
    for (let j = 0; j < unique.length; j++) {
      if (i === j) continue;
      const fg = unique[i];
      const bg = unique[j];
      const result = evaluateContrast(fg, bg);
      if (result.aaLarge) {
        pairs.push({ foreground: fg, background: bg, result });
      }
    }
  }

  return pairs.sort((a, b) => b.result.ratio - a.result.ratio).slice(0, 8);
}
