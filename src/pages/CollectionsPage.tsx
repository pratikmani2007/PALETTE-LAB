import { useMemo, useState } from 'react';
import { FolderHeart, Palette, Search } from 'lucide-react';
import { CollectionCard } from '../components/CollectionCard';
import { DeleteConfirmation } from '../components/DeleteConfirmation';
import { PaletteEditorModal } from '../components/PaletteEditorModal';
import { usePalette } from '../hooks/usePalette';
import { SavedPalette } from '../types/palette';

export function CollectionsPage() {
  const {
    savedPalettes,
    updateSavedPalette,
    deleteSavedPalette,
    setActiveSection,
    openSaveModal,
  } = usePalette();

  const [query, setQuery] = useState('');
  const [editingPalette, setEditingPalette] = useState<SavedPalette | null>(null);
  const [deletingPalette, setDeletingPalette] = useState<SavedPalette | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return savedPalettes;
    return savedPalettes.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.colours.some((hex) => hex.toLowerCase().includes(q))
    );
  }, [savedPalettes, query]);

  return (
    <div className="space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#101114] dark:text-[#F4F5F7] text-balance">
            My Collections
          </h1>
          <p className="text-sm sm:text-base text-[#5E6470] dark:text-[#969BA6]">
            Organize, refine, and launch your saved palettes anytime from local browser storage.
          </p>
        </div>

        {savedPalettes.length > 0 && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5E6470] dark:text-[#969BA6]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or HEX..."
              aria-label="Filter saved palettes"
              className="w-full pl-9 pr-3.5 py-2 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] placeholder:text-[#5E6470]/60 dark:placeholder:text-[#969BA6]/60 focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#A78BFA]"
            />
          </div>
        )}
      </div>

      {/* Empty State */}
      {savedPalettes.length === 0 ? (
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-10 text-center max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#7C3AED]/10 dark:bg-[#A78BFA]/15 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center mx-auto">
            <FolderHeart className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display font-semibold text-lg text-[#101114] dark:text-[#F4F5F7]">
              No saved palettes yet
            </h2>
            <p className="text-sm text-[#5E6470] dark:text-[#969BA6] leading-relaxed">
              Save your current workspace palette or craft a custom combination in the Colour
              Generator to build your personal library.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => openSaveModal()}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity"
            >
              Save Current Palette
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('generator')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Palette className="w-4 h-4" />
              Open Generator
            </button>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#17191E] border border-[#E2E5EB] dark:border-[#30343D] p-8 text-center">
          <p className="text-sm text-[#5E6470] dark:text-[#969BA6]">
            No palettes match "{query}".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <CollectionCard
              key={item.id}
              palette={item}
              onEdit={(pal) => setEditingPalette(pal)}
              onDelete={(pal) => setDeletingPalette(pal)}
            />
          ))}
        </div>
      )}

      {/* Edit Modal */}
      <PaletteEditorModal
        palette={editingPalette}
        onSave={updateSavedPalette}
        onClose={() => setEditingPalette(null)}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmation
        isOpen={deletingPalette !== null}
        paletteName={deletingPalette?.name ?? ''}
        onCancel={() => setDeletingPalette(null)}
        onConfirm={() => {
          if (deletingPalette) {
            deleteSavedPalette(deletingPalette.id);
            setDeletingPalette(null);
          }
        }}
      />
    </div>
  );
}
