import React, { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Copy,
  Eye,
  Pipette,
  Play,
  RefreshCw,
} from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import { HarmonyType } from '../types/palette';
import {
  formatHsl,
  formatRgb,
  generateRandomHex,
  hexToHsl,
  hexToRgb,
  normalizeHex,
} from '../utils/colourUtils';
import { getReadableTextColour } from '../utils/contrastUtils';
import { formatHexList } from '../utils/exportUtils';
import { generateHarmony, HARMONY_OPTIONS } from '../utils/harmonyUtils';

export function HarmonyPage() {
  const { palette, loadHexPalette, openSaveModal, showToast } = usePalette();

  const [baseHex, setBaseHex] = useState<string>(palette[2]?.hex ?? '#7C3AED');
  const [baseInput, setBaseInput] = useState<string>(baseHex);
  const [baseInvalid, setBaseInvalid] = useState(false);
  const [mode, setMode] = useState<HarmonyType>('triadic');

  const { copiedId, copy } = useClipboard(
    (label) => showToast(`Copied ${label ?? 'colour'} to clipboard.`, 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  const harmonyColours = useMemo(() => generateHarmony(baseHex, mode), [baseHex, mode]);
  const activeOption = HARMONY_OPTIONS.find((opt) => opt.id === mode) ?? HARMONY_OPTIONS[0];

  const handleBaseInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBaseInput(val);
    const normalized = normalizeHex(val);
    if (normalized) {
      setBaseHex(normalized);
      setBaseInvalid(false);
    } else {
      setBaseInvalid(val.trim().length > 0);
    }
  };

  const setBaseAndSync = (hex: string) => {
    const norm = normalizeHex(hex) ?? '#7C3AED';
    setBaseHex(norm);
    setBaseInput(norm);
    setBaseInvalid(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#101114] dark:text-[#F4F5F7] text-balance">
          Explore Colour Harmonies
        </h1>
        <p className="text-sm sm:text-base text-[#5E6470] dark:text-[#969BA6]">
          Compute balanced relationships around any base hue using HSL wheel mathematics.
        </p>
      </div>

      {/* Base Colour + Harmony Mode Selector */}
      <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Base Colour Controls */}
          <div className="space-y-2">
            <label
              htmlFor="harmony-base-hex"
              className="block text-xs font-medium text-[#5E6470] dark:text-[#969BA6]"
            >
              Base Colour
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="relative w-11 h-10 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] cursor-pointer overflow-hidden shrink-0">
                <span className="block w-full h-full" style={{ backgroundColor: baseHex }} />
                <Pipette
                  className="w-3.5 h-3.5 absolute bottom-1 right-1 opacity-80"
                  style={{ color: getReadableTextColour(baseHex) }}
                />
                <input
                  type="color"
                  value={baseHex}
                  onChange={(e) => setBaseAndSync(e.target.value)}
                  aria-label="Pick base colour"
                  className="sr-only"
                />
              </label>

              <input
                id="harmony-base-hex"
                type="text"
                value={baseInput}
                onChange={handleBaseInput}
                onBlur={() => {
                  setBaseInput(baseHex);
                  setBaseInvalid(false);
                }}
                maxLength={7}
                className={`w-32 px-3 py-2 rounded-lg font-mono text-sm bg-[#F6F7F9] dark:bg-[#101114] border ${
                  baseInvalid
                    ? 'border-rose-500 text-rose-500'
                    : 'border-[#E2E5EB] dark:border-[#30343D] focus:border-[#7C3AED] dark:focus:border-[#A78BFA]'
                } text-[#101114] dark:text-[#F4F5F7] focus:outline-none`}
              />

              <button
                type="button"
                onClick={() => setBaseAndSync(generateRandomHex())}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Random Base
              </button>

              {/* Quick pick from active palette */}
              <div className="flex items-center gap-1 pl-1">
                {palette.map((c) => (
                  <button
                    key={`pick-${c.id}`}
                    type="button"
                    onClick={() => setBaseAndSync(c.hex)}
                    title={`Use ${c.hex} from active palette`}
                    className={`w-6 h-6 rounded-md border transition-transform ${
                      baseHex === c.hex
                        ? 'ring-2 ring-[#7C3AED] dark:ring-[#A78BFA] scale-105 border-white'
                        : 'border-black/15 dark:border-white/15 opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copy(formatHexList(harmonyColours), 'harmony-all', 'harmony palette')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedId === 'harmony-all' ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-[#60D5C5]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              Copy Harmony
            </button>

            <button
              type="button"
              onClick={() => openSaveModal(harmonyColours, `${activeOption.label} ${baseHex}`)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              Save Palette
            </button>

            <button
              type="button"
              onClick={() => {
                loadHexPalette(harmonyColours, 'generator');
                showToast(`Loaded ${activeOption.label} harmony into Generator.`, 'info');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              Edit in Generator
            </button>

            <button
              type="button"
              onClick={() => loadHexPalette(harmonyColours, 'preview')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              Use in Live Preview
            </button>
          </div>
        </div>

        {/* Six Harmony Mode Tabs */}
        <div
          role="tablist"
          aria-label="Colour harmony modes"
          className="flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
        >
          {HARMONY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={mode === option.id}
              onClick={() => setMode(option.id)}
              className={`px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === option.id
                  ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                  : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5E6470] dark:text-[#969BA6]">
          <span>{activeOption.description}</span>
          <span className="font-mono whitespace-nowrap">{activeOption.angles}</span>
        </div>
      </div>

      {/* Wheel Visualization + Resulting Swatches */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Hue Wheel SVG */}
        <div className="lg:col-span-4 rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-5 flex flex-col items-center gap-4">
          <div className="w-full flex items-center justify-between text-xs">
            <span className="font-semibold text-[#101114] dark:text-[#F4F5F7]">
              HSL Wheel Geometry
            </span>
            <span className="font-mono text-[#5E6470] dark:text-[#969BA6]">
              Base {hexToHsl(baseHex).h}°
            </span>
          </div>

          <svg viewBox="0 0 220 220" className="w-52 h-52 select-none" aria-label="Colour harmony wheel">
            <defs>
              <linearGradient id="ring-subtle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            {/* 36 Hue Segments */}
            {Array.from({ length: 36 }).map((_, idx) => {
              const startAngle = idx * 10 - 90;
              const endAngle = startAngle + 10.5;
              const rOuter = 94;
              const rInner = 74;
              const rad = (deg: number) => (deg * Math.PI) / 180;
              const x1 = 110 + rOuter * Math.cos(rad(startAngle));
              const y1 = 110 + rOuter * Math.sin(rad(startAngle));
              const x2 = 110 + rOuter * Math.cos(rad(endAngle));
              const y2 = 110 + rOuter * Math.sin(rad(endAngle));
              const x3 = 110 + rInner * Math.cos(rad(endAngle));
              const y3 = 110 + rInner * Math.sin(rad(endAngle));
              const x4 = 110 + rInner * Math.cos(rad(startAngle));
              const y4 = 110 + rInner * Math.sin(rad(startAngle));
              const hue = idx * 10;
              return (
                <path
                  key={idx}
                  d={`M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`}
                  fill={`hsl(${hue}, 82%, 56%)`}
                />
              );
            })}

            {/* Inner Reference Ring */}
            <circle
              cx="110"
              cy="110"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="3 3"
              className="text-[#5E6470] dark:text-[#969BA6]"
            />

            {/* Connecting Polygon / Spokes */}
            {harmonyColours.map((hex, i) => {
              const hsl = hexToHsl(hex);
              const angleRad = ((hsl.h - 90) * Math.PI) / 180;
              const radius = mode === 'monochromatic' ? 32 + i * 13 : 62;
              const px = 110 + radius * Math.cos(angleRad);
              const py = 110 + radius * Math.sin(angleRad);
              return (
                <g key={`marker-${hex}-${i}`}>
                  <line
                    x1="110"
                    y1="110"
                    x2={px}
                    y2={py}
                    stroke="currentColor"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                    className="text-[#101114] dark:text-[#F4F5F7]"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r={hex === baseHex ? 9 : 7}
                    fill={hex}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Swatches Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {harmonyColours.map((hex, idx) => {
            const rgb = hexToRgb(hex);
            const hsl = hexToHsl(hex);
            const ink = getReadableTextColour(hex);
            const rgbStr = formatRgb(rgb);
            const hslStr = formatHsl(hsl);

            return (
              <div
                key={`${hex}-${idx}`}
                className="rounded-xl overflow-hidden bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] flex flex-col"
              >
                <div
                  className="h-36 p-3.5 flex flex-col justify-between transition-colors duration-300"
                  style={{ backgroundColor: hex, color: ink }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/10">
                      {hex === baseHex ? 'Base' : `Harmony ${idx + 1}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(hex, `harm-swatch-${idx}`, hex)}
                      title={`Copy ${hex}`}
                      className="p-1.5 rounded-lg bg-black/10 hover:bg-black/20 transition-colors"
                    >
                      {copiedId === `harm-swatch-${idx}` ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-base font-semibold">{hex}</div>
                </div>

                <div className="p-3.5 space-y-1.5 text-xs font-mono text-[#5E6470] dark:text-[#969BA6]">
                  <button
                    type="button"
                    onClick={() => copy(rgbStr, `harm-rgb-${idx}`, rgbStr)}
                    className="w-full flex items-center justify-between hover:text-[#101114] dark:hover:text-[#F4F5F7] transition-colors text-left"
                  >
                    <span className="truncate">{rgbStr}</span>
                    {copiedId === `harm-rgb-${idx}` && (
                      <Check className="w-3 h-3 text-emerald-500 dark:text-[#60D5C5] shrink-0" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => copy(hslStr, `harm-hsl-${idx}`, hslStr)}
                    className="w-full flex items-center justify-between hover:text-[#101114] dark:hover:text-[#F4F5F7] transition-colors text-left"
                  >
                    <span className="truncate">{hslStr}</span>
                    {copiedId === `harm-hsl-${idx}` && (
                      <Check className="w-3 h-3 text-emerald-500 dark:text-[#60D5C5] shrink-0" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
