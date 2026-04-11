import React from 'react';
import { useTheme } from '../theme';

export function DSThemePicker() {
  const { currentTheme, themeNames, setTheme, colors, typography } = useTheme();

  const containerStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  };

  const itemStyle = (isActive: boolean): React.CSSProperties => ({
    padding: '4px 8px',
    cursor: 'pointer',
    backgroundColor: isActive ? colors.activeBg : 'transparent',
    color: isActive ? colors.cyan : colors.dimFg,
    border: `1px solid ${isActive ? colors.cyan : colors.border}`,
    borderRadius: 0,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    transition: 'all 0.1s ease',
  });

  return (
    <div style={containerStyle}>
      {themeNames.map((themeName) => {
        const isActive = themeName === currentTheme;
        return (
          <div
            key={themeName}
            style={itemStyle(isActive)}
            onClick={() => setTheme(themeName)}
            role="button"
            tabIndex={0}
          >
            {isActive && <span style={{ color: colors.cyan }}>✓</span>}
            <span>{themeName}</span>
          </div>
        );
      })}
    </div>
  );
}
