import { ArrowUpRight, Layers, ShieldCheck, Zap } from 'lucide-react';
import { DeviceMode, PreviewThemeMode } from '../types/palette';
import { mapPaletteToWebsiteTheme } from '../utils/previewThemeUtils';

interface WebsitePreviewProps {
  colours: string[];
  deviceMode: DeviceMode;
  previewMode: PreviewThemeMode;
  roleOffset: number;
}

export function WebsitePreview({
  colours,
  deviceMode,
  previewMode,
  roleOffset,
}: WebsitePreviewProps) {
  const theme = mapPaletteToWebsiteTheme(colours, previewMode, roleOffset);

  const containerWidthClass =
    deviceMode === 'desktop'
      ? 'w-full'
      : deviceMode === 'tablet'
        ? 'w-full max-w-[768px] mx-auto'
        : 'w-full max-w-[390px] mx-auto';

  const isCompact = deviceMode === 'mobile';
  const isTabletOrMobile = deviceMode !== 'desktop';

  const featureItems = [
    {
      icon: Layers,
      title: 'Structured Design Tokens',
      description:
        'Synchronize typography scales, surface elevation, and semantic palettes across every product surface.',
      accent: theme.primaryAccent,
      accentText: theme.primaryAccentText,
    },
    {
      icon: Zap,
      title: 'Real-Time Component Sync',
      description:
        'Publish component updates directly to production repositories with automated visual diff reviews.',
      accent: theme.secondaryAccent,
      accentText: theme.secondaryAccentText,
    },
    {
      icon: ShieldCheck,
      title: 'Automated Contrast Audits',
      description:
        'Verify WCAG readability thresholds on every button, form field, and navigation state before release.',
      accent: theme.detailAccent,
      accentText: theme.textPrimary,
    },
  ];

  const stats = [
    { value: '4.2×', label: 'Faster handoff between brand and engineering teams' },
    { value: '99.98%', label: 'Design token parity across web and native releases' },
    { value: '18,400+', label: 'Component variants audited daily in active workspaces' },
  ];

  return (
    <div className={`${containerWidthClass} transition-all duration-300`}>
      {/* Simulated Browser Frame */}
      <div
        className="rounded-xl overflow-hidden shadow-xl border transition-colors duration-300"
        style={{
          backgroundColor: theme.mainBg,
          borderColor: theme.borderSubtle,
          color: theme.textPrimary,
        }}
      >
        {/* Browser Chrome */}
        <div
          className="px-4 py-2.5 flex items-center justify-between gap-3 border-b"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.borderSubtle,
          }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full opacity-40" style={{ backgroundColor: theme.textSecondary }} />
            <span className="w-2.5 h-2.5 rounded-full opacity-40" style={{ backgroundColor: theme.textSecondary }} />
            <span className="w-2.5 h-2.5 rounded-full opacity-40" style={{ backgroundColor: theme.textSecondary }} />
          </div>
          <div
            className="px-3 py-1 rounded-md text-[11px] font-mono truncate max-w-[240px]"
            style={{
              backgroundColor: theme.mainBg,
              color: theme.textSecondary,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            cadence.studio/workspace
          </div>
          <div className="w-10 text-right text-[11px] font-mono opacity-70" style={{ color: theme.textSecondary }}>
            {deviceMode}
          </div>
        </div>

        {/* 1. Navigation Bar */}
        <header
          className="px-5 sm:px-8 py-4 flex items-center justify-between gap-6 border-b"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-xs"
              style={{
                backgroundColor: theme.primaryAccent,
                color: theme.primaryAccentText,
              }}
            >
              C
            </span>
            <span className="font-display font-bold text-base tracking-tight whitespace-nowrap">
              Cadence
            </span>
          </div>

          {!isCompact && (
            <nav
              aria-label="Preview site navigation"
              className="hidden sm:flex items-center gap-6 text-xs font-medium"
              style={{ color: theme.textSecondary }}
            >
              <a href="#preview-features" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85 whitespace-nowrap">
                Platform
              </a>
              <a href="#preview-metrics" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85 whitespace-nowrap">
                Customers
              </a>
              <a href="#preview-testimonial" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85 whitespace-nowrap">
                Changelog
              </a>
              <a href="#preview-footer" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85 whitespace-nowrap">
                Pricing
              </a>
            </nav>
          )}

          <button
            type="button"
            className="px-4 py-2 rounded-lg text-xs font-semibold transition-transform active:scale-[0.98] whitespace-nowrap shrink-0"
            style={{
              backgroundColor: theme.primaryAccent,
              color: theme.primaryAccentText,
            }}
          >
            Get Started
          </button>
        </header>

        {/* 2. Hero Section */}
        <section className="px-5 sm:px-8 py-10 sm:py-14">
          <div
            className={`grid gap-8 items-center ${
              isTabletOrMobile ? 'grid-cols-1' : 'grid-cols-12'
            }`}
          >
            <div className={isTabletOrMobile ? 'space-y-5' : 'col-span-7 space-y-5'}>
              <p
                className="text-xs font-semibold tracking-wide"
                style={{ color: theme.secondaryAccent }}
              >
                Design Systems · Versioned Token Workflows
              </p>

              <h1
                className={`font-display font-bold tracking-tight leading-[1.12] text-balance ${
                  isCompact ? 'text-2xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                Ship cohesive product interfaces at engineering speed.
              </h1>

              <p
                className="text-sm sm:text-base leading-relaxed max-w-xl"
                style={{ color: theme.textSecondary }}
              >
                Cadence connects your brand palette, accessible component tokens, and production
                frontends in a single deterministic workflow.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: theme.primaryAccent,
                    color: theme.primaryAccentText,
                  }}
                >
                  Start Free Workspace
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderSubtle,
                    color: theme.textPrimary,
                  }}
                >
                  Explore Documentation
                </button>
              </div>
            </div>

            {/* Decorative Interface Graphic built from the active palette */}
            <div className={isTabletOrMobile ? '' : 'col-span-5'}>
              <div
                className="rounded-xl p-5 border space-y-4"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.borderSubtle,
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium" style={{ color: theme.textSecondary }}>
                      Release Velocity
                    </div>
                    <div className="font-display text-xl font-bold tabular-nums mt-0.5">
                      +38.4%
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-md text-xs font-semibold"
                    style={{
                      backgroundColor: theme.secondaryAccent,
                      color: theme.secondaryAccentText,
                    }}
                  >
                    Q4 Benchmark
                  </span>
                </div>

                {/* Palette-driven Chart Bars */}
                <div className="flex items-end gap-2.5 h-28 pt-2">
                  {[48, 68, 56, 84, 72, 96].map((height, idx) => {
                    const barColor =
                      idx === 5
                        ? theme.primaryAccent
                        : idx === 3
                          ? theme.secondaryAccent
                          : idx % 2 === 0
                            ? theme.detailAccent
                            : theme.extraAccent;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div
                          className="w-full rounded-t-md transition-all duration-300"
                          style={{
                            height: `${height}%`,
                            backgroundColor: barColor,
                            opacity: idx === 5 || idx === 3 ? 1 : 0.72,
                          }}
                        />
                        <span className="text-[10px] font-mono" style={{ color: theme.textSecondary }}>
                          W{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Mini Palette Strip inside Graphic */}
                <div
                  className="pt-3 border-t flex items-center justify-between gap-2"
                  style={{ borderColor: theme.borderSubtle }}
                >
                  <span className="text-[11px]" style={{ color: theme.textSecondary }}>
                    Active Theme Tokens
                  </span>
                  <div className="flex items-center gap-1">
                    {theme.rawPalette.slice(0, 6).map((hex, idx) => (
                      <span
                        key={`${hex}-${idx}`}
                        className="w-4 h-4 rounded-sm border"
                        style={{ backgroundColor: hex, borderColor: theme.borderSubtle }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Feature Cards */}
        <section
          id="preview-features"
          className="px-5 sm:px-8 py-8 border-t"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className="mb-6">
            <h2 className="font-display font-semibold text-xl">
              Built for precision across every release
            </h2>
            <p className="text-sm mt-1" style={{ color: theme.textSecondary }}>
              Structured workflows that keep design intent intact from concept to code.
            </p>
          </div>

          <div
            className={`grid gap-4 ${
              isCompact ? 'grid-cols-1' : isTabletOrMobile ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {featureItems.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-xl p-5 border space-y-3 transition-colors duration-300"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderSubtle,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: feat.accent,
                      color: feat.accentText,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-semibold text-sm">{feat.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: theme.textSecondary }}>
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Statistics Section */}
        <section
          id="preview-metrics"
          className="px-5 sm:px-8 py-8 border-t"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.borderSubtle,
          }}
        >
          <div
            className={`grid gap-6 ${
              isCompact ? 'grid-cols-1' : 'grid-cols-3'
            }`}
          >
            {stats.map((stat, idx) => (
              <div key={stat.label} className="space-y-1">
                <div
                  className="font-display font-bold text-2xl sm:text-3xl tabular-nums"
                  style={{
                    color:
                      idx === 0
                        ? theme.primaryAccent
                        : idx === 1
                          ? theme.secondaryAccent
                          : theme.textPrimary,
                  }}
                >
                  {stat.value}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: theme.textSecondary }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Testimonial Section */}
        <section
          id="preview-testimonial"
          className="px-5 sm:px-8 py-8 border-t"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div
            className="rounded-xl p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.borderSubtle,
            }}
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm sm:text-base leading-relaxed font-medium">
                “Replacing ad-hoc colour spreadsheets with Cadence cut our quarterly UI audit time
                from three weeks to two days while eliminating contrast regressions.”
              </p>
              <div className="text-xs" style={{ color: theme.textSecondary }}>
                <span className="font-semibold" style={{ color: theme.textPrimary }}>
                  Elena Rostova
                </span>
                <span aria-hidden="true"> · </span>
                <span>Principal Product Designer, Northline Systems</span>
              </div>
            </div>

            <button
              type="button"
              className="px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-center"
              style={{
                backgroundColor: theme.secondaryAccent,
                color: theme.secondaryAccentText,
              }}
            >
              Read Case Study
            </button>
          </div>
        </section>

        {/* 6. Footer */}
        <footer
          id="preview-footer"
          className="px-5 sm:px-8 py-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.borderSubtle,
            color: theme.textSecondary,
          }}
        >
          <div className="flex items-center gap-2">
            <span className="font-display font-bold" style={{ color: theme.textPrimary }}>
              Cadence
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Cadence Studio Inc.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#preview-privacy" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85">
              Privacy
            </a>
            <a href="#preview-terms" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85">
              Terms
            </a>
            <a href="#preview-docs" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85">
              Documentation
            </a>
            <a href="#preview-contact" onClick={(e) => e.preventDefault()} className="hover:opacity-100 opacity-85">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
