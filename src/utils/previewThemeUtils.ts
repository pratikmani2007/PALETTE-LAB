import { PreviewThemeMode } from '../types/palette';
import { hexToHsl, hslToHex, mixHex, normalizeHex, normalizeHue } from './colourUtils';
import { getContrastRatio, getReadableTextColour, getRelativeLuminance } from './contrastUtils';

export interface WebsiteThemeTokens {
  mainBg: string;
  surfaceBg: string;
  elevatedBg: string;
  primaryAccent: string;
  primaryAccentText: string;
  secondaryAccent: string;
  secondaryAccentText: string;
  detailAccent: string;
  extraAccent: string;
  textPrimary: string;
  textSecondary: string;
  borderSubtle: string;
  rawPalette: string[];
  roleMapping: {
    backgroundSource: string;
    surfaceSource: string;
    primarySource: string;
    secondarySource: string;
    detailSource: string;
  };
}

function withAlpha(hex: string, alpha: number): string {
  const clean = (normalizeHex(hex) ?? '#000000').slice(1);
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function mapPaletteToWebsiteTheme(
  inputHexes: string[],
  mode: PreviewThemeMode,
  roleOffset = 0
): WebsiteThemeTokens {
  const palette = inputHexes.length > 0 ? inputHexes : ['#181B26', '#2B3147', '#A78BFA', '#60D5C5', '#F4F5F7'];
  const len = palette.length;

  const pick = (idx: number): string => palette[(idx + roleOffset) % len];

  const c1 = pick(0);
  const c2 = len >= 2 ? pick(1) : mixHex(c1, mode === 'dark' ? '#FFFFFF' : '#000000', 0.12);
  const c3 =
    len >= 3
      ? pick(2)
      : hslToHex({
          h: normalizeHue(hexToHsl(c1).h + 150),
          s: Math.max(hexToHsl(c1).s, 62),
          l: 56,
        });
  const c4 =
    len >= 4
      ? pick(3)
      : hslToHex({
          h: normalizeHue(hexToHsl(c3).h + 45),
          s: Math.max(hexToHsl(c3).s, 58),
          l: 58,
        });
  const c5 =
    len >= 5
      ? pick(4)
      : mixHex(c2, c4, 0.45);
  const c6 = len >= 6 ? pick(5) : c4;

  const isDark = mode === 'dark';

  // Adapt canvas & surface to remain authentic to Light or Dark preview mode
  // while visibly inheriting the palette's colour identity.
  const c1Lum = getRelativeLuminance(c1);
  const c2Lum = getRelativeLuminance(c2);

  const mainBg = isDark
    ? c1Lum <= 0.16
      ? c1
      : mixHex('#0E1015', c1, 0.24)
    : c1Lum >= 0.72
      ? c1
      : mixHex('#FAFBFD', c1, 0.14);

  let surfaceBg = isDark
    ? c2Lum <= 0.22 && Math.abs(c2Lum - getRelativeLuminance(mainBg)) >= 0.015
      ? c2
      : mixHex(mainBg, mixHex('#1B1E27', c2, 0.32), 0.75)
    : c2Lum >= 0.78 && Math.abs(c2Lum - getRelativeLuminance(mainBg)) >= 0.015
      ? c2
      : mixHex('#FFFFFF', c2, 0.12);

  if (surfaceBg.toUpperCase() === mainBg.toUpperCase()) {
    surfaceBg = mixHex(mainBg, isDark ? '#FFFFFF' : '#000000', isDark ? 0.06 : 0.04);
  }

  const elevatedBg = mixHex(surfaceBg, isDark ? '#FFFFFF' : '#000000', isDark ? 0.05 : 0.03);

  const textPrimary = getReadableTextColour(mainBg);
  const textSecondary = mixHex(textPrimary, mainBg, 0.36);

  // Ensure primary accent has crisp contrast on mainBg or still keeps true hue
  let primaryAccent = c3;
  if (getContrastRatio(primaryAccent, mainBg) < 2.2) {
    const hsl = hexToHsl(primaryAccent);
    primaryAccent = hslToHex({
      h: hsl.h,
      s: Math.max(hsl.s, 55),
      l: isDark ? 64 : 44,
    });
  }

  let secondaryAccent = c4;
  if (getContrastRatio(secondaryAccent, surfaceBg) < 2.0) {
    const hsl = hexToHsl(secondaryAccent);
    secondaryAccent = hslToHex({
      h: hsl.h,
      s: Math.max(hsl.s, 50),
      l: isDark ? 66 : 42,
    });
  }

  const borderSubtle = withAlpha(c5, isDark ? 0.26 : 0.32);

  return {
    mainBg,
    surfaceBg,
    elevatedBg,
    primaryAccent,
    primaryAccentText: getReadableTextColour(primaryAccent),
    secondaryAccent,
    secondaryAccentText: getReadableTextColour(secondaryAccent),
    detailAccent: c5,
    extraAccent: c6,
    textPrimary,
    textSecondary,
    borderSubtle,
    rawPalette: palette,
    roleMapping: {
      backgroundSource: c1,
      surfaceSource: c2,
      primarySource: c3,
      secondarySource: c4,
      detailSource: c5,
    },
  };
}
