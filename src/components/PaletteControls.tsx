import {
  BookmarkPlus,
  Check,
  Copy,
  Eye,
  Plus,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import { formatHexList } from '../utils/exportUtils';

const PALETTE_SIZES = [2, 3, 4, 5, 6] as const;

export function PaletteControls() {
  const {
    palette,
    paletteSize,
    setPaletteSize,
    generateNewPalette,
    addColour,
    clearPalette,
    openSaveModal,
    setActiveSection,
    showToast,
  } = usePalette();

  const { copiedId, copy } = useClipboard(
    () => showToast('Copied complete palette HEX list.', 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  const handleCopyAll = () => {
    copy(formatHexList(palette), 'all-hex');
  };

  return (
    <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Primary Generate CTA & Shortcut Hint */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={generateNewPalette}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
        >
          <Shuffle className="w-4 h-4" />
          Generate Palette
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#5E6470] dark:text-[#969BA6]">
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-[#F6F7F9] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] font-mono text-[11px] text-[#101114] dark:text-[#F4F5F7]">
              Space
            </kbd>
            Generate
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-[#F6F7F9] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] font-mono text-[11px] text-[#101114] dark:text-[#F4F5F7]">
              C
            </kbd>
            Copy
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-[#F6F7F9] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] font-mono text-[11px] text-[#101114] dark:text-[#F4F5F7]">
              S
            </kbd>
            Save
          </span>
        </div>
      </div>

      {/* Size Selector & Utility Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Palette Size Segmented Control */}
        <div
          role="group"
          aria-label="Palette colour count"
          className="inline-flex items-center p-1 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
        >
          <span className="px-2 text-xs text-[#5E6470] dark:text-[#969BA6] whitespace-nowrap">
            Size
          </span>
          {PALETTE_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setPaletteSize(size)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap shrink-0 ${
                paletteSize === size
                  ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                  : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => addColour()}
          disabled={palette.length >= 8}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Colour
        </button>

        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
        >
          {copiedId === 'all-hex' ? (
            <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#60D5C5]" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          Copy Palette
        </button>

        <button
          type="button"
          onClick={() => openSaveModal()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
        >
          <BookmarkPlus className="w-3.5 h-3.5" />
          Save
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('preview')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#0D9488]/30 dark:border-[#60D5C5]/30 bg-[#0D9488]/10 dark:bg-[#60D5C5]/10 text-[#0D9488] dark:text-[#60D5C5] hover:bg-[#0D9488]/15 dark:hover:bg-[#60D5C5]/15 transition-colors whitespace-nowrap shrink-0"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview UI
        </button>

        <button
          type="button"
          onClick={clearPalette}
          title="Reset current palette"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>
    </div>
  );
}
