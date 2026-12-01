import { Check, Copy, Eye, Pencil, Play, Trash2 } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import { SavedPalette } from '../types/palette';
import { formatHexList } from '../utils/exportUtils';

interface CollectionCardProps {
  palette: SavedPalette;
  onEdit: (palette: SavedPalette) => void;
  onDelete: (palette: SavedPalette) => void;
}

export function CollectionCard({ palette, onEdit, onDelete }: CollectionCardProps) {
  const { loadHexPalette, showToast } = usePalette();

  const { copiedId, copy } = useClipboard(
    (label) => showToast(`Copied ${label ?? 'palette'} to clipboard.`, 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  const formattedDate = new Date(palette.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] overflow-hidden flex flex-col transition-colors hover:border-[#969BA6]/60">
      {/* Interactive Swatch Strip */}
      <div className="flex h-24 w-full">
        {palette.colours.map((hex, index) => (
          <button
            key={`${palette.id}-${hex}-${index}`}
            type="button"
            onClick={() => copy(hex, `col-swatch-${palette.id}-${index}`, hex)}
            title={`Click to copy ${hex}`}
            aria-label={`Copy ${hex}`}
            className="group relative flex-1 h-full transition-all hover:flex-[1.35] focus-visible:outline-2 focus-visible:outline-white"
            style={{ backgroundColor: hex }}
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-x-1 bottom-1.5 py-0.5 px-1 rounded bg-black/65 text-white font-mono text-[10px] text-center truncate">
              {copiedId === `col-swatch-${palette.id}-${index}` ? 'Copied' : hex}
            </span>
          </button>
        ))}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-medium text-base text-[#101114] dark:text-[#F4F5F7] truncate">
            {palette.name}
          </h3>
          <div className="flex items-center gap-2 text-xs text-[#5E6470] dark:text-[#969BA6] mt-1">
            <span className="tabular-nums">{palette.colours.length} colours</span>
            <span aria-hidden="true">·</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E5EB] dark:border-[#30343D]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => loadHexPalette(palette.colours, 'preview')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#0D9488]/10 dark:bg-[#60D5C5]/10 text-[#0D9488] dark:text-[#60D5C5] hover:bg-[#0D9488]/20 dark:hover:bg-[#60D5C5]/20 transition-colors whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>
            <button
              type="button"
              onClick={() => {
                loadHexPalette(palette.colours, 'generator');
                showToast(`Loaded "${palette.name}" into Generator.`, 'info');
              }}
              title="Open in Colour Generator"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3 h-3" />
              Load
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                copy(formatHexList(palette.colours), `copy-all-${palette.id}`, palette.name)
              }
              title="Copy HEX list"
              aria-label={`Copy colours from ${palette.name}`}
              className="p-1.5 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {copiedId === `copy-all-${palette.id}` ? (
                <Check className="w-4 h-4 text-emerald-500 dark:text-[#60D5C5]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onEdit(palette)}
              title="Edit palette"
              aria-label={`Edit ${palette.name}`}
              className="p-1.5 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(palette)}
              title="Delete palette"
              aria-label={`Delete ${palette.name}`}
              className="p-1.5 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
