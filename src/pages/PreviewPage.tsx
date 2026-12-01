import { useState } from 'react';
import {
  BookmarkPlus,
  Monitor,
  Moon,
  RefreshCw,
  Shuffle,
  Smartphone,
  Sun,
  Tablet,
} from 'lucide-react';
import { WebsitePreview } from '../components/WebsitePreview';
import { usePalette } from '../hooks/usePalette';
import { DeviceMode, PreviewThemeMode } from '../types/palette';

const ROLE_LABELS = ['Background', 'Surface', 'Primary Accent', 'Secondary Accent', 'Borders & Detail'];

export function PreviewPage() {
  const {
    palette,
    updateColourHex,
    generateNewPalette,
    openSaveModal,
    setSelectedColourId,
  } = usePalette();

  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [previewMode, setPreviewMode] = useState<PreviewThemeMode>('dark');
  const [roleOffset, setRoleOffset] = useState(0);

  const hexes = palette.map((c) => c.hex);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#101114] dark:text-[#F4F5F7] text-balance">
            See Your Colours in Action
          </h1>
          <p className="text-sm sm:text-base text-[#5E6470] dark:text-[#969BA6]">
            Apply your palette to a real interface and explore how the colours work together.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={generateNewPalette}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Generate Palette
          </button>

          <button
            type="button"
            onClick={() => setRoleOffset((prev) => (prev + 1) % Math.max(palette.length, 1))}
            title="Cycle which colours map to background, surface, and accents"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#FFFFFF] dark:bg-[#17191E] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Rotate Colour Roles
          </button>

          <button
            type="button"
            onClick={() => openSaveModal()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#FFFFFF] dark:bg-[#17191E] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            Save
          </button>
        </div>
      </div>

      {/* Preview Toolbar: Device Frames + Light/Dark Website Mode + Live Editable Swatches */}
      <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        {/* Editable Swatch Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {palette.map((col, idx) => {
            const mappedIndex = (idx - roleOffset + palette.length * 10) % palette.length;
            const roleLabel = ROLE_LABELS[mappedIndex] ?? `Accent ${idx + 1}`;
            return (
              <label
                key={col.id}
                onClick={() => setSelectedColourId(col.id)}
                title={`Click to adjust ${col.hex} (${roleLabel})`}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] cursor-pointer hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60 transition-colors"
              >
                <span
                  className="w-5 h-5 rounded-md border border-black/15 dark:border-white/15 shrink-0"
                  style={{ backgroundColor: col.hex }}
                />
                <span className="text-left leading-tight">
                  <span className="block font-mono text-[11px] font-semibold text-[#101114] dark:text-[#F4F5F7]">
                    {col.hex}
                  </span>
                  <span className="block text-[10px] text-[#5E6470] dark:text-[#969BA6]">
                    {roleLabel}
                  </span>
                </span>
                <input
                  type="color"
                  value={col.hex}
                  onChange={(e) => updateColourHex(col.id, e.target.value)}
                  aria-label={`Edit ${roleLabel} colour`}
                  className="sr-only"
                />
              </label>
            );
          })}
        </div>

        {/* Device & Website Mode Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Device Viewport Controls */}
          <div
            role="group"
            aria-label="Preview device width"
            className="inline-flex items-center p-1 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
          >
            {(
              [
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDeviceMode(item.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    deviceMode === item.id
                      ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                      : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Website Light / Dark Mode Switch */}
          <div
            role="group"
            aria-label="Website preview lighting mode"
            className="inline-flex items-center p-1 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
          >
            <button
              type="button"
              onClick={() => setPreviewMode('light')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                previewMode === 'light'
                  ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                  : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Light Site
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('dark')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                previewMode === 'dark'
                  ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                  : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Dark Site
            </button>
          </div>
        </div>
      </div>

      {/* Live Website Canvas */}
      <div className="rounded-xl bg-[#EAECEF] dark:bg-[#0B0C0E] border border-[#E2E5EB] dark:border-[#30343D] p-3 sm:p-6">
        <WebsitePreview
          colours={hexes}
          deviceMode={deviceMode}
          previewMode={previewMode}
          roleOffset={roleOffset}
        />
      </div>
    </div>
  );
}
