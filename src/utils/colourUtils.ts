import { HSL, PaletteColour, RGB } from '../types/palette';

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function normalizeHue(hue: number): number {
  if (!Number.isFinite(hue)) return 0;
  const mod = hue % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null;
}

export function normalizeHex(input: string): string | null {
  if (typeof input !== 'string') return null;
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

export function hexToRgb(hex: string): RGB {
  const normalized = normalizeHex(hex) ?? '#000000';
  const raw = normalized.slice(1);
  const r = clamp(parseInt(raw.slice(0, 2), 16), 0, 255);
  const g = clamp(parseInt(raw.slice(2, 4), 16), 0, 255);
  const b = clamp(parseInt(raw.slice(4, 6), 16), 0, 255);
  return { r, g, b };
}

export function rgbToHex(rgb: RGB): string {
  const r = Math.round(clamp(rgb.r, 0, 255));
  const g = Math.round(clamp(rgb.g, 0, 255));
  const b = Math.round(clamp(rgb.b, 0, 255));
  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl(rgb: RGB): HSL {
  const r = clamp(rgb.r, 0, 255) / 255;
  const g = clamp(rgb.g, 0, 255) / 255;
  const b = clamp(rgb.b, 0, 255) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / delta + (g < b ? 6 : 0)) * 60;
        break;
      case g:
        h = ((b - r) / delta + 2) * 60;
        break;
      case b:
        h = ((r - g) / delta + 4) * 60;
        break;
    }
  }

  return {
    h: Math.round(normalizeHue(h)),
    s: Math.round(clamp(s * 100, 0, 100)),
    l: Math.round(clamp(l * 100, 0, 100)),
  };
}

export function hslToRgb(hsl: HSL): RGB {
  const h = normalizeHue(hsl.h);
  const s = clamp(hsl.s, 0, 100) / 100;
  const l = clamp(hsl.l, 0, 100) / 100;

  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hueToRgb = (p: number, q: number, t: number): number => {
    let temp = t;
    if (temp < 0) temp += 1;
    if (temp > 1) temp -= 1;
    if (temp < 1 / 6) return p + (q - p) * 6 * temp;
    if (temp < 1 / 2) return q;
    if (temp < 2 / 3) return p + (q - p) * (2 / 3 - temp) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hNorm = h / 360;

  return {
    r: Math.round(clamp(hueToRgb(p, q, hNorm + 1 / 3) * 255, 0, 255)),
    g: Math.round(clamp(hueToRgb(p, q, hNorm) * 255, 0, 255)),
    b: Math.round(clamp(hueToRgb(p, q, hNorm - 1 / 3) * 255, 0, 255)),
  };
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function hexToHsl(hex: string): HSL {
  return rgbToHsl(hexToRgb(hex));
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${Math.round(clamp(rgb.r, 0, 255))}, ${Math.round(clamp(rgb.g, 0, 255))}, ${Math.round(clamp(rgb.b, 0, 255))})`;
}

export function formatHsl(hsl: HSL): string {
  return `hsl(${Math.round(normalizeHue(hsl.h))}, ${Math.round(clamp(hsl.s, 0, 100))}%, ${Math.round(clamp(hsl.l, 0, 100))}%)`;
}

export function generateColourId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `col-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createPaletteColour(hex: string, locked = false): PaletteColour {
  return {
    id: generateColourId(),
    hex: normalizeHex(hex) ?? '#7C3AED',
    locked,
  };
}

export function generateRandomHex(): string {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return rgbToHex({ r, g, b });
}

/**
 * Generates aesthetically cohesive yet diverse random colours for unlocked slots
 * while preserving any locked colours.
 */
export function generatePaletteColours(
  count: number,
  existing: PaletteColour[] = []
): PaletteColour[] {
  const safeCount = clamp(Math.round(count), 2, 6);
  const lockedExisting = existing.slice(0, safeCount);

  // Pick a random base hue or derive from first locked colour for pleasant coherence
  const firstLocked = lockedExisting.find((c) => c.locked);
  const baseHue = firstLocked
    ? hexToHsl(firstLocked.hex).h
    : Math.floor(Math.random() * 360);

  // Choose one of several balanced colour-generation strategies
  const strategy = Math.floor(Math.random() * 4);
  const hueStep =
    strategy === 0
      ? 28 + Math.random() * 18 // analogous sweep
      : strategy === 1
      ? 72 // pentadic / split spread
      : strategy === 2
      ? 137.5 // golden angle distribution
      : 45 + Math.random() * 60; // eclectic curated jump

  const result: PaletteColour[] = [];

  for (let i = 0; i < safeCount; i++) {
    const prev = lockedExisting[i];
    if (prev && prev.locked) {
      result.push(prev);
      continue;
    }

    const jitterHue = (Math.random() - 0.5) * 24;
    const h = normalizeHue(baseHue + i * hueStep + jitterHue);

    // Ensure rich contrast range across the palette (mix light, mid, and deep tones)
    const band = i % 3;
    const s =
      strategy === 3
        ? Math.round(35 + Math.random() * 55)
        : Math.round(48 + Math.random() * 40);

    let l: number;
    if (band === 0) {
      l = Math.round(18 + Math.random() * 22); // deep anchor
    } else if (band === 1) {
      l = Math.round(45 + Math.random() * 20); // vibrant mid
    } else {
      l = Math.round(68 + Math.random() * 22); // airy highlight
    }

    // Keep ID stable if replacing an existing slot so React transitions smoothly
    const hex = hslToHex({ h, s, l });
    result.push({
      id: prev ? prev.id : generateColourId(),
      hex,
      locked: false,
    });
  }

  return result;
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = clamp(weightB, 0, 1);
  return rgbToHex({
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
  });
}

export const DEFAULT_INITIAL_PALETTE: PaletteColour[] = [
  createPaletteColour('#181B26', false),
  createPaletteColour('#2B3147', false),
  createPaletteColour('#A78BFA', false),
  createPaletteColour('#60D5C5', false),
  createPaletteColour('#F4F5F7', false),
];
