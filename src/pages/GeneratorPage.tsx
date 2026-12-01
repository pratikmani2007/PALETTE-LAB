import { ColourCard } from '../components/ColourCard';
import { ContrastChecker } from '../components/ContrastChecker';
import { ExportPanel } from '../components/ExportPanel';
import { PaletteControls } from '../components/PaletteControls';
import { usePalette } from '../hooks/usePalette';

export function GeneratorPage() {
  const { palette } = usePalette();

  const gridColsClass =
    palette.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : palette.length === 3
        ? 'grid-cols-1 sm:grid-cols-3'
        : palette.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : palette.length === 5
            ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
            : palette.length === 6
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
              : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4';

  return (
    <div className="space-y-8">
      {/* Hero Heading */}
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#101114] dark:text-[#F4F5F7] text-balance">
          Find Your Next Perfect Palette
        </h1>
        <p className="text-sm sm:text-base text-[#5E6470] dark:text-[#969BA6]">
          Discover beautiful colour combinations for your next creative project.
        </p>
      </div>

      {/* Primary Toolbar */}
      <PaletteControls />

      {/* Palette Swatches Row */}
      <div className={`grid ${gridColsClass} gap-4`}>
        {palette.map((colour, index) => (
          <ColourCard
            key={colour.id}
            colour={colour}
            index={index}
            total={palette.length}
          />
        ))}
      </div>

      {/* Contrast & Export Utilities */}
      <div className="grid grid-cols-1 gap-6 pt-2">
        <ContrastChecker />
        <ExportPanel />
      </div>
    </div>
  );
}
