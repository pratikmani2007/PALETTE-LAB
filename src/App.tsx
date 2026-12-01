import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { PropertiesPanel } from './components/PropertiesPanel';
import { SavePaletteModal } from './components/SavePaletteModal';
import { Sidebar } from './components/Sidebar';
import { ToastNotification } from './components/ToastNotification';
import { useClipboard } from './hooks/useClipboard';
import { PaletteProvider, usePalette } from './hooks/usePalette';
import { CollectionsPage } from './pages/CollectionsPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { HarmonyPage } from './pages/HarmonyPage';
import { PreviewPage } from './pages/PreviewPage';
import { formatHexList } from './utils/exportUtils';

function WorkspaceShell() {
  const {
    activeSection,
    palette,
    generateNewPalette,
    openSaveModal,
    isSaveModalOpen,
    showToast,
  } = usePalette();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(true);

  const { copy } = useClipboard(
    () => showToast('Copied complete palette HEX list.', 'success'),
    () => showToast('Clipboard unavailable.', 'error')
  );

  // Global Keyboard Shortcuts: Space (Generate), C (Copy), S (Save)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isSaveModalOpen) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (event.code === 'Space') {
        // Avoid hijacking spacebar on explicit interactive buttons other than body/non-form controls
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
          return;
        }
        event.preventDefault();
        generateNewPalette();
      } else if (event.key === 'c' || event.key === 'C') {
        event.preventDefault();
        copy(formatHexList(palette), 'shortcut-copy');
      } else if (event.key === 's' || event.key === 'S') {
        event.preventDefault();
        openSaveModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSaveModalOpen, generateNewPalette, copy, palette, openSaveModal]);

  return (
    <div className="min-h-screen flex bg-[#F6F7F9] dark:bg-[#101114] text-[#101114] dark:text-[#F4F5F7]">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          isPropertiesOpen={isPropertiesOpen}
          onToggleProperties={() => setIsPropertiesOpen((prev) => !prev)}
        />

        <div className="flex-1 flex min-w-0">
          <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1440px] mx-auto w-full">
            {activeSection === 'generator' && <GeneratorPage />}
            {activeSection === 'harmonies' && <HarmonyPage />}
            {activeSection === 'collections' && <CollectionsPage />}
            {activeSection === 'preview' && <PreviewPage />}
          </main>

          <PropertiesPanel
            isOpen={isPropertiesOpen}
            onClose={() => setIsPropertiesOpen(false)}
          />
        </div>
      </div>

      <SavePaletteModal />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <PaletteProvider>
      <WorkspaceShell />
    </PaletteProvider>
  );
}
