import React, { useState } from 'react';
import { useTheme } from '../theme';
import { themes, themeNames } from '../theme/themes';

export function ColorsPage() {
  const { colors, typography, spacing } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState('default');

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

  const themePickerStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.md,
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  };

  const themeButtonStyle = (isActive: boolean): React.CSSProperties => ({
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: '0 8px',
    height: 22,
    border: `1px solid ${isActive ? colors.yellow : colors.border}`,
    borderRadius: 0,
    backgroundColor: isActive ? colors.activeBg : 'transparent',
    color: isActive ? colors.yellow : colors.dimFg,
    cursor: 'pointer',
    transition: 'all 0.1s ease',
  });

  const swatchGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: spacing.lg,
    marginBottom: spacing.xl * 2,
  };

  const swatchContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
    alignItems: 'center',
  };

  const swatchBoxStyle = (color: string): React.CSSProperties => ({
    width: 48,
    height: 48,
    backgroundColor: color,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
  });

  const swatchLabelStyle: React.CSSProperties = {
    fontSize: typography.fontSizeSmall,
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: 0,
    textAlign: 'center',
  };

  const swatchNameStyle: React.CSSProperties = {
    fontSize: typography.fontSizeSmall,
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: '0 0 2px 0',
    textAlign: 'center',
    fontWeight: 'bold',
  };

  const tableContainerStyle: React.CSSProperties = {
    overflowX: 'auto',
  };

  const tableStyle: React.CSSProperties = {
    borderCollapse: 'collapse',
    width: '100%',
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    border: `1px solid ${colors.border}`,
  };

  const thStyle: React.CSSProperties = {
    padding: spacing.md,
    backgroundColor: colors.statusBg,
    color: colors.fg,
    textAlign: 'left',
    borderBottom: `1px solid ${colors.border}`,
    borderRight: `1px solid ${colors.border}`,
    fontWeight: 'bold',
  };

  const tdStyle: React.CSSProperties = {
    padding: spacing.md,
    borderBottom: `1px solid ${colors.border}`,
    borderRight: `1px solid ${colors.border}`,
    color: colors.fg,
  };

  const colorTokenStyle = (color: string): React.CSSProperties => ({
    display: 'inline-block',
    width: 20,
    height: 20,
    backgroundColor: color,
    border: `1px solid ${colors.border}`,
    marginRight: spacing.md,
    verticalAlign: 'middle',
  });

  const coreColorTokens = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const uiColorTokens = ['bg', 'fg', 'dimFg', 'statusBg', 'activeBg', 'border', 'altBg'];

  const currentThemeColors = themes[selectedTheme];

  return (
    <div style={containerStyle}>
      <div>
        <h1 style={titleStyle}>Colors</h1>
        <p style={{ color: colors.dimFg, fontFamily: typography.fontFamily, margin: '8px 0 0 0' }}>
          Explore color tokens across all themes
        </p>
      </div>

      {/* Theme Picker */}
      <div>
        <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault }}>Select Theme</p>
        <div style={themePickerStyle}>
          {themeNames.map((themeName) => (
            <button
              key={themeName}
              style={themeButtonStyle(selectedTheme === themeName)}
              onClick={() => setSelectedTheme(themeName)}
            >
              [{themeName}]
            </button>
          ))}
        </div>
      </div>

      {/* Core Colors */}
      <div>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Core Colors</h2>
        <div style={swatchGridStyle}>
          {coreColorTokens.map((tokenName) => {
            const tokenColor = currentThemeColors[tokenName as keyof typeof currentThemeColors];
            return (
              <div key={tokenName} style={swatchContainerStyle}>
                <div style={swatchBoxStyle(tokenColor)} />
                <p style={swatchNameStyle}>{tokenName}</p>
                <p style={swatchLabelStyle}>{tokenColor}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* UI Colors */}
      <div>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>UI Colors</h2>
        <div style={swatchGridStyle}>
          {uiColorTokens.map((tokenName) => {
            const tokenColor = currentThemeColors[tokenName as keyof typeof currentThemeColors];
            return (
              <div key={tokenName} style={swatchContainerStyle}>
                <div style={swatchBoxStyle(tokenColor)} />
                <p style={swatchNameStyle}>{tokenName}</p>
                <p style={swatchLabelStyle}>{tokenColor}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Theme Comparison Table */}
      <div>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Theme Comparison</h2>
        <div style={tableContainerStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ backgroundColor: colors.statusBg }}>
                <th style={thStyle}>Token</th>
                {themeNames.map((themeName) => (
                  <th key={themeName} style={thStyle}>{themeName}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...coreColorTokens, ...uiColorTokens].map((tokenName) => (
                <tr key={tokenName}>
                  <td style={tdStyle}>{tokenName}</td>
                  {themeNames.map((themeName) => {
                    const themeColor = themes[themeName][tokenName as keyof typeof currentThemeColors];
                    return (
                      <td key={themeName} style={tdStyle}>
                        <span style={colorTokenStyle(themeColor)} />
                        {themeColor}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
