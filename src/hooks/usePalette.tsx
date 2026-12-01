import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  NavSection,
  PaletteColour,
  PaletteHistoryEntry,
  SavedPalette,
  ToastMessage,
  WorkspaceTheme,
} from '../types/palette';
import {
  createPaletteColour,
  DEFAULT_INITIAL_PALETTE,
  generateColourId,
  generatePaletteColours,
  generateRandomHex,
  normalizeHex,
} from '../utils/colourUtils';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEYS = {
  SAVED_PALETTES: 'palette_lab_saved_v1',
  HISTORY: 'palette_lab_history_v1',
  THEME: 'palette_lab_theme_v1',
  ACTIVE_PALETTE: 'palette_lab_active_v1',
} as const;

const MAX_HISTORY_ITEMS = 12;

function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every((item) => typeof item === 'string' && normalizeHex(item) !== null);
}

function isSavedPaletteArray(val: unknown): val is SavedPalette[] {
  if (!Array.isArray(val)) return false;
  return val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as SavedPalette).id === 'string' &&
      typeof (item as SavedPalette).name === 'string' &&
      isStringArray((item as SavedPalette).colours) &&
      typeof (item as SavedPalette).createdAt === 'string'
  );
}

function isHistoryArray(val: unknown): val is PaletteHistoryEntry[] {
  if (!Array.isArray(val)) return false;
  return val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as PaletteHistoryEntry).id === 'string' &&
      isStringArray((item as PaletteHistoryEntry).colours) &&
      typeof (item as PaletteHistoryEntry).createdAt === 'string'
  );
}

function isActivePaletteArray(val: unknown): val is PaletteColour[] {
  if (!Array.isArray(val) || val.length < 2) return false;
  return val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as PaletteColour).id === 'string' &&
      typeof (item as PaletteColour).hex === 'string' &&
      normalizeHex((item as PaletteColour).hex) !== null &&
      typeof (item as PaletteColour).locked === 'boolean'
  );
}

function isWorkspaceTheme(val: unknown): val is WorkspaceTheme {
  return val === 'dark' || val === 'light';
}

interface PaletteContextValue {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  workspaceTheme: WorkspaceTheme;
  toggleWorkspaceTheme: () => void;
  palette: PaletteColour[];
  selectedColourId: string;
  setSelectedColourId: (id: string) => void;
  selectedColour: PaletteColour;
  paletteSize: number;
  setPaletteSize: (size: number) => void;
  generateNewPalette: () => void;
  toggleLockColour: (id: string) => void;
  updateColourHex: (id: string, newHex: string) => void;
  addColour: (hex?: string) => void;
  removeColour: (id: string) => void;
  moveColour: (id: string, direction: 'left' | 'right') => void;
  clearPalette: () => void;
  loadHexPalette: (hexes: string[], navigateTo?: NavSection) => void;
  savedPalettes: SavedPalette[];
  saveCurrentPalette: (name: string, customHexes?: string[]) => SavedPalette;
  updateSavedPalette: (id: string, name: string, colours: string[]) => void;
  deleteSavedPalette: (id: string) => void;
  history: PaletteHistoryEntry[];
  restoreFromHistory: (entry: PaletteHistoryEntry) => void;
  clearHistory: () => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  isSaveModalOpen: boolean;
  openSaveModal: (customHexes?: string[], defaultName?: string) => void;
  closeSaveModal: () => void;
  pendingSaveHexes: string[] | null;
  pendingSaveDefaultName: string;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<NavSection>('generator');
  const [workspaceTheme, setWorkspaceTheme] = useLocalStorage<WorkspaceTheme>(
    STORAGE_KEYS.THEME,
    'dark',
    isWorkspaceTheme
  );

  const [palette, setPalette] = useLocalStorage<PaletteColour[]>(
    STORAGE_KEYS.ACTIVE_PALETTE,
    DEFAULT_INITIAL_PALETTE,
    isActivePaletteArray
  );

  const [savedPalettes, setSavedPalettes] = useLocalStorage<SavedPalette[]>(
    STORAGE_KEYS.SAVED_PALETTES,
    [],
    isSavedPaletteArray
  );

  const [history, setHistory] = useLocalStorage<PaletteHistoryEntry[]>(
    STORAGE_KEYS.HISTORY,
    [],
    isHistoryArray
  );

  const [selectedColourId, setSelectedColourId] = useState<string>(() => palette[0]?.id ?? '');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [pendingSaveHexes, setPendingSaveHexes] = useState<string[] | null>(null);
  const [pendingSaveDefaultName, setPendingSaveDefaultName] = useState('');

  // Sync Tailwind .dark class on document.documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (workspaceTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [workspaceTheme]);

  // Keep selectedColourId valid when palette changes
  useEffect(() => {
    if (!palette.some((c) => c.id === selectedColourId)) {
      if (palette[0]) {
        setSelectedColourId(palette[0].id);
      }
    }
  }, [palette, selectedColourId]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 2600);
    },
    [dismissToast]
  );

  const recordHistory = useCallback(
    (colours: PaletteColour[]) => {
      const hexSignature = colours.map((c) => c.hex);
      const signatureStr = hexSignature.join(',');
      setHistory((prev) => {
        const filtered = prev.filter((entry) => entry.colours.join(',') !== signatureStr);
        const nextEntry: PaletteHistoryEntry = {
          id: generateColourId(),
          colours: hexSignature,
          createdAt: new Date().toISOString(),
        };
        return [nextEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      });
    },
    [setHistory]
  );

  const toggleWorkspaceTheme = useCallback(() => {
    setWorkspaceTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setWorkspaceTheme]);

  const generateNewPalette = useCallback(() => {
    setPalette((prev) => {
      const next = generatePaletteColours(prev.length, prev);
      recordHistory(next);
      return next;
    });
  }, [setPalette, recordHistory]);

  const setPaletteSize = useCallback(
    (size: number) => {
      const target = Math.min(6, Math.max(2, size));
      setPalette((prev) => {
        if (prev.length === target) return prev;
        if (prev.length > target) {
          return prev.slice(0, target);
        }
        const extraNeeded = target - prev.length;
        const generated = generatePaletteColours(target, prev);
        const appended = generated.slice(prev.length, prev.length + extraNeeded);
        return [...prev, ...appended];
      });
    },
    [setPalette]
  );

  const toggleLockColour = useCallback(
    (id: string) => {
      setPalette((prev) =>
        prev.map((col) => (col.id === id ? { ...col, locked: !col.locked } : col))
      );
    },
    [setPalette]
  );

  const updateColourHex = useCallback(
    (id: string, newHex: string) => {
      const normalized = normalizeHex(newHex);
      if (!normalized) return;
      setPalette((prev) =>
        prev.map((col) => (col.id === id ? { ...col, hex: normalized } : col))
      );
    },
    [setPalette]
  );

  const addColour = useCallback(
    (hex?: string) => {
      setPalette((prev) => {
        if (prev.length >= 8) {
          showToast('Maximum of 8 colours per palette reached.', 'info');
          return prev;
        }
        const validHex = hex ? normalizeHex(hex) ?? generateRandomHex() : generateRandomHex();
        const newCol = createPaletteColour(validHex, false);
        setSelectedColourId(newCol.id);
        return [...prev, newCol];
      });
    },
    [setPalette, showToast]
  );

  const removeColour = useCallback(
    (id: string) => {
      setPalette((prev) => {
        if (prev.length <= 2) {
          showToast('A palette requires at least 2 colours.', 'info');
          return prev;
        }
        return prev.filter((col) => col.id !== id);
      });
    },
    [setPalette, showToast]
  );

  const moveColour = useCallback(
    (id: string, direction: 'left' | 'right') => {
      setPalette((prev) => {
        const idx = prev.findIndex((c) => c.id === id);
        if (idx === -1) return prev;
        const targetIdx = direction === 'left' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= prev.length) return prev;
        const copy = [...prev];
        const [moved] = copy.splice(idx, 1);
        copy.splice(targetIdx, 0, moved);
        return copy;
      });
    },
    [setPalette]
  );

  const clearPalette = useCallback(() => {
    const cleanSlate = [
      createPaletteColour('#1E2128', false),
      createPaletteColour('#30343D', false),
      createPaletteColour('#A78BFA', false),
      createPaletteColour('#60D5C5', false),
      createPaletteColour('#F4F5F7', false),
    ];
    setPalette(cleanSlate);
    setSelectedColourId(cleanSlate[0].id);
    showToast('Palette reset to clean studio defaults.', 'info');
  }, [setPalette, showToast]);

  const loadHexPalette = useCallback(
    (hexes: string[], navigateTo?: NavSection) => {
      const valid = hexes
        .map((h) => normalizeHex(h))
        .filter((h): h is string => h !== null);
      if (valid.length < 2) return;
      const next = valid.map((h) => createPaletteColour(h, false));
      setPalette(next);
      setSelectedColourId(next[0].id);
      if (navigateTo) {
        setActiveSection(navigateTo);
      }
    },
    [setPalette]
  );

  const saveCurrentPalette = useCallback(
    (name: string, customHexes?: string[]): SavedPalette => {
      const colours = (customHexes ?? palette.map((c) => c.hex))
        .map((h) => normalizeHex(h))
        .filter((h): h is string => h !== null);

      const newEntry: SavedPalette = {
        id: generateColourId(),
        name: name.trim() || `Studio Palette ${savedPalettes.length + 1}`,
        colours,
        createdAt: new Date().toISOString(),
      };

      setSavedPalettes((prev) => [newEntry, ...prev]);
      showToast(`Saved "${newEntry.name}" to My Collections.`, 'success');
      return newEntry;
    },
    [palette, savedPalettes.length, setSavedPalettes, showToast]
  );

  const updateSavedPalette = useCallback(
    (id: string, name: string, colours: string[]) => {
      const normalized = colours
        .map((h) => normalizeHex(h))
        .filter((h): h is string => h !== null);
      if (normalized.length < 2) return;

      setSavedPalettes((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                name: name.trim() || item.name,
                colours: normalized,
                updatedAt: new Date().toISOString(),
              }
            : item
        )
      );
      showToast(`Updated "${name.trim() || 'Palette'}".`, 'success');
    },
    [setSavedPalettes, showToast]
  );

  const deleteSavedPalette = useCallback(
    (id: string) => {
      setSavedPalettes((prev) => prev.filter((item) => item.id !== id));
      showToast('Palette removed from My Collections.', 'info');
    },
    [setSavedPalettes, showToast]
  );

  const restoreFromHistory = useCallback(
    (entry: PaletteHistoryEntry) => {
      loadHexPalette(entry.colours);
      showToast('Restored palette from history.', 'info');
    },
    [loadHexPalette, showToast]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    showToast('Recent history cleared.', 'info');
  }, [setHistory, showToast]);

  const openSaveModal = useCallback((customHexes?: string[], defaultName = '') => {
    setPendingSaveHexes(customHexes ?? null);
    setPendingSaveDefaultName(defaultName);
    setIsSaveModalOpen(true);
  }, []);

  const closeSaveModal = useCallback(() => {
    setIsSaveModalOpen(false);
    setPendingSaveHexes(null);
    setPendingSaveDefaultName('');
  }, []);

  const selectedColour = useMemo(
    () => palette.find((c) => c.id === selectedColourId) ?? palette[0],
    [palette, selectedColourId]
  );

  const value: PaletteContextValue = {
    activeSection,
    setActiveSection,
    workspaceTheme,
    toggleWorkspaceTheme,
    palette,
    selectedColourId,
    setSelectedColourId,
    selectedColour,
    paletteSize: palette.length,
    setPaletteSize,
    generateNewPalette,
    toggleLockColour,
    updateColourHex,
    addColour,
    removeColour,
    moveColour,
    clearPalette,
    loadHexPalette,
    savedPalettes,
    saveCurrentPalette,
    updateSavedPalette,
    deleteSavedPalette,
    history,
    restoreFromHistory,
    clearHistory,
    toasts,
    showToast,
    dismissToast,
    isSaveModalOpen,
    openSaveModal,
    closeSaveModal,
    pendingSaveHexes,
    pendingSaveDefaultName,
  };

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}

export function usePalette(): PaletteContextValue {
  const ctx = useContext(PaletteContext);
  if (!ctx) {
    throw new Error('usePalette must be used within a PaletteProvider');
  }
  return ctx;
}
