import React from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  FolderHeart,
  History,
  LayoutTemplate,
  Moon,
  Palette,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { usePalette } from '../hooks/usePalette';
import { NavSection } from '../types/palette';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'generator', label: 'Colour Generator', icon: Palette },
  { id: 'harmonies', label: 'Explore Harmonies', icon: Compass },
  { id: 'collections', label: 'My Collections', icon: FolderHeart },
  { id: 'preview', label: 'Colour Preview', icon: LayoutTemplate },
];

export function Sidebar({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const {
    activeSection,
    setActiveSection,
    workspaceTheme,
    toggleWorkspaceTheme,
    savedPalettes,
    history,
    restoreFromHistory,
    clearHistory,
    openSaveModal,
  } = usePalette();

  const handleSelectNav = (id: NavSection) => {
    setActiveSection(id);
    onCloseMobile();
  };

  const sidebarContent = (mobileView: boolean) => {
    const compact = !mobileView && isCollapsed;

    return (
      <div className="flex flex-col h-full bg-[#FFFFFF] dark:bg-[#17191E] border-r border-[#E2E5EB] dark:border-[#30343D] select-none">
        {/* Branding Header */}
        <div
          className={`flex items-center ${
            compact ? 'justify-center px-2' : 'justify-between px-4'
          } h-16 border-b border-[#E2E5EB] dark:border-[#30343D] shrink-0`}
        >
          {!compact && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#7C3AED] dark:bg-[#A78BFA] flex items-center justify-center shrink-0">
                <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                  <span className="rounded-[2px] bg-white dark:bg-[#101114]" />
                  <span className="rounded-[2px] bg-[#60D5C5]" />
                  <span className="rounded-[2px] bg-white/60 dark:bg-[#101114]/60" />
                  <span className="rounded-[2px] bg-white dark:bg-[#101114]" />
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm tracking-tight text-[#101114] dark:text-[#F4F5F7] whitespace-nowrap">
                  PALETTE LAB
                </div>
                <div className="text-[11px] text-[#5E6470] dark:text-[#969BA6] truncate">
                  Colour Exploration Studio
                </div>
              </div>
            </div>
          )}

          {compact && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="w-9 h-9 rounded-lg bg-[#7C3AED] dark:bg-[#A78BFA] flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                <span className="rounded-[2px] bg-white dark:bg-[#101114]" />
                <span className="rounded-[2px] bg-[#60D5C5]" />
                <span className="rounded-[2px] bg-white/60 dark:bg-[#101114]/60" />
                <span className="rounded-[2px] bg-white dark:bg-[#101114]" />
              </div>
            </button>
          )}

          {!compact && !mobileView && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {mobileView && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary sections" className="px-3 py-4 space-y-1 shrink-0">
          {!compact && (
            <div className="px-2.5 pb-1.5 text-[11px] font-medium text-[#5E6470] dark:text-[#969BA6]">
              Workspace
            </div>
          )}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                title={compact ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center ${
                  compact ? 'justify-center px-2' : 'justify-between px-3'
                } py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#A78BFA] ${
                  isActive
                    ? 'bg-[#7C3AED]/10 dark:bg-[#A78BFA]/15 text-[#7C3AED] dark:text-[#A78BFA]'
                    : 'text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!compact && <span className="truncate whitespace-nowrap">{item.label}</span>}
                </span>
                {!compact && item.id === 'collections' && (
                  <span className="text-xs font-mono tabular-nums text-[#5E6470] dark:text-[#969BA6]">
                    {savedPalettes.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Expand toggle when collapsed */}
        {compact && (
          <div className="px-3 pb-2 flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="p-2 rounded-lg text-[#5E6470] dark:text-[#969BA6] hover:text-[#101114] dark:hover:text-[#F4F5F7] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Recent History & Workspace Summary */}
        {!compact && (
          <div className="flex-1 overflow-y-auto px-3 py-3 border-t border-[#E2E5EB] dark:border-[#30343D]">
            <div className="flex items-center justify-between px-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5E6470] dark:text-[#969BA6]">
                <History className="w-3.5 h-3.5" />
                Recent Palettes
              </span>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  title="Clear recent history"
                  aria-label="Clear recent history"
                  className="text-[11px] text-[#5E6470] dark:text-[#969BA6] hover:text-rose-500 transition-colors inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="px-2 py-3 text-xs text-[#5E6470]/80 dark:text-[#969BA6]/80 leading-relaxed">
                Generated palettes will appear here so you can restore or save them anytime.
              </p>
            ) : (
              <div className="space-y-1.5">
                {history.slice(0, 7).map((entry) => (
                  <div
                    key={entry.id}
                    className="group flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        restoreFromHistory(entry);
                        onCloseMobile();
                      }}
                      title={`Restore ${entry.colours.join(', ')}`}
                      className="flex-1 flex h-6 rounded-md overflow-hidden border border-[#E2E5EB] dark:border-[#30343D] focus-visible:outline-2 focus-visible:outline-[#A78BFA]"
                    >
                      {entry.colours.map((hex, i) => (
                        <span
                          key={`${entry.id}-${i}`}
                          className="flex-1 h-full"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </button>
                    <button
                      type="button"
                      onClick={() => openSaveModal(entry.colours, '')}
                      title="Save to My Collections"
                      aria-label="Save recent palette to collections"
                      className="p-1.5 rounded-md text-[#5E6470] dark:text-[#969BA6] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] opacity-75 group-hover:opacity-100 transition-opacity"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Summary */}
            <div className="mt-4 pt-3 border-t border-[#E2E5EB] dark:border-[#30343D] px-2 flex items-center justify-between text-xs text-[#5E6470] dark:text-[#969BA6]">
              <span>Saved palettes</span>
              <span className="font-mono tabular-nums text-[#101114] dark:text-[#F4F5F7]">
                {savedPalettes.length}
              </span>
            </div>
          </div>
        )}

        {/* Bottom Theme Preference & Footer */}
        <div className="mt-auto border-t border-[#E2E5EB] dark:border-[#30343D] p-3 space-y-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleWorkspaceTheme}
            title={workspaceTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`w-full flex items-center ${
              compact ? 'justify-center px-2' : 'justify-between px-3'
            } py-2 rounded-lg text-xs font-medium bg-[#F6F7F9] dark:bg-[#1E2128] border border-[#E2E5EB] dark:border-[#30343D] text-[#101114] dark:text-[#F4F5F7] hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-colors`}
          >
            <span className="flex items-center gap-2">
              {workspaceTheme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-[#A78BFA]" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              )}
              {!compact && <span>Theme preference</span>}
            </span>
            {!compact && (
              <span className="text-[11px] text-[#5E6470] dark:text-[#969BA6] capitalize">
                {workspaceTheme}
              </span>
            )}
          </button>

          {!compact && (
            <div className="px-1 flex items-center justify-between text-[11px] text-[#5E6470] dark:text-[#969BA6]">
              <span>Version 1.0.0</span>
              <span>Local browser storage</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          isCollapsed ? 'w-[68px]' : 'w-[260px]'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
