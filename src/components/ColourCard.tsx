import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Lock,
  Pencil,
  Pipette,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import { PaletteColour } from '../types/palette';
import { formatHsl, formatRgb, hexToHsl, hexToRgb, normalizeHex } from '../utils/colourUtils';
import { getReadableTextColour } from '../utils/contrastUtils';

interface ColourCardProps {
  colour: PaletteColour;
  index: number;
  total: number;
}

export function ColourCard({ colour, index, total }: ColourCardProps) {
  const {
    selectedColourId,
    setSelectedColourId,
    toggleLockColour,
    updateColourHex,
    removeColour,
    moveColour,
    showToast,
  } = usePalette();

  const { copiedId, copy } = useClipboard(
    (label) => showToast(`Copied ${label ?? colour.hex} to clipboard.`, 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  const [isEditingHex, setIsEditingHex] = useState(false);
  const [hexInput, setHexInput] = useState(colour.hex);
  const [hexInvalid, setHexInvalid] = useState(false);

  useEffect(() => {
    setHexInput(colour.hex);
    setHexInvalid(false);
  }, [colour.hex]);

  const isSelected = selectedColourId === colour.id;
  const ink = getReadableTextColour(colour.hex);
  const rgb = hexToRgb(colour.hex);
  const hsl = hexToHsl(colour.hex);
  const rgbString = formatRgb(rgb);
  const hslString = formatHsl(hsl);

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setHexInput(val);
    const normalized = normalizeHex(val);
    if (normalized) {
      setHexInvalid(false);
      updateColourHex(colour.id, normalized);
    } else {
      setHexInvalid(val.trim().length > 0);
    }
  };

  const commitHexEdit = () => {
    const normalized = normalizeHex(hexInput);
    if (normalized) {
      setHexInput(normalized);
      updateColourHex(colour.id, normalized);
    } else {
      setHexInput(colour.hex);
    }
    setHexInvalid(false);
    setIsEditingHex(false);
  };

  return (
    <div
      onClick={() => setSelectedColourId(colour.id)}
      className={`group flex flex-col rounded-xl overflow-hidden bg-[#FFFFFF] dark:bg-[#17191E] border transition-all duration-150 ${
        isSelected
          ? 'border-[#7C3AED] dark:border-[#A78BFA] ring-1 ring-[#7C3AED]/40 dark:ring-[#A78BFA]/40'
          : 'border-[#E2E5EB] dark:border-[#30343D] hover:border-[#969BA6]/60'
      }`}
    >
      {/* Main Colour Swatch */}
      <div
        className="relative min-h-[160px] sm:min-h-[200px] lg:min-h-[250px] p-3.5 flex flex-col justify-between transition-colors duration-300 cursor-pointer"
        style={{ backgroundColor: colour.hex, color: ink }}
      >
        {/* Top Row: Index + Reorder / Remove */}
        <div className="flex items-center justify-between gap-1">
          <span className="text-[11px] font-mono tabular-nums opacity-70 px-1.5 py-0.5 rounded bg-black/10">
            0{index + 1}
          </span>

          <div
            className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            {index > 0 && (
              <button
                type="button"
                onClick={() => moveColour(colour.id, 'left')}
                title="Move colour left"
                aria-label={`Move colour ${index + 1} left`}
                className="p-1.5 rounded-md bg-black/15 hover:bg-black/25 backdrop-blur-xs transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
            {index < total - 1 && (
              <button
                type="button"
                onClick={() => moveColour(colour.id, 'right')}
                title="Move colour right"
                aria-label={`Move colour ${index + 1} right`}
                className="p-1.5 rounded-md bg-black/15 hover:bg-black/25 backdrop-blur-xs transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {total > 2 && (
              <button
                type="button"
                onClick={() => removeColour(colour.id)}
                title="Remove colour"
                aria-label={`Remove colour ${colour.hex}`}
                className="p-1.5 rounded-md bg-black/15 hover:bg-rose-600/80 hover:text-white backdrop-blur-xs transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Bottom Overlay Actions inside Swatch */}
        <div
          className="flex items-center justify-between gap-1.5 pt-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => toggleLockColour(colour.id)}
            title={colour.locked ? 'Unlock colour' : 'Lock colour'}
            aria-label={colour.locked ? `Unlock ${colour.hex}` : `Lock ${colour.hex}`}
            aria-pressed={colour.locked}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              colour.locked
                ? 'bg-black/30 text-white ring-1 ring-white/40'
                : 'bg-black/10 hover:bg-black/20'
            }`}
          >
            {colour.locked ? (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Locked</span>
              </>
            ) : (
              <>
                <Unlock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lock</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1">
            <label
              title="Open colour picker"
              className="p-2 rounded-lg bg-black/10 hover:bg-black/20 cursor-pointer transition-colors"
            >
              <Pipette className="w-3.5 h-3.5" />
              <input
                type="color"
                value={colour.hex}
                onChange={(e) => updateColourHex(colour.id, e.target.value)}
                aria-label={`Pick colour for slot ${index + 1}`}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={() => copy(colour.hex, `swatch-${colour.id}`, colour.hex)}
              title="Copy HEX"
              aria-label={`Copy ${colour.hex}`}
              className="p-2 rounded-lg bg-black/10 hover:bg-black/20 transition-colors"
            >
              {copiedId === `swatch-${colour.id}` ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Card Metadata & Manual Editing */}
      <div
        className="p-3.5 space-y-2 border-t border-[#E2E5EB] dark:border-[#30343D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          {isEditingHex ? (
            <input
              type="text"
              value={hexInput}
              autoFocus
              onChange={handleHexChange}
              onBlur={commitHexEdit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitHexEdit();
                if (e.key === 'Escape') {
                  setHexInput(colour.hex);
                  setHexInvalid(false);
                  setIsEditingHex(false);
                }
              }}
              maxLength={7}
              aria-label="Edit HEX colour value"
              className={`w-full px-2 py-1 rounded-md font-mono text-sm font-semibold bg-[#F6F7F9] dark:bg-[#101114] border ${
                hexInvalid
                  ? 'border-rose-500 text-rose-500'
                  : 'border-[#7C3AED] dark:border-[#A78BFA] text-[#101114] dark:text-[#F4F5F7]'
              } focus:outline-none`}
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setSelectedColourId(colour.id);
                setIsEditingHex(true);
              }}
              title="Click to edit HEX"
              className="flex items-center gap-1.5 font-mono text-sm font-semibold text-[#101114] dark:text-[#F4F5F7] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors text-left"
            >
              <span>{colour.hex}</span>
              <Pencil className="w-3 h-3 opacity-45 group-hover:opacity-90" />
            </button>
          )}

          <button
            type="button"
            onClick={() => copy(colour.hex, `hex-${colour.id}`, colour.hex)}
            title="Copy HEX"
            aria-label={`Copy HEX ${colour.hex}`}
            className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0"
          >
            {copiedId === `hex-${colour.id}` ? (
              <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#60D5C5]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => copy(rgbString, `rgb-${colour.id}`, rgbString)}
            title="Copy RGB"
            className="w-full flex items-center justify-between gap-2 text-left text-xs font-mono text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] transition-colors"
          >
            <span className="truncate">{rgbString}</span>
            {copiedId === `rgb-${colour.id}` && (
              <Check className="w-3 h-3 text-emerald-500 dark:text-[#60D5C5] shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() => copy(hslString, `hsl-${colour.id}`, hslString)}
            title="Copy HSL"
            className="w-full flex items-center justify-between gap-2 text-left text-[11px] font-mono text-[#5E6470]/85 dark:text-[#969BA6]/85 hover:text-[#101114] dark:hover:text-[#F4F5F7] transition-colors"
          >
            <span className="truncate">{hslString}</span>
            {copiedId === `hsl-${colour.id}` && (
              <Check className="w-3 h-3 text-emerald-500 dark:text-[#60D5C5] shrink-0" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
