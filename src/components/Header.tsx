import { BookmarkPlus, Menu, PanelRightClose, PanelRightOpen, Sparkles } from 'lucide-react';
import { usePalette } from '../hooks/usePalette';
import { NavSection } from '../types/palette';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  isPropertiesOpen: boolean;
  onToggleProperties: () => void;
}

const SECTION_LABELS: Record<NavSection, { title: string; subtitle: string }> = {
  generator: {
    title: 'Colour Generator',
    subtitle: 'Generate, edit, and check contrast',
  },
  harmonies: {
    title: 'Explore Harmonies',
    subtitle: 'Mathematical HSL colour wheel relationships',
  },
  collections: {
    title: 'My Collections',
    subtitle: 'Saved palettes stored locally in your browser',
  },
  preview: {
    title: 'Colour Preview',
    subtitle: 'Live responsive SaaS interface simulator',
  },
};

export function Header({
  onOpenMobileMenu,
  isPropertiesOpen,
  onToggleProperties,
}: HeaderProps) {
  const { activeSection, setActiveSection, openSaveModal } = usePalette();
  const meta = SECTION_LABELS[activeSection];

  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-[#FFFFFF]/90 dark:bg-[#101114]/90 backdrop-blur-md border-b border-[#E2E5EB] dark:border-[#30343D] flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="font-semibold text-[#101114] dark:text-[#F4F5F7] whitespace-nowrap">
            {meta.title}
          </span>
          <span className="hidden md:inline text-[#5E6470] dark:text-[#969BA6]" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline text-[#5E6470] dark:text-[#969BA6] truncate">
            {meta.subtitle}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {activeSection !== 'preview' && (
          <button
            type="button"
            onClick={() => setActiveSection('preview')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#60D5C5]" />
            Live Preview
          </button>
        )}

        <button
          type="button"
          onClick={() => openSaveModal()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#7C3AED] dark:bg-[#A78BFA] text-white dark:text-[#101114] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <BookmarkPlus className="w-3.5 h-3.5" />
          Save Palette
        </button>

        <button
          type="button"
          onClick={onToggleProperties}
          title={isPropertiesOpen ? 'Hide properties inspector' : 'Show properties inspector'}
          aria-label={isPropertiesOpen ? 'Hide properties inspector' : 'Show properties inspector'}
          className="hidden xl:inline-flex items-center gap-1.5 p-2 rounded-lg border border-[#E2E5EB] dark:border-[#30343D] text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          {isPropertiesOpen ? (
            <PanelRightClose className="w-4 h-4" />
          ) : (
            <PanelRightOpen className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
}
