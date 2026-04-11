import React from 'react';
import { useTheme } from '../theme';

export function SpacingPage() {
  const { colors, typography, spacing, metrics } = useTheme();

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
    padding: spacing.xl,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
    letterSpacing: 1,
  };

  const subtitleStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: '8px 0 0 0',
    fontSize: typography.fontSizeDefault,
  };

  const sectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const spacingScaleStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  };

  const spacingItemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.lg,
  };

  const spacingLabelStyle: React.CSSProperties = {
    minWidth: 80,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    color: colors.cyan,
  };

  const spacingBarContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  };

  const spacingBarStyle = (value: number): React.CSSProperties => ({
    height: 20,
    backgroundColor: colors.blue,
    borderRadius: 0,
    width: value * 3 + 'px',
    border: `1px solid ${colors.border}`,
  });

  const spacingValueStyle: React.CSSProperties = {
    minWidth: 50,
    textAlign: 'right',
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    color: colors.dimFg,
  };

  const metricsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: spacing.lg,
  };

  const metricCardStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
  };

  const metricLabelStyle: React.CSSProperties = {
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    color: colors.green,
    fontFamily: typography.fontFamily,
    margin: '0 0 12px 0',
  };

  const metricValueStyle: React.CSSProperties = {
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    color: colors.yellow,
    fontFamily: typography.fontFamily,
    margin: '0 0 4px 0',
  };

  const metricDescStyle: React.CSSProperties = {
    fontSize: typography.fontSizeSmall,
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: 0,
  };

  const exampleBoxStyle = (size: number): React.CSSProperties => ({
    width: size,
    height: size,
    backgroundColor: colors.magenta,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
  });

  return (
    <div style={containerStyle}>
      <div>
        <h1 style={titleStyle}>Spacing</h1>
        <p style={subtitleStyle}>
          Spacing scale and component metrics for consistent layouts
        </p>
      </div>

      {/* Spacing Scale */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Spacing Scale</h2>
        <p style={subtitleStyle}>
          All spacing values follow a consistent scale based on 2px increments
        </p>

        <div style={spacingScaleStyle}>
          {/* XS */}
          <div style={spacingItemStyle}>
            <div style={spacingLabelStyle}>xs</div>
            <div style={spacingBarContainerStyle}>
              <div style={spacingBarStyle(spacing.xs)} />
              <div style={spacingValueStyle}>{spacing.xs}px</div>
            </div>
          </div>

          {/* SM */}
          <div style={spacingItemStyle}>
            <div style={spacingLabelStyle}>sm</div>
            <div style={spacingBarContainerStyle}>
              <div style={spacingBarStyle(spacing.sm)} />
              <div style={spacingValueStyle}>{spacing.sm}px</div>
            </div>
          </div>

          {/* MD */}
          <div style={spacingItemStyle}>
            <div style={spacingLabelStyle}>md</div>
            <div style={spacingBarContainerStyle}>
              <div style={spacingBarStyle(spacing.md)} />
              <div style={spacingValueStyle}>{spacing.md}px</div>
            </div>
          </div>

          {/* LG */}
          <div style={spacingItemStyle}>
            <div style={spacingLabelStyle}>lg</div>
            <div style={spacingBarContainerStyle}>
              <div style={spacingBarStyle(spacing.lg)} />
              <div style={spacingValueStyle}>{spacing.lg}px</div>
            </div>
          </div>

          {/* XL */}
          <div style={spacingItemStyle}>
            <div style={spacingLabelStyle}>xl</div>
            <div style={spacingBarContainerStyle}>
              <div style={spacingBarStyle(spacing.xl)} />
              <div style={spacingValueStyle}>{spacing.xl}px</div>
            </div>
          </div>
        </div>
      </div>

      {/* Component Metrics */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>
          Component Metrics
        </h2>
        <p style={subtitleStyle}>
          Standard dimensions for interactive components
        </p>

        <div style={metricsGridStyle}>
          {/* Row Height */}
          <div style={metricCardStyle}>
            <p style={metricLabelStyle}>Row Height</p>
            <p style={metricValueStyle}>{metrics.rowHeight}px</p>
            <p style={metricDescStyle}>Standard height for list rows, items</p>
            <div style={{ marginTop: spacing.lg, display: 'flex', alignItems: 'center', height: metrics.rowHeight, border: `1px solid ${colors.border}`, padding: '0 8px' }}>
              <span style={{ color: colors.fg, fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall }}>Sample row</span>
            </div>
          </div>

          {/* Button Height */}
          <div style={metricCardStyle}>
            <p style={metricLabelStyle}>Button Height</p>
            <p style={metricValueStyle}>{metrics.buttonHeight}px</p>
            <p style={metricDescStyle}>Height for all button elements</p>
            <div style={{ marginTop: spacing.lg, display: 'flex', alignItems: 'center', height: metrics.buttonHeight, border: `1px solid ${colors.border}`, padding: '0 8px', backgroundColor: colors.statusBg }}>
              <span style={{ color: colors.cyan, fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall }}>Click me</span>
            </div>
          </div>

          {/* Input Height */}
          <div style={metricCardStyle}>
            <p style={metricLabelStyle}>Input Height</p>
            <p style={metricValueStyle}>{metrics.inputHeight}px</p>
            <p style={metricDescStyle}>Standard height for text inputs</p>
            <div style={{ marginTop: spacing.lg, display: 'flex', alignItems: 'center', height: metrics.inputHeight, border: `1px solid ${colors.border}`, padding: '0 8px', backgroundColor: colors.bg }}>
              <span style={{ color: colors.dimFg, fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall }}>Type here...</span>
            </div>
          </div>

          {/* Header Height */}
          <div style={metricCardStyle}>
            <p style={metricLabelStyle}>Header Height</p>
            <p style={metricValueStyle}>{metrics.headerHeight}px</p>
            <p style={metricDescStyle}>Height for section headers</p>
            <div style={{ marginTop: spacing.lg, display: 'flex', alignItems: 'center', height: metrics.headerHeight, border: `1px solid ${colors.border}`, padding: '0 8px', backgroundColor: colors.statusBg }}>
              <span style={{ color: colors.yellow, fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall }}>Header</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Scale */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Visual Scale</h2>
        <p style={subtitleStyle}>How spacing values compare visually</p>

        <div style={{ display: 'flex', gap: spacing.lg, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
            <div style={exampleBoxStyle(16)} />
            <span style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall, color: colors.dimFg }}>xs (2px)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
            <div style={exampleBoxStyle(24)} />
            <span style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall, color: colors.dimFg }}>sm (4px)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
            <div style={exampleBoxStyle(32)} />
            <span style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall, color: colors.dimFg }}>md (8px)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
            <div style={exampleBoxStyle(44)} />
            <span style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall, color: colors.dimFg }}>lg (12px)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
            <div style={exampleBoxStyle(56)} />
            <span style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall, color: colors.dimFg }}>xl (16px)</span>
          </div>
        </div>
      </div>

      {/* Usage Guidelines */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Usage Guidelines</h2>
        <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg, borderRadius: 0 }}>
          <ul style={{ color: colors.dimFg, fontFamily: typography.fontFamily, margin: 0 }}>
            <li>Always use spacing scale values, never arbitrary pixels</li>
            <li>Use spacing.lg (12px) as default gap between elements</li>
            <li>Use spacing.md (8px) for tight groupings</li>
            <li>Use spacing.xl (16px) for section separations</li>
            <li>Padding inside containers: typically spacing.lg</li>
            <li>Gaps in flex layouts: spacing.md to spacing.lg</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
