import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, Eye, XCircle } from 'lucide-react';
import { usePalette } from '../hooks/usePalette';
import { normalizeHex } from '../utils/colourUtils';
import { evaluateContrast, findAccessiblePalettePairs } from '../utils/contrastUtils';

export function ContrastChecker() {
  const { palette } = usePalette();

  const [fgHex, setFgHex] = useState<string>(palette[palette.length - 1]?.hex ?? '#F4F5F7');
  const [bgHex, setBgHex] = useState<string>(palette[0]?.hex ?? '#181B26');
  const [fgInput, setFgInput] = useState(fgHex);
  const [bgInput, setBgInput] = useState(bgHex);

  useEffect(() => {
    setFgInput(fgHex);
  }, [fgHex]);

  useEffect(() => {
    setBgInput(bgHex);
  }, [bgHex]);

  // Keep selections synced if active palette changes dramatically and user hasn't customized away
  useEffect(() => {
    if (palette.length >= 2) {
      const hexes = palette.map((c) => c.hex);
      if (!hexes.includes(bgHex)) {
        setBgHex(palette[0].hex);
      }
      if (!hexes.includes(fgHex)) {
        setFgHex(palette[palette.length - 1].hex);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [palette]);

  const result = useMemo(() => evaluateContrast(fgHex, bgHex), [fgHex, bgHex]);
  const suggestions = useMemo(
    () => findAccessiblePalettePairs(palette.map((c) => c.hex)),
    [palette]
  );

  const handleSwap = () => {
    const prevFg = fgHex;
    setFgHex(bgHex);
    setBgHex(prevFg);
  };

  const handleManualHex = (val: string, target: 'fg' | 'bg') => {
    if (target === 'fg') setFgInput(val);
    else setBgInput(val);

    const normalized = normalizeHex(val);
    if (normalized) {
      if (target === 'fg') setFgHex(normalized);
      else setBgHex(normalized);
    }
  };

  const checks = [
    { label: 'WCAG AA Normal Text', threshold: '≥ 4.5:1', pass: result.aaNormal },
    { label: 'WCAG AA Large Text', threshold: '≥ 3.0:1', pass: result.aaLarge },
    { label: 'WCAG AAA Normal Text', threshold: '≥ 7.0:1', pass: result.aaaNormal },
  ];

  return (
    <section
      aria-labelledby="contrast-checker-heading"
      className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-5 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Eye className="w-4 h-4 text-[#0D9488] dark:text-[#60D5C5]" />
          <div>
            <h3
              id="contrast-checker-heading"
              className="text-sm font-semibold text-[#101114] dark:text-[#F4F5F7]"
            >
              Contrast & Readability Checker
            </h3>
            <p className="text-xs text-[#5E6470] dark:text-[#969BA6]">
              Evaluate foreground and background combinations against WCAG 2.1 luminance ratios.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          Swap Colours
        </button>
      </div>

      {/* Selector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Foreground Picker */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#5E6470] dark:text-[#969BA6]">
              Foreground (Text)
            </label>
            <div className="flex items-center gap-2">
              <label className="relative w-10 h-9 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] cursor-pointer overflow-hidden shrink-0">
                <span className="block w-full h-full" style={{ backgroundColor: fgHex }} />
                <input
                  type="color"
                  value={fgHex}
                  onChange={(e) => setFgHex(e.target.value.toUpperCase())}
                  aria-label="Pick foreground colour"
                  className="sr-only"
                />
              </label>
              <input
                type="text"
                value={fgInput}
                onChange={(e) => handleManualHex(e.target.value, 'fg')}
                onBlur={() => setFgInput(fgHex)}
                maxLength={7}
                aria-label="Foreground HEX"
                className="flex-1 px-3 py-2 rounded-lg font-mono text-xs bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#A78BFA]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {palette.map((c) => (
                <button
                  key={`fg-${c.id}`}
                  type="button"
                  onClick={() => setFgHex(c.hex)}
                  title={`Use ${c.hex} as foreground`}
                  className={`w-7 h-7 rounded-md border transition-transform ${
                    fgHex === c.hex
                      ? 'ring-2 ring-[#7C3AED] dark:ring-[#A78BFA] scale-105 border-white'
                      : 'border-black/15 dark:border-white/15 opacity-85 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Background Picker */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[#5E6470] dark:text-[#969BA6]">
              Background (Surface)
            </label>
            <div className="flex items-center gap-2">
              <label className="relative w-10 h-9 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] cursor-pointer overflow-hidden shrink-0">
                <span className="block w-full h-full" style={{ backgroundColor: bgHex }} />
                <input
                  type="color"
                  value={bgHex}
                  onChange={(e) => setBgHex(e.target.value.toUpperCase())}
                  aria-label="Pick background colour"
                  className="sr-only"
                />
              </label>
              <input
                type="text"
                value={bgInput}
                onChange={(e) => handleManualHex(e.target.value, 'bg')}
                onBlur={() => setBgInput(bgHex)}
                maxLength={7}
                aria-label="Background HEX"
                className="flex-1 px-3 py-2 rounded-lg font-mono text-xs bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#A78BFA]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {palette.map((c) => (
                <button
                  key={`bg-${c.id}`}
                  type="button"
                  onClick={() => setBgHex(c.hex)}
                  title={`Use ${c.hex} as background`}
                  className={`w-7 h-7 rounded-md border transition-transform ${
                    bgHex === c.hex
                      ? 'ring-2 ring-[#7C3AED] dark:ring-[#A78BFA] scale-105 border-white'
                      : 'border-black/15 dark:border-white/15 opacity-85 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Live Specimen & WCAG Scores */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className="rounded-xl p-5 border border-[#E2E5EB] dark:border-[#30343D] transition-colors duration-200 space-y-2.5"
            style={{ backgroundColor: bgHex, color: fgHex }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-mono opacity-80">
                {fgHex} on {bgHex}
              </span>
              <span className="font-mono tabular-nums text-xl font-bold">
                {result.formattedRatio}
              </span>
            </div>
            <div className="font-display text-lg font-bold leading-snug">
              Large Display Heading Sample (18pt+ Bold)
            </div>
            <p className="text-sm leading-relaxed opacity-95">
              Body copy legibility depends on clear luminance separation between foreground ink and
              background surface across normal reading sizes.
            </p>
          </div>

          {/* Pass / Fail Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {checks.map((check) => (
              <div
                key={check.label}
                className="p-3 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] flex flex-col justify-between gap-1.5"
              >
                <div className="text-xs text-[#5E6470] dark:text-[#969BA6]">{check.label}</div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5E6470] dark:text-[#969BA6]">
                    {check.threshold}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      check.pass
                        ? 'text-emerald-600 dark:text-[#60D5C5]'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {check.pass ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Pass
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        Fail
                      </>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested Accessible Pairs */}
      <div className="pt-3 border-t border-[#E2E5EB] dark:border-[#30343D]">
        <div className="text-xs font-medium text-[#5E6470] dark:text-[#969BA6] mb-2.5">
          Accessible Pairs Detected in Active Palette (click to inspect)
        </div>
        {suggestions.length === 0 ? (
          <p className="text-xs text-[#5E6470] dark:text-[#969BA6]">
            No pairs within the current palette meet WCAG AA Large (3.0:1) contrast yet. Try darkening
            one anchor swatch or lightening a surface swatch.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {suggestions.map((pair, idx) => (
              <button
                key={`${pair.foreground}-${pair.background}-${idx}`}
                type="button"
                onClick={() => {
                  setFgHex(pair.foreground);
                  setBgHex(pair.background);
                }}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#101114] hover:border-[#7C3AED] dark:hover:border-[#A78BFA] transition-colors text-xs"
              >
                <span
                  className="inline-flex items-center justify-center w-6 h-5 rounded font-semibold text-[11px] border border-black/10"
                  style={{ backgroundColor: pair.background, color: pair.foreground }}
                >
                  Aa
                </span>
                <span className="font-mono text-[11px] text-[#101114] dark:text-[#F4F5F7]">
                  {pair.foreground}
                </span>
                <span className="text-[#5E6470] dark:text-[#969BA6]">/</span>
                <span className="font-mono text-[11px] text-[#5E6470] dark:text-[#969BA6] tabular-nums">
                  {pair.result.formattedRatio}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
