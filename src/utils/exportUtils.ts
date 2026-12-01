import { ExportFormat, PaletteColour } from '../types/palette';
import { formatRgb, hexToHsl, hexToRgb, formatHsl } from './colourUtils';

export function formatHexList(colours: PaletteColour[] | string[]): string {
  return colours.map((c) => (typeof c === 'string' ? c : c.hex)).join('\n');
}

export function formatRgbList(colours: PaletteColour[] | string[]): string {
  return colours
    .map((c) => {
      const hex = typeof c === 'string' ? c : c.hex;
      return formatRgb(hexToRgb(hex));
    })
    .join('\n');
}

export function formatCssVariables(colours: PaletteColour[] | string[]): string {
  const lines = colours.map((c, idx) => {
    const hex = typeof c === 'string' ? c : c.hex;
    return `  --color-${idx + 1}: ${hex};`;
  });
  return `:root {\n${lines.join('\n')}\n}`;
}

export function formatCssGradient(colours: PaletteColour[] | string[]): string {
  const hexes = colours.map((c) => (typeof c === 'string' ? c : c.hex));
  if (hexes.length === 0) return '';
  if (hexes.length === 1) return `background: ${hexes[0]};`;
  return `background: linear-gradient(135deg, ${hexes.join(', ')});`;
}

export function getExportContent(
  format: ExportFormat,
  colours: PaletteColour[] | string[]
): string {
  switch (format) {
    case 'hex':
      return formatHexList(colours);
    case 'rgb':
      return formatRgbList(colours);
    case 'css-vars':
      return formatCssVariables(colours);
    case 'css-gradient':
      return formatCssGradient(colours);
  }
}

function triggerBrowserDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function sanitizeFilename(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'palette-lab-export'
  );
}

export function downloadJsonPalette(name: string, colours: PaletteColour[] | string[]): void {
  const payload = {
    name: name || 'Untitled Palette',
    exportedAt: new Date().toISOString(),
    source: 'PALETTE LAB',
    colours: colours.map((c, index) => {
      const hex = typeof c === 'string' ? c : c.hex;
      const rgb = hexToRgb(hex);
      const hsl = hexToHsl(hex);
      return {
        index: index + 1,
        hex,
        rgb: formatRgb(rgb),
        hsl: formatHsl(hsl),
      };
    }),
  };

  triggerBrowserDownload(
    `${sanitizeFilename(name)}.json`,
    JSON.stringify(payload, null, 2),
    'application/json'
  );
}

export function downloadTextPalette(name: string, colours: PaletteColour[] | string[]): void {
  const title = name || 'Untitled Palette';
  const lines = [
    `PALETTE LAB — ${title}`,
    `Generated: ${new Date().toLocaleDateString()}`,
    '',
    'COLOURS',
    '-------',
    ...colours.map((c, idx) => {
      const hex = typeof c === 'string' ? c : c.hex;
      const rgb = formatRgb(hexToRgb(hex));
      const hsl = formatHsl(hexToHsl(hex));
      return `${idx + 1}. ${hex}  |  ${rgb}  |  ${hsl}`;
    }),
    '',
    'CSS VARIABLES',
    '-------------',
    formatCssVariables(colours),
    '',
    'CSS GRADIENT',
    '------------',
    formatCssGradient(colours),
  ];

  triggerBrowserDownload(
    `${sanitizeFilename(name)}.txt`,
    lines.join('\n'),
    'text/plain;charset=utf-8'
  );
}
