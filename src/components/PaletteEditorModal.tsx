import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Save, Trash2, X } from 'lucide-react';
import { SavedPalette } from '../types/palette';
import { generateRandomHex, normalizeHex } from '../utils/colourUtils';

interface PaletteEditorModalProps {
  palette: SavedPalette | null;
  onSave: (id: string, name: string, colours: string[]) => void;
  onClose: () => void;
}

interface DraftRow {
  key: string;
  hex: string;
  input: string;
  invalid: boolean;
}

export function PaletteEditorModal({ palette, onSave, onClose }: PaletteEditorModalProps) {
  const [name, setName] = useState('');
  const [rows, setRows] = useState<DraftRow[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (palette) {
      setName(palette.name);
      setRows(
        palette.colours.map((hex, i) => ({
          key: `${palette.id}-${i}-${Date.now()}`,
          hex,
          input: hex,
          invalid: false,
        }))
      );
      setError('');
    }
  }, [palette]);

  useEffect(() => {
    if (!palette) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [palette, onClose]);

  if (!palette) return null;

  const updateRowInput = (key: string, value: string) => {
    const normalized = normalizeHex(value);
    setRows((prev) =>
      prev.map((row) =>
        row.key === key
          ? {
              ...row,
              input: value,
              hex: normalized ?? row.hex,
              invalid: value.trim().length > 0 && normalized === null,
            }
          : row
      )
    );
  };

  const updateRowPicker = (key: string, hex: string) => {
    const normalized = normalizeHex(hex) ?? hex.toUpperCase();
    setRows((prev) =>
      prev.map((row) =>
        row.key === key ? { ...row, hex: normalized, input: normalized, invalid: false } : row
      )
    );
  };

  const addRow = () => {
    if (rows.length >= 8) return;
    const hex = generateRandomHex();
    setRows((prev) => [
      ...prev,
      { key: `new-${Date.now()}-${Math.random()}`, hex, input: hex, invalid: false },
    ]);
  };

  const removeRow = (key: string) => {
    if (rows.length <= 2) return;
    setRows((prev) => prev.filter((r) => r.key !== key));
  };

  const moveRow = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setRows(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Palette name cannot be empty.');
      return;
    }
    if (rows.some((r) => r.invalid)) {
      setError('Please fix invalid HEX values before saving.');
      return;
    }
    onSave(
      palette.id,
      name.trim(),
      rows.map((r) => r.hex)
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-palette-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-xl bg-[#FFFFFF] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2E5EB] dark:border-[#30343D] flex items-center justify-between">
          <h2
            id="edit-palette-title"
            className="text-base font-semibold text-[#101114] dark:text-[#F4F5F7]"
          >
            Edit Saved Palette
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="p-1.5 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          <div>
            <label
              htmlFor="edit-palette-name"
              className="block text-xs font-medium text-[#5E6470] dark:text-[#969BA6] mb-1.5"
            >
              Palette Name
            </label>
            <input
              id="edit-palette-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              maxLength={48}
              className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#A78BFA]"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5E6470] dark:text-[#969BA6]">
                Colours ({rows.length}/8)
              </span>
              <button
                type="button"
                onClick={addRow}
                disabled={rows.length >= 8}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-40 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Colour
              </button>
            </div>

            <div className="space-y-2">
              {rows.map((row, idx) => (
                <div
                  key={row.key}
                  className="flex items-center gap-2 p-2 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
                >
                  <label className="relative w-9 h-9 rounded-md border border-black/10 dark:border-white/15 cursor-pointer overflow-hidden shrink-0">
                    <span className="block w-full h-full" style={{ backgroundColor: row.hex }} />
                    <input
                      type="color"
                      value={row.hex}
                      onChange={(e) => updateRowPicker(row.key, e.target.value)}
                      aria-label={`Pick colour ${idx + 1}`}
                      className="sr-only"
                    />
                  </label>

                  <input
                    type="text"
                    value={row.input}
                    onChange={(e) => updateRowInput(row.key, e.target.value)}
                    onBlur={() => updateRowPicker(row.key, row.hex)}
                    maxLength={7}
                    aria-label={`HEX value ${idx + 1}`}
                    className={`flex-1 px-2.5 py-1.5 rounded-md font-mono text-xs bg-[#FFFFFF] dark:bg-[#17191E] border ${
                      row.invalid
                        ? 'border-rose-500 text-rose-500'
                        : 'border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7]'
                    } focus:outline-none`}
                  />

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveRow(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move colour up"
                      className="p-1.5 rounded text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveRow(idx, 1)}
                      disabled={idx === rows.length - 1}
                      aria-label="Move colour down"
                      className="p-1.5 rounded text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRow(row.key)}
                      disabled={rows.length <= 2}
                      aria-label="Remove colour"
                      className="p-1.5 rounded text-[#5E6470] dark:text-[#969BA6] hover:text-rose-500 disabled:opacity-30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E2E5EB] dark:border-[#30343D]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
