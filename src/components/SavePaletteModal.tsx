import React, { useEffect, useRef, useState } from 'react';
import { BookmarkPlus, X } from 'lucide-react';
import { usePalette } from '../hooks/usePalette';

export function SavePaletteModal() {
  const {
    isSaveModalOpen,
    closeSaveModal,
    saveCurrentPalette,
    palette,
    pendingSaveHexes,
    pendingSaveDefaultName,
  } = usePalette();

  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const previewHexes = pendingSaveHexes ?? palette.map((c) => c.hex);

  useEffect(() => {
    if (isSaveModalOpen) {
      setName(pendingSaveDefaultName);
      setError('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSaveModalOpen, pendingSaveDefaultName]);

  useEffect(() => {
    if (!isSaveModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSaveModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSaveModalOpen, closeSaveModal]);

  if (!isSaveModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a name for this palette.');
      return;
    }
    saveCurrentPalette(trimmed, previewHexes);
    closeSaveModal();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-palette-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={closeSaveModal}
    >
      <div
        className="w-full max-w-md rounded-xl bg-[#FFFFFF] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="save-palette-title"
              className="text-lg font-semibold text-[#101114] dark:text-[#F4F5F7]"
            >
              Save Palette to Collections
            </h2>
            <p className="text-sm text-[#5E6470] dark:text-[#969BA6] mt-0.5">
              Store this combination locally for quick access and reuse.
            </p>
          </div>
          <button
            type="button"
            onClick={closeSaveModal}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#A78BFA]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-5">
          <div className="flex h-14 w-full rounded-lg overflow-hidden border border-[#E2E5EB] dark:border-[#30343D]">
            {previewHexes.map((hex, i) => (
              <div
                key={`${hex}-${i}`}
                className="flex-1 h-full transition-colors duration-200"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-[#5E6470] dark:text-[#969BA6]">
            <span>{previewHexes.length} colours</span>
            <span className="font-mono truncate max-w-[240px]">{previewHexes.join(' · ')}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="palette-name-input"
              className="block text-sm font-medium text-[#101114] dark:text-[#F4F5F7] mb-1.5"
            >
              Palette Name
            </label>
            <input
              ref={inputRef}
              id="palette-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Nordic Slate & Mint"
              maxLength={48}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] text-sm text-[#101114] dark:text-[#F4F5F7] placeholder:text-[#5E6470]/60 dark:placeholder:text-[#969BA6]/60 focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#A78BFA]"
            />
            {error && (
              <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{error}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeSaveModal}
              className="px-4 py-2 rounded-lg text-sm font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <BookmarkPlus className="w-4 h-4" />
              Save Palette
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
