import { useState } from 'react';
import { Check, Code2, Copy, Download, FileJson, FileText } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import { usePalette } from '../hooks/usePalette';
import { ExportFormat } from '../types/palette';
import {
  downloadJsonPalette,
  downloadTextPalette,
  getExportContent,
} from '../utils/exportUtils';

const FORMAT_TABS: Array<{ id: ExportFormat; label: string }> = [
  { id: 'hex', label: 'HEX List' },
  { id: 'rgb', label: 'RGB List' },
  { id: 'css-vars', label: 'CSS Variables' },
  { id: 'css-gradient', label: 'CSS Gradient' },
];

export function ExportPanel() {
  const { palette, showToast } = usePalette();
  const [format, setFormat] = useState<ExportFormat>('css-vars');

  const { copiedId, copy } = useClipboard(
    (label) => showToast(`Copied ${label ?? 'export snippet'} to clipboard.`, 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  const outputText = getExportContent(format, palette);

  const handleDownloadJson = () => {
    downloadJsonPalette('palette-lab-palette', palette);
    showToast('Downloaded palette as JSON file.', 'success');
  };

  const handleDownloadTxt = () => {
    downloadTextPalette('palette-lab-palette', palette);
    showToast('Downloaded palette as TXT file.', 'success');
  };

  return (
    <section
      aria-labelledby="export-panel-heading"
      className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-5 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Code2 className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
          <div>
            <h3
              id="export-panel-heading"
              className="text-sm font-semibold text-[#101114] dark:text-[#F4F5F7]"
            >
              Export & Copy Formats
            </h3>
            <p className="text-xs text-[#5E6470] dark:text-[#969BA6]">
              Copy code-ready tokens or download locally as JSON / TXT.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <FileJson className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
            Download JSON
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] bg-[#F6F7F9] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#60D5C5]" />
            Download TXT
          </button>
        </div>
      </div>

      {/* Format Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Export format"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D]"
        >
          {FORMAT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={format === tab.id}
              onClick={() => setFormat(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                format === tab.id
                  ? 'bg-[#FFFFFF] dark:bg-[#1E2128] text-[#101114] dark:text-[#F4F5F7] shadow-xs border border-[#E2E5EB] dark:border-[#30343D]'
                  : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            copy(
              outputText,
              `export-${format}`,
              FORMAT_TABS.find((t) => t.id === format)?.label
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          {copiedId === `export-${format}` ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy {FORMAT_TABS.find((t) => t.id === format)?.label}
            </>
          )}
        </button>
      </div>

      {/* Code Output Box */}
      <div className="relative rounded-lg bg-[#F6F7F9] dark:bg-[#101114] border border-[#E2E5EB] dark:border-[#30343D] p-4 overflow-x-auto">
        <pre className="font-mono text-xs leading-relaxed text-[#101114] dark:text-[#F4F5F7] whitespace-pre">
          {outputText}
        </pre>
      </div>

      {/* Gradient Strip Preview when CSS Gradient selected */}
      {format === 'css-gradient' && palette.length >= 2 && (
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#5E6470] dark:text-[#969BA6] whitespace-nowrap flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 hidden" />
            Gradient Preview
          </span>
          <div
            className="flex-1 h-8 rounded-lg border border-[#E2E5EB] dark:border-[#30343D]"
            style={{
              background: `linear-gradient(135deg, ${palette.map((c) => c.hex).join(', ')})`,
            }}
          />
        </div>
      )}
    </section>
  );
}
