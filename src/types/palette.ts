export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface PaletteColour {
  id: string;
  hex: string;
  locked: boolean;
}

export interface SavedPalette {
  id: string;
  name: string;
  colours: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface PaletteHistoryEntry {
  id: string;
  colours: string[];
  createdAt: string;
}

export type HarmonyType =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic'
  | 'monochromatic';

export type NavSection = 'generator' | 'harmonies' | 'collections' | 'preview';

export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export type PreviewThemeMode = 'light' | 'dark';

export type WorkspaceTheme = 'dark' | 'light';

export type ExportFormat = 'hex' | 'rgb' | 'css-vars' | 'css-gradient';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export interface ContrastResult {
  ratio: number;
  formattedRatio: string;
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
}
