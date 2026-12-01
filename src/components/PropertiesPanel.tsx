import React, { useEffect, useState } from 'react';
import { Check, Copy, Lock, PanelRightClose, Sliders, Unlock } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import {
  formatHsl,
  formatRgb,
  hexToHsl,
  hexToRgb,
  hslToHex,
  normalizeHex,
  rgbToHex,
} from '../utils/colourUtils';
import { evaluateContrast, getReadableTextColour } from '../utils/contrastUtils';
import { generateHarmony } from '../utils/harmonyUtils';

interface PropertiesPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PropertiesPanel({ isOpen, onClose }: PropertiesPanelProps) {
  const {
    palette,
    selectedColour,
    setSelectedColourId,
    updateColourHex,
    toggleLockColour,
    showToast,
  } = usePalette();

  const { copiedId, copy } = useClipboard(
    (label) => showToast(`Copied ${label ?? 'colour value'} to clipboard.`, 'success'),
    () => showToast('Clipboard unavailable. Select and copy manually.', 'error')
  );

  const [hexDraft, setHexDraft] = useState(selectedColour?.hex ?? '#A78BFA');
  const [hexError, setHexError] = useState(false);

  useEffect(() => {
    if (selectedColour) {
      setHexDraft(selectedColour.hex);
      setHexError(false);
    }
  }, [selectedColour]);

  if (!isOpen || !selectedColour) return null;

  const rgb = hexToRgb(selectedColour.hex);
  const hsl = hexToHsl(selectedColour.hex);
  const rgbString = formatRgb(rgb);
  const hslString = formatHsl(hsl);
  const inkOnSwatch = getReadableTextColour(selectedColour.hex);

  const contrastLight = evaluateContrast(selectedColour.hex, '#FFFFFF');
  const contrastDark = evaluateContrast(selectedColour.hex, '#101114');

  const complementaryPair = generateHarmony(selectedColour.hex, 'complementary');
  const analogousTriad = generateHarmony(selectedColour.hex, 'analogous');

  const handleHexInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setHexDraft(val);
    const normalized = normalizeHex(val);
    if (normalized) {
      setHexError(false);
      updateColourHex(selectedColour.id, normalized);
    } else {
      setHexError(val.trim().length > 0);
    }
  };

  const handleHexBlur = () => {
    const normalized = normalizeHex(hexDraft);
    if (normalized) {
      setHexDraft(normalized);
      setHexError(false);
    } else {
      setHexDraft(selectedColour.hex);
      setHexError(false);
    }
  };

  const handleRgbChange = (channel: 'r' | 'g' | 'b', val: number) => {
    const nextRgb = { ...rgb, [channel]: val };
    updateColourHex(selectedColour.id, rgbToHex(nextRgb));
  };

  const handleHslChange = (channel: 'h' | 's' | 'l', val: number) => {
    const nextHsl = { ...hsl, [channel]: val };
    updateColourHex(selectedColour.id, hslToHex(nextHsl));
  };

  return (
    <aside
      aria-label="Colour properties inspector"
      className="hidden xl:flex flex-col w-[310px] shrink-0 bg-[#FFFFFF] dark:bg-[#17191E] border-l border-[#E2E5EB] dark:border-[#30343D] h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto"
    >
      <div className="px-4 py-3.5 border-b border-[#E2E5EB] dark:border-[#30343D] flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#101114] dark:text-[#F4F5F7]">
          <Sliders className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
          <span>Colour Inspector</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="Collapse panel"
          aria-label="Collapse colour inspector"
          className="p-1 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]"
        >
          <PanelRightClose className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Active Swatch Selector Strip */}
        <div>
          <div className="text-xs font-medium text-[#5E6470] dark:text-[#969BA6] mb-2">
            Active Palette Slot
          </div>
          <div className="flex gap-1.5">
            {palette.map((c, idx) => {
              const isSelected = c.id === selectedColour.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedColourId(c.id)}
                  title={`Select Colour ${idx + 1}: ${c.hex}`}
                  className={`flex-1 h-8 rounded-md transition-transform ${
                    isSelected
                      ? 'ring-2 ring-[#7C3AED] dark:ring-[#A78BFA] ring-offset-2 ring-offset-white dark:ring-offset-[#17191E] scale-[1.03]'
                      : 'opacity-80 hover:opacity-100 border border-black/10 dark:border-white/10'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Selected Swatch Banner */}
        <div
          className="rounded-xl p-4 border border-black/10 dark:border-white/10 transition-colors duration-200 flex items-end justify-between min-h-[104px]"
          style={{ backgroundColor: selectedColour.hex, color: inkOnSwatch }}
        >
          <div>
            <div className="text-[11px] font-medium opacity-75">Selected Swatch</div>
            <div className="font-mono text-lg font-semibold tracking-tight">{selectedColour.hex}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleLockColour(selectedColour.id)}
              title={selectedColour.locked ? 'Unlock colour' : 'Lock colour'}
              aria-label={selectedColour.locked ? 'Unlock colour' : 'Lock colour'}
              className="p-2 rounded-lg bg-black/10 hover:bg-black/20 backdrop-blur-xs transition-colors"
            >
              {selectedColour.locked ? (
                <Lock className="w-3.5 h-3.5" />
              ) : (
                <Unlock className="w-3.5 h-3.5" />
              )}
            </button>
            <label
              title="Pick colour visually"
              className="relative p-2 rounded-lg bg-black/10 hover:bg-black/20 backdrop-blur-xs cursor-pointer transition-colors"
            >
              <span className="block w-3.5 h-3.5 rounded-full border border-current" style={{ backgroundColor: selectedColour.hex }} />
              <input
                type="color"
                value={selectedColour.hex}
                onChange={(e) => updateColourHex(selectedColour.id, e.target.value)}
                className="sr-only"
                aria-label="Native colour picker"
              />
            </label>
          </div>
        </div>

        {/* HEX Input & Copy */}
        <div className="space-y-2">
          <label
            htmlFor="inspector-hex"
            className="block text-xs font-medium text-[#5E6470] dark:text-[#969BA6]"
          >
            HEX Value
          </label>
          <div className="flex items-center gap-2">
            <input
              id="inspector-hex"
              type="text"
              value={hexDraft}
              onChange={handleHexInputChange}
              onBlur={handleHexBlur}
              maxLength={7}
              className={`flex-1 px-3 py-2 rounded-lg font-mono text-sm bg-[#F6F7F9] dark:bg-[#101114] border ${
                hexError
                  ? 'border-rose-500'
                  : 'border-[#E2E5EB] dark:border-[#30343D] focus:border-[#7C3AED] dark:focus:border-[#A78BFA]'
              } text-[#101114] dark:text-[#F4F5F7] focus:outline-none`}
            />
            <button
              type="button"
              onClick={() => copy(selectedColour.hex, 'insp-hex', selectedColour.hex)}
              title="Copy HEX"
              aria-label="Copy HEX value"
              className="p-2.5 rounded-lg bg-[#F6F7F9] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] transition-colors"
            >
              {copiedId === 'insp-hex' ? (
                <Check className="w-4 h-4 text-emerald-500 dark:text-[#60D5C5]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* RGB & HSL Quick Readouts */}
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]">
            <div className="min-w-0">
              <div className="text-[11px] text-[#5E6470] dark:text-[#969BA6]">RGB</div>
              <div className="font-mono text-xs text-[#101114] dark:text-[#F4F5F7] truncate">
                {rgbString}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copy(rgbString, 'insp-rgb', rgbString)}
              title="Copy RGB"
              aria-label="Copy RGB value"
              className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]"
            >
              {copiedId === 'insp-rgb' ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#60D5C5]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]">
            <div className="min-w-0">
              <div className="text-[11px] text-[#5E6470] dark:text-[#969BA6]">HSL</div>
              <div className="font-mono text-xs text-[#101114] dark:text-[#F4F5F7] truncate">
                {hslString}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copy(hslString, 'insp-hsl', hslString)}
              title="Copy HSL"
              aria-label="Copy HSL value"
              className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]"
            >
              {copiedId === 'insp-hsl' ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#60D5C5]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* HSL Sliders */}
        <div className="pt-2 border-t border-[#E2E5EB] dark:border-[#30343D] space-y-3">
          <div className="text-xs font-medium text-[#101114] dark:text-[#F4F5F7]">
            HSL Adjustments
          </div>
          {(
            [
              { key: 'h', label: 'Hue', max: 360, unit: '°', val: hsl.h },
              { key: 's', label: 'Saturation', max: 100, unit: '%', val: hsl.s },
              { key: 'l', label: 'Lightness', max: 100, unit: '%', val: hsl.l },
            ] as const
          ).map((slider) => (
            <div key={slider.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#5E6470] dark:text-[#969BA6]">{slider.label}</span>
                <span className="font-mono tabular-nums text-[#101114] dark:text-[#F4F5F7]">
                  {slider.val}
                  {slider.unit}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={slider.max}
                value={slider.val}
                onChange={(e) => handleHslChange(slider.key, Number(e.target.value))}
                aria-label={slider.label}
                className="w-full accent-[#7C3AED] dark:accent-[#A78BFA] cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* RGB Fine-Tuning */}
        <div className="pt-2 border-t border-[#E2E5EB] dark:border-[#30343D] space-y-3">
          <div className="text-xs font-medium text-[#101114] dark:text-[#F4F5F7]">
            RGB Channels
          </div>
          {(
            [
              { key: 'r', label: 'Red', val: rgb.r },
              { key: 'g', label: 'Green', val: rgb.g },
              { key: 'b', label: 'Blue', val: rgb.b },
            ] as const
          ).map((channel) => (
            <div key={channel.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#5E6470] dark:text-[#969BA6]">{channel.label}</span>
                <span className="font-mono tabular-nums text-[#101114] dark:text-[#F4F5F7]">
                  {channel.val}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={channel.val}
                onChange={(e) => handleRgbChange(channel.key, Number(e.target.value))}
                aria-label={channel.label}
                className="w-full accent-[#0D9488] dark:accent-[#60D5C5] cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* Quick Harmony Preview */}
        <div className="pt-2 border-t border-[#E2E5EB] dark:border-[#30343D] space-y-2.5">
          <div className="text-xs font-medium text-[#101114] dark:text-[#F4F5F7]">
            Related Harmony Hues
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#5E6470] dark:text-[#969BA6]">
              <span>Complement</span>
              <span className="font-mono">{complementaryPair[1]}</span>
            </div>
            <div className="flex h-6 rounded-md overflow-hidden border border-[#E2E5EB] dark:border-[#30343D]">
              {complementaryPair.map((hex, i) => (
                <button
                  key={`comp-${i}`}
                  type="button"
                  onClick={() => copy(hex, `insp-comp-${i}`, hex)}
                  title={`Copy ${hex}`}
                  className="flex-1 h-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#5E6470] dark:text-[#969BA6] pt-1">
              <span>Analogous</span>
              <span className="font-mono">{analogousTriad[0]} · {analogousTriad[2]}</span>
            </div>
            <div className="flex h-6 rounded-md overflow-hidden border border-[#E2E5EB] dark:border-[#30343D]">
              {analogousTriad.map((hex, i) => (
                <button
                  key={`ana-${i}`}
                  type="button"
                  onClick={() => copy(hex, `insp-ana-${i}`, hex)}
                  title={`Copy ${hex}`}
                  className="flex-1 h-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Contrast Snapshot */}
        <div className="pt-2 border-t border-[#E2E5EB] dark:border-[#30343D] space-y-2">
          <div className="text-xs font-medium text-[#101114] dark:text-[#F4F5F7]">
            Surface Contrast
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-[#E2E5EB] text-[#101114]">
              <div className="flex items-center gap-1.5 font-medium">
                <span
                  className="w-3 h-3 rounded-sm border border-black/10"
                  style={{ backgroundColor: selectedColour.hex }}
                />
                On White
              </div>
              <div className="font-mono tabular-nums mt-1 text-[11px] text-[#5E6470]">
                {contrastLight.formattedRatio} · {contrastLight.aaNormal ? 'AA Pass' : contrastLight.aaLarge ? 'AA Large' : 'Fail'}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#101114] border border-[#30343D] text-[#F4F5F7]">
              <div className="flex items-center gap-1.5 font-medium">
                <span
                  className="w-3 h-3 rounded-sm border border-white/10"
                  style={{ backgroundColor: selectedColour.hex }}
                />
                On Dark
              </div>
              <div className="font-mono tabular-nums mt-1 text-[11px] text-[#969BA6]">
                {contrastDark.formattedRatio} · {contrastDark.aaNormal ? 'AA Pass' : contrastDark.aaLarge ? 'AA Large' : 'Fail'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
