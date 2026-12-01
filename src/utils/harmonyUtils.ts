import { HarmonyType } from '../types/palette';
import { clamp, hexToHsl, hslToHex, normalizeHex, normalizeHue } from './colourUtils';

export interface HarmonyOption {
  id: HarmonyType;
  label: string;
  description: string;
  angles: string;
}

export const HARMONY_OPTIONS: HarmonyOption[] = [
  {
    id: 'complementary',
    label: 'Complementary',
    description: 'High-contrast pair situated directly opposite on the colour wheel.',
    angles: '0°, 180°',
  },
  {
    id: 'analogous',
    label: 'Analogous',
    description: 'Neighbouring hues around the base angle for cohesive, natural flow.',
    angles: '-30°, 0°, +30°',
  },
  {
    id: 'triadic',
    label: 'Triadic',
    description: 'Three evenly spaced hues offering vibrant visual balance.',
    angles: '0°, 120°, 240°',
  },
  {
    id: 'split-complementary',
    label: 'Split Complementary',
    description: 'Base hue paired with two colours adjacent to its complement.',
    angles: '0°, 150°, 210°',
  },
  {
    id: 'tetradic',
    label: 'Tetradic',
    description: 'Four hues arranged as two complementary pairs at 90° intervals.',
    angles: '0°, 90°, 180°, 270°',
  },
  {
    id: 'monochromatic',
    label: 'Monochromatic',
    description: 'Single hue explored across curated lightness and saturation steps.',
    angles: 'Same Hue · 5 Tones',
  },
];

export function rotateHue(hue: number, degrees: number): number {
  return normalizeHue(hue + degrees);
}

export function generateHarmony(baseHexInput: string, mode: HarmonyType): string[] {
  const baseHex = normalizeHex(baseHexInput) ?? '#7C3AED';
  const base = hexToHsl(baseHex);

  switch (mode) {
    case 'complementary': {
      return [
        baseHex,
        hslToHex({
          h: rotateHue(base.h, 180),
          s: base.s,
          l: base.l,
        }),
      ];
    }

    case 'analogous': {
      return [
        hslToHex({ h: rotateHue(base.h, -30), s: base.s, l: base.l }),
        baseHex,
        hslToHex({ h: rotateHue(base.h, 30), s: base.s, l: base.l }),
      ];
    }

    case 'triadic': {
      return [
        baseHex,
        hslToHex({ h: rotateHue(base.h, 120), s: base.s, l: base.l }),
        hslToHex({ h: rotateHue(base.h, 240), s: base.s, l: base.l }),
      ];
    }

    case 'split-complementary': {
      return [
        baseHex,
        hslToHex({ h: rotateHue(base.h, 150), s: base.s, l: base.l }),
        hslToHex({ h: rotateHue(base.h, 210), s: base.s, l: base.l }),
      ];
    }

    case 'tetradic': {
      return [
        baseHex,
        hslToHex({ h: rotateHue(base.h, 90), s: base.s, l: base.l }),
        hslToHex({ h: rotateHue(base.h, 180), s: base.s, l: base.l }),
        hslToHex({ h: rotateHue(base.h, 270), s: base.s, l: base.l }),
      ];
    }

    case 'monochromatic': {
      const sat = Math.max(base.s, 18);
      const steps: Array<{ sDelta: number; l: number }> = [
        { sDelta: -10, l: clamp(base.l - 28, 12, 88) },
        { sDelta: -4, l: clamp(base.l - 14, 18, 90) },
        { sDelta: 0, l: base.l },
        { sDelta: 6, l: clamp(base.l + 15, 22, 92) },
        { sDelta: -12, l: clamp(base.l + 28, 30, 95) },
      ];
      return steps.map((step, index) =>
        index === 2
          ? baseHex
          : hslToHex({
              h: base.h,
              s: clamp(sat + step.sDelta, 8, 98),
              l: step.l,
            })
      );
    }
  }
}
